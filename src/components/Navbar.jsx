import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Scissors } from 'lucide-react'

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Contact', path: '/contact' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsOpen(false)
  }, [location.pathname])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-lg shadow-primary/5'
          : 'bg-white/70 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center gap-2.5 no-underline group">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary-dark rounded-xl flex items-center justify-center group-hover:shadow-lg group-hover:shadow-primary/30 transition-shadow">
              <Scissors className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="heading text-xl font-bold text-text">ClickAI</span>
              <span className="block text-[10px] text-text-light tracking-[0.2em] uppercase -mt-0.5 font-medium">
                Beauty Parlours
              </span>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`relative px-4 py-2 text-sm font-medium tracking-wide no-underline transition-all duration-300 rounded-lg ${
                  location.pathname === link.path
                    ? 'text-primary-dark bg-primary/10'
                    : 'text-text-light hover:text-primary-dark hover:bg-primary/5'
                }`}
              >
                {link.name}
                {location.pathname === link.path && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-5 h-0.5 bg-primary-dark rounded-full" />
                )}
              </Link>
            ))}
            <Link
              to="/contact"
              className="ml-4 bg-gradient-to-r from-primary-dark to-accent text-white px-7 py-2.5 rounded-full text-sm font-semibold no-underline hover:shadow-lg hover:shadow-primary/30 hover:-translate-y-0.5 transition-all duration-300"
            >
              Book Now
            </Link>
          </div>

          <button
            className="md:hidden p-2 text-text hover:text-primary-dark transition-colors bg-transparent border-0 cursor-pointer"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-400 ease-in-out ${
          isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-white border-t border-cream-dark px-4 py-5 space-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={`block px-4 py-3 rounded-xl text-sm font-medium no-underline transition-all ${
                location.pathname === link.path
                  ? 'bg-gradient-to-r from-primary/10 to-transparent text-primary-dark'
                  : 'text-text-light hover:bg-cream hover:text-text'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <Link
            to="/contact"
            onClick={() => setIsOpen(false)}
            className="block text-center bg-gradient-to-r from-primary-dark to-accent text-white px-6 py-3 rounded-full text-sm font-semibold no-underline mt-3"
          >
            Book Now
          </Link>
        </div>
      </div>
    </nav>
  )
}
