import type { MenuItem } from '@/types'
import { getMetafieldValue, formatPrice } from '@/lib/cosmic'
import DietaryBadge from '@/components/DietaryBadge'

interface MenuItemCardProps {
  item: MenuItem
}

export default function MenuItemCard({ item }: MenuItemCardProps) {
  const name = getMetafieldValue(item.metadata?.dish_name) || item.title
  const description = getMetafieldValue(item.metadata?.description)
  const price = formatPrice(item.metadata?.price)
  const isSignature = item.metadata?.signature_dish === true
  const imageUrl = item.metadata?.image?.imgix_url
  const dietaryInfo = Array.isArray(item.metadata?.dietary_info) ? item.metadata.dietary_info : []

  return (
    <div className="flex gap-5 sm:gap-6 pb-8 border-b border-taupe/15">
      {imageUrl && (
        <div className="hidden sm:block flex-shrink-0 w-24 h-24 overflow-hidden bg-cream">
          <img
            src={`${imageUrl}?w=200&h=200&fit=crop&auto=format,compress`}
            alt={name}
            width={96}
            height={96}
            className="w-full h-full object-cover"
          />
        </div>
      )}
      <div className="flex-1">
        <div className="flex items-start justify-between gap-4 mb-2">
          <h3 className="font-display text-lg sm:text-xl text-charcoal">
            {name}
            {isSignature && (
              <span className="ml-2 align-middle text-gold text-xs uppercase tracking-widest font-body">
                ★ Signature
              </span>
            )}
          </h3>
          {price && (
            <span className="font-body text-gold whitespace-nowrap flex-shrink-0">{price}</span>
          )}
        </div>
        {description && (
          <p className="font-body text-taupe text-sm leading-relaxed mb-3">{description}</p>
        )}
        {dietaryInfo.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {dietaryInfo.map((tag: unknown, index: number) => (
              <DietaryBadge key={index} label={getMetafieldValue(tag)} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}