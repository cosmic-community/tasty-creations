import type { Location } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'
import StarRating from '@/components/StarRating'

interface LocationCardProps {
  location: Location
}

export default function LocationCard({ location }: LocationCardProps) {
  const name = getMetafieldValue(location.metadata?.restaurant_name) || location.title
  const address = getMetafieldValue(location.metadata?.address)
  const phone = getMetafieldValue(location.metadata?.phone)
  const email = getMetafieldValue(location.metadata?.email)
  const hours = getMetafieldValue(location.metadata?.hours)
  const reservationUrl = getMetafieldValue(location.metadata?.reservation_url)
  const reservationNotes = getMetafieldValue(location.metadata?.reservation_notes)
  const imageUrl = location.metadata?.image?.imgix_url
  const stars = Number(getMetafieldValue(location.metadata?.michelin_stars)) || 0

  return (
    <div className="bg-ivory border border-taupe/15 flex flex-col md:flex-row overflow-hidden">
      {imageUrl && (
        <div className="md:w-2/5 h-64 md:h-auto flex-shrink-0">
          <img
            src={`${imageUrl}?w=800&h=800&fit=crop&auto=format,compress`}
            alt={name}
            width={400}
            height={400}
            className="w-full h-full object-cover"
          />
        </div>
      )}
      <div className="p-8 sm:p-10 flex-1">
        <div className="flex items-start justify-between gap-4 mb-4">
          <h2 className="font-display text-2xl sm:text-3xl text-charcoal">{name}</h2>
          {stars > 0 && <StarRating rating={stars} max={3} size="md" />}
        </div>

        <div className="space-y-3 font-body text-taupe text-sm mb-6">
          {address && <p className="leading-relaxed">{address}</p>}
          {phone && (
            <p>
              <a href={`tel:${phone}`} className="hover:text-gold transition-colors">
                {phone}
              </a>
            </p>
          )}
          {email && (
            <p>
              <a href={`mailto:${email}`} className="hover:text-gold transition-colors">
                {email}
              </a>
            </p>
          )}
        </div>

        {hours && (
          <div className="mb-6">
            <p className="font-body text-xs uppercase tracking-widest text-charcoal mb-2">
              Hours
            </p>
            <p className="font-body text-taupe text-sm whitespace-pre-line leading-relaxed">
              {hours}
            </p>
          </div>
        )}

        {reservationNotes && (
          <p className="font-body text-taupe text-sm italic mb-6 leading-relaxed">
            {reservationNotes}
          </p>
        )}

        {reservationUrl && (
          <a
            href={reservationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-gold hover:bg-gold-light text-charcoal font-body font-medium tracking-wide px-7 py-3 transition-colors duration-300"
          >
            Reserve a Table
          </a>
        )}
      </div>
    </div>
  )
}