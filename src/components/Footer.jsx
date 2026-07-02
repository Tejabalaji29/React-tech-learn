import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="footer">
      <p>SecondMind helps you turn scattered thoughts into clear next steps.</p>
      <nav aria-label="Footer navigation">
        <Link to="/">Home</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/login">Log in</Link>
      </nav>
    </footer>
  )
}

export default Footer
