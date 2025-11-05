import { CatalogItem } from '@entities/catalog/model/types'

export type VenueService = {
  name: string
  price: string
  duration: string
  description?: string
}

export type VenueServiceCategory = {
  name: string
  items: VenueService[]
}

export type VenueMaster = {
  id: string
  name: string
  role: string
  experience: string
  rating: number
  avatar: string
}

export type VenueReview = {
  id: string
  author: string
  date: string
  rating: number
  text: string
  reply?: {
    author: string
    date: string
    text: string
  }
}

export type VenueWork = {
  id: string
  title: string
  image: string
  category: string
}

export type VenueProduct = {
  id: string
  name: string
  price: string
}

export type VenueContact = {
  type: 'phone' | 'instagram' | 'site'
  label: string
  href: string
}

export type Venue = {
  id: string
  name: string
  logoUrl: string
  rating: { score: number; count: number }
  visitsTotal: number
  status: { label: string; state: 'open' | 'closed' }
  address: { line: string; lat: number; lng: number }
  photos: string[]
  services: VenueServiceCategory[]
  masters: VenueMaster[]
  reviews: VenueReview[]
  works: VenueWork[]
  about: { description: string; highlights: string[] }
  products: VenueProduct[]
  contacts: VenueContact[]
}

export const catalogItems: CatalogItem[] = [
  {
    id: '1',
    name: 'Gentlemen of London Barbershop',
    image: 'https://images.unsplash.com/photo-1518873890627-d4b177c06e50?q=80&w=1200&auto=format&fit=crop',
    rating: 4.8,
    ratingsCount: 29,
    bookings: 120,
    comments: 12,
    address: 'The Pearl, Corso Venezia, Doha',
    tags: ['Парикмахерские услуги', 'Борода'],
    type: 'place',
  },
  {
    id: '2',
    name: 'Beauty by Özge',
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1200&auto=format&fit=crop',
    rating: 4.5,
    ratingsCount: 51,
    bookings: 98,
    comments: 34,
    address: 'Амстердам, центр',
    tags: ['Маникюр', 'Косметология'],
    type: 'place',
  },
  {
    id: '3',
    name: 'Royal Siam Spa',
    image: 'https://images.unsplash.com/photo-1580870069867-74c57ee1bb07?q=80&w=1200&auto=format&fit=crop',
    rating: 5,
    ratingsCount: 18,
    bookings: 44,
    comments: 8,
    address: 'Etihad Plaza — Абу-Даби',
    tags: ['SPA', 'Массаж'],
    type: 'place',
    isNew: true,
  },
  {
    id: '4',
    name: 'Côte Spa',
    image: 'https://images.unsplash.com/photo-1600907054417-57225d3bb8be?q=80&w=1200&auto=format&fit=crop',
    rating: 5,
    ratingsCount: 62,
    bookings: 124,
    comments: 21,
    address: 'An Narjis, Эр-Рияд',
    tags: ['Маникюр', 'Уход за лицом'],
    type: 'place',
    isNew: true,
  },
  {
    id: '5',
    name: 'Victory Barber & Brand',
    image: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=1200&auto=format&fit=crop',
    rating: 5,
    ratingsCount: 8792,
    bookings: 500,
    comments: 275,
    address: 'Даунтаун, Виктория',
    tags: ['Барбершоп', 'Борода'],
    type: 'place',
  },
  {
    id: '6',
    name: 'Fade & Beard Studio — Mark S.',
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1200&auto=format&fit=crop',
    rating: 4.9,
    ratingsCount: 210,
    bookings: 300,
    comments: 40,
    address: 'Ташкент, Юнусабад',
    tags: ['Барбершоп', 'Борода', 'Мобильный мастер'],
    type: 'master',
  },
  {
    id: '7',
    name: 'Beard Craft Barbers',
    image: 'https://images.unsplash.com/photo-1514996937319-344454492b37?q=80&w=1200&auto=format&fit=crop',
    rating: 4.7,
    ratingsCount: 134,
    bookings: 188,
    comments: 22,
    address: 'Самарканд, центр',
    tags: ['Барбершоп', 'Борода'],
    type: 'place',
  },
  {
    id: '8',
    name: 'Sharp Cut Studio',
    image: 'https://images.unsplash.com/photo-1559599238-2358f2a0d7b1?q=80&w=1200&auto=format&fit=crop',
    rating: 4.6,
    ratingsCount: 88,
    bookings: 120,
    comments: 19,
    address: 'Фергана, новый город',
    tags: ['Парикмахерские услуги', 'Мужской зал'],
    type: 'place',
    isNew: true,
  },
  {
    id: '9',
    name: 'Mr. Blade — Рустам',
    image: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?q=80&w=1200&auto=format&fit=crop',
    rating: 4.9,
    ratingsCount: 412,
    bookings: 520,
    comments: 65,
    address: 'Ташкент, Чиланзар',
    tags: ['Барбершоп', 'Борода'],
    type: 'master',
  },
  {
    id: '10',
    name: 'Kids Hair Lab',
    image: 'https://images.unsplash.com/photo-1598524375566-0db2b6f93b8e?q=80&w=1200&auto=format&fit=crop',
    rating: 4.4,
    ratingsCount: 64,
    bookings: 77,
    comments: 12,
    address: 'Наманган',
    tags: ['Детский уход', 'Парикмахерские услуги'],
    type: 'place',
  },
]

