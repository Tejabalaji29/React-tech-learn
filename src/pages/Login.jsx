import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import Button from '../components/Button'
import '../styles/Auth.css'

function Login() {
  return (
    <section className="auth-page" aria-labelledby="login-title">
      <motion.div
        className="auth-card"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
      >
        <p className="page__eyebrow">Welcome back</p>
        <h1 id="login-title">Log in</h1>

        <form className="auth-form">
          <label>
            Email
            <input autoComplete="email" name="email" type="email" />
          </label>
          <label>
            Password
            <input autoComplete="current-password" name="password" type="password" />
          </label>
          <Button className="auth-form__submit" type="submit">
            Log in
          </Button>
        </form>

        <p className="auth-card__note">
          New to SecondMind? <Link to="/register">Create an account</Link>
        </p>
      </motion.div>
    </section>
  )
}

export default Login
