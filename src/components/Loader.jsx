import { motion, useReducedMotion } from 'framer-motion'
import '../styles/Loader.css'

function Loader({ fullscreen = false, label = 'Loading', size = 'md' }) {
  const shouldReduceMotion = useReducedMotion()
  const className = [
    'loader',
    `loader--${size}`,
    fullscreen ? 'loader--fullscreen' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div
      className={className}
      role="status"
      aria-live="polite"
      aria-label={label}
    >
      <motion.span
        className="loader__ring"
        animate={shouldReduceMotion ? undefined : { rotate: 360 }}
        transition={{
          duration: 0.9,
          ease: 'linear',
          repeat: Infinity,
        }}
      />
      <span className="loader__label">{label}</span>
    </div>
  )
}

export default Loader
