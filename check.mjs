// Checks the installed helper with two throwaway players (removed at the end). Run: node check.mjs
import crypto from "crypto";
const K="AIzaSyDnpQSau4WYf-v8MO2MwZxY0MtEkaqe0-s",D="https://nb-game-night-default-rtdb.firebaseio.com/",I="https://identitytoolkit.googleapis.com/v1/accounts:";
const j=async(u,m="GET",b)=>{const r=await fetch(u,{method:m,headers:{"content-type":"application/json",referer:"https://amartin1983.github.io/"},body:b===undefined?undefined:JSON.stringify(b)});return[r.status,await r.json().catch(()=>null)]};
const nu=async()=>{const[,r]=await j(I+"signUp?key="+K,"POST",{returnSecureToken:true});return{u:r.localId,t:r.idToken}},db=(p,x,m,b)=>j(D+p+".json?auth="+x.t,m,b),wait=ms=>new Promise(r=>setTimeout(r,ms));
const ask=async(x,o)=>{const id="c"+Date.now(),t0=Date.now(),w=await db(`people/${x.u}/priv/ask/${id}`,x,"PUT",o);if(w[0]!==200)return{err:w};for(let i=0;i<60;i++){await wait(500);const[,v]=await db(`people/${x.u}/priv/ans/${id}`,x);if(v)return{...v,ms:Date.now()-t0}}return{err:"no answer"}};
const say=(n,v)=>console.log(n.padEnd(34),typeof v==="string"?v:JSON.stringify(v));
const A=await nu(),B=await nu();
const k=await ask(A,{k:"key"});say("public key",k.key?"ok, "+k.key.length+" letters, "+k.ms+" ms":k);
say("players can't read the keys",(await db("alerts/keys",A))[0]===401?"ok":"PROBLEM");
say("others can't read my private part",(await db(`people/${A.u}/priv`,B))[0]===401?"ok":"PROBLEM");
const c=await ask(A,{k:"code"});say("code",c.code?"ok "+c.ms+" ms":c);const t=await ask(B,{k:"use",code:c.code});
if(t.token){const[s,r]=await j(I+"signInWithCustomToken?key="+K,"POST",{token:t.token,returnSecureToken:true});const uid=JSON.parse(Buffer.from(r.idToken.split(".")[1],"base64url")).user_id;say("app becomes the same player",s===200&&uid===A.u?"ok "+t.ms+" ms":r)}else say("app becomes the same player",t);
say("code works only once",(await ask(B,{k:"use",code:c.code})).err||"PROBLEM");
// an address that doesn't exist: Google answers "gone" and the helper must drop it
const e=crypto.createECDH("prime256v1");e.generateKeys();const dev={endpoint:"https://fcm.googleapis.com/fcm/send/gone-"+crypto.randomBytes(20).toString("hex"),keys:{p256dh:e.getPublicKey("base64url"),auth:crypto.randomBytes(16).toString("base64url")}};
await db(`people/${A.u}/priv/push/dev/x`,A,"PUT",dev);await db(`people/${A.u}/priv/push/pref`,A,"PUT",{quiet:false});
const key="uno_ZZTEST",note={path:"uno",gid:"ZZTEST",title:"Uno",n:["Test A","Test B"],u:[A.u,B.u],b:[0,0],w:[1],since:Date.now(),t:"test",v:1,ts:Date.now()};
await db("online/gnmine/g/"+key,A,"PUT",note);await wait(4000);await db("online/gnmine/g/"+key,A,"PUT",{...note,w:[0],v:2});let gone=0;for(let i=0;i<40&&!gone;i++){await wait(500);gone=(await db(`people/${A.u}/priv/push/dev/x`,A))[1]?0:i+1}
say("turn starts -> alert is sent",gone?"ok (sent, and the dead address was dropped) "+gone*500+" ms":"NOT SEEN");
await db("online/gnmine/g/"+key,A,"DELETE");for(const x of[A,B]){await db(`people/${x.u}/priv`,x,"DELETE");await j(I+"delete?key="+K,"POST",{idToken:x.t})}say("cleaned up","ok");
