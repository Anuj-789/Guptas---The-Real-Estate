import { Link } from 'react-router-dom'
import { ShieldCheck, Eye, HeartHandshake, Award } from 'lucide-react'
import SectionHeading from '../components/SectionHeading.jsx'
import { img } from '../utils/images'

export default function About() {
  return (
    <>
      <section className="relative flex min-h-[480px] items-end pb-16 pt-36 text-ivory">
        <img src={img('photo-1600585154526-990dced4db0d', 1900)} alt="Guptas Real Estate" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-forest-950/75" />
        <div className="container-custom relative">
          <p className="eyebrow text-gold">Our Story</p>
          <h1 className="mt-4 max-w-3xl text-5xl leading-tight sm:text-6xl">A family-led practice built on trust.</h1>
        </div>
      </section>

      <section className="container-custom grid items-center gap-14 py-24 lg:grid-cols-2">
        <div>
          <SectionHeading eyebrow="About Guptas" title="Finding a place to build your future." />
          <div className="mt-6 space-y-5 text-base leading-8 text-forest-900/65">
            <p>At Guptas Real Estate, we believe that finding the right property is more than just a transaction — it’s about finding a place to build your future.</p>
            <p>We are dedicated to showcasing exceptional residential and commercial properties while providing a professional and seamless property discovery experience.</p>
            <p>Our commitment is built on trust, transparency and a passion for helping people find spaces that truly feel like their own.</p>
          </div>
          <div className="mt-8 border-l-2 border-gold pl-5">
            <p className="font-display text-2xl text-forest-950">Anuj Gupta</p>
            <p className="text-xs uppercase tracking-[0.2em] text-gold-dark">Founder & Owner</p>
          </div>
        </div>
        <div className="relative">
          <img src={img('photo-1600607687920-4e2a09cf159d', 1200)} alt="Founder's vision" className="h-[540px] w-full object-cover" />
          <div className="absolute -bottom-6 -left-5 bg-gold p-7 text-forest-950">
            <p className="font-display text-4xl">15+</p>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em]">Years of experience</p>
          </div>
        </div>
      </section>

      <section className="bg-forest-950 py-24 text-ivory">
        <div className="container-custom">
          <SectionHeading light center eyebrow="What Guides Us" title="Values that shape every decision" />
          <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {[
              [ShieldCheck, 'Trust', 'We say what we mean and stand behind every recommendation.'],
              [Eye, 'Transparency', 'Clear pricing, honest information and no hidden surprises.'],
              [HeartHandshake, 'Care', 'We listen first, then guide you towards the right home.'],
              [Award, 'Craft', 'We value good design, quality construction and lasting materials.']
            ].map(([Icon, title, text]) => (
              <div key={title} className="border border-white/10 p-8">
                <Icon className="text-gold" size={28} />
                <h3 className="mt-5 font-display text-2xl">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-ivory/55">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-custom py-24 text-center">
        <p className="eyebrow">Building Legacies. Creating Homes.</p>
        <h2 className="mx-auto mt-4 max-w-3xl text-4xl leading-tight sm:text-5xl">Let’s find a space that truly feels like yours.</h2>
        <Link to="/contact" className="btn-gold mt-8">Start a Conversation</Link>
      </section>
    </>
  )
}
