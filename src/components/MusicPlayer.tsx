import { useEffect, useRef, useState } from 'react'
import styles from './MusicPlayer.module.css'

const STORAGE_KEY = 'olena-birthday-music'

export function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)

  useEffect(() => {
    const audio = new Audio(`${import.meta.env.BASE_URL}music/satie-gymnopedie-no1.ogg`)
    audio.loop = true
    audio.volume = 0.4
    audioRef.current = audio

    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'playing') {
      void audio.play().then(() => setIsPlaying(true)).catch(() => {
        setIsPlaying(false)
        localStorage.setItem(STORAGE_KEY, 'paused')
      })
    }

    return () => {
      audio.pause()
      audio.src = ''
      audioRef.current = null
    }
  }, [])

  const toggle = async () => {
    const audio = audioRef.current
    if (!audio) return

    if (isPlaying) {
      audio.pause()
      setIsPlaying(false)
      localStorage.setItem(STORAGE_KEY, 'paused')
      return
    }

    try {
      await audio.play()
      setIsPlaying(true)
      localStorage.setItem(STORAGE_KEY, 'playing')
    } catch {
      setIsPlaying(false)
    }
  }

  return (
    <button
      type="button"
      className={`${styles.player} ${isPlaying ? styles.playing : ''}`}
      onClick={() => void toggle()}
      aria-pressed={isPlaying}
      aria-label={isPlaying ? 'Зупинити музику' : 'Увімкнути музику'}
    >
      {isPlaying ? (
        <span className={styles.icon} aria-hidden="true">
          <span className={styles.bar} />
          <span className={styles.bar} />
          <span className={styles.bar} />
        </span>
      ) : (
        <span className={styles.dot} aria-hidden="true">
          ♪
        </span>
      )}
      <span className={styles.label}>{isPlaying ? 'Музика грає' : 'Увімкнути музику'}</span>
    </button>
  )
}
