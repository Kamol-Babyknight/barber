import React from 'react'
import { Link } from 'react-router-dom'
import { useLanguage, Language } from '@shared/lib/i18n'
import { CatalogItem } from '../model/types'

const FALLBACK_TITLE = {
  ru: 'Без названия',
  uz: 'Nomlanmagan',
} as const

const RAW_TAG_ENTRIES: Array<[string, string]> = [
  ['Парикмахерские услуги', 'hair_services'],
  ['Sartaroshlik xizmatlari', 'hair_services'],
  ['Борода', 'beard'],
  ['Soqol', 'beard'],
  ['Массаж', 'massage'],
  ['Massaj', 'massage'],
  ['Барбершоп', 'barbershop'],
  ['Barbershop', 'barbershop'],
  ['Маникюр', 'manicure'],
  ['Manikyur', 'manicure'],
  ['Косметология', 'cosmetology'],
  ['Kosmetologiya', 'cosmetology'],
  ['Уход за лицом', 'face_care'],
  ['Yuz parvarishi', 'face_care'],
  ['Мужской зал', 'men_hall'],
  ['Erkaklar zali', 'men_hall'],
  ['Детский уход', 'kids_care'],
  ['Bolalar parvarishi', 'kids_care'],
  ['Мобильный мастер', 'mobile_master'],
  ['Mobil usta', 'mobile_master'],
  ['SPA', 'spa'],
]

const RAW_TAG_MAP: Record<string, string> = Object.fromEntries(RAW_TAG_ENTRIES)

const LOCALIZED_TAGS: Record<Language, Record<string, string>> = {
  ru: {
    hair_services: 'Парикмахерские услуги',
    beard: 'Борода',
    massage: 'Массаж',
    barbershop: 'Барбершоп',
    manicure: 'Маникюр',
    cosmetology: 'Косметология',
    face_care: 'Уход за лицом',
    men_hall: 'Мужской зал',
    kids_care: 'Детский уход',
    mobile_master: 'Мобильный мастер',
    spa: 'SPA',
  },
  uz: {
    hair_services: 'Sartaroshlik xizmatlari',
    beard: 'Soqol',
    massage: 'Massaj',
    barbershop: 'Barbershop',
    manicure: 'Manikyur',
    cosmetology: 'Kosmetologiya',
    face_care: 'Yuz parvarishi',
    men_hall: 'Erkaklar zali',
    kids_care: 'Bolalar parvarishi',
    mobile_master: 'Mobil usta',
    spa: 'SPA',
  },
}

const LOCATION_TRANSLATIONS: Record<Language, Record<string, string>> = {
  ru: {
    'The Pearl, Corso Venezia, Doha': 'The Pearl, Corso Venezia, Доха',
    'Амстердам, центр': 'Амстердам, центр',
    'Etihad Plaza — Абу-Даби': 'Etihad Plaza — Абу-Даби',
    'An Narjis, Эр-Рияд': 'An Narjis, Эр-Рияд',
    'Даунтаун, Виктория': 'Даунтаун, Виктория',
    'Ташкент, Юнусабад': 'Ташкент, Юнусабад',
    'Ташкент, Чиланзар': 'Ташкент, Чиланзар',
    'Самарканд, центр': 'Самарканд, центр',
    'Фергана, новый город': 'Фергана, новый город',
    'Наманган': 'Наманган',
  },
  uz: {
    'The Pearl, Corso Venezia, Doha': 'The Pearl, Corso Venezia, Doha',
    'Амстердам, центр': 'Amsterdam, markaz',
    'Etihad Plaza — Абу-Даби': 'Etihad Plaza — Abu-Dabi',
    'An Narjis, Эр-Рияд': 'An Narjis, Ar-Riyod',
    'Даунтаун, Виктория': 'Downtown, Viktoriya',
    'Ташкент, Юнусабад': 'Toshkent, Yunusobod',
    'Ташкент, Чиланзар': 'Toshkent, Chilonzor',
    'Самарканд, центр': 'Samarqand, markaz',
    'Фергана, новый город': "Farg'ona, yangi shahar",
    'Наманган': 'Namangan',
  },
}

const formatNumeric = (formatter: Intl.NumberFormat, value?: number | null) => {
  if (value == null) return null
  const numeric = Number(value)
  if (Number.isNaN(numeric)) return null
  return formatter.format(numeric)
}

