"use strict";
/* Game Night alerts: the rules, kept apart from Firebase so they can be tested.
   db: {get(path), set(path, v), update(path, o), tx(path, fn)}   push: {keys(), send(sub, keys, text)}   auth: {token(uid)}   now(): ms */
const TITLES = require("./titles.json"); /* names come from this list, never from a player's page */
const DAY = 864e5, HERE_MS = 150e3, CODE_MS = 15 * 60e3, MAX_DEV = 6;
const ok = { uid: /^[A-Za-z0-9:_-]{6,128}$/, path: /^[a-z0-9-]{2,30}$/, gid: /^[A-Z0-9]{4,8}$/ };
const arr = v => Array.isArray(v) ? v : v && typeof v === "object" ? Object.keys(v).sort((a, b) => a - b).map(k => v[k]) : [];
/* only real push services: the address comes from a player's browser, so never call anything else */
const PUSH_HOST = /^(fcm\.googleapis\.com|updates\.push\.services\.mozilla\.com|web\.push\.apple\.com|[a-z0-9-]+\.push\.apple\.com|[a-z0-9.-]+\.notify\.windows\.com)$/;
function goodSub(s) {
  try { const u = new URL(s.endpoint); return u.protocol === "https:" && !u.port && PUSH_HOST.test(u.hostname) && typeof s.keys.p256dh === "string" && typeof s.keys.auth === "string" && s.endpoint.length < 1200 } catch (e) { return false }
}
function hourIn(tz, now) { try { return +new Intl.DateTimeFormat("en-US", { hour: "numeric", hourCycle: "h23", timeZone: tz }).format(new Date(now)) } catch (e) { return +new Intl.DateTimeFormat("en-US", { hour: "numeric", hourCycle: "h23", timeZone: "America/Los_Angeles" }).format(new Date(now)) } }
/* quiet hours: 10 pm to 8 am unless they turned them off */
function quiet(pref, now) { pref = pref || {}; if (pref.quiet === false) return false; const h = hourIn(pref.tz || "America/Los_Angeles", now), a = 22, b = 8; return h >= a || h < b }
const url = n => "/" + n.path + "/?g=" + n.gid + (n.duo ? "&j=1" : "");
const noteOK = n => !!n && ok.path.test(n.path || "") && Object.hasOwn(TITLES, n.path) && ok.gid.test(n.gid || "");
/* people whose turn has just started */
function newTurns(before, after) {
  if (!noteOK(after) || after.over || after.open) return [];
  const u = arr(after.u), b = arr(after.b), was = new Set();
  if (before && !before.open && !before.over && before.gid === after.gid) { const bu = arr(before.u); arr(before.w).forEach(i => was.add(bu[i])) }
  return [...new Set(arr(after.w).map(i => b[i] ? "" : u[i]))].filter(x => ok.uid.test(x || "") && !was.has(x));
}
async function devices(db, uid) { const D = await db.get("people/" + uid + "/priv/push/dev") || {}; return Object.keys(D).slice(0, MAX_DEV).map(k => ({ k, s: D[k] })).filter(x => goodSub(x.s)) }
async function sendTo(E, uid, msg) {
  const L = await devices(E.db, uid); if (!L.length) return 0; const keys = await E.push.keys(); let n = 0;
  await Promise.all(L.map(async d => {
    try { await E.push.send({ endpoint: d.s.endpoint, keys: { p256dh: d.s.keys.p256dh, auth: d.s.keys.auth } }, keys, JSON.stringify(msg)); n++ }
    catch (e) { const c = e && e.statusCode; if (c === 404 || c === 410) await E.db.set("people/" + uid + "/priv/push/dev/" + d.k, null); else E.log && E.log("push failed", c || String(e)) }
  }));
  return n;
}
async function waiting(E, uid) {
  const K = Object.keys(await E.db.get("online/gnmine/u/" + uid) || {}).slice(0, 60);
  const N = await Promise.all(K.map(k => E.db.get("online/gnmine/g/" + k)));
  return N.filter(n => noteOK(n) && !n.over && !n.open && arr(n.w).some(i => arr(n.u)[i] === uid));
}
const turnMsg = (n, count) => { const t = TITLES[n.path]; return { title: "Your turn in " + t, body: count > 1 ? count + " games are waiting on you." : "Tap to play.", url: url(n), tag: "gn-" + n.path + "-" + n.gid, n: count } };
/* a game's note changed */
async function onNote(E, key, before, after) {
  const U = newTurns(before, after), out = [];
  for (const uid of U) {
    const now = E.now(), P = await E.db.get("people/" + uid + "/priv/push"); if (!P || !P.dev || P.off) { out.push([uid, "no alerts"]); continue }
    const on = await E.db.get("online/gnmine/on/" + uid); if (on && now - on < HERE_MS) { out.push([uid, "here"]); continue }
    if (quiet(P.pref, now)) { await E.db.set("alerts/held/" + uid, now); out.push([uid, "quiet"]); continue }
    /* at most one alert per game each minute, and 40 a day for each person */
    let go = false; const day = Math.floor(now / DAY);
    await E.db.tx("alerts/sent/" + uid, c => { c = c || {}; const last = c.g && c.g[key] || 0; go = now - last > 60e3 && !(c.day === day && c.n >= 40); if (!go) return c; const g = {}; Object.keys(c.g || {}).forEach(k => { if (now - c.g[k] < DAY) g[k] = c.g[k] }); g[key] = now; return { day, n: (c.day === day ? c.n : 0) + 1, g } });
    if (!go) { out.push([uid, "too soon"]); continue }
    const W = await waiting(E, uid); out.push([uid, await sendTo(E, uid, turnMsg(after, Math.max(1, W.length)))]);
  }
  return out;
}
/* every half hour: people whose quiet hours are over get one alert for everything that came in overnight */
async function morning(E) {
  const H = await E.db.get("alerts/held") || {}, out = [];
  for (const uid of Object.keys(H)) {
    const P = await E.db.get("people/" + uid + "/priv/push"), now = E.now(); if (P && !P.off && quiet(P.pref, now)) continue;
    await E.db.set("alerts/held/" + uid, null); if (!P || !P.dev || P.off) continue;
    const on = await E.db.get("online/gnmine/on/" + uid); if (on && now - on < HERE_MS) continue;
    const W = await waiting(E, uid); if (!W.length) continue;
    out.push([uid, await sendTo(E, uid, W.length === 1 ? turnMsg(W[0], 1) : { title: "Good morning! " + W.length + " games are waiting on you", body: W.slice(0, 3).map(n => TITLES[n.path]).join(", ") + (W.length > 3 ? " and more" : ""), url: "/mygames/", tag: "gn-morning", n: W.length })]);
  }
  return out;
}
/* a player's own page asked for something: people/<uid>/priv/ask/<id>  ->  people/<uid>/priv/ans/<id> */
const AL = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
async function onAsk(E, uid, id, q) {
  if (!q || !ok.uid.test(uid)) return null; const now = E.now(); let r;
  if (q.k === "key") r = { key: (await E.push.keys()).publicKey };
  else if (q.k === "test") { const c = await E.db.get("alerts/test/" + uid) || 0; if (now - c < 15e3) r = { err: "Wait a few seconds, then try again." }; else { await E.db.set("alerts/test/" + uid, now); r = { sent: await sendTo(E, uid, { title: "Alerts are on", body: "This is how you'll know it's your turn.", url: "/mygames/", tag: "gn-test", n: 0 }) } } }
  else if (q.k === "code") { let c = ""; for (let i = 0; i < 8; i++) c += AL[E.rand(AL.length)]; await E.db.set("alerts/pair/" + c, { uid, t: now }); r = { code: c, t: now + CODE_MS } }
  else if (q.k === "use") {
    /* ten tries an hour, and a code works once */
    let tries = 0; await E.db.tx("alerts/try/" + uid, c => { c = c && now - c.t < 36e5 ? c : { t: now, n: 0 }; c.n++; tries = c.n; return c });
    const c = String(q.code || "").toUpperCase().replace(/[^A-Z0-9]/g, ""); let hit = null;
    if (tries > 10) r = { err: "Too many tries. Wait an hour." };
    else if (c.length !== 8) r = { err: "The code has 8 letters and numbers." };
    else { await E.db.tx("alerts/pair/" + c, v => { hit = v && now - v.t < CODE_MS ? v : null; return null }); r = hit ? { token: await E.auth.token(hit.uid) } : { err: "That code didn't work. Get a new one and try again." } }
  } else return null;
  await E.db.set("people/" + uid + "/priv/ans/" + id, Object.assign({ at: now }, r)); await E.db.set("people/" + uid + "/priv/ask/" + id, null); return r;
}
module.exports = { newTurns, quiet, hourIn, goodSub, onNote, morning, onAsk, turnMsg, CODE_MS };
