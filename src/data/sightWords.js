export const SIGHT_WORD_TIERS = [
  {
    tier: 1,
    label: 'First Words',
    words: ['I', 'a', 'the', 'and', 'is', 'it'],
  },
  {
    tier: 2,
    label: 'More Words',
    words: ['in', 'on', 'at', 'can', 'see', 'me'],
  },
  {
    tier: 3,
    label: 'Keep Going!',
    words: ['my', 'we', 'go', 'to', 'do', 'no'],
  },
  {
    tier: 4,
    label: 'Almost There!',
    words: ['up', 'he', 'she', 'am', 'big', 'run'],
  },
  {
    tier: 5,
    label: 'Super Reader!',
    words: ['jump', 'play', 'like', 'look', 'said', 'you'],
  },
  {
    tier: 6,
    label: 'Word Star!',
    words: ['are', 'was', 'for', 'his', 'her', 'all'],
  },
]

export const ALL_SIGHT_WORDS = SIGHT_WORD_TIERS.flatMap(t => t.words)
