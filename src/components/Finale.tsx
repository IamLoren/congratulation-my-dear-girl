import { motion } from 'framer-motion'
import { finaleContent } from '../data/hero'
import { Reveal } from './Reveal'
import styles from './Finale.module.css'

const floaters = [
  { left: '12%', size: 14, duration: 9, delay: 0 },
  { left: '30%', size: 10, duration: 11, delay: 1.4 },
  { left: '58%', size: 16, duration: 8, delay: 0.6 },
  { left: '76%', size: 11, duration: 12, delay: 2.1 },
  { left: '90%', size: 9, duration: 10, delay: 0.9 },
]

export function Finale() {
  return (
    <section className={`section ${styles.finale}`}>
      <div className={styles.floaters} aria-hidden="true">
        {floaters.map((f, i) => (
          <motion.span
            key={i}
            className={styles.floater}
            style={{ left: f.left, width: f.size, height: f.size }}
            animate={{ y: [0, -220], opacity: [0, 0.8, 0] }}
            transition={{ duration: f.duration, delay: f.delay, repeat: Infinity, ease: 'easeInOut' }}
          >
            ♥
          </motion.span>
        ))}
      </div>

      <div className="section-inner">
        <Reveal>
          <p className="section-label">{finaleContent.label}</p>
          <h2 className={`${styles.title} gradient-text`}>{finaleContent.title}</h2>
        </Reveal>
        <Reveal delay={0.12}>
          <p className={styles.text}>{finaleContent.text}</p>
        </Reveal>
      </div>
    </section>
  )
}
