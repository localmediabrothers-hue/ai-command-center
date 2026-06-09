import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import Anthropic from '@anthropic-ai/sdk'
import { agentReply, standup } from './agents/conference.js'
import { PERSONAS } from './agents/personas.js'

// Use a dedicated var so tooling that injects PORT (e.g. preview/launch) can't
// collide the backend onto the Vite port.
const PORT = process.env.BACKEND_PORT || 8787
const MODEL = process.env.ANTHROPIC_MODEL || 'claude-opus-4-8'
const KEY = process.env.ANTHROPIC_API_KEY?.trim()

// Live only when a real key is present. Otherwise everything runs simulated.
const client = KEY ? new Anthropic({ apiKey: KEY }) : null
const LIVE = !!client

const app = express()
app.use(cors())
app.use(express.json())

app.get('/api/health', (req, res) => {
  res.json({ ok: true, live: LIVE, model: LIVE ? MODEL : null })
})

app.post('/api/chat', async (req, res) => {
  const { agentId, message, history } = req.body || {}
  if (!PERSONAS[agentId]) return res.status(400).json({ error: 'unknown agent' })
  try {
    const reply = await agentReply({ client, model: MODEL, agentId, message, history })
    res.json({ reply, live: LIVE })
  } catch (err) {
    console.error('chat error:', err.message)
    res.status(500).json({ error: 'chat failed', detail: err.message })
  }
})

app.post('/api/standup', async (req, res) => {
  const { topic } = req.body || {}
  try {
    const lines = await standup({ client, model: MODEL, topic: topic || 'standup.' })
    res.json({ lines, live: LIVE })
  } catch (err) {
    console.error('standup error:', err.message)
    res.status(500).json({ error: 'standup failed', detail: err.message })
  }
})

app.listen(PORT, () => {
  console.log(`\n  AI COMMAND CENTER backend on :${PORT}`)
  console.log(`  mode: ${LIVE ? `LIVE (${MODEL})` : 'SIMULATED (no ANTHROPIC_API_KEY — using scripted dialogue)'}\n`)
})
