import './HomeScreen.css'

const ACTIVITIES = [
  {
    id: 'letters',
    label: 'Letter Sounds',
    emoji: '🔤',
    color: 'var(--color-letters)',
    description: 'Learn every letter!',
  },
  {
    id: 'wordbuilder',
    label: 'Word Builder',
    emoji: '🧩',
    color: 'var(--color-words)',
    description: 'Build fun words!',
  },
  {
    id: 'sightwords',
    label: 'Sight Words',
    emoji: '👁️',
    color: 'var(--color-sight)',
    description: 'Learn special words!',
  },
  {
    id: 'readalong',
    label: 'Read Along',
    emoji: '📖',
    color: 'var(--color-read)',
    description: 'Read sentences!',
  },
]

export default function HomeScreen({ onSelect }) {
  return (
    <div className="home-screen">
      <div className="home-header">
        <div className="home-logo">📚</div>
        <h1 className="home-title">Lydia's Reading Helper</h1>
      </div>
      <div className="activity-grid">
        {ACTIVITIES.map(act => (
          <button
            key={act.id}
            className="activity-card"
            style={{ '--card-color': act.color }}
            onClick={() => onSelect(act.id)}
          >
            <span className="activity-emoji">{act.emoji}</span>
            <span className="activity-label">{act.label}</span>
            <span className="activity-desc">{act.description}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
