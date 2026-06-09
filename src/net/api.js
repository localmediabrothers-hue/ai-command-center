// Thin client over the local backend. The backend decides live vs simulated.
export async function askAgent(agentId, message, history = []) {
  const r = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ agentId, message, history }),
  })
  if (!r.ok) throw new Error('chat failed')
  return r.json() // { reply, live }
}

export async function runStandup(topic) {
  const r = await fetch('/api/standup', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ topic }),
  })
  if (!r.ok) throw new Error('standup failed')
  return r.json() // { lines: [{agentId, text}], live }
}
