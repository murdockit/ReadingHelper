import { useState, useEffect, useCallback } from 'react'
import { ALL_CVC_WORDS } from '../../data/words'
import { useSpeech } from '../../hooks/useSpeech'
import StarBurst from '../StarBurst'
import './WordBuilder.css'

function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function makeDecoys(correct, allLetters, count) {
  const others = allLetters.filter(l => l !== correct)
  return shuffle(others).slice(0, count)
}

const ALL_LETTERS = 'abcdefghijklmnopqrstuvwxyz'.split('')

function buildChoices(letters) {
  return letters.map(correct => {
    const decoys = makeDecoys(correct, ALL_LETTERS, 2)
    return shuffle([correct, ...decoys])
  })
}

function pickWord(exclude) {
  const pool = ALL_CVC_WORDS.filter(w => w.word !== exclude)
  return pool[Math.floor(Math.random() * pool.length)]
}

export default function WordBuilder({ onBack }) {
  const [current, setCurrent] = useState(() => pickWord(''))
  const [choices, setChoices] = useState(() => buildChoices(pickWord('').letters))
  const [filled, setFilled] = useState([])
  const [showReward, setShowReward] = useState(false)
  const { speak } = useSpeech()

  const loadWord = useCallback((word) => {
    setCurrent(word)
    setChoices(buildChoices(word.letters))
    setFilled([])
  }, [])

  useEffect(() => {
    loadWord(pickWord(''))
  }, [])

  const handleTile = (letter, slotIndex) => {
    const expectedSlot = filled.length
    if (slotIndex !== expectedSlot) return
    if (letter !== current.letters[slotIndex]) {
      // Wrong letter - shake feedback
      return
    }
    speak(letter, { rate: 0.75, pitch: 1.1 })
    const newFilled = [...filled, letter]
    setFilled(newFilled)

    if (newFilled.length === current.letters.length) {
      setTimeout(() => {
        speak(current.word, { rate: 0.8, pitch: 1.1 })
      }, 400)
      setTimeout(() => setShowReward(true), 900)
    }
  }

  const handleRewardDone = () => {
    setShowReward(false)
    const next = pickWord(current.word)
    loadWord(next)
  }

  const replay = () => {
    if (filled.length === current.letters.length) {
      speak(current.word, { rate: 0.8, pitch: 1.1 })
    } else if (filled.length > 0) {
      speak(filled.join(' '), { rate: 0.75 })
    } else {
      speak(current.emoji ? current.word : 'tap a letter', { rate: 0.8 })
    }
  }

  return (
    <div className="screen wordbuilder-screen">
      {showReward && <StarBurst onDone={handleRewardDone} />}
      <div className="screen-header">
        <button className="back-btn" onClick={onBack}>←</button>
        <span className="screen-title">Word Builder</span>
        <button className="replay-btn" onClick={replay}>🔊</button>
      </div>

      <div className="wb-target">
        <div className="wb-emoji">{current.emoji}</div>
        <div className="wb-slots">
          {current.letters.map((_, i) => (
            <div
              key={i}
              className={`wb-slot ${i < filled.length ? 'wb-slot--filled' : ''}`}
            >
              {i < filled.length ? filled[i].toUpperCase() : ''}
            </div>
          ))}
        </div>
      </div>

      <div className="wb-choices-area">
        {current.letters.map((_, slotIndex) => (
          <div key={slotIndex} className={`wb-choice-row ${slotIndex < filled.length ? 'wb-choice-row--done' : slotIndex === filled.length ? 'wb-choice-row--active' : 'wb-choice-row--hidden'}`}>
            {choices[slotIndex]?.map((letter, i) => (
              <button
                key={i}
                className={`wb-tile ${letter === current.letters[slotIndex] ? 'wb-tile--correct' : ''} ${slotIndex < filled.length ? 'wb-tile--used' : ''}`}
                onClick={() => handleTile(letter, slotIndex)}
                disabled={slotIndex !== filled.length}
              >
                {letter.toUpperCase()}
              </button>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
