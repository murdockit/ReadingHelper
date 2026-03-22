import { useState } from 'react'
import { LETTERS } from '../../data/letters'
import { useSpeech } from '../../hooks/useSpeech'
import LetterCard from './LetterCard'
import './LetterSounds.css'

export default function LetterSounds({ onBack }) {
  const [active, setActive] = useState(null)
  const { speak } = useSpeech()

  const handleCardTap = (letter) => {
    setActive(letter.letter)
    speak(`${letter.speechText}... ${letter.word}`, { rate: 0.75, pitch: 1.1 })
    setTimeout(() => setActive(null), 1800)
  }

  const replayActive = () => {
    if (active) {
      const letter = LETTERS.find(l => l.letter === active)
      if (letter) speak(`${letter.speechText}... ${letter.word}`, { rate: 0.75, pitch: 1.1 })
    }
  }

  return (
    <div className="screen letters-screen">
      <div className="screen-header">
        <button className="back-btn" onClick={onBack}>←</button>
        <span className="screen-title">Letter Sounds</span>
        <button className="replay-btn" onClick={replayActive} disabled={!active}>🔊</button>
      </div>
      <div className="letters-grid">
        {LETTERS.map(letter => (
          <LetterCard
            key={letter.letter}
            letter={letter}
            isActive={active === letter.letter}
            onTap={() => handleCardTap(letter)}
          />
        ))}
      </div>
    </div>
  )
}
