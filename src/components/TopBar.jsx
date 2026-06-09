import { useStore } from '../state/store.js'

export default function TopBar() {
  const crew = useStore(s => s.crew)
  const mode = useStore(s => s.mode)
  const online = crew.filter(a => a.status === 'run').length
  const date = new Date().toISOString().slice(0, 10)

  return (
    <div className="topbar">
      <div className="brand">▰▰ AI COMMAND CENTER <i>//</i> PIXEL HQ</div>
      <div className="sys">
        <span className="dot" />{' '}
        {mode === 'live'
          ? <span className="live">● LIVE CREW</span>
          : <span className="sim">◐ SIMULATED</span>}
        {' '}│ CREW <b>{crew.length}</b> │ ACTIVE <b>{online}</b> │ {date}
      </div>
    </div>
  )
}
