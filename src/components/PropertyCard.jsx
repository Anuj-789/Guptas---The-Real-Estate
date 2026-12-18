import { Link } from 'react-router-dom'
import { Heart, MapPin, BedDouble, Bath, Maximize } from 'lucide-react'
import { motion } from 'framer-motion'
import { useFavorites } from '../context/FavoritesContext.jsx'

export default function PropertyCard({ property, index = 0 }) {
  const { favorites, toggleFavorite } = useFavorites()
  const saved = favorites.includes(property.id)

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05, duration: 0.45 }}
      className="group overflow-hidden border border-forest-900/10 bg-white shadow-sm transition hover:shadow-soft"
    >
      <div className="relative h-72 overflow-hidden">
        <img src={property.image} alt={property.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" loading="lazy" />
        <span className="absolute left-4 top-4 bg-forest-950/90 px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-gold">{property.status}</span>
        <button
          onClick={() => toggleFavorite(property.id)}
          className={`absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full backdrop-blur transition ${saved ? 'bg-gold text-forest-950' : 'bg-white/90 text-forest-900 hover:bg-gold'}`}
          aria-label="Save property"
        >
          <Heart size={18} fill={saved ? 'currentColor' : 'none'} />
        </button>
      </div>

      <div className="p-6">
        <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.22em] text-gold-dark">{property.type}</p>
        <h3 className="font-display text-2xl text-forest-950">{property.title}</h3>
        <p className="mt-2 flex items-center gap-1.5 text-sm text-forest-900/55"><MapPin size={15} /> {property.location}</p>

        <div className="my-5 flex gap-5 border-y border-forest-900/10 py-4 text-xs text-forest-900/70">
          {property.beds > 0 && <span className="flex items-center gap-1.5"><BedDouble size={16} className="text-gold-dark" /> {property.beds} Beds</span>}
          <span className="flex items-center gap-1.5"><Bath size={16} className="text-gold-dark" /> {property.baths} Baths</span>
          <span className="flex items-center gap-1.5"><Maximize size={16} className="text-gold-dark" /> {property.area}</span>
        </div>

        <div className="flex items-center justify-between">
          <p className="font-display text-2xl text-forest-950">{property.price}</p>
          <Link to={`/properties/${property.id}`} className="text-xs font-bold uppercase tracking-[0.18em] text-gold-dark transition hover:text-forest-950">View Details →</Link>
        </div>
      </div>
    </motion.article>
  )
}
