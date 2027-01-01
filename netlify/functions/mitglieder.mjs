import {createDecipheriv, createHmac, timingSafeEqual, createHash} from 'node:crypto'
import encrypted from '../course/content.mjs'

function readCourse() {
  const blob=Buffer.from(encrypted,'base64')
  const decipher=createDecipheriv('aes-256-gcm',Buffer.from(process.env.COURSE_KEY,'hex'),blob.subarray(0,12))
  decipher.setAuthTag(blob.subarray(-16))
  return JSON.parse(Buffer.concat([decipher.update(blob.subarray(12,-16)),decipher.final()]).toString('utf8'))
}

const duration = 4 * 3600
const hash = value => createHash('sha256').update(value).digest()
const equal = (a,b) => timingSafeEqual(hash(a),hash(b))

export default async function handle(request) {
  const local = new URL(request.url).hostname === '127.0.0.1'
  const name = local ? 'kurs' : '__Host-kurs'
  const headers = {'Cache-Control':'private, no-store', 'X-Robots-Tag':'noindex'}
  const reply = (status, data={}) => Response.json(data,{status,headers})
  const cookie = (value,age) => {
    headers['Set-Cookie'] = name+'='+value+'; Max-Age='+age+'; HttpOnly; SameSite=Strict; Path=/'+(local?'':'; Secure')
  }
  if(request.method!=='POST' || request.headers.get('content-type')!=='application/json'
    || request.headers.get('sec-fetch-site')==='cross-site') return reply(403)
  const body = await request.json().catch(()=>null)
  if(body?.action==='logout'){ cookie('',0); return reply(200) }
  const key = process.env.MEMBERS_PASSWORD
  if(!key || !process.env.COURSE_KEY) return reply(503)
  const success=expires=>{
    try { return reply(200,{course:readCourse(),expires:Number(expires)}) }
    catch { return reply(503) }
  }
  const sign = time => createHmac('sha256',process.env.COURSE_KEY).update(hash(key)).update('course:'+time).digest('hex')
  const now = Math.floor(Date.now()/1000)
  if(body?.action==='login'){
    if(typeof body.password!=='string'||!equal(body.password,key)) return reply(401)
    const expires=String(now+duration)
    cookie(expires+'.'+sign(expires),duration)
    return success(expires)
  }
  const token=(request.headers.get('cookie')||'').split(/;\s*/).find(c=>c.startsWith(name+'='))?.slice(name.length+1)||''
  const [expires,mac]=token.split('.')
  if(!mac||!/^\d+$/.test(expires)||Number(expires)<=now||!equal(mac,sign(expires))) return reply(401)
  return success(expires)
}

export const config = {
  rateLimit: { action:'rate_limit', aggregateBy:['ip','domain'], windowSize:60, windowLimit:30 }
}