export const CatalogCard: React.FC<{ item: CatalogItem }> = ({ item }) => {
  const { language } = useLanguage()
  const numberFormatter = React.useMemo(
    () => new Intl.NumberFormat(language === 'ru' ? 'ru-RU' : 'uz-Latn-UZ'),
    [language]
  )

  const localizeTag = React.useCallback(
    (tag: string) => {
      const key = RAW_TAG_MAP[tag] ?? tag
      return LOCALIZED_TAGS[language][key] ?? key
    },
    [language]
  )

  const anyItem: any = item as any

  const title: string =
    anyItem.title ??
    anyItem.name ??
    anyItem.venueName ??
    anyItem.vendorName ??
    FALLBACK_TITLE[language]

  const city: string =
    anyItem.city ?? anyItem.location?.city ?? anyItem.cityName ?? anyItem.address?.city ?? ''

  const district: string =
    anyItem.district ??
    anyItem.location?.district ??
    anyItem.area ??
    anyItem.region ??
    anyItem.address?.district ??
    ''

  const address: string =
    typeof anyItem.address === 'string'
      ? anyItem.address
      : anyItem.address?.full ?? anyItem.addressLine ?? ''

  const rawLocation = React.useMemo(() => {
    const base = city || district ? [city, district].filter(Boolean).join(', ') : address
    return base.trim()
  }, [city, district, address])

  const localizedLocation = React.useMemo(() => {
    const dict = LOCATION_TRANSLATIONS[language]
    return dict?.[rawLocation] ?? rawLocation
  }, [language, rawLocation])

  const rating = anyItem.rating ?? anyItem.stars ?? anyItem.rate ?? null
  const reviews =
    anyItem.reviews ?? anyItem.ratingsCount ?? anyItem.reviewCount ?? null
  const bookings =
    anyItem.bookings ??
    anyItem.views ??
    anyItem.viewsCount ??
    anyItem.appointments ??
    anyItem.orders ??
    null
  const comments =
    anyItem.comments ?? anyItem.commentsCount ?? anyItem.discussions ?? anyItem.messagesCount ?? null

  const explicitHref = (anyItem.href as string | undefined) ?? null
  const isExternalLink = explicitHref ? /^https?:\/\//i.test(explicitHref) : false
  const venueIdFromData =
    (anyItem.venueId as string | undefined) ??
    (typeof item.id === 'string' && item.id.startsWith('venue_') ? item.id : undefined)
  const internalTo = `/venue/${encodeURIComponent(venueIdFromData ?? 'venue_001')}`

  const containerClass =
    'group w-[348px] h-[340px] shrink-0 rounded-2xl bg-white shadow-sm overflow-hidden hover:shadow-md transition-shadow flex flex-col'

  const content = (
    <>
      <div className="h-[170px] bg-gray-100 relative overflow-hidden">
        {anyItem.image ? (
          <img
            src={anyItem.image}
            alt={title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 ease-out will-change-transform group-hover:scale-105"
          />
        ) : (
          <div className="h-full w-full bg-gray-100" />
        )}
      </div>
      <div className="px-5 pb-5 pt-3 flex-1 flex flex-col">
        <h3 className="text-[17px] font-semibold text-[var(--c-ink-900,#111)] line-clamp-2 min-h-[44px]">
          {title}
        </h3>

        {(rating != null || reviews != null || bookings != null || comments != null) && (
          <div className="mt-1 flex items-center gap-5 text-[13px]">
            {(rating != null || reviews != null) && (
              <span className="inline-flex items-center gap-1">
                <svg className="text-yellow-500" width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    d="M12 17.27 18.18 21 16.54 13.97 22 9.24 14.81 8.63 12 2 9.19 8.63 2 9.24 7.46 13.97 5.82 21 12 17.27Z"
                    fill="currentColor"
                  />
                </svg>
                {rating != null && (
                  <span className="font-medium text-[var(--c-ink-900,#111)]">
                    {Number(rating).toFixed(1)}
                  </span>
                )}
                {reviews != null && (
                  <span className="text-[var(--c-ink-600,#6B7280)]">
                    ({formatNumeric(numberFormatter, reviews)})
                  </span>
                )}
              </span>
            )}

            {bookings != null && (
              <span className="inline-flex items-center gap-1 text-[var(--c-ink-600,#6B7280)]">
                <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12Z"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="12" cy="12" r="2.5" fill="currentColor" />
                </svg>
                <span>{formatNumeric(numberFormatter, bookings)}</span>
              </span>
            )}

            {comments != null && (
              <span className="inline-flex items-center gap-1 text-[var(--c-ink-600,#6B7280)]">
                <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    d="M21 15a3 3 0 0 1-3 3H8l-5 4V6a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v9З"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>{formatNumeric(numberFormatter, comments)}</span>
              </span>
            )}
          </div>
        )}

        {rawLocation && (
          <div className="mt-1 text-sm text-[var(--c-ink-600,#6B7280)] line-clamp-1 flex items-center gap-1">
            <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M12 21s-6-5.33-6-10a6 6 0 1 1 12 0c0 4.67-6 10-6 10Z"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="12" cy="11" r="2.5" fill="currentColor" />
            </svg>
            <span>{localizedLocation}</span>
          </div>
        )}

        <div className="mt-auto flex flex-wrap gap-2">
          {(anyItem.tags ?? []).slice(0, 2).map((tag: string) => (
            <span key={tag} className="px-3 py-1 rounded-full border text-xs bg-white">
              {localizeTag(tag)}
            </span>
          ))}
        </div>
      </div>
    </>
  )

  if (isExternalLink && explicitHref) {
    return (
      <a href={explicitHref} className={containerClass} target="_blank" rel="noreferrer">
        {content}
      </a>
    )
  }

  return (
    <Link to={explicitHref ?? internalTo} className={containerClass}>
      {content}
    </Link>
  )
}
