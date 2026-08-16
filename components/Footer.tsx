import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-charcoal text-ivory/70">
      <div className="max-w-6xl mx-auto px-6 sm:px-10 py-16 grid grid-cols-1 sm:grid-cols-3 gap-10">
        <div>
          <h3 className="font-display text-2xl text-ivory mb-4">Maison Lumière</h3>
          <p className="font-body text-sm leading-relaxed max-w-xs">
            An editorial celebration of refined French cuisine, seasonal ingredients, and quiet
            luxury.
          </p>
        </div>

        <div>
          <p className="font-body text-xs uppercase tracking-widest text-ivory mb-4">Explore</p>
          <nav className="flex flex-col gap-2.5 font-body text-sm">
            <Link href="/menu" className="hover:text-gold transition-colors">
              Menu
            </Link>
            <Link href="/locations" className="hover:text-gold transition-colors">
              Locations
            </Link>
            <Link href="/reviews" className="hover:text-gold transition-colors">
              Press
            </Link>
          </nav>
        </div>

        <div>
          <p className="font-body text-xs uppercase tracking-widest text-ivory mb-4">
            Reservations
          </p>
          <p className="font-body text-sm leading-relaxed mb-4">
            Tables are limited and reserved well in advance. Visit our locations page to book your
            evening.
          </p>
          <Link
            href="/locations"
            className="inline-block text-gold hover:text-gold-light border-b border-gold/50 hover:border-gold-light transition-colors text-sm"
          >
            Reserve a Table →
          </Link>
        </div>
      </div>

      <div className="border-t border-ivory/10 py-6">
        <p className="text-center font-body text-xs text-ivory/50">
          © {new Date().getFullYear()} Maison Lumière. All rights reserved.
        </p>
      </div>
    </footer>
  )
}