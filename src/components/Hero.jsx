import { motion } from 'framer-motion'
import { FiArrowRight, FiCheckCircle } from 'react-icons/fi'
import heroImage from '../assets/hero.png'
import Button from './Button'
import '../styles/Hero.css'

const highlights = ['Capture fast', 'Sort gently', 'Act clearly']

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <motion.div
        className="hero__copy"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <p className="page__eyebrow">Thoughts, organized</p>
        <h1 id="hero-title">SecondMind</h1>
        <p className="hero__lead">
          A calm workspace for capturing ideas, shaping priorities, and keeping
          your next move visible.
        </p>

        <div className="hero__actions">
          <Button to="/register">
            Get started <FiArrowRight aria-hidden="true" />
          </Button>
          <Button to="/dashboard" variant="secondary">
            View dashboard
          </Button>
        </div>

        <ul className="hero__highlights" aria-label="Product highlights">
          {highlights.map((item) => (
            <li key={item}>
              <FiCheckCircle aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
      </motion.div>

      <motion.div
        className="hero__visual"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.1, ease: 'easeOut' }}
      >
        <img
          src={heroImage}
          alt="SecondMind workspace preview"
          loading="eager"
        />
      </motion.div>
    </section>
  )
}

export default Hero
