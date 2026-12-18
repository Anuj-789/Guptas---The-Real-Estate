import { useMemo, useState } from 'react'
import { Search, SlidersHorizontal } from 'lucide-react'
import { properties } from '../data/properties'
import PropertyCard from '../components/PropertyCard.jsx'
import SectionHeading from '../components/SectionHeading.jsx'

const types = ['All', 'Villa', 'Apartment', 'Penthouse', 'Bungalow', 'Farmhouse', 'Estate', 'Commercial']

export default function Properties() {
  const [query, setQuery] = useState('')
  const [type, setType] = useState('All')
  const [sort, setSort] = useState('featured')

  const filtered = useMemo(() => {
    let list = properties.filter(p =>
      (type === 'All' || p.type === type) &&
      (p.title.toLowerCase().includes(query.toLowerCase()) || p.location.toLowerCase().includes(query.toLowerCase()))
    )
    if (sort === 'low') list = [...list].sort((a, b) => parseFloat(a.price.replace(/[^0-9.]/g, '')) - parseFloat(b.price.replace(/[^0-9.]/g, '')))
    if (sort === 'high') list = [...list].sort((a, b) => parseFloat(b.price.replace(/[^0-9.]/g, '')) - parseFloat(a.price.replace(/[^0-9.]/g, '')))
    return list
  }, [query, type, sort])

  return (
    <>
      <section className="bg-forest-950 pb-16 pt-36 text-ivory">
        <div className="container-custom">
          <p className="eyebrow text-gold">Our Collection</p>
          <h1 className="mt-4 text-5xl sm:text-6xl">Properties</h1>
          <p className="mt-4 max-w-xl text-ivory/60">A curated portfolio of homes, estates and commercial spaces across North India.</p>
        </div>
      </section>

      <section className="container-custom -mt-8 pb-24">
        <div className="bg-white p-6 shadow-soft">
          <div className="grid gap-4 md:grid-cols-[1fr_auto_auto]">
            <div className="relative">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-forest-900/40" />
              <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search by name or location" className="input-field pl-11" />
            </div>
            <select value={type} onChange={e => setType(e.target.value)} className="input-field min-w-40">
              {types.map(t => <option key={t}>{t}</option>)}
            </select>
            <select value={sort} onChange={e => setSort(e.target.value)} className="input-field min-w-40">
              <option value="featured">Featured</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
            </select>
          </div>
        </div>

        <div className="mb-8 mt-10 flex items-center gap-2 text-sm text-forest-900/55">
          <SlidersHorizontal size={16} /> {filtered.length} properties found
        </div>

        {filtered.length ? (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((p, i) => <PropertyCard key={p.id} property={p} index={i} />)}
          </div>
        ) : (
          <div className="border border-forest-900/10 bg-white py-20 text-center">
            <h3 className="font-display text-3xl">No properties match your search</h3>
            <p className="mt-2 text-sm text-forest-900/55">Try a different location or property type.</p>
          </div>
        )}
      </section>
    </>
  )
}
