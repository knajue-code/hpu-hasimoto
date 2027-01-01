// Local adapter for the same handler used on Netlify. No credentials in argv.
import handle from '../netlify/functions/mitglieder.mjs'
let data=''
process.stdin.setEncoding('utf8')
for await (const chunk of process.stdin) data+=chunk
const {body,cookie}=JSON.parse(data)
const response=await handle(new Request('http://127.0.0.1/.netlify/functions/mitglieder',{
  method:'POST',headers:{'content-type':'application/json',cookie},body
}))
console.log(JSON.stringify({status:response.status,cookie:response.headers.get('set-cookie'),data:await response.json()}))
