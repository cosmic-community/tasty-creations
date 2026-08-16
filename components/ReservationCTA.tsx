import Link from 'next/link'

interface ReservationCTAProps {
  heading?: string
  subheading?: string
  ctaLabel?: string
  ctaHref?: string
}

export default function ReservationCTA({
  heading = 'Reserve Your Table',
  subheading = 'An evening at Maison Lumière is an invitation to savor the extraordinary. Tables are limited.',
  ctaLabel = 'Make a Reservation',
  ctaHref = '/locations',
}: ReservationCTAProps) {
  return (
    <section className="bg-charcoal py-20 sm:py-28">
      <div className="max-w-3xl mx-auto px-6 sm:px-10 text-center">
        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-ivory mb-6">
          {heading}
        </h2>
        <p className="font-body text-ivory/70 text-base sm:text-lg mb-10 leading-relaxed">
          {subheading}
        </p>
        <Link
          href={ctaHref}
          className="inline-block bg-gold hover:bg-gold-light text-charcoal font-body font-medium tracking-wide px-10 py-4 transition-colors duration-300"
        >
          {ctaLabel}
        </Link>
      </div>
    </section>
  )
}