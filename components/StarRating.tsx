interface StarRatingProps {
  rating: number
  max?: number
  size?: 'sm' | 'md' | 'lg'
  color?: string
}

export default function StarRating({
  rating,
  max = 5,
  size = 'md',
  color = 'text-gold',
}: StarRatingProps) {
  const sizeClasses = {
    sm: 'w-3.5 h-3.5',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
  }
  const sizeClass = sizeClasses[size]
  const stars = Array.from({ length: max }, (_, i) => i < Math.round(rating))

  return (
    <div className="flex items-center gap-1" aria-label={`Rating: ${rating} out of ${max}`}>
      {stars.map((filled, index) => (
        <svg
          key={index}
          className={`${sizeClass} ${filled ? color : 'text-taupe/30'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
        </svg>
      ))}
    </div>
  )
}