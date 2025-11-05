import React from 'react'
import { CatalogItem } from '@entities/catalog/model/types'
import { CatalogCard } from '@entities/catalog/ui/CatalogCard'
import { useDragScroll } from '@shared/lib/useDragScroll'
import { useDictionary, Language } from '@shared/lib/i18n'

const CARD_WIDTH = 348
const GAP = 16

type CarouselDictionary = {
  prev: string
  next: string
}

const CAROUSEL_TEXT = {
  ru: {
    prev: 'Прокрутить назад',
    next: 'Прокрутить вперёд',
  },
  uz: {
    prev: 'Orqaga aylantirish',
    next: 'Oldinga aylantirish',
  },
} satisfies Record<Language, CarouselDictionary>

function cn(...cls: Array<string | false | null | undefined>) {
  return cls.filter(Boolean).join(' ')
}

export const Carousel: React.FC<{ title: string; items: CatalogItem[] }> = ({ title, items }) => {
  const text = useDictionary(CAROUSEL_TEXT)
  const list = items.slice(0, 40)
  if (!list.length) return null

  const scrollerRef = React.useRef<HTMLDivElement | null>(null)
  const trackRef = React.useRef<HTMLDivElement | null>(null)

  const [visible, setVisible] = React.useState(4)
  React.useEffect(() => {
    const mqXL = window.matchMedia('(min-width: 1280px)')
    const mqLG = window.matchMedia('(min-width: 1024px)')
    const mqSM = window.matchMedia('(min-width: 640px)')
    const recalc = () => setVisible(mqXL.matches ? 4 : mqLG.matches ? 3 : mqSM.matches ? 2 : 1)
    recalc()
    const add = (mq: MediaQueryList) =>
      mq.addEventListener ? mq.addEventListener('change', recalc) : mq.addListener(recalc)
    const rm = (mq: MediaQueryList) =>
      mq.removeEventListener ? mq.removeEventListener('change', recalc) : mq.removeListener(recalc)
    ;[mqXL, mqLG, mqSM].forEach(add)
    return () => {
      ;[mqXL, mqLG, mqSM].forEach(rm)
    }
  }, [])

  const hasPaging = list.length > visible

  const getStep = React.useCallback(() => {
    const track = trackRef.current
    if (!track) return 0
    const first = track.querySelector('[data-card]') as HTMLElement | null
    if (!first) return 0
    const style = window.getComputedStyle(track)
    const gap = parseFloat(style.columnGap || (style as any).gap || `${GAP}`) || GAP
    return first.offsetWidth + gap
  }, [])

  useDragScroll(scrollerRef, {
    allowRightButton: true,
    inertia: true,
    friction: 0.992,
    maxInertiaMs: 2400,
    getSnapStep: getStep,
    momentumBoost: 1.15,
    dragThresholdPx: 6,
    enabled: hasPaging,
  })

  const [canPrev, setCanPrev] = React.useState(false)
  const [canNext, setCanNext] = React.useState(false)
  const updateArrows = React.useCallback(() => {
    const el = scrollerRef.current
    if (!el) return
    setCanPrev(el.scrollLeft > 4)
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4)
  }, [])

  React.useEffect(() => {
    const el = scrollerRef.current
    if (!el) return
    updateArrows()
    const onScroll = () => updateArrows()
    const onResize = () => updateArrows()
    el.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)
    return () => {
      el.removeEventListener('scroll', onScroll as any)
      window.removeEventListener('resize', onResize)
    }
  }, [updateArrows])

  const scrollByCards = (direction: 1 | -1) => {
    const el = scrollerRef.current
    if (!el) return
    const step = getStep() || el.clientWidth / Math.max(1, visible)
    el.scrollBy({ left: step * visible * direction, behavior: 'smooth' })
  }

  return (
    <section className="mx-auto w-full py-10" style={{ width: 'min(100%, 1440px)' }}>
      <div className="flex items-center justify-between mb-4" style={{ margin: '0 24px' }}>
        <h2 className="text-2xl font-semibold text-[var(--c-ink-900)]">{title}</h2>
        <div className={cn('flex items-center gap-2', !hasPaging && 'hidden')}>
          <button
            aria-label={text.prev}
            onClick={() => scrollByCards(-1)}
            disabled={!canPrev}
            className={cn(
              'h-9 w-9 grid place-items-center rounded-full border bg-white/90 shadow-sm',
              !canPrev && 'opacity-40 pointer-events-none'
            )}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
              <path
                d="M12.5 4.5 L7.5 10 L12.5 15.5"
                stroke="currentColor"
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <button
            aria-label={text.next}
            onClick={() => scrollByCards(1)}
            disabled={!canNext}
            className={cn(
              'h-9 w-9 grid place-items-center rounded-full border bg-white/90 shadow-sm',
              !canNext && 'opacity-40 pointer-events-none'
            )}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
              <path
                d="M7.5 4.5 L12.5 10 L7.5 15.5"
                stroke="currentColor"
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>
      <div className="relative">
        <div ref={scrollerRef} className={cn('overflow-x-auto no-scrollbar', hasPaging && 'cursor-grab active:cursor-grabbing')}>
          <div ref={trackRef} className="flex gap-4 py-1 select-none w-full">
            {list.map(item => (
              <div key={item.id} className="shrink-0" data-card style={{ width: CARD_WIDTH }}>
                <CatalogCard item={item} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

