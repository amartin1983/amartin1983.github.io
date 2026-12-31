"use strict";
/* Game Night alerts (amartin1983.github.io). See core.js for the rules.
   Nothing here can be called from the outside: it only reacts to the database, plus one timer.
   alerts/* in the database has no rule, so no player's page can read or write it. The sending keys are made on the first run and never leave it. */
const { onValueWritten, onValueCreated } = require("firebase-functions/v2/database");
const { onSchedule } = require("firebase-functions/v2/scheduler");
const { setGlobalOptions, logger } = require("firebase-functions/v2");
const admin = require("firebase-admin"), wp = require("web-push"), crypto = require("crypto"), C = require("./core");
admin.initializeApp();
setGlobalOptions({ region: "us-central1", maxInstances: 5, memory: "256MiB", timeoutSeconds: 60 });
const R = p => admin.database().ref(p);
const db = { get: async p => (await R(p).once("value")).val(), set: (p, v) => R(p).set(v), tx: (p, f) => R(p).transaction(f) };
let K = null;
const push = {
  keys: async () => { if (K) return K; const r = await R("alerts/keys").transaction(v => v || wp.generateVAPIDKeys()); return K = r.snapshot.val() },
  send: (sub, k, text) => wp.sendNotification(sub, text, { TTL: 12 * 3600, urgency: "high", vapidDetails: { subject: "https://amartin1983.github.io/", publicKey: k.publicKey, privateKey: k.privateKey } })
};
const E = { db, push, auth: { token: uid => admin.auth().createCustomToken(uid) }, now: () => Date.now(), rand: n => crypto.randomInt(n), log: (...a) => logger.warn(...a) };
const inst = "nb-game-night-default-rtdb";
exports.turnalert = onValueWritten({ ref: "/online/gnmine/g/{key}", instance: inst }, async e => { if (!e.data.after.exists()) return; const r = await C.onNote(E, e.params.key, e.data.before.val(), e.data.after.val()); if (r.length) logger.info("turn", e.params.key, r.map(x => x[1])) });
exports.playerask = onValueCreated({ ref: "/people/{uid}/priv/ask/{id}", instance: inst }, async e => { try { await C.onAsk(E, e.params.uid, e.params.id, e.data.val()) } catch (x) { logger.error("ask", x); await R("people/" + e.params.uid + "/priv/ans/" + e.params.id).set({ err: "Something went wrong. Try again.", at: Date.now() }) } });
exports.morning = onSchedule({ schedule: "every 30 minutes", timeZone: "America/Los_Angeles" }, async () => { const r = await C.morning(E); if (r.length) logger.info("morning", r.length) });
