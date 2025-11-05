import React from 'react'

type Props = {
  ProceduresControl: React.ReactNode
  LocationControl: React.ReactNode
  DateControl: React.ReactNode
  TimeControl: React.ReactNode
  onSearch?: () => void
  className?: string
}

/**
 * Unified Search Capsule
 * - Fixed outer width: 1440px (no horizontal paddings)
 * - Height: 64px (h-16)
 * - Arrows live in the SAME block as controls
 * - Search button is the LAST element INSIDE the capsule
 * - Each control's width follows its content (min content), not stretched
 */
export const SearchCapsule: React.FC<Props> = ({
  ProceduresControl,
  LocationControl,
  DateControl,
  TimeControl,
  onSearch,
  className = '',
}) => {
  const scrollerRef = React.useRef<HTMLDivElement | null>(null)

  const scrollBy = (dx: number) => {
    const el = scrollerRef.current
    if (!el) return
    el.scrollBy({ left: dx, behavior: 'smooth' })
  }

  return (
    <div className={`w-[1440px] mx-auto ${className}`}>
      <style>{`
        .no-scrollbar::-webkit-scrollbar{ display:none; }
        .no-scrollbar{ -ms-overflow-style:none; scrollbar-width:none; }
      `}</style>

      <div className="relative h-16 rounded-full border border-slate-200 bg-white flex items-stretch overflow-hidden">
        {/* Left arrow (inside the capsule) */}
        <button
          type="button"
          onClick={() => scrollBy(-300)}
          className="shrink-0 w-12 h-full grid place-items-center hover:bg-slate-50 focus:outline-none"
          aria-label="Прокрутить влево"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M15 19l-7-7 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>

        {/* Scrollable controls area */}
        <div ref={scrollerRef} className="flex-1 overflow-x-auto no-scrollbar">
          <div className="h-full flex items-stretch divide-x divide-slate-200">
            <div className="min-w-[220px] h-full px-4 flex items-center">{ProceduresControl}</div>
            <div className="min-w-[220px] h-full px-4 flex items-center">{LocationControl}</div>
            <div className="min-w-[220px] h-full px-4 flex items-center">{DateControl}</div>
            <div className="min-w-[180px] h-full px-4 flex items-center">{TimeControl}</div>
          </div>
        </div>

        {/* Search button (last inside) */}
        <button
          type="button"
          onClick={onSearch}
          className="mx-2 my-2 h-12 px-6 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-medium shrink-0"
        >
          Поиск
        </button>

        {/* Right arrow (inside the capsule) */}
        <button
          type="button"
          onClick={() => scrollBy(300)}
          className="shrink-0 w-12 h-full grid place-items-center hover:bg-slate-50 focus:outline-none"
          aria-label="Прокрутить вправо"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>
    </div>
  )
}

export default SearchCapsule
