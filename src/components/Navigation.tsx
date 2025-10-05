import { motion } from 'framer-motion'
import { Link, useLocation } from 'react-router-dom'

export default function Navigation() {
  const location = useLocation()

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Our Story', path: '/about' },
    { name: 'Events', path: '/events' },
    { name: 'RSVP', path: '/rsvp' },
  ]

  return (
    <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
            className="text-2xl font-serif text-secondary-600"
        >
          <Link to="/">Sarah & Michael</Link>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="hidden md:flex space-x-8"
        >
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className={`transition-colors ${
                location.pathname === item.path
                  ? 'text-secondary-600 font-medium'
                  : 'text-gray-700 hover:text-secondary-600'
              }`}
            >
              {item.name}
            </Link>
          ))}
        </motion.div>

        {/* Mobile menu button */}
        <motion.button
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="md:hidden text-gray-700 hover:text-secondary-600"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </motion.button>
      </div>
    </nav>
  )
}
