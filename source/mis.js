const W=require("./"+process.argv[2]+".js");for(const k in W)try{const s=W[k]();if(/NaN|undefined/.test(s))console.log("NaN",k)}catch(e){console.log(k,e.message)}
const w={};require("vm").runInNewContext(require("fs").readFileSync("../site/deception/cards.js","utf8"),{window:w});
const m=(a,p)=>a.map(x=>x.replace("*","")).filter(x=>!W[p+x]);console.log(Object.keys(W).length,"missing c",m(w.DC_CLUES,"c").join(),"| m",m(w.DC_MEANS.classic,"m").join(),"| f",m(w.DC_MEANS.family,"f").join());
