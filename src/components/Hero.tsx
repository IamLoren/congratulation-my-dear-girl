import { motion, type Variants } from 'framer-motion'
import { heroContent } from '../data/hero'
import { MagneticButton } from './MagneticButton'
import styles from './Hero.module.css'

const letters = heroContent.name.split('')

const nameContainer: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.055,
      delayChildren: 0.35,
    },
  },
}

/* Do not animate `filter` here — it breaks background-clip:text on the parent. */
const letterVariant: Variants = {
  hidden: { opacity: 0, y: 48, rotate: 6 },
  show: {
    opacity: 1,
    y: 0,
    rotate: 0,
    transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1] },
  },
}

export function Hero() {
  return (
    <header className={styles.hero}>
      <div className={styles.glow} aria-hidden="true" />
      <div className={styles.orb} aria-hidden="true" />

      <span className={`${styles.deco} ${styles.decoA}`} aria-hidden="true">
        ✦
      </span>
      <span className={`${styles.deco} ${styles.decoB}`} aria-hidden="true">
        ✧
      </span>
      <span className={`${styles.deco} ${styles.decoC}`} aria-hidden="true">
        ♡
      </span>

      <div className={styles.content}>
        <motion.p
          className={styles.eyebrow}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          {heroContent.eyebrow}
        </motion.p>

        <div className={styles.nameWrap}>
          <p className={styles.nameGlow} aria-hidden="true">
            {heroContent.name}
          </p>
          <motion.h1
            className={styles.name}
            variants={nameContainer}
            initial="hidden"
            animate="show"
            aria-label={heroContent.name}
          >
            {letters.map((letter, i) => (
              <motion.span
                key={`${letter}-${i}`}
                variants={letterVariant}
                className={styles.letter}
                aria-hidden="true"
              >
                {letter === ' ' ? '\u00A0' : letter}
              </motion.span>
            ))}
          </motion.h1>
        </div>

        <motion.p
          className={styles.support}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 1.35 }}
        >
          {heroContent.support}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 1.55 }}
        >
          <MagneticButton href={heroContent.ctaTarget} className={styles.cta}>
            {heroContent.cta}
            <span className={styles.ctaIcon} aria-hidden="true">
              ↓
            </span>
          </MagneticButton>
        </motion.div>
      </div>

      <motion.div
        className={styles.scrollCue}
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
      >
        <span className={styles.scrollDot} />
      </motion.div>
    </header>
  )
}
