import { create } from 'zustand'
import { CREW } from '../data/crew.js'
import { SEED_MISSIONS } from '../data/missions.js'
import { deriveLevel } from './xp.js'

const SAVE_KEY = 'aicc.save.v1'

function loadSave() {
  try {
    const raw = localStorage.getItem(SAVE_KEY)
    if (raw) return JSON.parse(raw)
  } catch {}
  return null
}

const saved = loadSave()

export const useStore = create((set, get) => ({
  // ----- navigation -----
  scene: { name: 'map', roomId: null }, // map | room | conference
  go: (name, roomId = null) => set({ scene: { name, roomId } }),

  // ----- backend mode (set by a /api/health probe on boot) -----
  mode: 'sim', // 'sim' | 'live'
  setMode: (mode) => set({ mode }),

  // ----- progression -----
  xp: saved?.xp ?? 7340,
  streak: saved?.streak ?? 6,
  addXp: (amount) => {
    set({ xp: get().xp + amount })
    get().persist()
  },

  // ----- missions -----
  missions: saved?.missions ?? SEED_MISSIONS.map(m => ({ ...m })),

  // ----- crew (live status) -----
  crew: CREW.map(a => ({ id: a.id, status: a.status, task: a.task, etaSec: a.etaSec })),
  setAgent: (id, patch) => set({
    crew: get().crew.map(a => (a.id === id ? { ...a, ...patch } : a)),
  }),

  // ----- conference transcript -----
  transcript: saved?.transcript ?? [
    { who: 'scout', t: '09:02', tx: '3 trends spiking — "desk setups", "AI tools", "morning routine".' },
    { who: 'analyst', t: '09:02', tx: '"AI tools" has the best retention curve. Score 7.8/10.' },
    { who: 'clipper', t: '09:03', tx: 'Reel #18 cut to that angle. Render done, in the review queue.' },
    { who: 'writer', t: '09:03', tx: "I'll draft 3 hook captions once the brief is approved." },
  ],
  speaking: null, // agent id currently "talking" in the war room
  addMessage: (msg) => { set({ transcript: [...get().transcript, msg] }); get().persist() },
  setSpeaking: (id) => set({ speaking: id }),

  // ----- persistence -----
  persist: () => {
    const { xp, streak, missions, transcript } = get()
    try { localStorage.setItem(SAVE_KEY, JSON.stringify({ xp, streak, missions, transcript })) } catch {}
  },
  reset: () => { localStorage.removeItem(SAVE_KEY); location.reload() },
}))

// ----- global game loop: ticks agent cooldowns + drips XP -----
let started = false
export function startGameLoop() {
  if (started) return
  started = true

  // probe backend so the HUD shows LIVE vs SIMULATED
  fetch('/api/health').then(r => r.json()).then(d => {
    useStore.getState().setMode(d.live ? 'live' : 'sim')
  }).catch(() => {})

  setInterval(() => {
    const s = useStore.getState()
    // count down running agents; when one finishes, award XP + recycle
    s.crew.forEach(a => {
      if (a.status === 'run' && a.etaSec > 0) {
        const eta = a.etaSec - 1
        if (eta <= 0) {
          s.setAgent(a.id, { etaSec: 0, status: 'idle', task: 'task complete ✓' })
          s.addXp(25)
        } else {
          s.setAgent(a.id, { etaSec: eta })
        }
      }
    })
  }, 1000)
}
