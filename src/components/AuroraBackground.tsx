import { useMemo } from 'react'
import styles from './AuroraBackground.module.css'

type Star = {
  id: number
  top: string
  left: string
  size: number
  delay: string
  duration: string
}

function makeStars(count: number): Star[] {
  return Array.from({ length: count }, (_, id) => ({
    id,
    top: `${Math.random() * 100}%`,
    left: `${Math.random() * 100}%`,
    size: Math.random() * 2 + 1,
    delay: `${(Math.random() * 5).toFixed(2)}s`,
    duration: `${(3 + Math.random() * 4).toFixed(2)}s`,
  }))
}

export function AuroraBackground() {
  const stars = useMemo(() => makeStars(46), [])

  return (
    <div className={styles.field} aria-hidden="true">
      <div className={`${styles.blob} ${styles.blobA}`} />
      <div className={`${styles.blob} ${styles.blobB}`} />
      <div className={`${styles.blob} ${styles.blobC}`} />
      <div className={`${styles.blob} ${styles.blobD}`} />
      <div className={styles.stars}>
        {stars.map((star) => (
          <span
            key={star.id}
            className={styles.star}
            style={{
              top: star.top,
              left: star.left,
              width: star.size,
              height: star.size,
              animationDelay: star.delay,
              animationDuration: star.duration,
            }}
          />
        ))}
      </div>
      <div className={styles.vignette} />
    </div>
  )
}
