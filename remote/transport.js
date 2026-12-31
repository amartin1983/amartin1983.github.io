/* Game Night connection layer.
   GNT.load(peerjsUrl) makes window.Peer either PeerJS ("peer", the classic mode) or a Firebase
   Realtime Database stand-in with the same small API ("fb"). Mode: ?net=fb|peer (saved), else saved, else "fb".
   Firebase layout: rooms/<K>/host = TV uid, pub/alive, in/<uid>/<cid>/{meta,m/*}, to/<uid>/<cid>/m/*
   K = one letter for the page kind (R game, T /tv, W werewolf cast) + the 4-letter code. */
(function(){
if(window.GNT)return;
const CFG={apiKey:"AIzaSyDnpQSau4WYf-v8MO2MwZxY0MtEkaqe0-s",authDomain:"nb-game-night.firebaseapp.com",databaseURL:"https://nb-game-night-default-rtdb.firebaseio.com",
  projectId:"nb-game-night",storageBucket:"nb-game-night.firebasestorage.app",messagingSenderId:"945812072823",appId:"1:945812072823:web:cbd8adb267291cbc9a9972"};
const FBV="10.12.2",FBJS=["app","auth","database"].map(x=>`https://www.gstatic.com/firebasejs/${FBV}/firebase-${x}-compat.js`);
const qs=new URLSearchParams(location.search);
const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}},put=k=>v=>{try{localStorage.setItem(k,v)}catch(e){}};
let mode=qs.get("net")==="fb"||qs.get("net")==="peer"?qs.get("net"):(get("gn_net")||"fb")/* the internet route first: quicker to join and works on any Wi-Fi */;
if(qs.get("net")===mode)put("gn_net")(mode);
const loaded={};
function loadS(src){return loaded[src]||(loaded[src]=new Promise((res,rej)=>{const s=document.createElement("script");s.src=src;s.onload=res;s.onerror=()=>{delete loaded[src];rej(new Error("load "+src))};document.head.appendChild(s)}))}

/* ---------- tiny emitter ---------- */
class Em{constructor(){this._h={}}on(e,f){(this._h[e]=this._h[e]||[]).push(f);return this}off(e,f){this._h[e]=(this._h[e]||[]).filter(x=>x!==f)}emit(e,...a){for(const f of (this._h[e]||[]).slice()){try{f(...a)}catch(x){console.error(x)}}}}

/* ---------- Firebase ---------- */
let fbP=null;
function fb(){if(!fbP)fbP=(async()=>{const mock=qs.get("fbmock");
    /* another part of the page may already be loading the same files */for(let w=0;w<80&&!(window.firebase&&window.firebase.auth&&window.firebase.database)&&document.querySelector('script[src*="firebasejs"],script[src*="__fb"]');w++)await new Promise(r=>setTimeout(r,100));
    if(window.firebase&&window.firebase.auth&&window.firebase.database);else if(mock)await loadS(mock);else for(const s of FBJS)await loadS(s);
    const fz=window.firebase;if(!fz.apps.length)fz.initializeApp(CFG);
    const auth=fz.auth();await new Promise(r=>{try{const u=auth.onAuthStateChanged(()=>{u();r()})}catch(e){r()}});if(!auth.currentUser)await auth.signInAnonymously();
    const uid=auth.currentUser.uid;return{db:fz.database(),uid}})().catch(e=>{fbP=null;throw e});return fbP}
const roomKey=id=>{const m=/^(gnr|gntv|gnwc)-([a-z]{4})$/i.exec(id||"");return m?{gnr:"R",gntv:"T",gnwc:"W"}[m[1].toLowerCase()]+m[2].toUpperCase():null};
let pushN=0;const newKey=()=>Date.now().toString(36).padStart(9,"0")+(pushN++%1296).toString(36).padStart(2,"0")+Math.random().toString(36).slice(2,8);
const KEEP=25,GRACE=8000;

