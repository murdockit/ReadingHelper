import { useState } from 'react'
import './LetterCard.css'

export default function LetterCard({ letter, isActive, onTap }) {
  const [showPopup, setShowPopup] = useState(false)

  const handleTap = () => {
    setShowPopup(true)
    onTap()
    setTimeout(() => setShowPopup(false), 1800)
  }

  return (
    <button
      className={`letter-card ${isActive ? 'letter-card--active' : ''} ${letter.isVowel ? 'letter-card--vowel' : ''}`}
      style={{ '--letter-color': letter.color }}
      onClick={handleTap}
    >
      <span className="letter-card__letter">{letter.letter}</span>
      {showPopup && (
        <div className="letter-card__popup">
          <span className="letter-card__emoji">{letter.emoji}</span>
          <span className="letter-card__word">{letter.word}</span>
        </div>
      )}
    </button>
  )
}
