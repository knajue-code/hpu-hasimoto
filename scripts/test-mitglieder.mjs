import assert from 'node:assert/strict'
import {existsSync, readFileSync} from 'node:fs'
import handle from '../netlify/functions/mitglieder.mjs'
const key=process.env.MEMBERS_PASSWORD||'local-test'
const call=(action,password,cookie='',site='same-origin')=>handle(new Request('https://example.org/.netlify/functions/mitglieder',{
  method:'POST', headers:{'content-type':'application/json',cookie,'sec-fetch-site':site},
  body:JSON.stringify({action,password})
}))
delete process.env.MEMBERS_PASSWORD
assert.equal((await call('login',key)).status,503)
process.env.MEMBERS_PASSWORD=key
assert.equal((await call('session')).status,401)
assert.equal((await call('login',key+'x')).status,401)
assert.equal((await call('login',key,'','cross-site')).status,403)
const r=await call('login',key)
assert.equal(r.status,200)
const cookie=r.headers.get('set-cookie')
assert.match(cookie,/HttpOnly.*SameSite=Strict.*Secure/)
assert.match(r.headers.get('cache-control'),/no-store/)
const token=cookie.split(';')[0]
assert.equal((await call('session',null,token)).status,200)
assert.equal((await call('session',null,token+'x')).status,401)
assert.match((await call('logout')).headers.get('set-cookie'),/Max-Age=0/)
const {course}=await r.json()
const lessons=course.flatMap(m=>m.lessons)
assert.equal(course.length,11)
assert.equal(lessons.length,19)
assert.equal(course[9].lessons.length,6)
assert.ok(!JSON.stringify(course).includes('Jodtest'))
assert.equal(new Set(lessons.flatMap(l=>l.docs.map(d=>d.id))).size,17)
const breath=course[9].lessons[5]
assert.equal(new Set(breath.clips.map(([id])=>id)).size,5)
assert.ok(breath.notice && breath.bio && breath.link)
const versions=course[9].lessons[4].versions
assert.deepEqual(versions.map(v=>v.label),['Mit Musik','Ohne Musik'])
assert.equal(new Set([...lessons.map(l=>l.video).filter(Boolean),...versions.map(v=>v.id)]).size,15)
assert.equal(course[9].image,null)
for(const m of course) if(m.image) assert.ok(existsSync('dist/assets/'+m.image))
for(const f of ['index.html','kurs.css','kurs.js']){
  const text=readFileSync('dist/mitgliederbereich/'+f,'utf8')
  assert.ok(!text.includes(key))
  for(const l of lessons)for(const id of [l.video,...(l.versions||[]).map(v=>v.id),...l.docs.map(d=>d.id)].filter(Boolean))assert.ok(!text.includes(id))
}
console.log('Login, Cookie, Zugriff, Abmeldung, 19 Lektionen, 15 Drive-Videos, 5 Wistia-Videos, 17 PDFs und Bilder geprüft.')
