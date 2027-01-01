// wide canvases from the same kit
const P=require("./bld.js");let N=0;
const wide=(w,h,s,seed=7)=>P.wrap(s,seed).replace('viewBox="0 0 300 340"',`viewBox="0 0 ${w} ${h}"`).replace(/<rect width="300" height="340" (filter="url\(#wash\)|fill="url\(#vig\)|filter="url\(#pap\))/g,`<rect width="${w}" height="${h}" $1`);
const sky=(w,h,...c)=>P.sky(...c).replace('width="300" height="340"',`width="${w}" height="${h}"`);
const stars=(w,n,h,sd)=>P.T(`scale(${w/300})`,P.stars(n,h*300/w,sd).replace(/$/,""));
module.exports={...P,wide,sky,stars};
