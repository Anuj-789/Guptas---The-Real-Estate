import { Link, useParams } from 'react-router-dom'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import { MapPin, BedDouble, Bath, Maximize, Check, ArrowLeft, Heart, Phone } from 'lucide-react'
import { getProperty, properties } from '../data/properties'
import EnquiryForm from '../components/EnquiryForm.jsx'
import PropertyCard from '../components/PropertyCard.jsx'
import { useFavorites } from '../context/FavoritesContext.jsx'

export default function PropertyDetails() {
  const { id } = useParams()
  const property = getProperty(id)
  const { favorites, toggleFavorite } = useFavorites()

  if (!property) {
    return (
      <div className="container-custom flex min-h-[60vh] flex-col items-center justify-center pt-20 text-center">
        <h1 className="text-5xl">Property not found</h1>
        <Link to="/properties" className="btn-gold mt-6">Back to Properties</Link>
      </div>
    )
  }

  const saved = favorites.includes(property.id)
  const similar = properties.filter(p => p.id !== property.id).slice(0, 3)

  return (
    <>
      <section className="bg-forest-950 pb-14 pt-32 text-ivory">
        <div className="container-custom">
          <Link to="/properties" className="mb-6 inline-flex items-center gap-2 text-xs uppercase tracking-widest text-ivory/60 hover:text-gold"><ArrowLeft size={15} /> All Properties</Link>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="eyebrow text-gold">{property.type} · {property.status}</p>
              <h1 className="mt-3 text-4xl sm:text-5xl">{property.title}</h1>
              <p className="mt-3 flex items-center gap-2 text-ivory/60"><MapPin size={17} className="text-gold" /> {property.location}</p>
            </div>
            <div className="text-left md:text-right">
              <p className="text-xs uppercase tracking-widest text-ivory/50">Guide Price</p>
              <p className="font-display text-4xl text-gold">{property.price}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="container-custom py-12">
        <div className="relative">
          <Swiper modules={[Navigation, Pagination]} navigation pagination={{ clickable: true }} className="h-[420px] sm:h-[560px]">
            {property.gallery.map((src, i) => (
              <SwiperSlide key={i}><img src={src} alt={`${property.title} ${i + 1}`} className="h-full w-full object-cover" /></SwiperSlide>
            ))}
          </Swiper>
          <button onClick={() => toggleFavorite(property.id)} className={`absolute right-5 top-5 z-10 flex h-12 w-12 items-center justify-center rounded-full ${saved ? 'bg-gold text-forest-950' : 'bg-white/90 text-forest-900'}`}>
            <Heart size={20} fill={saved ? 'currentColor' : 'none'} />
          </button>
        </div>
      </section>

      <section className="container-custom grid gap-12 pb-24 lg:grid-cols-[1.6fr_1fr]">
        <div>
          <div className="grid grid-cols-2 gap-4 border border-forest-900/10 bg-white p-6 sm:grid-cols-4">
            {property.beds > 0 && <div className="text-center"><BedDouble className="mx-auto text-gold-dark" /><p className="mt-2 font-display text-xl">{property.beds}</p><p className="text-[10px] uppercase tracking-widest text-forest-900/45">Bedrooms</p></div>}
            <div className="text-center"><Bath className="mx-auto text-gold-dark" /><p className="mt-2 font-display text-xl">{property.baths}</p><p className="text-[10px] uppercase tracking-widest text-forest-900/45">Bathrooms</p></div>
            <div className="text-center"><Maximize className="mx-auto text-gold-dark" /><p className="mt-2 font-display text-xl">{property.area}</p><p className="text-[10px] uppercase tracking-widest text-forest-900/45">Area</p></div>
            <div className="text-center"><MapPin className="mx-auto text-gold-dark" /><p className="mt-2 font-display text-xl">{property.type}</p><p className="text-[10px] uppercase tracking-widest text-forest-900/45">Type</p></div>
          </div>

          <div className="mt-10">
            <h2 className="text-3xl">About this property</h2>
            <p className="mt-4 text-base leading-8 text-forest-900/65">{property.description}</p>
          </div>

          <div className="mt-10">
            <h2 className="text-3xl">Features & Amenities</h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {property.features.map(f => (
                <div key={f} className="flex items-center gap-3 border border-forest-900/10 bg-white px-4 py-3 text-sm">
                  <Check size={16} className="text-gold-dark" /> {f}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10 bg-forest-950 p-8 text-ivory">
            <h3 className="font-display text-2xl">Arrange a private viewing</h3>
            <p className="mt-2 text-sm leading-7 text-ivory/60">Speak with our team to schedule a visit or request the full property dossier.</p>
            <a href="tel:+919999999999" className="btn-gold mt-6"><Phone size={16} /> +91 99999 99999</a>
          </div>
        </div>

        <aside>
          <div className="border border-forest-900/10 bg-white p-7 shadow-soft">
            <h2 className="text-3xl">Enquire about this home</h2>
            <p className="mb-6 mt-2 text-sm leading-6 text-forest-900/55">Fill in your details and our team will respond personally.</p>
            <EnquiryForm property={property.title} />
          </div>
        </aside>
      </section>

      <section className="bg-white py-20">
        <div className="container-custom">
          <h2 className="mb-10 text-4xl">You may also like</h2>
          <div className="grid gap-8 md:grid-cols-3">
            {similar.map((p, i) => <PropertyCard key={p.id} property={p} index={i} />)}
          </div>
        </div>
      </section>
    </>
  )
}
