import { useState } from 'react'
import { useStore } from '../state/store.js'
import { crewById } from '../data/crew.js'
import Sprite from '../engine/Sprite.jsx'
import { askAgent } from '../net/api.js'

function fmtEta(sec) {
  const m = Math.floor(sec / 60), s = sec % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

export default function RoomScene({ roomId }) {
  const a = crewById[roomId]
  const live = useStore(s => s.crew.find(c => c.id === roomId))
  const go = useStore(s => s.go)

  const [bubble, setBubble] = useState(`"${live.task}"`)
  const [talking, setTalking] = useState(false)
  const [input, setInput] = useState('')

  async function send() {
    if (!input.trim()) return
    const msg = input.trim()
    setInput('')
    setTalking(true)
    setBubble('...')
    try {
      const { reply } = await askAgent(a.id, msg)
      setBubble(`"${reply}"`)
    } catch {
      setBubble('"comms offline — start the backend (npm run dev)"')
    } finally {
      setTalking(false)
    }
  }

  return (
    <div className="room-scene">
      <button className="back-btn" onClick={() => go('map')}>◂ HQ MAP</button>

      <div className="room-stage" style={{ boxShadow: `inset 0 0 60px ${a.room.glow}` }}>
        <div className="floor" />
        {a.room.props.map((p, i) => (
          <div key={i} className="prop" style={{ left: p.x, top: p.y, color: a.color }}>{p.icon}</div>
        ))}
        <div className="room-bubble" style={{ borderColor: a.color }}>{bubble}</div>
        <div className="hero">
          <Sprite src={a.sprite} size={150} mode={talking ? 'talk' : 'idle'} glow={a.color} />
        </div>
      </div>

      <div className="room-side">
        <div className="panel">
          <h2 style={{ color: a.color }}>{a.name} <span style={{ color: 'var(--mute)' }}>{a.role}</span></h2>
          <div className="body">
            <div className="row"><span>ROOM</span><b>{a.room.title}</b></div>
            <div className="row"><span>STATUS</span><b style={{ color: a.color }}>{live.status.toUpperCase()}</b></div>
            <div className="row"><span>TASK</span><b>{live.task}</b></div>
            {live.status === 'run' && <div className="row"><span>ETA</span><b style={{ color: 'var(--cyan)' }}>{fmtEta(live.etaSec)}</b></div>}
          </div>
        </div>

        <div className="panel">
          <h2>TALK TO {a.name.split('-')[0]}</h2>
          <div className="body" style={{ color: 'var(--mute)' }}>
            Ask {a.name.split('-')[0]} something. Replies are scripted until you add an API key.
          </div>
          <div className="composer">
            <input
              value={input}
              placeholder="type a message…"
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && send()}
            />
            <button onClick={send} disabled={!input.trim()}>SEND</button>
          </div>
        </div>
      </div>
    </div>
  )
}
