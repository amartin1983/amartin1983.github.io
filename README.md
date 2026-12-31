# Game Night alerts (the sending side)

"It's your turn" alerts for https://amartin1983.github.io. Runs as three Firebase functions in the project nb-game-night (us-central1).

- `turnalert`: a game's note at online/gnmine/g/KEY changed. If someone's turn just started, they turned alerts on, and they aren't already on the site, they get one alert.
- `playerask`: a player's own page asked for something at people/UID/priv/ask/ID (the public key, a test alert, a pairing code, or using one). The answer goes to people/UID/priv/ans/ID.
- `morning`: every 30 minutes. Alerts held during quiet hours (10 pm to 8 am where the player is) go out as one.

`functions/core.js` has the rules, `functions/index.js` connects them to Firebase, `test.js` checks the rules (`node test.js`).
There are no passwords or keys in here. The sending keys are made on the first run and kept at `alerts/keys` in the database, which has no access rule, so no web page can read it.

Limits: one alert per game per minute, 40 a day per person, 6 devices per person, 5 copies of each function at most.

Install: `cd functions && npm install && cd .. && npx firebase-tools@16 deploy --only functions --project nb-game-night`
The website side is `lib/gnalert.js`, `sw.js` and `mygames/` on the main branch.
