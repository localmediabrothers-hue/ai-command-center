import { PERSONAS, AGENT_IDS } from './personas.js'

// Pick a scripted line for an agent (simulated mode).
export function simLine(agentId) {
  const p = PERSONAS[agentId]
  return p.sim[Math.floor(Math.random() * p.sim.length)]
}

// One reply from a single agent. `client` is an Anthropic SDK instance or null.
export async function agentReply({ client, model, agentId, message, history = [] }) {
  const p = PERSONAS[agentId]
  if (!client) return simLine(agentId)

  const messages = [
    ...history.map(h => ({ role: h.role, content: h.content })),
    { role: 'user', content: message },
  ]
  const res = await client.messages.create({
    model,
    max_tokens: 160,
    system: p.system,
    messages,
  })
  return res.content.map(b => (b.type === 'text' ? b.text : '')).join('').trim()
}

// A full standup: every agent reports in. Runs LLM calls in parallel when live.
export async function standup({ client, model, topic }) {
  if (!client) {
    return AGENT_IDS.map(id => ({ agentId: id, text: PERSONAS[id].standup }))
  }
  const results = await Promise.all(
    AGENT_IDS.map(async id => {
      const text = await agentReply({
        client, model, agentId: id,
        message: `Team ${topic} Give your one-line status update for the standup.`,
      })
      return { agentId: id, text }
    })
  )
  return results
}
