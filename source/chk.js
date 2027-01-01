const f=process.argv[2],L=require("fs").readFileSync(f,"utf8").split("\n");const vm=require("vm");
L.forEach((l,i)=>{if(!/^(C|X|Z|D|D_)\(/.test(l))return;try{new vm.Script(l)}catch(e){let ok=0;
 // try dropping or adding one paren anywhere near the end
 for(let p=l.length-1;p>10&&!ok;p--)if(l[p]==")"){const t=l.slice(0,p)+l.slice(p+1);try{new vm.Script(t);ok=1;L[i]=t}catch(e){}}
 for(let p=l.length-1;p>10&&!ok;p--){const t=l.slice(0,p)+")"+l.slice(p);try{new vm.Script(t);ok=1;L[i]=t}catch(e){}}
 console.log(i+1,l.slice(0,24),e.message,ok?"fixed":"BAD")}});
require("fs").writeFileSync(f,L.join("\n"));
