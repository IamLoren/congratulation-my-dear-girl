import { AnimatePresence, motion, type PanInfo } from 'framer-motion'
import { useEffect, useState } from 'react'
import { carouselMeta, greetings } from '../data/greetings'
import { Reveal } from './Reveal'
import styles from './GreetingCarousel.module.css'

const INTERVAL_MS = 6000

export function GreetingCarousel() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const slide = greetings[index]

  useEffect(() => {
    if (paused) return
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % greetings.length)
    }, INTERVAL_MS)
    return () => window.clearInterval(id)
  }, [index, paused])

  const goPrev = () => {
    setIndex((current) => (current - 1 + greetings.length) % greetings.length)
  }

  const goNext = () => {
    setIndex((current) => (current + 1) % greetings.length)
  }

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -60) goNext()
    else if (info.offset.x > 60) goPrev()
  }

  return (
    <section className={`section ${styles.carousel}`}>
      <div className={styles.inner}>
        <Reveal>
          <p className="section-label">{carouselMeta.label}</p>
          <h2 className="section-title">{carouselMeta.title}</h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div
            className={styles.stage}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <AnimatePresence mode="wait">
              <motion.figure
                className={styles.figure}
                key={slide.id}
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.12}
                onDragEnd={handleDragEnd}
              >
                <div className={styles.imageWrap}>
                  <img
                    className={styles.image}
                    src={slide.image}
                    alt={slide.alt}
                    width={960}
                    height={540}
                    draggable={false}
                  />
                  <span className={styles.imageSheen} aria-hidden="true" />
                </div>
                <figcaption className={styles.quote}>{slide.quote}</figcaption>
              </motion.figure>
            </AnimatePresence>

            <div className={styles.progressRow}>
              {greetings.map((item, i) => (
                <span key={item.id} className={styles.progressTrack}>
                  {i === index && !paused && (
                    <motion.span
                      className={styles.progressFill}
                      key={`${item.id}-${paused}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: INTERVAL_MS / 1000, ease: 'linear' }}
                    />
                  )}
                  {i < index && <span className={styles.progressFillDone} />}
                </span>
              ))}
            </div>

            <div className={styles.controls}>
              <button type="button" className={styles.navBtn} onClick={goPrev} aria-label="Попереднє">
                ←
              </button>
              <div className={styles.dots} role="tablist" aria-label="Слайди привітань">
                {greetings.map((item, i) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={i === index}
                    aria-label={`Слайд ${i + 1}`}
                    className={`${styles.dot} ${i === index ? styles.dotActive : ''}`}
                    onClick={() => setIndex(i)}
                  />
                ))}
              </div>
              <button type="button" className={styles.navBtn} onClick={goNext} aria-label="Наступне">
                →
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
