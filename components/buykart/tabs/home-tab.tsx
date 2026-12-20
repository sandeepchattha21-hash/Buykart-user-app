'use client'

import { useState } from 'react'
import { BrandFooter } from '../brand-footer'
import { CATEGORIES, CategoryScroller, type CategoryName } from '../category-scroller'
import { CategorySection, type SectionTone } from '../category-section'
import { CompareStores } from '../compare-stores'
import { HeroSlider } from '../hero-slider'
import { SmartVault } from '../smart-vault'

type SectionConfig = {
  category?: string
  heading: string
  tone: SectionTone
  bannerTitle: string
  bannerSubtitle: string
  bannerImage: string
  sort?: 'discount'
}

const SECTIONS: SectionConfig[] = [
  {
    heading: 'HOT DEALS FOR YOU',
    tone: 'hot',
    bannerTitle: 'Asli Loot Deals',
    bannerSubtitle: 'Biggest verified price drops, refreshed daily.',
    bannerImage: '/categories/all.png',
    sort: 'discount',
  },
  {
    category: 'Mobiles',
    heading: 'MOBILES & TABLETS',
    tone: 'mint',
    bannerTitle: 'Upgrade for less',
    bannerSubtitle: 'Track phone prices before you buy.',
    bannerImage: '/categories/mobiles.png',
  },
  {
    category: 'Electronics',
    heading: 'ELECTRONICS & GADGETS',
    tone: 'sky',
    bannerTitle: 'Gadgets at their lowest',
    bannerSubtitle: 'Headphones, laptops & more compared.',
    bannerImage: '/categories/electronics.png',
  },
  {
    category: 'Fashion',
    heading: 'FASHION & LIFESTYLE',
    tone: 'rose',
    bannerTitle: 'Style that saves',
    bannerSubtitle: 'Real discounts on top fashion brands.',
    bannerImage: '/categories/fashion.png',
  },
  {
    category: 'Home',
    heading: 'HOME & KITCHEN',
    tone: 'sand',
    bannerTitle: 'Make home better',
    bannerSubtitle: 'Decor & appliances at honest prices.',
    bannerImage: '/categories/home.png',
  },
]

const imageFor = (name: string) => CATEGORIES.find((c) => c.name === name)?.image ?? '/categories/all.png'

export function HomeTab({ onExploreDeals }: { onExploreDeals: () => void }) {
  const [category, setCategory] = useState<CategoryName>('All')
  const single = SECTIONS.find((s) => s.category === category)

  return (
    <div className="flex flex-col gap-6">
      <HeroSlider />
      <CategoryScroller active={category} onChange={setCategory} />
      {category === 'All' ? (
        <>
          <SmartVault />
          <CompareStores onExplore={onExploreDeals} />
          {SECTIONS.map((s) => (
            <CategorySection key={s.heading} {...s} />
          ))}
        </>
      ) : (
        <CategorySection
          key={category}
          category={category}
          heading={single?.heading ?? category.toUpperCase()}
          tone={single?.tone ?? 'rose'}
          bannerTitle={single?.bannerTitle ?? `Best in ${category}`}
          bannerSubtitle={single?.bannerSubtitle ?? 'Compared across top stores.'}
          bannerImage={single?.bannerImage ?? imageFor(category)}
          limit={12}
        />
      )}
      <BrandFooter />
    </div>
  )
}
