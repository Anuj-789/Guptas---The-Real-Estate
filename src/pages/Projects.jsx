import { Link } from 'react-router-dom'
import { MapPin } from 'lucide-react'
import { img } from '../utils/images'
import SectionHeading from '../components/SectionHeading.jsx'

const projects = [
  { name: 'The Ivory Residences', location: 'Gomti Nagar, Lucknow', status: 'Completed', year: '2023', image: img('photo-1600585154340-be6161a56a0c', 1200), text: 'A collection of 24 garden-facing homes with classical facades and quiet internal courtyards.' },
  { name: 'Forest Crest', location: 'Sultanpur Road, Lucknow', status: 'Completed', year: '2022', image: img('photo-1613490493576-7fde63acd811', 1200), text: 'Eight private estates set within mature woodland, designed around light, air and privacy.' },
  { name: 'The Golden Square', location: 'Vibhuti Khand, Lucknow', status: 'Ongoing', year: '2027', image: img('photo-1512917774080-9991f1c4c750', 1200), text: 'A boutique commercial address with a landscaped podium, café court and flexible office floors.' },
  { name: 'Heritage Lane', location: 'Hazratganj, Lucknow', status: 'Ongoing', year: '2026', image: img('photo-1564013799919-ab600027ffc6', 1200), text: 'A sensitive restoration of four heritage bungalows around a shared garden and community pavilion.' },
  { name: 'The Orchard Houses', location: 'Kanpur Road, Lucknow', status: 'Upcoming', year: '2028', image: img('photo-1600596542815-ffad4c1539a9', 1200), text: 'Twelve farmhouse plots with shared orchards, walking trails and a simple clubhouse.' },
  { name: 'Ivory Court', location: 'Noida Extension, NCR', status: 'Upcoming', year: '2028', image: img('photo-1600607687939-ce8a6c25118c', 1200), text: 'A low-rise residential community built around a central green and a residents’ pavilion.' }
]

export default function Projects() {
  return (
    <>
      <section className="bg-forest-950 pb-16 pt-36 text-ivory">
        <div className="container-custom">
          <p className="eyebrow text-gold">Portfolio</p>
          <h1 className="mt-4 text-5xl sm:text-6xl">Our Projects</h1>
          <p className="mt-4 max-w-2xl text-ivory/60">A look at the places we have built, are building and are planning next.</p>
        </div>
      </section>

      <section className="container-custom py-24">
        <div className="grid gap-10 md:grid-cols-2">
          {projects.map((p, i) => (
            <article key={p.name} className={`group ${i % 3 === 0 ? 'md:col-span-2' : ''}`}>
              <div className={`relative overflow-hidden ${i % 3 === 0 ? 'h-[420px]' : 'h-[340px]'}`}>
                <img src={p.image} alt={p.name} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                <span className={`absolute left-5 top-5 px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest ${p.status === 'Completed' ? 'bg-forest-950 text-gold' : p.status === 'Ongoing' ? 'bg-gold text-forest-950' : 'bg-white text-forest-950'}`}>{p.status}</span>
              </div>
              <div className="border border-t-0 border-forest-900/10 bg-white p-7">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="font-display text-3xl">{p.name}</h2>
                    <p className="mt-2 flex items-center gap-1.5 text-sm text-forest-900/55"><MapPin size={15} /> {p.location}</p>
                  </div>
                  <span className="font-display text-2xl text-gold-dark">{p.year}</span>
                </div>
                <p className="mt-4 text-sm leading-7 text-forest-900/60">{p.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="container-custom pb-24 text-center">
        <SectionHeading center title="Have a project in mind?" text="We are always open to thoughtful collaborations and land opportunities." />
        <Link to="/contact" className="btn-gold mt-8">Talk to Us</Link>
      </section>
    </>
  )
}
