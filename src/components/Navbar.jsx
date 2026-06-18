import { useState, useEffect } from 'react'
import Logo from './Logo'


export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white shadow-md'
          : 'bg-transparent'
      }`}
      role="banner"
    >
      <nav
        className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between h-16"
        aria-label="Main navigation"
      >
        {/* Logo */}
        <a href="#" aria-label="RemoteRecruit home">
          <Logo />
        </a>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center gap-4">
          <a
            href="#signin"
            className={`text-sm font-semibold transition-colors duration-200 ${
              isScrolled ? 'text-gray-700 hover:text-primary' : 'text-white hover:text-white/80'
            }`}
          >
            Sign In
          </a>
          <a
            href="#signup"
            className="text-sm font-semibold px-5 py-2.5 rounded-2xl text-white transition-all duration-200 hover:opacity-90"
            style={{ backgroundColor: '#4BBEC8' }}
          >
            Sign Up
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden p-2 rounded-lg"
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          aria-expanded={isMobileOpen}
          aria-controls="mobile-menu"
          aria-label="Toggle navigation menu"
        >
          <span className="sr-only">Open menu</span>
          <div className="space-y-1.5">
            <span className={`block w-6 h-0.5 transition-all duration-200 ${isScrolled ? 'bg-gray-700' : 'bg-white'} ${isMobileOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block w-6 h-0.5 transition-all duration-200 ${isScrolled ? 'bg-gray-700' : 'bg-white'} ${isMobileOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-6 h-0.5 transition-all duration-200 ${isScrolled ? 'bg-gray-700' : 'bg-white'} ${isMobileOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </div>
        </button>
      </nav>

      {/* Mobile menu */}
      {isMobileOpen && (
        <div
          id="mobile-menu"
          className="lg:hidden bg-white shadow-xl border-t border-gray-100"
        >
          <div className="px-6 py-5 flex gap-3">
            <a
              href="#signin"
              className="flex-1 text-center text-sm font-semibold py-2.5 rounded-full border border-primary text-primary hover:bg-primary hover:text-white transition-all"
            >
              Sign In
            </a>
            <a
              href="#signup"
              className="flex-1 text-center text-sm font-semibold py-2.5 rounded-full bg-primary text-white hover:bg-primary-dark transition-all"
            >
              Sign Up
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
