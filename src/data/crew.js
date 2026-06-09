// The agent roster. Each agent owns a themed room, a pixel sprite, a color,
// a persona (used by the backend for real LLM dialogue), and live status.
export const CREW = [
  {
    id: 'clipper',
    name: 'CLIPPER-01',
    role: 'Video Editor',
    color: '#2ec27e',
    accent: '#38e8ff',
    sprite: '/sprites/clipper.png',
    room: { title: 'EDIT BAY', glow: 'rgba(57,255,20,.06)', props: [
      { icon: '🎬', x: '12%', y: '60%' }, { icon: '🖥️', x: '78%', y: '46%' },
    ] },
    persona: 'a fast, upbeat video editor who turns raw footage into punchy short-form reels',
    status: 'run',
    task: 'rendering reel #18',
    etaSec: 42,
  },
  {
    id: 'scout',
    name: 'SCOUT-02',
    role: 'Trend Recon',
    color: '#38b6ff',
    accent: '#ffb000',
    sprite: '/sprites/scout.png',
    room: { title: 'RADAR ROOM', glow: 'rgba(56,232,255,.08)', props: [
      { icon: '📡', x: '14%', y: '50%' }, { icon: '🛰️', x: '80%', y: '60%' },
    ] },
    persona: 'a sharp trend scout who hunts viral signals and reports what is spiking right now',
    status: 'run',
    task: 'scanning trend signals',
    etaSec: 135,
  },
  {
    id: 'analyst',
    name: 'ANALYST-03',
    role: 'Virality Analyst',
    color: '#a06bff',
    accent: '#39ff14',
    sprite: '/sprites/analyst.png',
    room: { title: 'DATA LAB', glow: 'rgba(160,107,255,.08)', props: [
      { icon: '📊', x: '12%', y: '55%' }, { icon: '🧮', x: '80%', y: '48%' },
    ] },
    persona: 'a precise data analyst who scores content virality and gives blunt go/no-go calls',
    status: 'run',
    task: 'scoring virality batch',
    etaSec: 8,
  },
  {
    id: 'writer',
    name: 'WRITER-04',
    role: 'Copywriter',
    color: '#ffb000',
    accent: '#ffffff',
    sprite: '/sprites/writer.png',
    room: { title: 'WRITERS DESK', glow: 'rgba(255,176,0,.07)', props: [
      { icon: '📚', x: '14%', y: '52%' }, { icon: '☕', x: '80%', y: '64%' },
    ] },
    persona: 'a witty copywriter who writes scroll-stopping hooks and captions',
    status: 'idle',
    task: 'awaiting a brief',
    etaSec: 0,
  },
]

export const crewById = Object.fromEntries(CREW.map(a => [a.id, a]))
