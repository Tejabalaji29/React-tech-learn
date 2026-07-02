import { NavLink } from 'react-router-dom'
import Button from './Button'
import '../styles/Navbar.css'

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Dashboard', to: '/dashboard' },
]

function Navbar() {
  return (
    <header className="navbar">
      <NavLink className="navbar__brand" to="/" aria-label="SecondMind home">
        SecondMind
      </NavLink>

      <nav className="navbar__links" aria-label="Primary navigation">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            className={({ isActive }) =>
              isActive ? 'navbar__link navbar__link--active' : 'navbar__link'
            }
            to={item.to}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="navbar__actions" aria-label="Account actions">
        <NavLink className="navbar__link" to="/login">
          Log in
        </NavLink>
        <Button className="navbar__button" to="/register">
          Get started
        </Button>
      </div>
    </header>
  )
}

export default Navbar
