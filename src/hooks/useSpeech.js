import { useCallback } from 'react'

export function useSpeech() {
  const speak = useCallback((text, options = {}) => {
    if (!window.speechSynthesis) return
    window.speechSynthesis.cancel()

    const utterance = new SpeechSynthesisUtterance(text)
    utterance.rate = options.rate ?? 0.8
    utterance.pitch = options.pitch ?? 1.1
    utterance.volume = options.volume ?? 1.0

    // Prefer an English voice if available
    const voices = window.speechSynthesis.getVoices()
    const english = voices.find(v => v.lang.startsWith('en'))
    if (english) utterance.voice = english

    window.speechSynthesis.speak(utterance)
  }, [])

  const cancel = useCallback(() => {
    if (window.speechSynthesis) window.speechSynthesis.cancel()
  }, [])

  return { speak, cancel }
}
