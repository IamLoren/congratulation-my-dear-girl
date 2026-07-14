import confetti from 'canvas-confetti'
import { AnimatePresence, motion, type Variants } from 'framer-motion'
import { useEffect, useState } from 'react'
import { quizData } from '../data/quiz'
import { MagneticButton } from './MagneticButton'
import { Reveal } from './Reveal'
import styles from './Quiz.module.css'

type Phase = 'intro' | 'question' | 'result'

const panelVariants: Variants = {
  enter: { opacity: 0, x: 36, rotateY: -6 },
  center: { opacity: 1, x: 0, rotateY: 0 },
  exit: { opacity: 0, x: -36, rotateY: 6 },
}

function fireConfetti() {
  const colors = ['#f6c667', '#ff7fa6', '#9c8bfa', '#ffe3a3']
  confetti({
    particleCount: 90,
    spread: 75,
    startVelocity: 42,
    origin: { y: 0.65 },
    colors,
    scalar: 0.9,
  })
  window.setTimeout(() => {
    confetti({ particleCount: 60, spread: 100, origin: { x: 0.15, y: 0.6 }, colors })
    confetti({ particleCount: 60, spread: 100, origin: { x: 0.85, y: 0.6 }, colors })
  }, 220)
}

export function Quiz() {
  const [phase, setPhase] = useState<Phase>('intro')
  const [step, setStep] = useState(0)
  const [selected, setSelected] = useState<string | null>(null)

  const question = quizData.questions[step]
  const isLast = step === quizData.questions.length - 1
  const progressPct = ((step + (selected ? 1 : 0)) / quizData.questions.length) * 100

  useEffect(() => {
    if (phase === 'result') fireConfetti()
  }, [phase])

  const start = () => {
    setPhase('question')
    setStep(0)
    setSelected(null)
  }

  const goNext = () => {
    if (!selected) return
    if (isLast) {
      setPhase('result')
      return
    }
    setStep((current) => current + 1)
    setSelected(null)
  }

  const restart = () => {
    setPhase('intro')
    setStep(0)
    setSelected(null)
  }

  return (
    <section className={`section ${styles.quiz}`} id="quiz">
      <div className="section-inner">
        <Reveal>
          <p className="section-label">{quizData.label}</p>
          <h2 className="section-title">{quizData.title}</h2>
        </Reveal>

        {phase === 'question' && (
          <div className={styles.progressBar}>
            <motion.div
              className={styles.progressBarFill}
              animate={{ width: `${progressPct}%` }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>
        )}

        <AnimatePresence mode="wait">
          {phase === 'intro' && (
            <motion.div
              key="intro"
              className={`${styles.panel} glass`}
              variants={panelVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <MagneticButton className={styles.primary} onClick={start}>
                {quizData.startLabel}
              </MagneticButton>
            </motion.div>
          )}

          {phase === 'question' && question && (
            <motion.div
              key={question.id}
              className={`${styles.panel} glass`}
              variants={panelVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className={styles.progress}>
                Питання {step + 1} з {quizData.questions.length}
              </p>
              <h3 className={styles.question}>{question.question}</h3>
              <div className={styles.options} role="radiogroup" aria-label={question.question}>
                {question.options.map((option, i) => (
                  <motion.label
                    key={option.id}
                    className={`${styles.option} ${selected === option.id ? styles.optionSelected : ''}`}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <input
                      type="radio"
                      name={question.id}
                      value={option.id}
                      checked={selected === option.id}
                      onChange={() => setSelected(option.id)}
                    />
                    <span className={styles.optionMark} aria-hidden="true" />
                    <span>{option.label}</span>
                  </motion.label>
                ))}
              </div>
              <MagneticButton className={styles.primary} onClick={goNext} disabled={!selected}>
                {isLast ? 'Дізнатися результат' : quizData.nextLabel}
              </MagneticButton>
            </motion.div>
          )}

          {phase === 'result' && (
            <motion.div
              key="result"
              className={`${styles.panel} ${styles.result} glass`}
              role="status"
              variants={panelVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className={styles.sparkles} aria-hidden="true">
                <span />
                <span />
                <span />
                <span />
              </div>
              <motion.h3
                className={`${styles.resultTitle} gradient-text`}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
              >
                {quizData.result.title}
              </motion.h3>
              <p className={styles.resultText}>{quizData.result.text}</p>
              <MagneticButton className={styles.secondary} onClick={restart}>
                {quizData.result.restartLabel}
              </MagneticButton>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
