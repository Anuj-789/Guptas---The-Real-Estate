import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, ShieldCheck, Gem, Handshake, MapPin } from 'lucide-react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination, EffectFade } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/effect-fade'
import { properties } from '../data/properties'
import PropertyCard from '../components/PropertyCard.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { img } from '../utils/images'

const heroSlides = [
  { image: img('photo-1600585154340-be6161a56a0c', 1900), title: 'Homes that hold a legacy', text: 'Exceptional residences, chosen with care.' },
  { image: img('photo-1613490493576-7fde63acd811', 1900), title: 'Space to live beautifully', text: 'Private estates and villas across Lucknow.' },
  { image: img('photo-1512917774080-9991f1c4c750', 1900), title: 'A considered address', text: 'Traditional luxury, modern comfort.' },
]

export default function Home() {
  return (
    <>
      <section className="relative h-screen min-h-[640px]">
        <Swiper
          modules={[Autoplay, Pagination, EffectFade]}
          effect="fade"
          autoplay={{ delay: 5500, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          loop
          className="h-full"
        >
          {heroSlides.map((slide, i) => (
            <SwiperSlide key={i}>
              <div className="relative h-full">
                <img src={slide.image} alt="Luxury property" className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-r from-forest-950/85 via-forest-950/45 to-transparent" />
                <div className="container-custom absolute inset-0 flex items-center">
                  <motion.div initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="max-w-3xl pt-16">
                    <p className="eyebrow mb-5 text-gold">Guptas Real Estate & Properties</p>
                    <h1 className="text-5xl leading-[1.08] text-ivory sm:text-6xl lg:text-7xl">{slide.title}</h1>
                    <p className="mt-6 max-w-xl text-lg leading-8 text-ivory/75">{slide.text}</p>
                    <div className="mt-9 flex flex-wrap gap-4">
                      <Link to="/properties" className="btn-gold">Explore Properties <ArrowRight size={16} /></Link>
                      <Link to="/contact" className="btn-outline">Book a Consultation</Link>
                    </div>
                  </motion.div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
        <div className="absolute bottom-8 right-8 z-10 hidden border border-gold/40 bg-forest-950/80 px-6 py-4 backdrop-blur md:block">
          <p className="font-display text-xl text-gold">Building Legacies.</p>
          <p className="font-display text-xl text-ivory">Creating Homes.</p>
        </div>
      </section>

      <section className="bg-forest-950 py-12 text-ivory">
        <div className="container-custom grid grid-cols-2 gap-8 md:grid-cols-4">
          {[['15+', 'Years of Trust'], ['250+', 'Homes Delivered'], ['40+', 'Premium Projects'], ['100%', 'Client Focus']].map(([num, label]) => (
            <div key={label} className="text-center">
              <p className="font-display text-4xl text-gold">{num}</p>
              <p className="mt-2 text-[10px] uppercase tracking-[0.24em] text-ivory/55">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-custom py-24">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading eyebrow="Featured Collection" title="A selection of exceptional homes" text="Each property is chosen for its craft, its setting and the life it makes possible." />
          <Link to="/properties" className="shrink-0 text-xs font-bold uppercase tracking-[0.2em] text-gold-dark hover:text-forest-950">View All Properties →</Link>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {properties.slice(0, 6).map((p, i) => <PropertyCard key={p.id} property={p} index={i} />)}
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="container-custom grid items-center gap-14 lg:grid-cols-2">
          <div className="relative">
            <img src={img('photo-1600607687939-ce8a6c25118c', 1200)} alt="Elegant interior" className="h-[520px] w-full object-cover" />
            <div className="absolute -bottom-8 -right-4 hidden max-w-xs bg-forest-950 p-8 text-ivory lg:block">
              <p className="font-display text-3xl text-gold">Since 2009</p>
              <p className="mt-3 text-sm leading-7 text-ivory/65">A family-led practice built on trust, transparency and a genuine love for beautiful homes.</p>
            </div>
          </div>
          <div>
            <SectionHeading eyebrow="About Guptas" title="More than a transaction. A place to build your future." text="At Guptas Real Estate, we believe finding the right property is about finding a place to belong. We showcase exceptional residential and commercial properties while making the journey professional, transparent and seamless." />
            <p className="mt-5 text-base leading-8 text-forest-900/65">Our commitment is built on trust and a passion for helping people find spaces that truly feel like their own.</p>
            <div className="mt-8 border-l-2 border-gold pl-5">
              <p className="font-display text-xl text-forest-950">Anuj Gupta</p>
              <p className="text-xs uppercase tracking-[0.2em] text-gold-dark">Founder & Owner</p>
            </div>
            <Link to="/about" className="btn-gold mt-9">Our Story <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>

      <section className="container-custom py-24">
        <SectionHeading center eyebrow="How We Help" title="A thoughtful way to find property" text="From the first conversation to the final key, every step is handled with care." />
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {[
            [ShieldCheck, 'Trust & Transparency', 'Clear information, honest advice and no pressure. You always know where you stand.'],
            [Gem, 'Curated Properties', 'A considered collection of homes and commercial spaces, chosen for quality and long-term value.'],
            [Handshake, 'End-to-End Support', 'Site visits, documentation and negotiation — guided by one dedicated team throughout.']
          ].map(([Icon, title, text]) => (
            <div key={title} className="border border-forest-900/10 bg-white p-9 transition hover:-translate-y-1 hover:shadow-soft">
              <Icon size={30} className="text-gold-dark" />
              <h3 className="mt-6 font-display text-2xl text-forest-950">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-forest-900/60">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="relative py-28">
        <img src={img('photo-1600596542815-ffad4c1539a9', 1900)} alt="Luxury home at dusk" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-forest-950/80" />
        <div className="container-custom relative text-center">
          <p className="eyebrow text-gold">Private Consultation</p>
          <h2 className="mx-auto mt-4 max-w-3xl text-4xl leading-tight text-ivory sm:text-5xl">Let us help you find a home worth coming back to.</h2>
          <p className="mx-auto mt-5 max-w-xl text-ivory/65">Share what you are looking for. We will shortlist properties that genuinely fit.</p>
          <Link to="/contact" className="btn-gold mt-9">Speak With Our Team <ArrowRight size={16} /></Link>
        </div>
      </section>

      <section className="container-custom py-24">
        <div className="grid gap-10 border border-forest-900/10 bg-white p-8 md:grid-cols-3 md:p-12">
          {[
            ['Lucknow', 'Civil Lines · Gomti Nagar · Hazratganj'],
            ['NCR', 'Noida · Greater Noida · Gurugram'],
            ['Uttarakhand', 'Nainital · Bhimtal · Ramnagar']
          ].map(([city, areas]) => (
            <div key={city} className="flex gap-4">
              <MapPin className="mt-1 shrink-0 text-gold-dark" />
              <div>
                <h3 className="font-display text-2xl text-forest-950">{city}</h3>
                <p className="mt-1 text-sm leading-6 text-forest-900/55">{areas}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
