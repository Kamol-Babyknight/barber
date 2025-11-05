import React from 'react'
export const Chip: React.FC<React.PropsWithChildren<{ active?: boolean; disabled?: boolean; onClick?: () => void }>> = ({ active, disabled, onClick, children }) => (
  <button
    onClick={onClick}
    disabled={disabled}
    className={[
      'px-4 h-9 rounded-full text-sm font-medium transition select-none',
      active ? 'bg-[var(--c-primary)] text-white shadow' : 'bg-[var(--c-surface)] text-[var(--c-ink-900)] border border-[var(--c-stroke)]',
      disabled ? 'opacity-50 cursor-not-allowed' : 'hover:shadow-sm'
    ].join(' ')}
  >{children}</button>
)
