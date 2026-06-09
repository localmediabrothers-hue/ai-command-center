import { useStore } from './state/store.js'
import TopBar from './components/TopBar.jsx'
import XPBar from './components/XPBar.jsx'
import MapScene from './scenes/MapScene.jsx'
import RoomScene from './scenes/RoomScene.jsx'
import ConferenceScene from './scenes/ConferenceScene.jsx'

export default function App() {
  const scene = useStore(s => s.scene)

  return (
    <div className="app">
      <TopBar />
      <XPBar />
      <div className="scene">
        {scene.name === 'map' && <MapScene />}
        {scene.name === 'room' && <RoomScene roomId={scene.roomId} />}
        {scene.name === 'conference' && <ConferenceScene />}
      </div>
    </div>
  )
}
