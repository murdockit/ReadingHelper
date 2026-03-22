import { useState } from 'react'
import { ALL_SIGHT_WORDS } from '../../data/sightWords'
import { useSpeech } from '../../hooks/useSpeech'
import StarBurst from '../StarBurst'
import FlashCard from './FlashCard'
import './SightWords.css'

export default function SightWords({ onBack }) {
  const [index, setIndex] = useState(0)
  const [showReward, setShowReward] = useState(false)
  const [flipped, setFlipped] = useState(false)
  const { speak } = useSpeech()

  const current = ALL_SIGHT_WORDS[index]

  const handleCardTap = () => {
    speak(current, { rate: 0.8, pitch: 1.1 })
    setFlipped(f => !f)
  }

  const handleNext = () => {
    const next = index + 1
    if (next >= ALL_SIGHT_WORDS.length) {
      setIndex(0)
      setShowReward(true)
    } else {
      if ((next) % 5 === 0) setShowReward(true)
      setIndex(next)
    }
    setFlipped(false)
  }

  const handlePrev = () => {
    setIndex(i => Math.max(0, i - 1))
    setFlipped(false)
  }

  const replay = () => speak(current, { rate: 0.8, pitch: 1.1 })

  return (
    <div className="screen sightwords-screen">
      {showReward && <StarBurst onDone={() => setShowReward(false)} />}
      <div className="screen-header">
        <button className="back-btn" onClick={onBack}>←</button>
        <span className="screen-title">Sight Words</span>
        <button className="replay-btn" onClick={replay}>🔊</button>
      </div>

      <div className="sw-progress">
        <div className="sw-progress-bar">
          <div
            className="sw-progress-fill"
            style={{ width: `${((index + 1) / ALL_SIGHT_WORDS.length) * 100}%` }}
          />
        </div>
        <span className="sw-progress-label">{index + 1} / {ALL_SIGHT_WORDS.length}</span>
      </div>

      <FlashCard word={current} flipped={flipped} onTap={handleCardTap} />

      <div className="sw-nav">
        <button className="sw-nav-btn" onClick={handlePrev} disabled={index === 0}>←</button>
        <button className="sw-hear-btn" onClick={handleCardTap}>
          Tap to hear!
        </button>
        <button className="sw-nav-btn" onClick={handleNext}>→</button>
      </div>
    </div>
  )
}
