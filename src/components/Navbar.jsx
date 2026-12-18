import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X, Heart, Phone } from 'lucide-react'
import { useFavorites } from '../context/FavoritesContext.jsx'

const links = [
  { name: 'Home', to: '/' },
  { name: 'Properties', to: '/properties' },
  { name: 'About Us', to: '/about' },
  { name: 'Services', to: '/services' },
  { name: 'Our Projects', to: '/projects' },
  { name: 'Contact', to: '/contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { favorites } = useFavorites()
  const location = useLocation()
  const isHome = location.pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [location.pathname])

  const solid = scrolled || !isHome

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${solid ? 'bg-forest-950/95 shadow-lg backdrop-blur' : 'bg-gradient-to-b from-forest-950/80 to-transparent'}`}>
      <div className="container-custom flex h-20 items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center border border-gold font-display text-xl text-gold">G</span>
          <span>
            <span className="block font-display text-2xl tracking-wide text-ivory">GUPTAS</span>
            <span className="block text-[9px] uppercase tracking-[0.32em] text-gold">Real Estate & Properties</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {links.map(link => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) => `text-xs font-bold uppercase tracking-[0.16em] transition ${isActive ? 'text-gold' : 'text-ivory/85 hover:text-gold'}`}
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <Link to="/properties" className="relative hidden text-ivory sm:block" aria-label="Saved properties">
            <Heart size={20} />
            {favorites.length > 0 && (
              <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-gold text-[10px] font-bold text-forest-950">{favorites.length}</span>
            )}
          </Link>
          <a href="tel:+919999999999" className="hidden items-center gap-2 text-xs font-bold uppercase tracking-widest text-gold md:flex">
            <Phone size={15} /> +91 7480982980
          </a>
          <button onClick={() => setOpen(!open)} className="text-ivory lg:hidden" aria-label="Toggle menu">
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-forest-950 px-5 pb-6 pt-2 lg:hidden">
          {links.map(link => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) => `block border-b border-white/5 py-4 text-sm uppercase tracking-widest ${isActive ? 'text-gold' : 'text-ivory'}`}
            >
              {link.name}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  )
}
