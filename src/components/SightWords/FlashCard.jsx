import './FlashCard.css'

export default function FlashCard({ word, flipped, onTap }) {
  return (
    <div className="flashcard-wrapper" onClick={onTap}>
      <div className={`flashcard ${flipped ? 'flashcard--flipped' : ''}`}>
        <div className="flashcard-front">
          <span className="flashcard-word">{word}</span>
        </div>
        <div className="flashcard-back">
          <span className="flashcard-word flashcard-word--back">{word}</span>
          <span className="flashcard-heard">🔊 heard it!</span>
        </div>
      </div>
    </div>
  )
}
