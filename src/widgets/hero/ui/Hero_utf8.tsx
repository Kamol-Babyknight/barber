import React from 'react'
import Segment from '@shared/ui/Segment'
import {
  addDays,
  addMonths,
  endOfMonth,
  endOfWeek,
  format,
  isSameDay,
  isSameMonth,
  startOfMonth,
  startOfWeek,
} from 'date-fns'
import { ru } from 'date-fns/locale'

const IconSearch: React.FC = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-indigo-500">
    <circle cx="11" cy="11" r="7" strokeWidth="2" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" strokeWidth="2" />
  </svg>
)

const IconPin: React.FC = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-rose-500">
    <path d="M12 21s-6-5.686-6-10a6 6 0 1 1 12 0c0 4.314-6 10-6 10z" strokeWidth="2" />
    <circle cx="12" cy="11" r="2" strokeWidth="2" />
  </svg>
)

const IconCal: React.FC = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-indigo-500">
    <rect x="3" y="5" width="18" height="16" rx="2" strokeWidth="2" />
    <line x1="3" y1="10" x2="21" y2="10" strokeWidth="2" />
  </svg>
)

const IconClock: React.FC = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-pink-500">
    <circle cx="12" cy="12" r="9" strokeWidth="2" />
    <path d="M12 7v6l4 2" strokeWidth="2" />
  </svg>
)

const BOOKING_COUNT = 375_534

const TEXT = {
  title: 'РљСЂР°СЃРѕС‚Р° Рё СѓС…РѕРґ СЂСЏРґРѕРј СЃ РІР°РјРё',
  subtitle: 'Р’С‹Р±РёСЂР°Р№С‚Рµ РїСЂРѕС†РµРґСѓСЂС‹, РјР°СЃС‚РµСЂРѕРІ Рё СѓРґРѕР±РЅРѕРµ РІСЂРµРјСЏ вЂ” Р»РµРіРєРѕ.',
  defaultService: 'Р’СЃРµ РїСЂРѕС†РµРґСѓСЂС‹ Рё Р·Р°РІРµРґРµРЅРёСЏ',
  currentLocation: 'РўРµРєСѓС‰РµРµ РјРµСЃС‚РѕРїРѕР»РѕР¶РµРЅРёРµ',
  geoNotSupported: 'Р“РµРѕР»РѕРєР°С†РёСЏ РЅРµ РїРѕРґРґРµСЂР¶РёРІР°РµС‚СЃСЏ Р±СЂР°СѓР·РµСЂРѕРј',
  detecting: 'РћРїСЂРµРґРµР»СЏРµРј РіРµРѕРїРѕР·РёС†РёСЋвЂ¦',
  geoSuccess: 'РњРµСЃС‚РѕРїРѕР»РѕР¶РµРЅРёРµ РѕРїСЂРµРґРµР»РµРЅРѕ РїРѕ GPS',
  geoFail: 'РќРµ СѓРґР°Р»РѕСЃСЊ РѕРїСЂРµРґРµР»РёС‚СЊ РіРµРѕРїРѕР·РёС†РёСЋ',
  quickPick: 'Р‘С‹СЃС‚СЂС‹Р№ РІС‹Р±РѕСЂ',
  customLimits: 'РЎРІРѕРё РѕРіСЂР°РЅРёС‡РµРЅРёСЏ',
  districtsTitle: 'Р Р°Р№РѕРЅС‹',
  districtPlaceholder: 'Р’РІРµРґРёС‚Рµ СЂР°Р№РѕРЅ',
  apply: 'РџСЂРёРјРµРЅРёС‚СЊ',
  anyDate: 'Р›СЋР±Р°СЏ РґР°С‚Р°',
  today: 'РЎРµРіРѕРґРЅСЏ',
  tomorrow: 'Р—Р°РІС‚СЂР°',
  weekend: 'РќР° РІС‹С…РѕРґРЅС‹С…',
  anyTime: 'Р›СЋР±РѕРµ РІСЂРµРјСЏ',
  morning: 'РЈС‚СЂРѕ',
  afternoon: 'Р”РµРЅСЊ',
  evening: 'Р’РµС‡РµСЂ',
  from: 'РћС‚',
  to: 'Р”Рѕ',
  adult: 'Р’Р·СЂРѕСЃР»С‹Р№',
  child: 'Р РµР±С‘РЅРѕРє',
  search: 'РџРѕРёСЃРє',
  bookingsToday: 'Р·Р°РїРёСЃРµР№ Р·Р°Р±СЂРѕРЅРёСЂРѕРІР°РЅРѕ СЃРµРіРѕРґРЅСЏ',
}

