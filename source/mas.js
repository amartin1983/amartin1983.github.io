// painted-from-scratch racers on their cards: n-<id> new card, f-<id> the racer alone
const K=require("./toon.js"),fs=require("fs"),C=Object.assign({},...["ma1","ma2","ma3","ma4","ma5"].map(n=>fs.existsSync(__dirname+"/"+n+".js")?require("./"+n+".js"):{}));const w={};new Function("window",fs.readFileSync("/home/claude/site/magicalathlete/art.js","utf8"))(w);const A=w.MAA.A,O={...(C._o||{})};delete C._o;const W={};
Object.keys(C).forEach((id,i)=>{W["n-"+id]=()=>K.scene(A[id][0],A[id][1],C[id](),{sd:i*13+5,...(C[id].o||{})});W["f-"+id]=()=>K.solo(C[id]())});module.exports=W;
