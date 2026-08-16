import type { Metadata } from 'next'
import LocationCard from '@/components/LocationCard'
import { getLocations } from '@/lib/cosmic'

export const metadata: Metadata = {
  title: 'Locations',
  description:
    'Find Maison Lumière locations, hours, contact information, Michelin star ratings, and reservation details.',
  openGraph: {
    title: 'Locations | Maison Lumière',
    description: 'Find Maison Lumière locations, hours, and reservation details.',
  },
}

export default async function LocationsPage() {
  const locations = await getLocations()

  return (
    <div className="bg-ivory">
      <section className="py-20 sm:py-28 bg-charcoal text-center">
        <div className="max-w-3xl mx-auto px-6 sm:px-10">
          <p className="text-gold-light tracking-[0.3em] uppercase text-xs sm:text-sm mb-4 font-body">
            Visit Us
          </p>
          <h1 className="font-display text-4xl sm:text-5xl text-ivory mb-6">Locations</h1>
          <p className="font-body text-ivory/70 leading-relaxed">
            Each Maison Lumière address is an intimate destination in its own right. Reserve your
            table below.
          </p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-6 sm:px-10 py-20 sm:py-28">
        {locations.length === 0 ? (
          <p className="text-center font-body text-taupe">
            Location details are being updated. Please check back soon.
          </p>
        ) : (
          <div className="space-y-10">
            {locations.map((location) => (
              <LocationCard key={location.id} location={location} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}