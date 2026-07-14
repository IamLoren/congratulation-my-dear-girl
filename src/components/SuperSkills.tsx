import { motion, useScroll } from 'framer-motion'
import { useRef } from 'react'
import { superSkills } from '../data/superSkills'
import { Reveal } from './Reveal'
import styles from './SuperSkills.module.css'

export function SuperSkills() {
  const flowRef = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({
    target: flowRef,
    offset: ['start 85%', 'end 65%'],
  })

  return (
    <section className={`section ${styles.skills}`}>
      <div className="section-inner">
        <Reveal>
          <p className="section-label">{superSkills.label}</p>
          <h2 className="section-title">{superSkills.title}</h2>
          <p className={`section-text ${styles.lead}`}>{superSkills.lead}</p>
        </Reveal>

        <div className={styles.flowWrap}>
          <span className={styles.rail} aria-hidden="true" />
          <motion.span className={styles.railFill} aria-hidden="true" style={{ scaleY: scrollYProgress }} />
          <ol className={styles.flow} ref={flowRef}>
            {superSkills.steps.map((step, index) => (
              <Reveal as="li" key={step.role} delay={index * 0.15} className={styles.step}>
                <span className={styles.num} aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className={styles.role}>{step.role}</h3>
                  <p className={styles.text}>{step.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>

        <Reveal delay={0.1}>
          <p className={`${styles.closing} gradient-text`}>{superSkills.closing}</p>
        </Reveal>
      </div>
    </section>
  )
}
