import React from 'react'
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  Share2,
  Star,
  MapPin,
  Clock,
  Phone,
  Instagram,
  Globe,
  ShoppingBag,
  Check,
} from 'lucide-react'
import { useParams } from 'react-router-dom'
import { useDragScroll } from '@shared/lib/useDragScroll'
import {
  getVenueById,
  listVenues,
  Venue,
  VenueServiceCategory,
  VenueMaster,
  VenueReview,
  VenueWork,
  VenueProduct,
} from '@shared/api/catalog'

type TabKey = 'services' | 'masters' | 'reviews' | 'works' | 'about' | 'products'
const TABS: { key: TabKey; label: string }[] = [
  { key: 'services', label: 'Услуги' },
  { key: 'masters', label: 'Мастера' },
  { key: 'reviews', label: 'Отзывы' },
  { key: 'works', label: 'Работы' },
  { key: 'about', label: 'О салоне' },
  { key: 'products', label: 'Товары' },
]

const formatNumber = (value: number) => new Intl.NumberFormat('ru-RU').format(value)

const Gallery: React.FC<{ photos: string[] }> = ({ photos }) => {
  const [active, setActive] = React.useState(0)
  const thumbnailsRef = React.useRef<HTMLDivElement | null>(null)
  useDragScroll(thumbnailsRef, { enabled: photos.length > 4 })
  const canPrev = active > 0
  const canNext = active < photos.length - 1

  return (
    <div className="space-y-3">
      <div className="relative overflow-hidden rounded-2xl shadow-sm">
        <img src={photos[active]} alt={`Фото ${active + 1}`} className="w-full h-[420px] object-cover" />
        <button
          aria-label="Предыдущее фото"
          onClick={() => setActive(index => Math.max(0, index - 1))}
          disabled={!canPrev}
          className={`absolute left-3 top-1/2 -translate-y-1/2 grid place-items-center w-9 h-9 rounded-full bg-white/90 shadow transition ${
            !canPrev ? 'opacity-40 pointer-events-none' : 'hover:bg-white'
          }`}
        >
          <ChevronLeft size={18} />
        </button>
        <button
          aria-label="Следующее фото"
          onClick={() => setActive(index => Math.min(photos.length - 1, index + 1))}
          disabled={!canNext}
          className={`absolute right-3 top-1/2 -translate-y-1/2 grid place-items-center w-9 h-9 rounded-full bg-white/90 shadow transition ${
            !canNext ? 'opacity-40 pointer-events-none' : 'hover:bg-white'
          }`}
        >
          <ChevronRight size={18} />
        </button>
        <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-1.5">
          {photos.map((_, index) => (
            <span key={index} className={`w-2 h-2 rounded-full ${index === active ? 'bg-white' : 'bg-white/70'}`} />
          ))}
        </div>
      </div>
      <div ref={thumbnailsRef} className="flex gap-2 overflow-x-auto scrollbar-none cursor-grab active:cursor-grabbing">
        {photos.map((src, index) => (
          <button
            key={src}
            onClick={() => setActive(index)}
            className={`shrink-0 rounded-xl overflow-hidden border ${index === active ? 'border-indigo-500' : 'border-transparent'}`}
            style={{ width: 180, height: 120 }}
          >
            <img src={src} alt={`Миниатюра ${index + 1}`} className="w-full h-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  )
}

const Services: React.FC<{ categories: VenueServiceCategory[] }> = ({ categories }) => {
  const [query, setQuery] = React.useState('')
  const filtered = React.useMemo(() => {
    if (!query.trim()) return categories
    const q = query.trim().toLowerCase()
    return categories
      .map(category => ({
        ...category,
        items: category.items.filter(service => service.name.toLowerCase().includes(q)),
      }))
      .filter(category => category.items.length > 0)
  }, [categories, query])

  return (
    <section className="space-y-6">
      <div className="flex items-center gap-2 rounded-xl border border-[var(--c-stroke)] bg-white px-4 py-2">
        <input
          value={query}
          onChange={event => setQuery(event.target.value)}
          placeholder="Найти услугу"
          className="h-10 flex-1 border-none bg-transparent outline-none text-sm"
        />
        <button className="text-indigo-600 text-sm hover:text-indigo-700">Сбросить</button>
      </div>
      <div className="space-y-4">
        {filtered.map(category => (
          <div key={category.name} className="rounded-2xl border border-[var(--c-stroke)] bg-white p-4 shadow-sm">
            <h3 className="text-lg font-semibold text-[var(--c-ink-900)]">{category.name}</h3>
            <div className="mt-3 space-y-3">
              {category.items.map(service => (
                <div key={service.name} className="flex flex-col gap-1 rounded-xl border border-transparent hover:border-indigo-100 p-3 transition">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-medium text-[var(--c-ink-900)]">{service.name}</span>
                    <span className="text-sm text-indigo-600 font-semibold">{service.price}</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 text-sm text-[var(--c-ink-600)]">
                    <span>{service.duration}</span>
                    {service.description && <span className="text-[var(--c-ink-500)]">{service.description}</span>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

const Masters: React.FC<{ masters: VenueMaster[] }> = ({ masters }) => {
  const listRef = React.useRef<HTMLDivElement | null>(null)
  useDragScroll(listRef, { enabled: masters.length > 2 })
  return (
    <div className="space-y-3">
      <div ref={listRef} className="flex gap-3 overflow-x-auto scrollbar-none cursor-grab active:cursor-grabbing pb-1">
        {masters.map(master => (
          <article key={master.id} className="shrink-0 w-[260px] rounded-2xl border border-[var(--c-stroke)] bg-white p-4 shadow-sm">
            <div className="flex items-center gap-3">
              <img src={master.avatar} alt={master.name} className="w-12 h-12 rounded-full object-cover" />
              <div>
                <h3 className="text-base font-semibold text-[var(--c-ink-900)]">{master.name}</h3>
                <p className="text-sm text-[var(--c-ink-600)]">{master.role}</p>
              </div>
            </div>
            <p className="mt-3 text-sm text-[var(--c-ink-600)] leading-relaxed">{master.experience}</p>
            <div className="mt-3 flex items-center gap-1 text-sm text-amber-500">
              <Star size={16} />
              <span>{master.rating.toFixed(2)}</span>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}

const Reviews: React.FC<{ reviews: VenueReview[]; rating: Venue['rating'] }> = ({ reviews, rating }) => {
  if (!reviews.length) {
    return <p className="text-sm text-[var(--c-ink-600)]">Пока нет отзывов — будьте первым!</p>
  }
  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-[var(--c-stroke)] bg-white p-4 shadow-sm flex flex-wrap gap-4 items-center justify-between">
        <div>
          <p className="text-sm text-[var(--c-ink-600)]">Общий рейтинг</p>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-3xl font-semibold text-[var(--c-ink-900)]">{rating.score.toFixed(1)}</span>
            <Star size={20} className="text-amber-500" />
          </div>
        </div>
        <div className="text-sm text-[var(--c-ink-600)]">{formatNumber(rating.count)} отзывов</div>
      </div>
      <div className="space-y-4">
        {reviews.map(review => (
          <article key={review.id} className="rounded-2xl border border-[var(--c-stroke)] bg-white p-4 shadow-sm space-y-3">
            <div className="flex items-center justify-between flex-wrap gap-3">
              <div>
                <h3 className="text-base font-semibold text-[var(--c-ink-900)]">{review.author}</h3>
                <p className="text-sm text-[var(--c-ink-500)]">{review.date}</p>
              </div>
              <div className="flex items-center gap-1 text-sm text-amber-500">
                <Star size={16} />
                <span>{review.rating}.0</span>
              </div>
            </div>
            <p className="text-sm text-[var(--c-ink-800)] leading-relaxed">{review.text}</p>
            {review.reply && (
              <div className="rounded-xl bg-[var(--c-surface-ghost,#F1F5F9)]/70 p-3 space-y-1">
                <div className="flex items-center justify-between gap-2 text-sm text-[var(--c-ink-600)]">
                  <span>{review.reply.author}</span>
                  <span>{review.reply.date}</span>
                </div>
                <p className="text-sm text-[var(--c-ink-700)] leading-relaxed">{review.reply.text}</p>
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  )
}

const Works: React.FC<{ works: VenueWork[] }> = ({ works }) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
      {works.map(work => (
        <figure key={work.id} className="rounded-2xl overflow-hidden border border-[var(--c-stroke)] bg-white shadow-sm">
          <img src={work.image} alt={work.title} className="h-48 w-full object-cover" />
          <figcaption className="px-4 py-3">
            <div className="text-sm font-semibold text-[var(--c-ink-900)]">{work.title}</div>
            <div className="text-xs text-[var(--c-ink-500)] uppercase tracking-wide mt-1">{work.category}</div>
          </figcaption>
        </figure>
      ))}
    </div>
  )
}

const Products: React.FC<{ products: VenueProduct[] }> = ({ products }) => {
  if (!products.length) {
    return <p className="text-sm text-[var(--c-ink-600)]">Пока нет товаров в продаже.</p>
  }
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {products.map(product => (
        <div key={product.id} className="rounded-2xl border border-[var(--c-stroke)] bg-white p-4 shadow-sm flex items-center justify-between">
          <div>
            <div className="font-medium text-[var(--c-ink-900)]">{product.name}</div>
            <div className="text-sm text-[var(--c-ink-600)]">{product.price}</div>
          </div>
          <button className="inline-flex items-center gap-2 rounded-full border border-[var(--c-stroke)] px-3 py-1.5 text-sm hover:border-indigo-500">
            <ShoppingBag size={16} />
            Добавить
          </button>
        </div>
      ))}
    </div>
  )
}

const Contacts: React.FC<{ venue: Venue }> = ({ venue }) => {
  return (
    <div className="space-y-3">
      <div className="rounded-2xl border border-[var(--c-stroke)] bg-white p-4 shadow-sm space-y-3">
        <div className="flex flex-wrap items-center gap-3 text-sm text-[var(--c-ink-600)]">
          <span className="inline-flex items-center gap-1">
            <MapPin size={16} />
            {venue.address.line}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock size={16} />
            {venue.status.label}
          </span>
        </div>
        <div className="flex flex-wrap gap-2">
          {venue.contacts.map(contact => {
            const Icon = contact.type === 'phone' ? Phone : contact.type === 'instagram' ? Instagram : Globe
            return (
              <a
                key={contact.href}
                href={contact.href}
                target={contact.type === 'site' ? '_blank' : undefined}
                rel={contact.type === 'site' ? 'noreferrer' : undefined}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--c-stroke)] px-4 py-2 text-sm hover:border-indigo-500"
              >
                <Icon size={16} />
                {contact.label}
              </a>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export const VenuePage: React.FC = () => {
  const params = useParams<{ id: string }>()
  const defaultVenue = React.useMemo(() => listVenues()[0], [])
  const venue = React.useMemo(() => getVenueById(params.id ?? '') ?? defaultVenue, [params.id, defaultVenue])
  const [favorite, setFavorite] = React.useState(false)
  const [activeTab, setActiveTab] = React.useState<TabKey>('services')

  return (
    <div className="bg-gradient-to-b from-[#f7f8fc] to-white text-[var(--c-ink-900)] pb-12">
      <div className="max-w-screen-2xl mx-auto px-4 md:px-8 pt-10">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex gap-4 items-start">
            <img src={venue.logoUrl} alt={venue.name} className="w-16 h-16 rounded-xl object-cover" />
            <div>
              <h1 className="text-3xl font-semibold leading-tight">{venue.name}</h1>
              <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-[var(--c-ink-600)]">
                <span className="inline-flex items-center gap-1">
                  <span className="font-semibold text-[var(--c-ink-900)]">{venue.rating.score.toFixed(1)}</span>
                  <Star size={14} className="text-amber-500" />
                  <span>({formatNumber(venue.rating.count)})</span>
                </span>
                <span>{`Всего визитов: ${formatNumber(venue.visitsTotal)}`}</span>
                <span className={venue.status.state === 'open' ? 'text-emerald-600' : 'text-rose-500'}>{venue.status.label}</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="w-12 h-12 grid place-items-center rounded-full border border-[var(--c-stroke)] bg-white hover:border-indigo-400" title="Поделиться">
              <Share2 size={20} />
            </button>
            <button
              onClick={() => setFavorite(current => !current)}
              className={`w-12 h-12 grid place-items-center rounded-full border bg-white transition ${
                favorite ? 'border-rose-300 text-rose-500' : 'border-[var(--c-stroke)] hover:border-rose-300'
              }`}
              title={favorite ? 'Удалить из избранного' : 'Добавить в избранное'}
            >
              <Heart size={20} fill={favorite ? 'currentColor' : 'none'} />
            </button>
          </div>
        </div>

        <div className="mt-6">
          <Gallery photos={venue.photos} />
        </div>

        <div className="mt-8 border-b border-[var(--c-stroke)] pb-3 flex gap-2 overflow-x-auto scrollbar-none">
          {TABS.map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-4 py-2 rounded-full border text-sm transition ${
                activeTab === tab.key
                  ? 'border-indigo-500 text-indigo-600 bg-indigo-50'
                  : 'border-[var(--c-stroke)] bg-white hover:border-indigo-400'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <main className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
          <section className="space-y-8">
            {activeTab === 'services' && <Services categories={venue.services} />}
            {activeTab === 'masters' && <Masters masters={venue.masters} />}
            {activeTab === 'reviews' && <Reviews reviews={venue.reviews} rating={venue.rating} />}
            {activeTab === 'works' && <Works works={venue.works} />}
            {activeTab === 'about' && (
              <div className="space-y-4">
                <p className="text-sm leading-relaxed text-[var(--c-ink-700)]">{venue.about.description}</p>
                <ul className="space-y-2">
                  {venue.about.highlights.map(point => (
                    <li key={point} className="flex items-start gap-2 text-sm text-[var(--c-ink-700)]">
                      <Check className="mt-0.5 text-indigo-500" size={16} />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {activeTab === 'products' && <Products products={venue.products} />}
          </section>

          <aside className="space-y-6">
            <Contacts venue={venue} />
            <div className="rounded-2xl border border-[var(--c-stroke)] bg-white p-4 shadow-sm space-y-3">
              <div className="font-semibold text-[var(--c-ink-900)]">Навигация</div>
              <a
                href={`https://yandex.ru/maps/?rtext=~${venue.address.lat},${venue.address.lng}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--c-stroke)] px-4 py-2 text-sm hover:border-indigo-500"
              >
                Открыть маршрут
              </a>
            </div>
          </aside>
        </main>
      </div>
    </div>
  )
}

export default VenuePage
