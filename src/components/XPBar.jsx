import { useStore } from '../state/store.js'
import { deriveLevel } from '../state/xp.js'

export default function XPBar() {
  const xp = useStore(s => s.xp)
  const streak = useStore(s => s.streak)
  const lv = deriveLevel(xp)

  return (
    <div className="panel" style={{ padding: '12px 14px', marginBottom: 14 }}>
      <div className="xpbar">
        <div className="xp-badge">LV {lv.level}</div>
        <div className="xp-rank">
          {lv.rank}
          {lv.next && <small>next: {lv.next.title} @ LV{lv.next.at}</small>}
        </div>
        <div className="xp-meter">
          <div className="xp-fill" style={{ width: `${lv.pct}%` }} />
          <div className="xp-text">{lv.inLevel} / {lv.need} XP</div>
        </div>
        <div style={{ color: 'var(--mute)', fontSize: 11, whiteSpace: 'nowrap' }}>
          streak {streak}d 🔥
        </div>
      </div>
    </div>
  )
}
