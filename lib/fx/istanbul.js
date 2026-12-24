/* Istanbul add-on (Dec 23, 2026): merchants hop from place to place with their stack, helpers slide out, goods, Lira and rubies fly to whoever got them, ruby callouts and rain. */
(function(){const K=window.GNFXK;if(!K)return;let pv=null,rs=null;
const st=document.createElement("style");st.textContent=`.gxmc{position:fixed;z-index:60;pointer-events:none;border-radius:50%;border:3px solid #fff;box-shadow:0 8px 12px rgba(0,0,0,.5);color:#fff;font:900 14px system-ui;display:flex;align-items:center;justify-content:center}
.gxgd{position:fixed;z-index:61;pointer-events:none;font-size:26px;line-height:1;filter:drop-shadow(0 4px 5px rgba(0,0,0,.5))}@media(min-width:900px) and (min-height:600px){#table .pl .mc{width:30px;height:30px;border-width:3px;font-size:15px;line-height:24px;box-sizing:border-box}#table .pl .as{width:14px;height:14px;border-radius:4px}#table .pl .fm{font-size:19px}#table .pl .em{font-size:40px}#table .pl .nm{font-size:15px}#table .pl .no{font-size:14px}}
@media(min-width:900px) and (max-height:599px){#table .pl{height:calc((100vh - 172px)/4)!important;aspect-ratio:auto!important}#table .pl .mc{width:21px;height:21px;font-size:11px;line-height:17px;box-sizing:border-box}#table .pl .as{width:10px;height:10px}#table .pl .fm{font-size:14px}}
.pl.gxland{animation:island .45s ease-out}@keyframes island{30%{transform:scale(1.07)}}`;document.head.appendChild(st);
const PC=["#d83a2a","#3a7ad8","#3aa856","#f2a030","#8a4ac8"],GE={F:"🟥",S:"🟩",R:"🟨",J:"🟦"};
const cell=i=>document.querySelector(`#table .pl[data-i="${i}"]`);
const mid=e=>{const r=e&&e.getBoundingClientRect();return r&&r.width?{x:r.left+r.width/2,y:r.top+r.height/2,w:r.width,r}:null};
const vis=p=>p&&p.y>-60&&p.y<innerHeight+60;
function ic(k){try{return IS.GN[k].e||GE[k]}catch(e){return GE[k]}}
function seat(g,p){const e=p===VIEW?document.getElementById("meBox"):document.querySelectorAll("#opps>*")[g.P.map((_,i)=>i).filter(i=>i!==VIEW).indexOf(p)];const m=mid(e);if(m)m.y=Math.max(20,Math.min(innerHeight-20,m.y));return m}
function hop(p,a,b,n){const path=[a];let r=a>>2,c=a&3;while(c!==(b&3)){c+=c<(b&3)?1:-1;path.push(r*4+c)}while(r!==b>>2){r+=r<b>>2?1:-1;path.push(r*4+c)}
 const pts=path.map(i=>mid(cell(i)));if(pts.some(x=>!x)||!pts.some(vis))return 0;const s=Math.max(26,Math.min(60,pts[0].w*.36)),last=pts[pts.length-1],d=document.createElement("div");d.className="gxmc";
 d.style.cssText=`left:${last.x-s/2}px;top:${last.y-s/2}px;width:${s}px;height:${s}px;background:${PC[p]};font-size:${s*.45}px`;d.textContent=n;document.body.appendChild(d);
 const kf=[];pts.forEach((q,i)=>{const T=(y,z)=>`translate(${q.x-last.x+(y?(pts[i+1].x-q.x)/2:0)}px,${q.y-last.y+(y?(pts[i+1].y-q.y)/2-y:0)}px) scale(${z})`;kf.push({transform:T(0,1)});if(i<pts.length-1)kf.push({transform:T(s*.8,1.3)})});
 const real=[...cell(b).querySelectorAll(".mc")].find(e=>e.style.background&&getComputedStyle(e).backgroundColor===getComputedStyle(d).backgroundColor);if(real)real.style.visibility="hidden";
 const ms=340*(pts.length-1),an=d.animate(kf,{duration:ms,easing:"linear"}),end=()=>{if(!d.isConnected)return;d.remove();if(real)real.style.visibility="";const t=cell(b);if(t){t.classList.remove("gxland");void t.offsetWidth;t.classList.add("gxland")}K.tn&&0};
 an.onfinish=end;setTimeout(end,ms+500);return ms}
function toss(txt,a,b,delay,i){if(!a||!b||!(vis(a)&&vis(b)))return;setTimeout(()=>{const d=document.createElement("div");d.className="gxgd";d.textContent=txt;d.style.cssText=`left:${a.x-13}px;top:${a.y-13}px`;document.body.appendChild(d);const X=b.x-a.x,Y=b.y-a.y,j=(i%3-1)*26;
 d.animate([{transform:"scale(.3)",opacity:0},{transform:`translate(${j}px,-34px) scale(1.5)`,opacity:1,offset:.3},{transform:`translate(${X}px,${Y}px) scale(.7)`,opacity:.9}],{duration:760,easing:"ease-in-out"}).onfinish=()=>d.remove();setTimeout(()=>d.remove(),1300)},delay+i*90)}
const snap=g=>g.P.map(P=>({pos:P.pos,ru:P.ru,li:P.lira,gd:Object.assign({},P.gd),st:P.stack,as:P.asst.length}));
function fx(){if(typeof G==="undefined"||!G||!G.P||!G.P[0]||!G.P[0].gd)return;const g=G,now=snap(g),seed=g.log.length,old=pv,ov=fx.ov;pv=now;fx.ov=g.ph==="over";
 const fresh=rs==null||seed<rs;rs=seed;if(fresh||!old||old.length!==now.length)return;if(!K.on())return;
 now.forEach((n,p)=>{const o=old[p];let w=0;if(o.pos!==n.pos)w=hop(p,o.pos,n.pos,o.st)||0;
  const a=mid(cell(n.pos)),b=seat(g,p);let i=0;
  if(n.li>o.li)for(let k=0;k<Math.min(4,n.li-o.li);k++)toss("🪙",a,b,w,i++);
  if(n.li<o.li)for(let k=0;k<Math.min(3,o.li-n.li);k++)toss("🪙",b,a,w,i++);
  ["F","S","R","J"].forEach(c=>{const x=n.gd[c]-o.gd[c];for(let k=0;k<Math.min(3,Math.abs(x));k++)x>0?toss(ic(c),a,b,w,i++):toss(ic(c),b,a,w,i++)});
  if(n.ru>o.ru){toss("🔴",a,b,w,i++);K.call(`🔴 Ruby!<small>${esc(g.P[p].name)} now has ${n.ru}</small>`,"#ff5a6e",w+250,"#table");K.sting("good")}});
 if(fx.ov&&!ov)setTimeout(()=>K.rain(i=>`<span style="font-size:34px">${["🔴","🪙","🕌"][i%3]}</span>`,32),700)}
K.hook(fx)})();
