import { Link, NavLink } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const Navbar = () => {
  const { logout } = useAuth()

  return (
    <header className="border-b border-slate-800 bg-slate-900/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/dashboard" className="text-xl font-semibold text-cyan-400">
          Quasar AI
        </Link>
        <div className="flex items-center gap-4">
          <NavLink to="/dashboard" className={({ isActive }) => (isActive ? 'text-cyan-300' : 'text-slate-300')}>
            Dashboard
          </NavLink>
          <NavLink to="/monitoring" className={({ isActive }) => (isActive ? 'text-cyan-300' : 'text-slate-300')}>
            Monitoring
          </NavLink>
          <button type="button" onClick={logout} className="rounded bg-rose-500 px-3 py-1 text-sm font-medium text-white">
            Logout
          </button>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