const SERVICE_PRESETS = [
  {
    title: 'РџРѕРїСѓР»СЏСЂРЅРѕРµ',
    options: ['Р’СЃРµ РїСЂРѕС†РµРґСѓСЂС‹', 'РЎС‚СЂРёР¶РєР°', 'РњР°РЅРёРєСЋСЂ', 'РЈС…РѕРґ Р·Р° Р»РёС†РѕРј', 'РњР°СЃСЃР°Р¶'],
  },
  {
    title: 'РљР°С‚РµРіРѕСЂРёРё',
    options: ['РљРѕСЃРјРµС‚РѕР»РѕРіРёСЏ', 'РџР°СЂРёРєРјР°С…РµСЂСЃРєР°СЏ', 'Р‘Р°СЂР±РµСЂС€РѕРї', 'SPA', 'Р”РµС‚СЃРєРёР№ СѓС…РѕРґ'],
  },
  {
    title: 'РЈСЃР»СѓРіРё СЂСЏРґРѕРј',
    options: ['Р‘Р»РёР¶Р°Р№С€РёР№ РјР°СЃС‚РµСЂ', 'РњРѕР±РёР»СЊРЅС‹Р№ РјР°СЃС‚РµСЂ', 'Р’С‹РµР·РґРЅРѕР№ РІРёР·Р°Р¶РёСЃС‚', 'Р РµСЃРЅРёС†С‹ Рё Р±СЂРѕРІРё'],
  },
] as const

const CITY_GROUPS = [
  { city: 'РўР°С€РєРµРЅС‚', districts: ['РњРёСЂР°Р±Р°Рґ', 'РЇРєРєР°СЃР°СЂР°Р№', 'Р®РЅСѓСЃР°Р±Р°Рґ', 'РњРёСЂР·Рѕ-РЈР»СѓРіР±РµРє'] },
  { city: 'РЎР°РјР°СЂРєР°РЅРґ', districts: ['Р¦РµРЅС‚СЂ', 'РЎРёС‘Р±', 'РЎР°С‚С‚РµРїРѕ'] },
  { city: 'Р¤РµСЂРіР°РЅР°', districts: ['РђР»-Р¤Р°СЂРіРѕРЅРёР№', 'РЈС‡РєСѓРїСЂРёРє', 'РњР°СЂРіРёР»Р°РЅ'] },
] as const

const DATE_PRESETS = [
  { key: 'any', label: TEXT.anyDate },
  { key: 'today', label: TEXT.today },
  { key: 'tomorrow', label: TEXT.tomorrow },
  { key: 'weekend', label: TEXT.weekend },
] as const

const TIME_PRESETS = [
  { key: 'any', label: TEXT.anyTime, from: '00:00', to: '24:00' },
  { key: 'morning', label: TEXT.morning, from: '09:00', to: '12:00' },
  { key: 'afternoon', label: TEXT.afternoon, from: '12:00', to: '18:00' },
  { key: 'evening', label: TEXT.evening, from: '18:00', to: '23:00' },
] as const

type TimePresetKey = (typeof TIME_PRESETS)[number]['key'] | 'custom'

const AGE_OPTIONS = [
  { key: 'adult', label: TEXT.adult },
  { key: 'child', label: TEXT.child },
] as const

const buildTimeOptions = () => {
  const options: string[] = []
  for (let hour = 0; hour < 24; hour += 1) {
    for (const minute of [0, 30]) {
      const h = String(hour).padStart(2, '0')
      const m = String(minute).padStart(2, '0')
      options.push(`${h}:${m}`)
    }
  }
  return options
}

const startOfDay = (value: Date) => {
  const next = new Date(value)
  next.setHours(0, 0, 0, 0)
  return next
}

const formatDateLong = (date: Date) => {
  const formatter = new Intl.DateTimeFormat('ru-RU', { weekday: 'short', day: 'numeric', month: 'long' })
  const raw = formatter.format(date)
  return raw.charAt(0).toUpperCase() + raw.slice(1)
}

const formatNumberCompact = (value: number) => new Intl.NumberFormat('ru-RU').format(value)

