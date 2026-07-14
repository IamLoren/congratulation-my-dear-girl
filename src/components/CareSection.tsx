import { motion } from 'framer-motion'
import { careMessages } from '../data/careMessages'
import { Reveal } from './Reveal'
import styles from './CareSection.module.css'

export function CareSection() {
  return (
    <section id="care" className={`section ${styles.care}`}>
      <div className="section-inner">
        <Reveal className={styles.intro}>
          <motion.span
            className={styles.heart}
            aria-hidden="true"
            animate={{ scale: [1, 1.18, 0.98, 1.1, 1] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
          >
            ♥
          </motion.span>
          <p className="section-label">{careMessages.label}</p>
          <h2 className="section-title">{careMessages.title}</h2>
          <p className={`section-text ${styles.lead}`}>{careMessages.lead}</p>
        </Reveal>

        <ul className={styles.list}>
          {careMessages.items.map((item, index) => (
            <Reveal as="li" key={item.title} delay={index * 0.12} className={`${styles.item} glass`}>
              <span className={styles.itemGlow} aria-hidden="true" />
              <h3 className={styles.itemTitle}>{item.title}</h3>
              <p className={styles.itemText}>{item.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
