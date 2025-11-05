import React from 'react'

export const fmt = (n: number) => n.toString().padStart(2, '0')
export const hoursList = Array.from({ length: 24 }, (_, i) => `${fmt(i)}:00`)
export const isSameDay = (a?: Date | null, b?: Date | null) => a?.toDateString() === b?.toDateString()
export const formatDateLabel = (d: Date | null) => (d ? new Intl.DateTimeFormat('ru-RU', { day: '2-digit', month: 'long' }).format(d) : 'Любая дата')

export function useNow() {
  const [now, setNow] = React.useState(new Date())
  React.useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 60 * 1000)
    return () => clearInterval(t)
  }, [])
  return now
}

export function useLiveCounter(start = 339_897) {
  const [val, setVal] = React.useState(start)
  React.useEffect(() => {
    const loop = () => {
      setVal((v) => v + Math.floor(1 + Math.random() * 7))
      t.current = window.setTimeout(loop, 1200 + Math.random() * 2400)
    }
    const t = { current: 0 as any }
    t.current = window.setTimeout(loop, 1200)
    return () => clearTimeout(t.current)
  }, [])
  return val
}

export function getMonthMatrix(baseDate: Date) {
  const year = baseDate.getFullYear()
  const month = baseDate.getMonth()
  const first = new Date(year, month, 1)
  const last = new Date(year, month + 1, 0)
  const leading = (first.getDay() + 6) % 7 // Mon=0
  const total = leading + last.getDate()
  const rows = Math.ceil(total / 7)
  const days: (Date|null)[][] = []
  for (let r = 0; r < rows; r++) {
    const row: (Date|null)[] = []
    for (let c = 0; c < 7; c++) {
      const idx = r * 7 + c
      const d = idx - leading + 1
      row.push(d > 0 && d <= last.getDate() ? new Date(year, month, d) : null)
    }
    days.push(row)
  }
  return { year, month, days }
}