export const Hero: React.FC = () => {
  const [service, setService] = React.useState(TEXT.defaultService)
  const [serviceOpen, setServiceOpen] = React.useState(false)

  const [place, setPlace] = React.useState(TEXT.currentLocation)
  const [locationOpen, setLocationOpen] = React.useState(false)
  const [locationMessage, setLocationMessage] = React.useState('')
  const [locLoading, setLocLoading] = React.useState(false)
  const [activeCityIndex, setActiveCityIndex] = React.useState(0)
  const [manualDistrict, setManualDistrict] = React.useState('')

  const [selectedDate, setSelectedDate] = React.useState<Date | null>(null)
  const [dateLabel, setDateLabel] = React.useState(TEXT.anyDate)
  const [dateOpen, setDateOpen] = React.useState(false)
  const [viewMonth, setViewMonth] = React.useState(() => startOfMonth(new Date()))

  const [timePreset, setTimePreset] = React.useState<TimePresetKey>('any')
  const [fromTime, setFromTime] = React.useState('00:00')
  const [toTime, setToTime] = React.useState('24:00')
  const [timeOpen, setTimeOpen] = React.useState(false)
  const timeOptions = React.useMemo(buildTimeOptions, [])

  const [age, setAge] = React.useState<(typeof AGE_OPTIONS)[number]['key']>('adult')

  const serviceRef = React.useRef<HTMLDivElement | null>(null)
  const locationRef = React.useRef<HTMLDivElement | null>(null)
  const dateRef = React.useRef<HTMLDivElement | null>(null)
  const timeRef = React.useRef<HTMLDivElement | null>(null)

  const closeAll = React.useCallback(() => {
    setServiceOpen(false)
    setLocationOpen(false)
    setDateOpen(false)
    setTimeOpen(false)
  }, [])

  React.useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const target = event.target as Node
      if (serviceOpen && serviceRef.current && !serviceRef.current.contains(target)) setServiceOpen(false)
      if (locationOpen && locationRef.current && !locationRef.current.contains(target)) setLocationOpen(false)
      if (dateOpen && dateRef.current && !dateRef.current.contains(target)) setDateOpen(false)
      if (timeOpen && timeRef.current && !timeRef.current.contains(target)) setTimeOpen(false)
    }
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeAll()
    }
    document.addEventListener('mousedown', handleClick)
    document.addEventListener('keydown', handleEsc)
    return () => {
      document.removeEventListener('mousedown', handleClick)
      document.removeEventListener('keydown', handleEsc)
    }
  }, [serviceOpen, locationOpen, dateOpen, timeOpen, closeAll])

  const displayTimeLabel = React.useMemo(() => {
    if (timePreset === 'custom') {
      return `${fromTime} вЂ“ ${toTime}`
    }
    const preset = TIME_PRESETS.find(item => item.key === timePreset)
    return preset?.label ?? TEXT.anyTime
  }, [timePreset, fromTime, toTime])

  const detectLocation = () => {
    if (!navigator.geolocation) {
      setLocationMessage(TEXT.geoNotSupported)
      return
    }
    setLocLoading(true)
    setLocationMessage(TEXT.detecting)
    navigator.geolocation.getCurrentPosition(
      position => {
        setPlace(`РўР°С€РєРµРЅС‚, ${position.coords.latitude.toFixed(4)}, ${position.coords.longitude.toFixed(4)}`)
        setLocationMessage(TEXT.geoSuccess)
        setLocationOpen(false)
        setLocLoading(false)
      },
      () => {
        setLocationMessage(TEXT.geoFail)
        setLocLoading(false)
      }
    )
  }

  const handleDatePreset = (preset: (typeof DATE_PRESETS)[number]['key']) => {
    if (preset === 'any') {
      setSelectedDate(null)
      setDateLabel(TEXT.anyDate)
      setDateOpen(false)
      return
    }
    if (preset === 'today') {
      const today = new Date()
      setSelectedDate(today)
      setDateLabel(TEXT.today)
      setViewMonth(startOfMonth(today))
      setDateOpen(false)
      return
    }
    if (preset === 'tomorrow') {
      const tomorrow = new Date()
      tomorrow.setDate(tomorrow.getDate() + 1)
      setSelectedDate(tomorrow)
      setDateLabel(TEXT.tomorrow)
      setViewMonth(startOfMonth(tomorrow))
      setDateOpen(false)
      return
    }
    if (preset === 'weekend') {
      setSelectedDate(null)
      setDateLabel(TEXT.weekend)
      setDateOpen(false)
    }
  }

  const calendarWeeks = React.useMemo(() => {
    const start = startOfWeek(startOfMonth(viewMonth), { locale: ru })
    const end = endOfWeek(endOfMonth(viewMonth), { locale: ru })
    const days: Date[] = []
    let current = start
    while (current <= end) {
      days.push(current)
      current = addDays(current, 1)
    }
    const matrix: Date[][] = []
    for (let idx = 0; idx < days.length; idx += 7) {
      matrix.push(days.slice(idx, idx + 7))
    }
    return matrix
  }, [viewMonth])

  const weekdayLabels = React.useMemo(() => {
    const base = startOfWeek(new Date(), { locale: ru })
    return Array.from({ length: 7 }, (_, index) => format(addDays(base, index), 'EE', { locale: ru }).toUpperCase())
  }, [])

  const handleDaySelect = (day: Date) => {
    setSelectedDate(day)
    setDateLabel(formatDateLong(day))
    setDateOpen(false)
  }

  const handleTimePreset = (presetKey: TimePresetKey) => {
    if (presetKey === 'custom') {
      setTimePreset('custom')
      return
    }
    const preset = TIME_PRESETS.find(item => item.key === presetKey)
    if (!preset) return
    setTimePreset(presetKey)
    setFromTime(preset.from)
    setToTime(preset.to)
    setTimeOpen(false)
  }

  const handleCustomTime = (from: string, to: string) => {
    const fromIndex = timeOptions.indexOf(from)
    const toIndex = timeOptions.indexOf(to)
    if (fromIndex <= toIndex) {
      setFromTime(from)
      setToTime(to)
    } else {
      setFromTime(to)
      setToTime(from)
    }
    setTimePreset('custom')
  }

  const onSearch = () => {
    console.log('search', {
      service,
      place,
      date: dateLabel,
      selectedDate,
      time: displayTimeLabel,
      fromTime,
      toTime,
      age,
    })
    closeAll()
  }

  const activeCity = CITY_GROUPS[activeCityIndex]

  return (
    <section className="py-12">
      <div className="container-page mx-auto w-full" style={{ width: 'min(100%, 1440px)' }}>
        <div className="text-center max-w-3xl mx-auto px-6">
          <h1 className="text-3xl sm:text-4xl font-semibold text-slate-900">{TEXT.title}</h1>
          <p className="mt-3 text-slate-600">{TEXT.subtitle}</p>
        </div>

        <div className="mt-8">
          <div className="w-full rounded-2xl sm:rounded-full border border-slate-200 bg-white shadow-sm flex items-center gap-3 flex-wrap sm:flex-nowrap p-2">
            <div ref={serviceRef} className="relative">
              <Segment
                icon={<IconSearch />}
                label={service}
                onClick={() => {
                  const next = !serviceOpen
                  setServiceOpen(next)
                  if (next) {
                    setLocationOpen(false)
                    setDateOpen(false)
                    setTimeOpen(false)
                  }
                }}
                open={serviceOpen}
                ariaHasPopup="listbox"
                className="sm:w-[280px]"
              />
              {serviceOpen && (
                <div className="absolute left-0 top-full mt-2 w-[320px] rounded-2xl border border-slate-200 bg-white shadow-xl p-4 z-40 space-y-4">
                  {SERVICE_PRESETS.map(preset => (
                    <div key={preset.title}>
                      <div className="text-xs font-semibold uppercase tracking-wide text-slate-500 mb-2">{preset.title}</div>
                      <div className="flex flex-wrap gap-2">
                        {preset.options.map(option => (
                          <button
                            key={option}
                            onClick={() => {
                              setService(option)
                              setServiceOpen(false)
                            }}
                            className="px-3 py-1.5 rounded-full border border-slate-200 hover:border-indigo-500 hover:text-indigo-600 text-sm transition"
                          >
                            {option}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div ref={locationRef} className="relative">
              <Segment
                icon={<IconPin />}
                label={place}
                onClick={() => {
                  const next = !locationOpen
                  setLocationOpen(next)
                  if (next) {
                    setServiceOpen(false)
                    setDateOpen(false)
                    setTimeOpen(false)
                  }
                }}
                open={locationOpen}
                ariaHasPopup="dialog"
                className="sm:w-[240px]"
              />
              {locationOpen && (
                <div className="absolute left-0 top-full mt-2 w-[360px] rounded-2xl border border-slate-200 bg-white shadow-xl p-4 z-40 space-y-4">
                  <div className="flex gap-2">
                    {CITY_GROUPS.map((group, index) => (
                      <button
                        key={group.city}
                        onClick={() => setActiveCityIndex(index)}
                        className={`px-3 py-1.5 rounded-full border text-sm transition ${
                          index === activeCityIndex
                            ? 'border-indigo-500 text-indigo-600 bg-indigo-50'
                            : 'border-slate-200 hover:border-indigo-400'
                        }`}
                      >
                        {group.city}
                      </button>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {activeCity.districts.map(district => (
                      <button
                        key={district}
                        onClick={() => {
                          setPlace(`${activeCity.city}, ${district}`)
                          setLocationOpen(false)
                        }}
                        className="px-3 py-1.5 rounded-full border border-slate-200 hover:border-indigo-500 text-sm transition"
                      >
                        {district}
                      </button>
                    ))}
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-medium text-slate-500 uppercase tracking-wide" htmlFor="district-input">
                      {TEXT.districtsTitle}
                    </label>
                    <input
                      id="district-input"
                      value={manualDistrict}
                      onChange={event => setManualDistrict(event.target.value)}
                      placeholder={TEXT.districtPlaceholder}
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                    <div className="flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => {
                          if (manualDistrict.trim()) {
                            setPlace(`${activeCity.city}, ${manualDistrict.trim()}`)
                            setLocationOpen(false)
                            setManualDistrict('')
                          }
                        }}
                        className="px-3 py-1.5 rounded-full bg-indigo-500 text-white text-sm hover:bg-indigo-600 transition"
                      >
                        {TEXT.apply}
                      </button>
                      <button
                        type="button"
                        onClick={detectLocation}
                        className="text-sm text-indigo-600 hover:text-indigo-700"
                        disabled={locLoading}
                      >
                        {locLoading ? TEXT.detecting : 'РћРїСЂРµРґРµР»РёС‚СЊ Р°РІС‚РѕРјР°С‚РёС‡РµСЃРєРё'}
                      </button>
                    </div>
                    {locationMessage && <p className="text-xs text-slate-500">{locationMessage}</p>}
                  </div>
                </div>
              )}
            </div>

            <div ref={dateRef} className="relative">
              <Segment
                icon={<IconCal />}
                label={dateLabel}
                onClick={() => {
                  const next = !dateOpen
                  setDateOpen(next)
                  if (next) {
                    setServiceOpen(false)
                    setLocationOpen(false)
                    setTimeOpen(false)
                  }
                }}
                open={dateOpen}
                ariaHasPopup="dialog"
                className="sm:w-[200px]"
              />
              {dateOpen && (
                <div className="absolute left-0 top-full mt-2 w-[340px] rounded-2xl border border-slate-200 bg-white shadow-xl p-4 z-40 space-y-4">
                  <div className="flex gap-2 flex-wrap">
                    {DATE_PRESETS.map(preset => (
                      <button
                        key={preset.key}
                        onClick={() => handleDatePreset(preset.key)}
                        className={`px-3 py-1.5 rounded-full border text-sm transition ${
                          dateLabel === preset.label ? 'border-indigo-500 text-indigo-600 bg-indigo-50' : 'border-slate-200 hover:border-indigo-400'
                        }`}
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                  <div className="flex items-center justify-between">
                    <button
                      onClick={() => setViewMonth(prev => addMonths(prev, -1))}
                      className="px-2 py-1 rounded-full text-sm hover:text-indigo-600"
                    >
                      в†ђ
                    </button>
                    <div className="text-sm font-semibold text-slate-600">{format(viewMonth, 'LLLL yyyy', { locale: ru })}</div>
                    <button
                      onClick={() => setViewMonth(prev => addMonths(prev, 1))}
                      className="px-2 py-1 rounded-full text-sm hover:text-indigo-600"
                    >
                      в†’
                    </button>
                  </div>
                  <div className="grid grid-cols-7 gap-1 text-xs uppercase text-slate-400 tracking-wide">
                    {weekdayLabels.map(label => (
                      <div key={label} className="text-center py-1">
                        {label}
                      </div>
                    ))}
                  </div>
                  <div className="grid grid-cols-7 gap-1 text-sm">
                    {calendarWeeks.flat().map((day, idx) => {
                      const isCurrentMonth = isSameMonth(day, viewMonth)
                      const isSelected = selectedDate ? isSameDay(day, selectedDate) : false
                      return (
                        <button
                          key={idx}
                          onClick={() => handleDaySelect(day)}
                          className={`py-1.5 rounded-full transition ${
                            !isCurrentMonth ? 'text-slate-300' : ''
                          } ${isSelected ? 'bg-indigo-500 text-white' : 'hover:bg-indigo-50'}`}
                        >
                          {format(day, 'd')}
                        </button>
                      )
                    })}
                  </div>
                </div>
              )}
            </div>

            <div ref={timeRef} className="relative">
              <Segment
                icon={<IconClock />}
                label={displayTimeLabel}
                onClick={() => {
                  const next = !timeOpen
                  setTimeOpen(next)
                  if (next) {
                    setServiceOpen(false)
                    setLocationOpen(false)
                    setDateOpen(false)
                  }
                }}
                open={timeOpen}
                ariaHasPopup="dialog"
                className="sm:w-[200px]"
              />
              {timeOpen && (
                <div className="absolute left-0 top-full mt-2 w-[360px] rounded-2xl border border-slate-200 bg-white shadow-xl p-4 z-40 space-y-4">
                  <div className="flex gap-2 flex-wrap">
                    {TIME_PRESETS.map(preset => (
                      <button
                        key={preset.key}
                        onClick={() => handleTimePreset(preset.key)}
                        className={`px-3 py-1.5 rounded-full border text-sm transition ${
                          timePreset === preset.key ? 'border-indigo-500 text-indigo-600 bg-indigo-50' : 'border-slate-200 hover:border-indigo-400'
                        }`}
                      >
                        {preset.label}
                      </button>
                    ))}
                    <button
                      onClick={() => handleTimePreset('custom')}
                      className={`px-3 py-1.5 rounded-full border text-sm transition ${
                        timePreset === 'custom' ? 'border-indigo-500 text-indigo-600 bg-indigo-50' : 'border-slate-200 hover:border-indigo-400'
                      }`}
                    >
                      {TEXT.customLimits}
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <label className="flex flex-col text-sm text-slate-600">
                      <span className="text-xs uppercase tracking-wide text-slate-400 mb-1">{TEXT.from}</span>
                      <select
                        value={fromTime}
                        onChange={event => handleCustomTime(event.target.value, toTime)}
                        className="rounded-xl border border-slate-200 px-2 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      >
                        {timeOptions.map(option => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label className="flex flex-col text-sm text-slate-600">
                      <span className="text-xs uppercase tracking-wide text-slate-400 mb-1">{TEXT.to}</span>
                      <select
                        value={toTime}
                        onChange={event => handleCustomTime(fromTime, event.target.value)}
                        className="rounded-xl border border-slate-200 px-2 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      >
                        {timeOptions.map(option => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>
                </div>
              )}
            </div>

            <div className="relative inline-flex w-48 max-w-full rounded-full bg-[var(--c-surface-ghost,#F1F5F9)] p-1 shadow-inner">
              <span
                className="absolute top-1 bottom-1 rounded-full bg-[#4B5563] transition-all duration-300 ease-out"
                style={{
                  left: age === 'adult' ? '4px' : 'calc(50% + 4px)',
                  width: 'calc(50% - 8px)',
                }}
              />
              {AGE_OPTIONS.map(option => (
                <button
                  key={option.key}
                  onClick={() => setAge(option.key)}
                  className={`relative z-10 flex-1 rounded-full py-2 text-sm font-medium transition-colors ${
                    age === option.key ? 'text-white' : 'text-[var(--c-ink-600)] hover:text-[var(--c-ink-900)]'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>

            <button
              onClick={onSearch}
              className="flex-1 sm:flex-none h-12 px-8 rounded-full bg-black text-white text-sm font-semibold transition duration-200 hover:bg-neutral-900 shadow-[0_8px_20px_-12px_rgba(0,0,0,0.6)]"
            >
              {TEXT.search}
            </button>
          </div>

        </div>
      </div>
      <div
        className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm text-slate-500"
        style={{ margin: '0 24px' }}
      >
        <span>
          <span className="font-semibold text-slate-900">{formatNumberCompact(BOOKING_COUNT)}</span> {TEXT.bookingsToday}
        </span>
        <span className="flex items-center gap-4">
          <span>230+ РјР°СЃС‚РµСЂРѕРІ РѕРЅР»Р°Р№РЅ</span>
          <span>50 РіРѕСЂРѕРґРѕРІ</span>
          <span>Р“РѕС‚РѕРІС‹ Рє Р·Р°РїРёСЃРё</span>
        </span>
      </div>
    </section>
  )
}
