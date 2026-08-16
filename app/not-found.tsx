import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-ivory px-6">
      <div className="text-center max-w-md">
        <p className="font-display text-6xl text-gold mb-4">404</p>
        <h1 className="font-display text-3xl text-charcoal mb-4">Page Not Found</h1>
        <p className="font-body text-taupe mb-8 leading-relaxed">
          The page you are looking for may have been moved or no longer exists.
        </p>
        <Link
          href="/"
          className="inline-block bg-gold hover:bg-gold-light text-charcoal font-body font-medium tracking-wide px-8 py-3 transition-colors duration-300"
        >
          Return Home
        </Link>
      </div>
    </div>
  )
}