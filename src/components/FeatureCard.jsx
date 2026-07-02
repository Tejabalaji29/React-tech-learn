import { motion } from 'framer-motion'

function FeatureCard({ description, icon: Icon, index = 0, title }) {
  return (
    <motion.article
      className="feature-card"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.45, delay: index * 0.08, ease: 'easeOut' }}
    >
      {Icon ? (
        <span className="feature-card__icon" aria-hidden="true">
          <Icon />
        </span>
      ) : null}
      <h2>{title}</h2>
      <p>{description}</p>
    </motion.article>
  )
}

export default FeatureCard
