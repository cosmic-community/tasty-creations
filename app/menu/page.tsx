import type { Metadata } from 'next'
import MenuCategorySection from '@/components/MenuCategorySection'
import { getMenuCategories, getMenuItems } from '@/lib/cosmic'
import type { MenuItem } from '@/types'

export const metadata: Metadata = {
  title: 'Menu',
  description:
    'Explore the seasonal tasting menu at Maison Lumière — signature dishes, dietary information, and pricing for every course.',
  openGraph: {
    title: 'Menu | Maison Lumière',
    description: 'Explore the seasonal tasting menu at Maison Lumière.',
  },
}

export default async function MenuPage() {
  const [categories, items] = await Promise.all([
    getMenuCategories(),
    getMenuItems(),
  ])

  const itemsByCategory = new Map<string, MenuItem[]>()
  for (const item of items) {
    const categoryId = item.metadata?.category?.id
    if (!categoryId) {
      continue
    }
    const existing = itemsByCategory.get(categoryId)
    if (existing) {
      existing.push(item)
    } else {
      itemsByCategory.set(categoryId, [item])
    }
  }

  return (
    <div className="bg-ivory">
      <section className="py-20 sm:py-28 bg-charcoal text-center">
        <div className="max-w-3xl mx-auto px-6 sm:px-10">
          <p className="text-gold-light tracking-[0.3em] uppercase text-xs sm:text-sm mb-4 font-body">
            Tasting Menu
          </p>
          <h1 className="font-display text-4xl sm:text-5xl text-ivory mb-6">The Menu</h1>
          <p className="font-body text-ivory/70 leading-relaxed">
            A seasonal expression of our kitchen, grouped by course. All dishes are prepared with
            the day&apos;s finest market ingredients.
          </p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-6 sm:px-10 py-20 sm:py-28">
        {categories.length === 0 ? (
          <p className="text-center font-body text-taupe">
            The menu is being updated. Please check back soon.
          </p>
        ) : (
          categories.map((category) => (
            <MenuCategorySection
              key={category.id}
              category={category}
              items={itemsByCategory.get(category.id) || []}
            />
          ))
        )}
      </div>
    </div>
  )
}