import type { MenuCategory, MenuItem } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'
import MenuItemCard from '@/components/MenuItemCard'

interface MenuCategorySectionProps {
  category: MenuCategory
  items: MenuItem[]
}

export default function MenuCategorySection({ category, items }: MenuCategorySectionProps) {
  if (!items || items.length === 0) {
    return null
  }

  const name = getMetafieldValue(category.metadata?.name) || category.title
  const description = getMetafieldValue(category.metadata?.description)

  return (
    <section className="mb-20 sm:mb-24" id={category.slug}>
      <div className="max-w-2xl mb-10 sm:mb-12">
        <h2 className="font-display text-3xl sm:text-4xl text-charcoal mb-3">{name}</h2>
        {description && <p className="font-body text-taupe leading-relaxed">{description}</p>}
        <div className="w-16 h-px bg-gold mt-6" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
        {items.map((item) => (
          <MenuItemCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  )
}