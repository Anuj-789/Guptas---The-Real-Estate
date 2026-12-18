import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail, Instagram, Facebook, Linkedin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-forest-950 text-ivory">
      <div className="container-custom grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="mb-5 flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center border border-gold font-display text-2xl text-gold">G</span>
            <div>
              <p className="font-display text-2xl tracking-wide">GUPTAS</p>
              <p className="text-[9px] uppercase tracking-[0.3em] text-gold">Real Estate & Properties</p>
            </div>
          </div>
          <p className="max-w-xs text-sm leading-7 text-ivory/65">Building legacies. Creating homes. A considered approach to exceptional residential and commercial property.</p>
        </div>

        <div>
          <h4 className="mb-5 text-lg text-gold">Explore</h4>
          <ul className="space-y-3 text-sm text-ivory/70">
            <li><Link to="/properties" className="hover:text-gold">Properties</Link></li>
            <li><Link to="/about" className="hover:text-gold">About Us</Link></li>
            <li><Link to="/services" className="hover:text-gold">Services</Link></li>
            <li><Link to="/projects" className="hover:text-gold">Our Projects</Link></li>
            <li><Link to="/contact" className="hover:text-gold">Contact Us</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-5 text-lg text-gold">Contact</h4>
          <ul className="space-y-4 text-sm text-ivory/70">
            <li className="flex gap-3"><MapPin size={18} className="shrink-0 text-gold" /> Guptas Real Estate, Purani Bazar, Ramnagar, West-Champaran, Bihar 845106</li>
            <li className="flex gap-3"><Phone size={18} className="shrink-0 text-gold" /> +91 7480982980</li>
            <li className="flex gap-3"><Mail size={18} className="shrink-0 text-gold" /> aknuj2378@gmail.com</li>
          </ul>
        </div>

        <div>
          <h4 className="mb-5 text-lg text-gold">Follow</h4>
          <div className="flex gap-3">
            {[Instagram, Facebook, Linkedin].map((Icon, i) => (
              <a key={i} href="#" className="flex h-10 w-10 items-center justify-center border border-white/15 text-ivory/70 transition hover:border-gold hover:text-gold" aria-label="Social link">
                <Icon size={17} />
              </a>
            ))}
          </div>
          <p className="mt-6 text-xs leading-6 text-ivory/45">Site content and property details are illustrative and should be verified before any transaction.</p>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs tracking-wider text-ivory/40">
        © {new Date().getFullYear()} Guptas Real Estate & Properties. All rights reserved.
      </div>
    </footer>
  )
}
