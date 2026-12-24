/* Holiday touches (Dec 23, 2026): gentle snow over the page, a string of lights along the top of the table,
   and a 🎄 corner switch to turn it off. On by default until Jan 2, 2027; remembered in localStorage gn_holiday ("1"/"0").
   Loaded by the gntable tag. Off with reduced motion. Nothing here changes the game. */
(function(){if(window.__gnhol)return;window.__gnhol=1;
 const d=document,now=new Date(),inSeason=(now.getMonth()===11&&now.getDate()>=1)||(now.getMonth()===0&&now.getDate()<=2);
 const get=()=>{try{return localStorage.getItem("gn_holiday")}catch(e){return null}},set=v=>{try{localStorage.setItem("gn_holiday",v)}catch(e){}};
 const rm=matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
 if(!inSeason)return;
 const css=`#gnhSnow{position:fixed;inset:0;pointer-events:none;z-index:40}
 #gnhSnow i{position:absolute;top:-12px;border-radius:50%;background:#fff;opacity:.8;filter:blur(.4px);animation:gnhfall linear infinite}
 @keyframes gnhfall{to{transform:translate(var(--dx),110vh)}}
 html.gnhol .felt{--lights:1}
 .gnhLights{position:absolute;left:3%;right:3%;top:-20px;height:30px;pointer-events:none;z-index:5;display:flex;justify-content:space-between;align-items:flex-start}
 .gnhLights:before{content:"";position:absolute;left:0;right:0;top:4px;height:14px;border-bottom:2px solid rgba(30,60,30,.9);border-radius:0 0 50% 50%/0 0 100% 100%}
 .gnhLights b{position:relative;top:8px;width:9px;height:14px;border-radius:50% 50% 45% 45%;box-shadow:0 0 10px 2px currentColor;background:currentColor;animation:gnhtw 1.6s ease-in-out infinite alternate}
 .gnhLights b:nth-child(4n+1){color:#ff4d4d}.gnhLights b:nth-child(4n+2){color:#ffd23f;animation-delay:.4s}.gnhLights b:nth-child(4n+3){color:#4dff88;animation-delay:.8s}.gnhLights b:nth-child(4n){color:#5ab8ff;animation-delay:1.2s}
 .gnhLights b:nth-child(odd){top:14px}
 @keyframes gnhtw{from{opacity:.55;filter:brightness(.8)}to{opacity:1;filter:brightness(1.3)}}
 #gnhBtn{position:fixed;right:10px;bottom:calc(10px + env(safe-area-inset-bottom));z-index:9996;width:34px;height:34px;border-radius:50%;border:1px solid rgba(255,255,255,.25);background:rgba(0,0,0,.45);font-size:17px;cursor:pointer;opacity:.55;padding:0}
 #gnhBtn:hover{opacity:1}html:not(.gnhol) #gnhBtn{filter:grayscale(1)}`;
 const st=d.createElement("style");st.textContent=css;d.head.appendChild(st);
 let snow=null;
 function lights(){d.querySelectorAll(".felt").forEach(f=>{if(f.parentElement&&f.parentElement.closest(".felt"))return;if(f.querySelector(":scope>.gnhLights"))return;const L=d.createElement("div");L.className="gnhLights";L.innerHTML="<b></b>".repeat(14);f.appendChild(L)})}
 function apply(){const on=get()!=="0";d.documentElement.classList.toggle("gnhol",on);
  if(on&&!rm&&!snow){snow=d.createElement("div");snow.id="gnhSnow";let h="";for(let i=0;i<34;i++){const s=2+Math.random()*4;h+=`<i style="left:${Math.random()*100}%;width:${s}px;height:${s}px;--dx:${(Math.random()-.5)*120}px;animation-duration:${8+Math.random()*10}s;animation-delay:-${Math.random()*18}s"></i>`}snow.innerHTML=h;d.body.appendChild(snow)}
  if(!on&&snow){snow.remove();snow=null}
  if(on)lights();else d.querySelectorAll(".gnhLights").forEach(e=>e.remove())}
 function boot(){const b=d.createElement("button");b.id="gnhBtn";b.type="button";b.title="Holiday touches on/off";b.textContent="🎄";b.onclick=()=>{set(get()==="0"?"1":"0");apply()};d.body.appendChild(b);apply();
  new MutationObserver(()=>{if(get()!=="0")lights()}).observe(d.body,{childList:true,subtree:true})}
 if(d.readyState==="loading")d.addEventListener("DOMContentLoaded",boot);else boot()})();
