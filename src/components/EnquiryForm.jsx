import { useForm } from 'react-hook-form'
import { useState } from 'react'
import { CheckCircle2, Loader2 } from 'lucide-react'
import { sendEnquiry } from '../utils/api'

export default function EnquiryForm({ property = '' }) {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm()
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')

  const onSubmit = async (data) => {
    setError('')
    try {
      await sendEnquiry({ ...data, property })
      const existing = JSON.parse(localStorage.getItem('guptas_enquiries') || '[]')
      localStorage.setItem('guptas_enquiries', JSON.stringify([...existing, { ...data, property, date: new Date().toISOString() }]))
      setSent(true)
      reset()
    } catch (e) {
      setError('Sorry, we could not send your message. Please try again or call us directly.')
    }
  }

  if (sent) {
    return (
      <div className="flex flex-col items-center justify-center bg-forest-50 p-8 text-center">
        <CheckCircle2 size={42} className="mb-4 text-gold-dark" />
        <h3 className="font-display text-2xl text-forest-950">Thank you</h3>
        <p className="mt-2 text-sm leading-7 text-forest-900/65">Your enquiry has been sent. Our team will get in touch shortly.</p>
        <button onClick={() => setSent(false)} className="mt-5 text-xs font-bold uppercase tracking-widest text-gold-dark">Send another</button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <input {...register('name', { required: 'Please enter your name' })} placeholder="Full name" className="input-field" />
          {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>}
        </div>
        <div>
          <input {...register('phone', { required: 'Please enter your phone', pattern: { value: /^[0-9+\-\s]{8,15}$/, message: 'Enter a valid phone number' } })} placeholder="Phone number" className="input-field" />
          {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone.message}</p>}
        </div>
      </div>
      <div>
        <input {...register('email', { required: 'Please enter your email', pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email' } })} type="email" placeholder="Email address" className="input-field" />
        {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>}
      </div>
      <div>
        <textarea {...register('message', { required: 'Please write a message' })} rows="4" placeholder={property ? `I would like to know more about ${property}` : 'Tell us what you are looking for'} className="input-field resize-none" />
        {errors.message && <p className="mt-1 text-xs text-red-600">{errors.message.message}</p>}
      </div>
      {error && <p className="bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
      <button type="submit" disabled={isSubmitting} className="btn-gold w-full disabled:opacity-60">
        {isSubmitting ? <><Loader2 size={16} className="animate-spin" /> Sending...</> : 'Send Enquiry'}
      </button>
    </form>
  )
}