export const recentVisits: CatalogItem[] = [catalogItems[4], catalogItems[6]]

export const venues: Venue[] = [
  {
    id: 'venue_001',
    name: 'Love Hair HK',
    logoUrl: 'https://dummyimage.com/64x64/2563EB/ffffff.png&text=B',
    rating: { score: 5, count: 1438 },
    visitsTotal: 9284,
    status: { label: 'Открыто до 21:00', state: 'open' },
    address: { line: 'Central, Hong Kong Island', lat: 22.2819, lng: 114.158 },
    photos: [
      'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1556228724-4a4aa0b601ce?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=1200&auto=format&fit=crop',
    ],
    services: [
      {
        name: 'Парикмахерские услуги',
        items: [
          { name: 'Стрижка мужская. Топ-мастер', price: 'от 800 HK$', duration: '60 мин' },
          { name: 'Укладка волос', price: 'от 400 HK$', duration: '45 мин' },
          { name: 'Стрижка машинкой', price: 'от 440 HK$', duration: '30 мин' },
        ],
      },
      {
        name: 'Борода и уход',
        items: [
          { name: 'Королевское бритьё', price: 'от 300 HK$', duration: '35 мин' },
          { name: 'Комплекс “Барбер и уход”', price: 'от 520 HK$', duration: '50 мин' },
        ],
      },
    ],
    masters: [
      {
        id: 'm1',
        name: 'Алексей Корд',
        role: 'Топ-стилист',
        experience: '7 лет опыта, специализация — модные мужские стрижки',
        rating: 4.96,
        avatar: 'https://i.pravatar.cc/100?img=32',
      },
      {
        id: 'm2',
        name: 'Марта Лау',
        role: 'Колорист',
        experience: '5 лет, сложное окрашивание и восстановление',
        rating: 4.88,
        avatar: 'https://i.pravatar.cc/100?img=56',
      },
    ],
    reviews: [
      {
        id: 'r1',
        author: 'Екатерина',
        date: '5 сентября, 15:00',
        rating: 5,
        text: 'Стрижка и уход прошли идеально. Мастер учёл все пожелания, предложил варианты укладки. Интерьер и сервис — на высоте.',
        reply: {
          author: 'Love Hair HK',
          date: '6 сентября, 11:12',
          text: 'Спасибо за отзыв, Екатерина! Будем рады видеть вас снова, расскажите нашим администраторам, если захотите попробовать новую процедуру.',
        },
      },
    ],
    works: [
      {
        id: 'w1',
        title: 'Стрижка и окрашивание',
        image: 'https://images.unsplash.com/photo-1541661538396-53ba2ab16234?q=80&w=800&auto=format&fit=crop',
        category: 'Парикмахерские услуги',
      },
      {
        id: 'w2',
        title: 'Работа с бородой',
        image: 'https://images.unsplash.com/photo-1517686469429-8bdb88b9f907?q=80&w=800&auto=format&fit=crop',
        category: 'Барбершоп',
      },
    ],
    about: {
      description:
        'Love Hair HK — студия с авторскими техниками окрашивания и уходом премиум-класса. Мы работаем на продуктах Olaplex и Aveda, поддерживаем устойчивые инициативы и контролируем качество сервиса на каждом этапе.',
      highlights: ['Премиум-уходы и spa для волос', 'Колористика любой сложности', 'Высокие стандарты стерилизации'],
    },
    products: [
      { id: 'p1', name: 'Love Hair Home Mask', price: '220 HK$' },
      { id: 'p2', name: 'Olaplex N°3', price: '320 HK$' },
      { id: 'p3', name: 'Набор Grooming Oil', price: '180 HK$' },
    ],
    contacts: [
      { type: 'phone', label: '+852 28 900 900', href: 'tel:+85228900900' },
      { type: 'instagram', label: '@lovehair.hk', href: 'https://instagram.com/lovehair.hk' },
      { type: 'site', label: 'lovehair.hk', href: 'https://lovehair.hk' },
    ],
  },
]
