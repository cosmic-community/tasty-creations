import type { Metadata } from 'next'
import ReviewCard from '@/components/ReviewCard'
import { getReviews } from '@/lib/cosmic'

export const metadata: Metadata = {
  title: 'Press & Reviews',
  description: 'Read what leading publications and critics have written about Maison Lumière.',
  openGraph: {
    title: 'Press & Reviews | Maison Lumière',
    description: 'Read what leading publications and critics have written about Maison Lumière.',
  },
}

export default async function ReviewsPage() {
  const reviews = await getReviews()

  return (
    <div className="bg-ivory">
      <section className="py-20 sm:py-28 bg-charcoal text-center">
        <div className="max-w-3xl mx-auto px-6 sm:px-10">
          <p className="text-gold-light tracking-[0.3em] uppercase text-xs sm:text-sm mb-4 font-body">
            Recognition
          </p>
          <h1 className="font-display text-4xl sm:text-5xl text-ivory mb-6">Press &amp; Reviews</h1>
          <p className="font-body text-ivory/70 leading-relaxed">
            A selection of words from the critics and publications who have joined us at our table.
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-6 sm:px-10 py-20 sm:py-28">
        {reviews.length === 0 ? (
          <p className="text-center font-body text-taupe">
            Reviews are being updated. Please check back soon.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {reviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}