import React from 'react'
import { SearchCapsule } from './ui/SearchCapsule'

export const SearchCapsuleDemo: React.FC = () => {
  const [proc, setProc] = React.useState('Все процедуры и заведения')
  const [loc, setLoc] = React.useState('Текущее местоположение')
  const [date, setDate] = React.useState('Сегодня')
  const [time, setTime] = React.useState('Любое время')

  return (
    <div className="w-[1440px] mx-auto px-0 py-6">
      <SearchCapsule
        ProceduresControl={<button className="text-slate-700 truncate">{proc}</button>}
        LocationControl={<button className="text-slate-700 truncate">{loc}</button>}
        DateControl={<button className="text-slate-700 truncate">{date}</button>}
        TimeControl={<button className="text-slate-700 truncate">{time}</button>}
        onSearch={() => alert(`search: ${proc} | ${loc} | ${date} ${time}`)}
      />
    </div>
  )
}
