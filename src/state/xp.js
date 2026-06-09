// XP curve + rank titles. Level N requires BASE * N^1.35 cumulative-ish; we keep
// it simple: each level needs `xpForLevel(n)` total within that level.
export const RANKS = [
  { at: 1,  title: 'INITIATE' },
  { at: 5,  title: 'OPERATOR' },
  { at: 10, title: 'SYSTEMS ARCHITECT' },
  { at: 15, title: 'OVERSEER' },
  { at: 20, title: 'COMMANDER' },
  { at: 30, title: 'AI WARLORD' },
]

export function xpForLevel(level) {
  // XP needed to clear a given level
  return Math.round(500 * Math.pow(level, 1.35))
}

export function rankForLevel(level) {
  let r = RANKS[0]
  for (const rank of RANKS) if (level >= rank.at) r = rank
  return r.title
}

export function nextRank(level) {
  return RANKS.find(r => r.at > level) || null
}

// Given total XP, derive level + progress within the current level.
export function deriveLevel(totalXp) {
  let level = 1
  let remaining = totalXp
  while (remaining >= xpForLevel(level)) {
    remaining -= xpForLevel(level)
    level++
  }
  const need = xpForLevel(level)
  return {
    level,
    inLevel: remaining,
    need,
    pct: Math.min(100, Math.round((remaining / need) * 100)),
    rank: rankForLevel(level),
    next: nextRank(level),
  }
}
