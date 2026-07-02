import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import Button from '../components/Button'
import '../styles/Auth.css'

function Register() {
  return (
    <section className="auth-page" aria-labelledby="register-title">
      <motion.div
        className="auth-card"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
      >
        <p className="page__eyebrow">Start fresh</p>
        <h1 id="register-title">Create account</h1>

        <form className="auth-form">
          <label>
            Name
            <input autoComplete="name" name="name" type="text" />
          </label>
          <label>
            Email
            <input autoComplete="email" name="email" type="email" />
          </label>
          <label>
            Password
            <input autoComplete="new-password" name="password" type="password" />
          </label>
          <Button className="auth-form__submit" type="submit">
            Create account
          </Button>
        </form>

        <p className="auth-card__note">
          Already have an account? <Link to="/login">Log in</Link>
        </p>
      </motion.div>
    </section>
  )
}

export default Register