class FConn extends Em{
  constructor(peer,uid,cid,host,meta){super();this.P=peer;this.uid=uid;this.cid=cid;this.host=host;this.metadata=meta||{};this.peer=cid;this.open=false;this.sent=[];this.closed=false;this.label="fb";this.reliable=true}
  outRef(){return this.P.room.child(this.host?"to":"in").child(this.uid).child(this.cid)}
  inRef(){return this.P.room.child(this.host?"in":"to").child(this.uid).child(this.cid)}
  send(d){if(!this.open||this.closed)return;let j;try{j=JSON.stringify(d)}catch(e){return}const k=newKey();this.outRef().child("m").child(k).set(j).catch(()=>{});
    this.sent.push(k);while(this.sent.length>KEEP){const o=this.sent.shift();this.outRef().child("m").child(o).remove().catch(()=>{})}}
  _listen(){const mr=this.inRef().child("m");this._seen=new Set();
    this._onMsg=s=>{if(this.closed||this._seen.has(s.key))return;this._seen.add(s.key);let d=null;try{d=JSON.parse(s.val())}catch(e){return}if(d&&d.__gnbye){this._shut(false);return}this.emit("data",d)};
    mr.on("child_added",this._onMsg);this._mr=mr}
  _shut(local){if(this.closed)return;this.closed=true;this.open=false;try{this._mr&&this._mr.off("child_added",this._onMsg)}catch(e){}
    if(local){this.outRef().remove().catch(()=>{});if(!this.host)try{this.outRef().onDisconnect().cancel()}catch(e){}}
    delete this.P.conns[this.cid];this.emit("close")}
  close(){if(this.closed)return;if(this.host){this.P.room.child("to").child(this.uid).child(this.cid).remove().catch(()=>{});this._shut(true);return}
    const out=this.outRef();if(this.open)out.child("m").child(newKey()).set(JSON.stringify({__gnbye:1})).catch(()=>{});
    this._shut(false);try{out.onDisconnect().cancel()}catch(e){}setTimeout(()=>out.remove().catch(()=>{}),1500)}
}
class FPeer extends Em{
  constructor(id){super();this.id=null;this.destroyed=false;this.disconnected=false;this.conns={};this._offs=[];this._wantId=typeof id==="string"?id:null;
    fb().then(F=>this._init(F),e=>this.emit("error",{type:"network",message:String(e)}))}
  async _init(F){if(this.destroyed)return;this.F=F;this.uid=F.uid;const db=F.db;
    const info=db.ref(".info/connected"),onInfo=s=>{const on=!!s.val();if(!on){this.disconnected=true;return}if(this.disconnected){this.disconnected=false;this._resume()}};
    info.on("value",onInfo);this._offs.push(()=>info.off("value",onInfo));
    if(!this._wantId){this.id=this.uid;this.emit("open",this.id);return}
    const k=roomKey(this._wantId);if(!k){this.emit("error",{type:"invalid-id"});return}
    this.room=db.ref("rooms/"+k);
    try{const h=await this.room.child("host").once("value");const v=h.val();if(v&&v!==this.uid){this.emit("error",{type:"unavailable-id"});return}
      if(!v)await this.room.child("host").set(this.uid);
      await Promise.all([this.room.child("in").remove(),this.room.child("to").remove()]);
      await this._alive()}catch(e){this.emit("error",{type:"unavailable-id",message:String(e)});return}
    if(this.destroyed)return;this.id=this._wantId;this.emit("open",this.id);
    const inR=this.room.child("in"),users={};
    const onUser=u=>{const uid=u.key;if(users[uid])return;const ur=inR.child(uid);
      const add=c=>{const cid=c.key,old=this.conns[cid];if(old){clearTimeout(old._dying);old._dying=null;return}let meta={};try{meta=JSON.parse((c.val()||{}).meta||"{}")}catch(e){}
        const cn=new FConn(this,uid,cid,true,meta);this.conns[cid]=cn;cn._listen();this.emit("connection",cn);setTimeout(()=>{if(cn.closed)return;cn.open=true;cn.emit("open")},0)};
      const rem=c=>{const cn=this.conns[c.key];if(!cn||cn._dying)return;cn._dying=setTimeout(()=>cn._shut(false),GRACE)};
      ur.on("child_added",add);ur.on("child_removed",rem);users[uid]=()=>{ur.off("child_added",add);ur.off("child_removed",rem)}};
    inR.on("child_added",onUser);this._offs.push(()=>{inR.off("child_added",onUser);for(const k in users)users[k]()})}
  async _alive(){const a=this.room.child("pub").child("alive");await a.set(Date.now());try{a.onDisconnect().remove()}catch(e){}}
  _resume(){if(this.destroyed)return;if(this.room&&this.id&&this.id===this._wantId)/* only the TV says a room is open; a phone doing it made it join an empty room */this._alive().catch(()=>{});for(const c of Object.values(this.conns))if(!c.host&&c._rewrite)c._rewrite()}
  connect(hostId,opt){const k=roomKey(hostId),cid=newKey(),cn=new FConn(this,this.uid,cid,false,opt&&opt.metadata);this.conns[cid]=cn;
    (async()=>{if(!k||!this.F){this.emit("error",{type:"peer-unavailable"});return}
      this.room=this.F.db.ref("rooms/"+k);
      let alive=null;try{alive=(await this.room.child("pub/alive").once("value")).val()}catch(e){}
      if(!alive){delete this.conns[cid];this.emit("error",{type:"peer-unavailable"});return}
      const me=this.room.child("in").child(this.uid).child(cid);
      cn._rewrite=()=>{me.child("meta").set(JSON.stringify(cn.metadata||{})).catch(()=>{});try{me.onDisconnect().remove()}catch(e){}};
      try{await me.child("meta").set(JSON.stringify(cn.metadata||{}));me.onDisconnect().remove()}catch(e){delete this.conns[cid];this.emit("error",{type:"peer-unavailable"});return}
      cn._listen();
      const ar=this.room.child("pub/alive");let gone=null;
      const onAlive=s=>{if(s.val()){clearTimeout(gone);gone=null;return}if(!gone&&cn.open)gone=setTimeout(()=>cn._shut(true),GRACE)};
      ar.on("value",onAlive);const tr=this.room.child("to").child(this.uid);const onGone=s=>{if(s.key===cid)cn._shut(true)};tr.on("child_removed",onGone);
      cn.on("close",()=>{ar.off("value",onAlive);tr.off("child_removed",onGone);clearTimeout(gone)});
      cn.open=true;cn.emit("open")})();
    return cn}
  reconnect(){}
  disconnect(){}
  destroy(){if(this.destroyed)return;this.destroyed=true;for(const c of Object.values(this.conns))c._shut(true);this._offs.forEach(f=>{try{f()}catch(e){}});
    if(this.room&&this.id&&this.id===this._wantId){this.room.child("pub/alive").remove().catch(()=>{});try{this.room.child("pub/alive").onDisconnect().cancel()}catch(e){}}this.emit("close")}
}

