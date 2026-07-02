import { FiCompass, FiLayers, FiZap } from 'react-icons/fi'
import FeatureCard from '../components/FeatureCard'
import Hero from '../components/Hero'
import '../styles/LandingPage.css'

const features = [
  {
    title: 'Capture without friction',
    description:
      'Drop ideas quickly, then return when you have the attention to shape them.',
    icon: FiZap,
  },
  {
    title: 'See what matters',
    description:
      'Group thoughts into priorities so your next step is easier to choose.',
    icon: FiCompass,
  },
  {
    title: 'Keep context close',
    description:
      'Create a simple workspace that keeps decisions, notes, and momentum together.',
    icon: FiLayers,
  },
]

function LandingPage() {
  return (
    <>
      <Hero />
      <section className="landing-section" aria-labelledby="features-title">
        <div className="landing-section__header">
          <p className="page__eyebrow">Core workflow</p>
          <h2 id="features-title">Designed for clear thinking</h2>
        </div>

        <div className="feature-grid">
          {features.map((feature, index) => (
            <FeatureCard key={feature.title} index={index} {...feature} />
          ))}
        </div>
      </section>
    </>
  )
}

export default LandingPage
