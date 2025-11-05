import React from 'react'
import { Hero } from '@widgets/hero'
import { Carousel } from '@widgets/carousel'
import { ReviewsSection } from '@widgets/reviews'
import { CategoriesCarousel } from '@widgets/categories-carousel'
import { getCatalogItems, getRecentVisits } from '@shared/api/catalog'
import { CatalogItem } from '@entities/catalog/model/types'
import { useDictionary, Language } from '@shared/lib/i18n'

type HomeDictionary = {
  carousels: {
    recent: string
    popular: string
    beard: string
    masters: string
    newcomers: string
  }
  popularKeywords: string[]
  beardKeywords: string[]
}

const HOME_TEXT = {
  ru: {
    carousels: {
      recent: 'Недавно посещали',
      popular: 'Популярные подборки',
      beard: 'Для бороды',
      masters: 'Лучшие мастера',
      newcomers: 'Новые в каталоге',
    },
    popularKeywords: ['хит', 'популяр', 'акция', 'скид', 'топ', 'popular'],
    beardKeywords: ['борода', 'усы', 'barber', 'beard'],
  },
  uz: {
    carousels: {
      recent: 'Yaqinda tashrif buyurganlar',
      popular: 'Ommabop tanlovlar',
      beard: 'Soqol uchun',
      masters: 'Eng yaxshi ustalar',
      newcomers: 'Yangi qo\'shilganlar',
    },
    popularKeywords: ['ommabop', 'top', 'trend', 'aksiya', 'chegirma', 'popular'],
    beardKeywords: ['soqol', 'mo\'ylov', 'barber', 'beard'],
  },
} satisfies Record<Language, HomeDictionary>

const byType = (t: CatalogItem['type']) => (x: CatalogItem) => x.type === t
const isNewJoin = (x: CatalogItem) => !!x.isNew
const hasAnyTag = (item: CatalogItem, tags: string[]) => item.tags.some(tag => tags.includes(tag))
const escapeRegex = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

export const HomePage: React.FC = () => {
  const dictionary = useDictionary(HOME_TEXT)
  const allItems = React.useMemo(() => getCatalogItems(), [])
  const recent = React.useMemo(() => getRecentVisits(), [])
  const carousels: { title: string; items: CatalogItem[] }[] = []

  const popularPattern = React.useMemo(() => {
    if (!dictionary.popularKeywords.length) return /./i
    return new RegExp(dictionary.popularKeywords.map(escapeRegex).join('|'), 'i')
  }, [dictionary.popularKeywords])

  const beardTags = React.useMemo(() => dictionary.beardKeywords, [dictionary.beardKeywords])

  if (recent.length) {
    carousels.push({ title: dictionary.carousels.recent, items: recent })
  }

  carousels.push({
    title: dictionary.carousels.popular,
    items: allItems.filter(item => item.tags.some(tag => popularPattern.test(tag))),
  })

  carousels.push({
    title: dictionary.carousels.beard,
    items: allItems
      .filter(item => hasAnyTag(item, beardTags))
      .concat(allItems.filter(item => /beard/i.test(item.name)))
      .slice(0, 20),
  })

  carousels.push({
    title: dictionary.carousels.masters,
    items: allItems.filter(byType('master')),
  })

  carousels.push({
    title: dictionary.carousels.newcomers,
    items: allItems.filter(isNewJoin),
  })

  return (
    <>
      <Hero />
      <CategoriesCarousel />
      {carousels.map(carousel => (
        <Carousel key={carousel.title} title={carousel.title} items={carousel.items} />
      ))}
      <ReviewsSection />
    </>
  )
}

