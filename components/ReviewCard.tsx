import type { Review } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'
import StarRating from '@/components/StarRating'

interface ReviewCardProps {
  review: Review
}

export default function ReviewCard({ review }: ReviewCardProps) {
  const reviewerName = getMetafieldValue(review.metadata?.reviewer_name)
  const publication = getMetafieldValue(review.metadata?.publication)
  const quote = getMetafieldValue(review.metadata?.quote)
  const rating = Number(getMetafieldValue(review.metadata?.rating)) || 0
  const reviewDate = getMetafieldValue(review.metadata?.review_date)
  const reviewUrl = getMetafieldValue(review.metadata?.review_url)
  const locationName = getMetafieldValue(review.metadata?.location?.metadata?.restaurant_name)

  const formattedDate = reviewDate
    ? new Date(reviewDate).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : ''

  return (
    <div className="bg-ivory border border-taupe/15 p-8 sm:p-10 flex flex-col h-full">
      {rating > 0 && <StarRating rating={rating} max={5} size="sm" />}

      <blockquote className="font-display text-xl sm:text-2xl text-charcoal leading-snug my-6 flex-1">
        &ldquo;{quote}&rdquo;
      </blockquote>

      <div className="font-body text-sm text-taupe border-t border-taupe/15 pt-5">
        <p className="text-charcoal font-medium">{reviewerName}</p>
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mt-1">
          {publication && <span>{publication}</span>}
          {publication && formattedDate && <span>·</span>}
          {formattedDate && <span>{formattedDate}</span>}
        </div>
        {locationName && <p className="mt-1 text-xs uppercase tracking-wider">{locationName}</p>}
        {reviewUrl && (
          <a
            href={reviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-4 text-gold hover:text-gold-light border-b border-gold/50 hover:border-gold-light transition-colors"
          >
            Read Full Review →
          </a>
        )}
      </div>
    </div>
  )
}