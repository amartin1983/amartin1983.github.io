/* TV fit (Dec 23, 2026): Angel's TV most likely lays pages out at 960×540. In the TV view of the board games,
   shrink the board (#table) so it and the turn bar under it fit the screen height. Nothing changes on phones,
   on computers, or when the board already fits. Turn off with localStorage gn_tvfit = "0". */
(function(){if(window.__gntvfit)return;window.__gntvfit=1;
 let off=false;try{off=localStorage.getItem("gn_tvfit")==="0"}catch(e){}if(off)return;
 let pend=0;
 function fit(){pend=0;try{if(typeof VIEW==="undefined"||VIEW>=0)return}catch(e){return}
  const grid=document.querySelector(".gridtv");if(!grid)return;const t=document.getElementById("table");if(!t||!grid.contains(t))return;
  /* measure the board at full size (reset and re-apply in the same frame, so nothing flickers) */
  t.style.zoom="";t.style.width="";t.style.marginLeft="";t.style.marginRight="";
  const r=t.getBoundingClientRect();if(!r.height)return;const col=t.parentElement;let below=0;
  for(const c of col.children){if(c===t)continue;const cr=c.getBoundingClientRect();if(cr.top>=r.bottom-2&&cr.height)below+=cr.height+8}
  const avail=innerHeight-r.top-below-8;if(r.height<=avail+2)return;
  /* scale the whole board evenly: keep its layout width, then zoom (so nothing re-wraps) */
  const z=Math.max(.5,avail/r.height);t.style.width=Math.round(r.width)+"px";t.style.zoom=z.toFixed(3);t.style.marginLeft=t.style.marginRight="auto"}
 function soon(){if(!pend){pend=1;requestAnimationFrame(()=>requestAnimationFrame(fit))}}
 const o=window.render;if(typeof o==="function")window.render=function(){const x=o.apply(this,arguments);soon();return x};
 addEventListener("resize",soon);setInterval(soon,2000);soon();
})();
