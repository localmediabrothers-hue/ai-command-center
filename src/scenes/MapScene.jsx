import { useStore } from '../state/store.js'
import { crewById } from '../data/crew.js'
import Sprite from '../engine/Sprite.jsx'

const STATUS_LABEL = { run: '▶ RUNNING', idle: '◌ IDLE', off: '✕ OFFLINE' }
const STATUS_CLASS = { run: 'st-run', idle: 'st-idle', off: 'st-off' }

function fmtEta(sec) {
  if (!sec) return ''
  const m = Math.floor(sec / 60), s = sec % 60
  return `ETA ${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

export default function MapScene() {
  const crew = useStore(s => s.crew)
  const go = useStore(s => s.go)

  return (
    <div className="map">
      {crew.map(live => {
        const a = crewById[live.id]
        return (
          <div key={a.id} className="map-room" onClick={() => go('room', a.id)}
               style={{ boxShadow: `inset 0 0 40px ${a.room.glow}` }}>
            <div className="floor" />
            <div className="nameplate" style={{ color: a.color }}>{a.name}</div>
            <div className={`status ${STATUS_CLASS[live.status]}`}>{STATUS_LABEL[live.status]}</div>
            {a.room.props.map((p, i) => (
              <div key={i} className="props" style={{ left: p.x, top: p.y, color: a.color }}>{p.icon}</div>
            ))}
            <div className="mini">
              <Sprite src={a.sprite} size={64} mode="idle" glow={a.color} />
            </div>
            <div className="enter-hint">
              {live.status === 'run' ? fmtEta(live.etaSec) : 'ENTER ▸'}
            </div>
          </div>
        )
      })}

      <div className="map-room conf-door" onClick={() => go('conference')}>
        <div className="big">⌬ CONFERENCE ROOM</div>
        <div className="sub">gather the crew · run a standup</div>
        <div className="crew-row">
          {crew.map(live => (
            <Sprite key={live.id} src={crewById[live.id].sprite} size={36} mode="idle" shadow={false} />
          ))}
        </div>
      </div>
    </div>
  )
}
