export const WORD_FAMILIES = [
  {
    family: '-at',
    words: [
      { word: 'cat', letters: ['c', 'a', 't'], emoji: '🐱' },
      { word: 'hat', letters: ['h', 'a', 't'], emoji: '🎩' },
      { word: 'bat', letters: ['b', 'a', 't'], emoji: '🦇' },
      { word: 'mat', letters: ['m', 'a', 't'], emoji: '🟫' },
      { word: 'rat', letters: ['r', 'a', 't'], emoji: '🐀' },
    ],
  },
  {
    family: '-an',
    words: [
      { word: 'can', letters: ['c', 'a', 'n'], emoji: '🥫' },
      { word: 'man', letters: ['m', 'a', 'n'], emoji: '🧍' },
      { word: 'fan', letters: ['f', 'a', 'n'], emoji: '🌀' },
      { word: 'pan', letters: ['p', 'a', 'n'], emoji: '🍳' },
      { word: 'van', letters: ['v', 'a', 'n'], emoji: '🚐' },
    ],
  },
  {
    family: '-og',
    words: [
      { word: 'dog', letters: ['d', 'o', 'g'], emoji: '🐶' },
      { word: 'log', letters: ['l', 'o', 'g'], emoji: '🪵' },
      { word: 'fog', letters: ['f', 'o', 'g'], emoji: '🌫️' },
      { word: 'hog', letters: ['h', 'o', 'g'], emoji: '🐷' },
      { word: 'frog', letters: ['f', 'r', 'o', 'g'], emoji: '🐸' },
    ],
  },
  {
    family: '-it',
    words: [
      { word: 'sit', letters: ['s', 'i', 't'], emoji: '🪑' },
      { word: 'bit', letters: ['b', 'i', 't'], emoji: '🦷' },
      { word: 'hit', letters: ['h', 'i', 't'], emoji: '🎯' },
      { word: 'fit', letters: ['f', 'i', 't'], emoji: '💪' },
      { word: 'kit', letters: ['k', 'i', 't'], emoji: '🧰' },
    ],
  },
  {
    family: '-un',
    words: [
      { word: 'sun', letters: ['s', 'u', 'n'], emoji: '☀️' },
      { word: 'run', letters: ['r', 'u', 'n'], emoji: '🏃' },
      { word: 'fun', letters: ['f', 'u', 'n'], emoji: '🎉' },
      { word: 'bun', letters: ['b', 'u', 'n'], emoji: '🍞' },
      { word: 'pun', letters: ['p', 'u', 'n'], emoji: '😄' },
    ],
  },
  {
    family: '-en',
    words: [
      { word: 'hen', letters: ['h', 'e', 'n'], emoji: '🐔' },
      { word: 'ten', letters: ['t', 'e', 'n'], emoji: '🔟' },
      { word: 'pen', letters: ['p', 'e', 'n'], emoji: '✏️' },
      { word: 'den', letters: ['d', 'e', 'n'], emoji: '🏠' },
      { word: 'men', letters: ['m', 'e', 'n'], emoji: '👨‍👨‍👦' },
    ],
  },
  {
    family: '-ig',
    words: [
      { word: 'pig', letters: ['p', 'i', 'g'], emoji: '🐷' },
      { word: 'big', letters: ['b', 'i', 'g'], emoji: '🐘' },
      { word: 'dig', letters: ['d', 'i', 'g'], emoji: '⛏️' },
      { word: 'fig', letters: ['f', 'i', 'g'], emoji: '🫐' },
      { word: 'jig', letters: ['j', 'i', 'g'], emoji: '💃' },
    ],
  },
  {
    family: '-op',
    words: [
      { word: 'hop', letters: ['h', 'o', 'p'], emoji: '🐸' },
      { word: 'top', letters: ['t', 'o', 'p'], emoji: '🌀' },
      { word: 'pop', letters: ['p', 'o', 'p'], emoji: '🎈' },
      { word: 'mop', letters: ['m', 'o', 'p'], emoji: '🧹' },
      { word: 'cop', letters: ['c', 'o', 'p'], emoji: '👮' },
    ],
  },
]

export const ALL_CVC_WORDS = WORD_FAMILIES.flatMap(f => f.words)
