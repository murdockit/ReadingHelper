import { useEffect } from 'react'
import { useSpeech } from '../hooks/useSpeech'
import './StarBurst.css'

const PRAISES = [
  'Great job, Lydia! ⭐',
  'You are amazing! 🌟',
  'Wow, you did it! 🎉',
  'Super star! ✨',
  'Fantastic work! 🏆',
  'You rock, Lydia! 🎸',
]

const COLORS = ['#FF6B6B', '#FFE66D', '#4ECDC4', '#A78BFA', '#FFB347', '#98FB98']

export default function StarBurst({ onDone }) {
  const { speak } = useSpeech()
  const praise = PRAISES[Math.floor(Math.random() * PRAISES.length)]

  useEffect(() => {
    speak(praise.replace(/[⭐🌟🎉✨🏆🎸]/g, '').trim(), { rate: 0.9, pitch: 1.2 })
    const timer = setTimeout(onDone, 2200)
    return () => clearTimeout(timer)
  }, [])

  const stars = Array.from({ length: 18 }, (_, i) => ({
    id: i,
    color: COLORS[i % COLORS.length],
    x: Math.random() * 100,
    y: Math.random() * 100,
    delay: Math.random() * 0.5,
    size: 1.2 + Math.random() * 2,
  }))

  return (
    <div className="starburst-overlay" onClick={onDone}>
      {stars.map(s => (
        <div
          key={s.id}
          className="starburst-star"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            color: s.color,
            fontSize: `${s.size}rem`,
            animationDelay: `${s.delay}s`,
          }}
        >
          ⭐
        </div>
      ))}
      <div className="starburst-message">{praise}</div>
    </div>
  )
}
