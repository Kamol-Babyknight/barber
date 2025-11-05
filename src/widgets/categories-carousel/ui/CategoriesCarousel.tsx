import React from 'react'
import { Scissors, Hand, ShowerHead, Sparkles, Eye, Shirt } from 'lucide-react'
import { useDragScroll } from '@shared/lib/useDragScroll'
import { useDictionary, Language } from '@shared/lib/i18n'

type Category = {
  id: string
  title: string
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>
  slug?: string
}

type Props = {
  title?: string
  categories?: Category[]
  onClickCategory?: (category: Category) => void
}

type CategoriesDictionary = {
  defaultTitle: string
  prevLabel: string
  nextLabel: string
  categories: Category[]
}

const CATEGORY_TEXT = {
  ru: {
    defaultTitle: 'Популярные категории',
    prevLabel: 'Прокрутить назад',
    nextLabel: 'Прокрутить вперёд',
    categories: [
      { id: 'hair', title: 'Парикмахерские услуги', icon: Scissors, slug: 'hair' },
      { id: 'men', title: 'Мужской уход', icon: Shirt, slug: 'men' },
      { id: 'nails', title: 'Маникюр и педикюр', icon: Hand, slug: 'nails' },
      { id: 'depil', title: 'Депиляция и spa', icon: ShowerHead, slug: 'depilation' },
      { id: 'lashes', title: 'Ресницы', icon: Sparkles, slug: 'lashes' },
      { id: 'brows', title: 'Брови', icon: Eye, slug: 'brows' },
    ],
  },
  uz: {
    defaultTitle: 'Mashhur toifalar',
    prevLabel: 'Orqaga aylantirish',
    nextLabel: 'Oldinga aylantirish',
    categories: [
      { id: 'hair', title: 'Soch parvarishi', icon: Scissors, slug: 'hair' },
      { id: 'men', title: 'Erkaklar uchun', icon: Shirt, slug: 'men' },
      { id: 'nails', title: 'Manikyur va pedikyur', icon: Hand, slug: 'nails' },
      { id: 'depil', title: 'Depilyatsiya va spa', icon: ShowerHead, slug: 'depilation' },
      { id: 'lashes', title: 'Kipriklar', icon: Sparkles, slug: 'lashes' },
      { id: 'brows', title: 'Qoshlar', icon: Eye, slug: 'brows' },
    ],
  },
} satisfies Record<Language, CategoriesDictionary>

const CARD_WIDTH = 220
const BREAKPOINTS: Record<number, number> = { 1280: 5, 1024: 4, 768: 3, 640: 2, 0: 1 }

function cn(...cls: Array<string | false | null | undefined>) {
  return cls.filter(Boolean).join(' ')
}

export const CategoriesCarousel: React.FC<Props> = ({ title, categories, onClickCategory }) => {
  const dictionary = useDictionary(CATEGORY_TEXT)
  const items = categories ?? dictionary.categories
  const scrollerRef = React.useRef<HTMLDivElement | null>(null)
  const trackRef = React.useRef<HTMLDivElement | null>(null)

  const [visible, setVisible] = React.useState(5)
  React.useEffect(() => {
    const recalc = () => {
      const width = window.innerWidth
      const sorted = Object.keys(BREAKPOINTS).map(Number).sort((a, b) => b - a)
      const next = sorted.find(breakpoint => width >= breakpoint) ?? 0
      setVisible(BREAKPOINTS[next]!)
    }
    recalc()
    window.addEventListener('resize', recalc)
    return () => window.removeEventListener('resize', recalc)
  }, [])

  const hasPaging = items.length > visible

  const getStep = React.useCallback(() => {
    const track = trackRef.current
    if (!track) return 0
    const first = track.querySelector('[data-card]') as HTMLElement | null
    if (!first) return 0
    const style = window.getComputedStyle(track)
    const gap = parseFloat(style.columnGap || (style as any).gap || '16') || 16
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
    const handleScroll = () => updateArrows()
    const handleResize = () => updateArrows()
    el.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleResize, { passive: true })
    const observer = new ResizeObserver(handleResize)
    observer.observe(el)
    return () => {
      el.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleResize)
      observer.disconnect()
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
      <div className="flex items-center justify-between mb-6" style={{ margin: '0 24px' }}>
        <h2 className="text-2xl font-semibold text-[var(--c-ink-900)]" style={{ fontFamily: 'Manrope, Inter, sans-serif' }}>
          {title ?? dictionary.defaultTitle}
        </h2>

        <div className={cn('flex items-center gap-2', !hasPaging && 'invisible')}>
          <button
            aria-label={dictionary.prevLabel}
            onClick={() => scrollByCards(-1)}
            disabled={!canPrev}
            className={cn(
              'h-9 w-9 grid place-items-center rounded-full border bg-white/90 shadow-sm',
              !canPrev && 'opacity-40 pointer-events-none'
            )}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24">
              <path d="M15 19l-7-7 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            aria-label={dictionary.nextLabel}
            onClick={() => scrollByCards(1)}
            disabled={!canNext}
            className={cn(
              'h-9 w-9 grid place-items-center rounded-full border bg-white/90 shadow-sm',
              !canNext && 'opacity-40 pointer-events-none'
            )}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24">
              <path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>

      <div className="relative">
        <div ref={scrollerRef} className={cn('w-full overflow-x-auto no-scrollbar', hasPaging && 'cursor-grab active:cursor-grabbing')}>
          <div ref={trackRef} className="flex justify-start gap-4 py-1 select-none w-full">
            {items.map(category => {
              const Icon = category.icon
              return (
                <div key={category.id} className="shrink-0" data-card style={{ width: CARD_WIDTH }}>
                  <button
                    onClick={() => onClickCategory?.(category)}
                    className="group w-full h-full text-left rounded-2xl border p-5 transition-transform duration-150 hover:scale-105 hover:shadow-md"
                    style={{
                      minHeight: 120,
                      background: 'var(--c-surface, #F8FAFC)',
                      borderColor: 'var(--c-stroke, #E5E7EB)',
                      transformOrigin: 'center',
                      willChange: 'transform',
                    }}
                  >
                    <div className="h-[64px] flex items-end justify-end">
                      <Icon className="h-8 w-8 transition-colors text-[var(--c-primary)] group-hover:text-[var(--c-accent-categories)]" />
                    </div>
                    <div className="text-[14px] leading-snug text-[var(--c-ink-900,#0B0F14)]">{category.title}</div>
                  </button>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

