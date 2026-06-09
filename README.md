# 🕹️ AI COMMAND CENTER — Pixel HQ

A gamified, terminal/CRT-styled command center for your AI ops. Navigate a pixel
HQ where each agent has their own room, gather everyone in the conference room for
a standup, earn XP, and track missions.

![mockup](mockup-world.html)

## Features
- **Navigable map** — click into each agent's themed room, or the conference room.
- **Pixel agents** — CLIPPER, SCOUT, ANALYST, WRITER, each a generated 16-bit sprite.
- **Conference room** — a holo-table standup with live speech bubbles + transcript.
- **Mission HUD + XP** — levels, ranks, streaks; progress persists to localStorage.
- **Real or simulated crew** — agents reply with scripted dialogue out of the box,
  or with **real Claude** once you add an API key.

## Run it
```bash
npm install
npm run dev
```
- Frontend: http://localhost:5173
- Backend:  http://localhost:8787  (holds your API key, proxied via `/api`)

`npm run dev` starts both together.

## Go LIVE (real Claude agents)
The crew runs in **SIMULATED** mode until you add a key — no key ever touches the browser.
```bash
cp .env.example .env
# edit .env and set ANTHROPIC_API_KEY=sk-ant-...
```
Restart `npm run dev`. The top bar will flip from `◐ SIMULATED` to `● LIVE CREW`.

## Project layout
```
server/        backend: holds the key, agent personas, /chat + /standup
src/
  scenes/      MapScene, RoomScene, ConferenceScene
  engine/      Sprite (crisp pixel renderer)
  state/       zustand store, XP curve, persistence
  data/        crew roster, missions
  components/  TopBar, XPBar
public/sprites/ generated pixel-art agent sprites
```

## Add a 5th agent
Add an entry to `src/data/crew.js` **and** `server/agents/personas.js`, drop a sprite
in `public/sprites/`, and they appear on the map automatically.
