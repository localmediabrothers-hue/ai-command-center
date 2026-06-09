import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './styles/theme.css'
import './styles/pixel.css'
import { startGameLoop } from './state/store.js'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)

// Kick off the global tick (XP drip, agent cooldowns, status chatter).
startGameLoop()
