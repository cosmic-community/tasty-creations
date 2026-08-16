import Link from 'next/link'
import type { MenuItem } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

interface SignatureDishesProps {
  dishes: MenuItem[]
}

export default function SignatureDishes({ dishes }: SignatureDishesProps) {
  if (!dishes || dishes.length === 0) {
    return null
  }

  return (
    <section className="py-20 sm:py-28 bg-ivory">
      <div className="max-w-6xl mx-auto px-6 sm:px-10">
        <div className="text-center mb-16">
          <p className="text-gold tracking-[0.3em] uppercase text-xs sm:text-sm mb-3 font-body">
            The Table
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-charcoal">
            Signature Creations
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 sm:gap-12">
          {dishes.slice(0, 3).map((dish) => {
            const imageUrl = dish.metadata?.image?.imgix_url
            const name = getMetafieldValue(dish.metadata?.dish_name) || dish.title
            const description = getMetafieldValue(dish.metadata?.description)
            const price = getMetafieldValue(dish.metadata?.price)

            return (
              <div key={dish.id} className="group">
                <div className="relative aspect-[4/5] overflow-hidden mb-6 bg-cream">
                  {imageUrl ? (
                    <img
                      src={`${imageUrl}?w=800&h=1000&fit=crop&auto=format,compress`}
                      alt={name}
                      width={400}
                      height={500}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-taupe">
                      <span className="font-display text-lg">{name}</span>
                    </div>
                  )}
                </div>
                <h3 className="font-display text-xl sm:text-2xl text-charcoal mb-2">{name}</h3>
                {description && (
                  <p className="font-body text-taupe text-sm leading-relaxed mb-3">
                    {description}
                  </p>
                )}
                {price && <p className="font-body text-gold text-sm tracking-wide">{price}</p>}
              </div>
            )
          })}
        </div>

        <div className="text-center mt-16">
          <Link
            href="/menu"
            className="inline-block border-b border-gold text-charcoal hover:text-gold font-body tracking-wide pb-1 transition-colors duration-300"
          >
            View Full Menu →
          </Link>
        </div>
      </div>
    </section>
  )
}