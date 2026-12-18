import { Home, Building2, KeyRound, FileCheck2, LineChart, Handshake } from 'lucide-react'
import { Link } from 'react-router-dom'
import SectionHeading from '../components/SectionHeading.jsx'

const services = [
  { icon: Home, title: 'Residential Advisory', text: 'Help finding the right villa, apartment, bungalow or farmhouse for your stage of life.' },
  { icon: Building2, title: 'Commercial Property', text: 'Offices, retail and investment floors selected for location, footfall and long-term value.' },
  { icon: KeyRound, title: 'Buying & Selling', text: 'End-to-end support with pricing, marketing, shortlisting and negotiation.' },
  { icon: FileCheck2, title: 'Documentation Support', text: 'Guidance through due diligence, agreements and registration with trusted legal partners.' },
  { icon: LineChart, title: 'Investment Guidance', text: 'Clear, practical advice on emerging corridors and property with enduring demand.' },
  { icon: Handshake, title: 'NRI & Relocation', text: 'Remote viewings, video walkthroughs and coordinated handover for clients living abroad.' }
]

export default function Services() {
  return (
    <>
      <section className="bg-forest-950 pb-16 pt-36 text-ivory">
        <div className="container-custom">
          <p className="eyebrow text-gold">What We Do</p>
          <h1 className="mt-4 text-5xl sm:text-6xl">Our Services</h1>
          <p className="mt-4 max-w-2xl text-ivory/60">Considered advice and practical support across every part of the property journey.</p>
        </div>
      </section>

      <section className="container-custom py-24">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map(({ icon: Icon, title, text }) => (
            <div key={title} className="group border border-forest-900/10 bg-white p-9 transition hover:border-gold hover:shadow-soft">
              <div className="flex h-14 w-14 items-center justify-center bg-forest-50 text-gold-dark transition group-hover:bg-forest-950 group-hover:text-gold">
                <Icon size={26} />
              </div>
              <h2 className="mt-6 font-display text-2xl">{title}</h2>
              <p className="mt-3 text-sm leading-7 text-forest-900/60">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="container-custom grid gap-12 lg:grid-cols-2">
          <SectionHeading eyebrow="Our Process" title="Simple, clear and personal" text="A structured process that keeps you informed at every stage — without the pressure." />
          <div className="space-y-6">
            {[
              ['01', 'Conversation', 'We begin with your requirements, budget, timeline and the life you want to build.'],
              ['02', 'Shortlist', 'We present a focused selection of properties that genuinely fit your brief.'],
              ['03', 'Site Visits', 'We arrange visits and share honest observations about each property.'],
              ['04', 'Closure', 'We support negotiation, paperwork and handover through to the final key.']
            ].map(([num, title, text]) => (
              <div key={num} className="flex gap-5 border-b border-forest-900/10 pb-6">
                <span className="font-display text-2xl text-gold">{num}</span>
                <div>
                  <h3 className="font-display text-xl">{title}</h3>
                  <p className="mt-1 text-sm leading-7 text-forest-900/55">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-custom py-24 text-center">
        <h2 className="text-4xl">Not sure where to begin?</h2>
        <p className="mx-auto mt-4 max-w-xl text-forest-900/60">Tell us what you have in mind. We will help you take the first step.</p>
        <Link to="/contact" className="btn-gold mt-8">Book a Consultation</Link>
      </section>
    </>
  )
}
