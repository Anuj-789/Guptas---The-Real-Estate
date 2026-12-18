import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="container-custom flex min-h-[70vh] flex-col items-center justify-center pt-20 text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-4 text-6xl">Page not found</h1>
      <p className="mt-4 text-forest-900/55">The page you are looking for does not exist or has moved.</p>
      <Link to="/" className="btn-gold mt-8">Return Home</Link>
    </div>
  )
}
