import type { Metadata } from 'next'
import Link from 'next/link'
import Hero from '@/components/Hero'
import SignatureDishes from '@/components/SignatureDishes'
import ReservationCTA from '@/components/ReservationCTA'
import ReviewCard from '@/components/ReviewCard'
import { getSignatureDishes, getLocations, getReviews, getMetafieldValue } from '@/lib/cosmic'

export const metadata: Metadata = {
  title: 'Maison Lumière | Michelin-Starred Fine Dining',
  description:
    'Discover Maison Lumière, a Michelin-starred restaurant offering an editorial celebration of refined French cuisine, seasonal ingredients, and quiet luxury. Reserve your table today.',
  openGraph: {
    title: 'Maison Lumière | Michelin-Starred Fine Dining',
    description:
      'An editorial celebration of refined French cuisine, seasonal ingredients, and quiet luxury.',
    type: 'website',
  },
}

export default async function HomePage() {
  const [signatureDishes, locations, reviews] = await Promise.all([
    getSignatureDishes(),
    getLocations(),
    getReviews(),
  ])

  const primaryLocation = locations[0]
  const heroImage = primaryLocation?.metadata?.image?.imgix_url
  const featuredReviews = reviews.slice(0, 3)
  const totalStars = primaryLocation
    ? Number(getMetafieldValue(primaryLocation.metadata?.michelin_stars)) || 0
    : 0

  return (
    <>
      <Hero
        imageUrl={heroImage}
        eyebrow={totalStars > 0 ? `${totalStars} Michelin Star${totalStars > 1 ? 's' : ''}` : 'Fine Dining'}
        title="Maison Lumière"
        subtitle="An editorial celebration of refined French cuisine, seasonal ingredients, and quiet luxury — crafted for those who savor every detail."
        primaryCta={{ label: 'View Menu', href: '/menu' }}
        secondaryCta={{ label: 'Reserve a Table', href: '/locations' }}
      />

      <section className="py-20 sm:py-28 bg-cream">
        <div className="max-w-3xl mx-auto px-6 sm:px-10 text-center">
          <p className="text-gold tracking-[0.3em] uppercase text-xs sm:text-sm mb-4 font-body">
            Our Philosophy
          </p>
          <h2 className="font-display text-3xl sm:text-4xl text-charcoal mb-6 leading-tight">
            A quiet devotion to craft
          </h2>
          <p className="font-body text-taupe leading-relaxed text-base sm:text-lg">
            Every dish at Maison Lumière begins with restraint — the finest seasonal ingredients,
            treated with patience and precision. Our tables are set not for spectacle, but for
            the slow pleasure of a meal remembered.
          </p>
        </div>
      </section>

      <SignatureDishes dishes={signatureDishes} />

      {featuredReviews.length > 0 && (
        <section className="py-20 sm:py-28 bg-cream">
          <div className="max-w-6xl mx-auto px-6 sm:px-10">
            <div className="text-center mb-16">
              <p className="text-gold tracking-[0.3em] uppercase text-xs sm:text-sm mb-3 font-body">
                In the Press
              </p>
              <h2 className="font-display text-3xl sm:text-4xl text-charcoal">
                What Critics Are Saying
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {featuredReviews.map((review) => (
                <ReviewCard key={review.id} review={review} />
              ))}
            </div>

            <div className="text-center mt-14">
              <Link
                href="/reviews"
                className="inline-block border-b border-gold text-charcoal hover:text-gold font-body tracking-wide pb-1 transition-colors duration-300"
              >
                Read All Reviews →
              </Link>
            </div>
          </div>
        </section>
      )}

      <ReservationCTA />
    </>
  )
}