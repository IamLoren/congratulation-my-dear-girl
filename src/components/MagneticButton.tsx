import { motion, useMotionValue, useSpring } from 'framer-motion'
import type { MouseEvent, ReactNode } from 'react'

type MagneticButtonProps = {
  children: ReactNode
  className?: string
  onClick?: () => void
  href?: string
  disabled?: boolean
  type?: 'button' | 'submit'
}

const spring = { stiffness: 200, damping: 16, mass: 0.4 }

export function MagneticButton({ children, className, onClick, href, disabled, type = 'button' }: MagneticButtonProps) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, spring)
  const sy = useSpring(y, spring)

  const handleMove = (event: MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const relX = event.clientX - rect.left - rect.width / 2
    const relY = event.clientY - rect.top - rect.height / 2
    x.set(relX * 0.35)
    y.set(relY * 0.45)
  }

  const handleLeave = () => {
    x.set(0)
    y.set(0)
  }

  const MotionTag = href ? motion.a : motion.button

  return (
    <MotionTag
      className={className}
      style={{ x: sx, y: sy }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={onClick}
      href={href}
      type={href ? undefined : type}
      disabled={href ? undefined : disabled}
      whileTap={{ scale: 0.94 }}
    >
      {children}
    </MotionTag>
  )
}