/* ---------- the TV answers on both routes at once (Dec 30, 2026) ----------
   Classic goes straight from phone to TV and some Wi-Fi blocks it; Firebase goes over the internet.
   Each route retries by itself, so trouble on one never drops the phones on the other. */
class BPeer extends Em{
  constructor(id,opt){super();this.destroyed=false;this._id=id;this._opt=opt;this._up={};this._bad={};this._r={};this._n={};this.id=id;this._opened=false;
    if(PeerJS)this._go("peer");else this._bad.peer="network";this._go("fb")}
  _go(k){if(this.destroyed)return;let p;try{p=k==="fb"?new FPeer(this._id):new PeerJS(this._id,this._opt)}catch(e){this._fail(k,"network");return}
    this._r[k]=p;const live=()=>this._r[k]===p&&!this.destroyed;
    p.on("open",()=>{if(!live())return;this._up[k]=1;this._bad[k]="";this._n[k]=0;if(!this._opened){this._opened=true;this.emit("open",this._id)}});
    p.on("connection",c=>{if(live())this.emit("connection",c)});
    p.on("disconnected",()=>{if(live()&&k==="peer")setTimeout(()=>{try{live()&&!p.destroyed&&p.reconnect()}catch(e){}},800)});
    p.on("error",e=>{const t=e&&e.type;if(!live()||t==="peer-unavailable"||t==="webrtc")return;if(this._up[k]&&!p.destroyed)return;this._fail(k,t||"network")})}
  _fail(k,t){this._bad[k]=t;this._up[k]=0;const o=this._r[k];this._r[k]=null;try{o&&o.destroy()}catch(e){}
    this._n[k]=(this._n[k]||0)+1;const other=k==="fb"?"peer":"fb";
    if(!this._opened&&this._bad[other]&&this._n[k]>2){this.emit("error",{type:t==="unavailable-id"||this._bad[other]==="unavailable-id"?"unavailable-id":t});if(this.destroyed)return}
    setTimeout(()=>{if(!this.destroyed&&!this._r[k])this._go(k)},Math.min(20000,1500*this._n[k]))}
  reconnect(){}
  disconnect(){}
  destroy(){if(this.destroyed)return;this.destroyed=true;for(const k in this._r)try{this._r[k]&&this._r[k].destroy()}catch(e){}this.emit("close")}
}

/* ---------- public ---------- */
let PeerJS=null;
const GNT={
  get mode(){return mode},
  fb:()=>fb(),
  setMode(m){mode=m==="fb"?"fb":"peer";put("gn_net")(mode)},
  flip(){GNT.setMode(mode==="fb"?"peer":"fb");return mode},
  qs(){return mode==="peer"?"&net=peer":""},
  async load(peerjsUrl){
    if(mode==="fb"){await fb();window.Peer=FPeer;return}
    if(!PeerJS){if(window.Peer&&window.Peer!==FPeer)PeerJS=window.Peer;else{if(window.Peer===FPeer)window.Peer=undefined;await loadS(peerjsUrl);PeerJS=window.Peer}}
    window.Peer=PeerJS},
  /* for the screen that others join: open both routes */
  async loadHost(peerjsUrl){if(!PeerJS){if(window.Peer&&window.Peer!==FPeer&&window.Peer!==BPeer)PeerJS=window.Peer;else{window.Peer=undefined;try{await loadS(peerjsUrl);PeerJS=window.Peer}catch(e){PeerJS=null}}}window.Peer=BPeer},
  FPeer,BPeer
};
window.GNT=GNT;
})();
