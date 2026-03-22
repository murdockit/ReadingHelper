import { useState } from 'react'
import { SENTENCES } from '../../data/sentences'
import { useSpeech } from '../../hooks/useSpeech'
import StarBurst from '../StarBurst'
import './ReadAlong.css'

function pickSentence(exclude) {
  const pool = SENTENCES.filter(s => s.text !== exclude)
  return pool[Math.floor(Math.random() * pool.length)]
}

export default function ReadAlong({ onBack }) {
  const [sentence, setSentence] = useState(() => SENTENCES[0])
  const [wordIndex, setWordIndex] = useState(-1)
  const [showReward, setShowReward] = useState(false)
  const { speak } = useSpeech()

  const handleTap = () => {
    const next = wordIndex + 1
    if (next >= sentence.words.length) {
      // Sentence done — read the whole thing
      speak(sentence.text, { rate: 0.75, pitch: 1.05 })
      setTimeout(() => setShowReward(true), 800)
      return
    }
    const word = sentence.words[next].replace(/[.!?,]$/, '')
    speak(word, { rate: 0.8, pitch: 1.1 })
    setWordIndex(next)
  }

  const replay = () => {
    if (wordIndex < 0) {
      speak('tap the screen to start', { rate: 0.8 })
    } else {
      const word = sentence.words[wordIndex].replace(/[.!?,]$/, '')
      speak(word, { rate: 0.8, pitch: 1.1 })
    }
  }

  const handleRewardDone = () => {
    setShowReward(false)
    const next = pickSentence(sentence.text)
    setSentence(next)
    setWordIndex(-1)
  }

  return (
    <div className="screen readalong-screen" onClick={wordIndex >= 0 || wordIndex === -1 ? handleTap : undefined}>
      {showReward && <StarBurst onDone={handleRewardDone} />}
      <div className="screen-header" onClick={e => e.stopPropagation()}>
        <button className="back-btn" onClick={onBack}>←</button>
        <span className="screen-title">Read Along</span>
        <button className="replay-btn" onClick={(e) => { e.stopPropagation(); replay() }}>🔊</button>
      </div>

      <div className="ra-sentence-emoji">{sentence.emoji}</div>

      <div className="ra-words-display">
        {sentence.words.map((word, i) => (
          <span
            key={i}
            className={`ra-word ${i === wordIndex ? 'ra-word--active' : ''} ${i < wordIndex ? 'ra-word--done' : ''} ${i > wordIndex ? 'ra-word--upcoming' : ''}`}
          >
            {word}
          </span>
        ))}
      </div>

      <div className="ra-tap-hint">
        {wordIndex < 0 ? '👆 Tap to start!' : wordIndex >= sentence.words.length - 1 ? '👆 Tap to finish!' : '👆 Tap for next word'}
      </div>

      <div className="ra-dots">
        {sentence.words.map((_, i) => (
          <div
            key={i}
            className={`ra-dot ${i <= wordIndex ? 'ra-dot--done' : ''}`}
          />
        ))}
      </div>
    </div>
  )
}
