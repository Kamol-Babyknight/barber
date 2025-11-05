import React from 'react'
export const Popover: React.FC<React.PropsWithChildren<{ open: boolean; onClose: () => void; className?: string }>> = ({ open, onClose, className = '', children }) => {
  const ref = React.useRef<HTMLDivElement | null>(null)
  React.useEffect(() => {
    function handler(e: MouseEvent) {
      if (!ref.current) return
      const target = e.target as HTMLElement
      if (!ref.current.contains(target) && !target.closest?.('[data-popanchor]')) onClose?.()
    }
    if (open) document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [open, onClose])
  if (!open) return null
  return <div ref={ref} className={['absolute z-50', className].join(' ')}>{children}</div>
}
