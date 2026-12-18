import { MapPin, Phone, Mail, Clock } from 'lucide-react'
import EnquiryForm from '../components/EnquiryForm.jsx'
import { img } from '../utils/images'

export default function Contact() {
  return (
    <>
      <section className="bg-forest-950 pb-16 pt-36 text-ivory">
        <div className="container-custom">
          <p className="eyebrow text-gold">Get in Touch</p>
          <h1 className="mt-4 text-5xl sm:text-6xl">Contact Us</h1>
          <p className="mt-4 max-w-xl text-ivory/60">Whether you are buying, selling or simply exploring, we would be glad to hear from you.</p>
        </div>
      </section>

      <section className="container-custom grid gap-12 py-20 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <h2 className="text-4xl">Let’s start a conversation.</h2>
          <p className="mt-4 text-base leading-8 text-forest-900/60">Share a few details and our team will respond personally, usually within one working day.</p>

          <div className="mt-10 space-y-6">
            {[
              [MapPin, 'Visit Us', 'Guptas Real Estate, Purani Bazar, Ramnagar, West-Champaran, Bihar 845106'],
              [Phone, 'Call Us', '+91 7480982980'],
              [Mail, 'Email Us', 'aknuj2378@gmail.com'],
              [Clock, 'Office Hours', 'Monday – Saturday, 10:00 AM – 7:00 PM']
            ].map(([Icon, label, value]) => (
              <div key={label} className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-forest-950 text-gold"><Icon size={19} /></div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-gold-dark">{label}</p>
                  <p className="mt-1 text-sm leading-6 text-forest-900/70">{value}</p>
                </div>
              </div>
            ))}
          </div>

          <img src={img('photo-1600607687939-ce8a6c25118c', 1000)} alt="Guptas office interior" className="mt-10 h-56 w-full object-cover" />
        </div>

        <div className="border border-forest-900/10 bg-white p-8 shadow-soft sm:p-10">
          <h2 className="text-3xl">Send an enquiry</h2>
          <p className="mb-7 mt-2 text-sm leading-6 text-forest-900/55">All fields marked required help us respond better.</p>
          <EnquiryForm />
        </div>
      </section>
    </>
  )
}
