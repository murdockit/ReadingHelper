import { useState } from 'react'
import HomeScreen from './components/HomeScreen'
import LetterSounds from './components/LetterSounds/LetterSounds'
import WordBuilder from './components/WordBuilder/WordBuilder'
import SightWords from './components/SightWords/SightWords'
import ReadAlong from './components/ReadAlong/ReadAlong'

export default function App() {
  const [view, setView] = useState('home')

  const goHome = () => setView('home')

  return (
    <>
      {view === 'home' && <HomeScreen onSelect={setView} />}
      {view === 'letters' && <LetterSounds onBack={goHome} />}
      {view === 'wordbuilder' && <WordBuilder onBack={goHome} />}
      {view === 'sightwords' && <SightWords onBack={goHome} />}
      {view === 'readalong' && <ReadAlong onBack={goHome} />}
    </>
  )
}
