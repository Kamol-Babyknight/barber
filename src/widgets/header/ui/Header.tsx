import React from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '@shared/lib/i18n'

const HEADER_TEXT = {
  ru: {
    homeLabel: "На главную",
    nav: {
      partner: "Для партнеров",
      news: "Новости и акции",
      more: "Еще",
      about: "О сервисе",
      faq: "FAQ",
      support: "Поддержка",
    },
    auth: "Войти",
    toggleAria: "Переключить язык интерфейса",
    ruLabel: "RU",
    uzLabel: "UZ",
  },
  uz: {
    homeLabel: "Bosh sahifa",
    nav: {
      partner: "Hamkorlar uchun",
      news: "Yangiliklar va aksiyalar",
      more: "Yana",
      about: "Xizmat haqida",
      faq: "FAQ",
      support: "Qo'llab-quvvatlash",
    },
    auth: "Kirish",
    toggleAria: "Tilni almashtirish",
    ruLabel: "RU",
    uzLabel: "UZ",
  },
} as const

const LanguageToggle: React.FC = () => {
  const { language, setLanguage } = useLanguage()
  const text = HEADER_TEXT[language]

  const onToggle = () => {
    setLanguage(language === 'ru' ? 'uz' : 'ru')
  }

  return (
    <div className="flex items-center gap-2">
      <span className={`text-xs font-semibold ${language === 'ru' ? 'text-slate-900' : 'text-slate-400'}`}>
        {text.ruLabel}
      </span>
      <button
        type="button"
        onClick={onToggle}
        className="relative h-7 w-14 rounded-full bg-slate-200 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-500"
        aria-label={text.toggleAria}
      >
        <span className="sr-only">{text.toggleAria}</span>
        <span
          className="absolute top-1 left-1 h-5 w-5 rounded-full bg-white shadow-sm transition-transform"
          style={{ transform: language === 'ru' ? 'translateX(0)' : 'translateX(28px)' }}
        />
      </button>
      <span className={`text-xs font-semibold ${language === 'uz' ? 'text-slate-900' : 'text-slate-400'}`}>
        {text.uzLabel}
      </span>
    </div>
  )
}

export const Header: React.FC = () => {
  const { language } = useLanguage()
  const text = HEADER_TEXT[language]
  const [infoOpen, setInfoOpen] = React.useState(false)
  const closeTimer = React.useRef<ReturnType<typeof setTimeout> | null>(null)

  const openInfo = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current)
      closeTimer.current = null
    }
    setInfoOpen(true)
  }

  const scheduleClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    closeTimer.current = setTimeout(() => setInfoOpen(false), 150)
  }

  return (
    <header className="w-full bg-white/90 border-b border-slate-200">
      <div className="mx-auto max-w-[1440px] w-full h-14 grid grid-cols-[auto_1fr_auto] items-center gap-8 px-4">
        <Link to="/" className="flex items-center gap-2 group" title={text.homeLabel} aria-label={text.homeLabel}>
          <span className="inline-block w-6 h-6 rounded-full bg-indigo-600 transition group-hover:scale-95" />
          <span className="text-[17px] font-semibold tracking-tight text-slate-900">barber.one</span>
        </Link>

        <nav className="justify-self-center">
          <ul className="hidden md:flex items-center gap-8 text-slate-700 text-sm">
            <li>
              <a href="#partner" className="hover:text-slate-900">
                {text.nav.partner}
              </a>
            </li>
            <li>
              <a href="#news" className="hover:text-slate-900">
                {text.nav.news}
              </a>
            </li>
            <li
              className="relative"
              onMouseEnter={openInfo}
              onMouseLeave={scheduleClose}
            >
              <button className="hover:text-slate-900" type="button">
                {text.nav.more}
              </button>
              {infoOpen && (
                <div
                  className="absolute left-0 top-full mt-2 w-[280px] rounded-lg border border-slate-200 bg-white shadow-sm p-2"
                  onMouseEnter={openInfo}
                  onMouseLeave={scheduleClose}
                >
                  <a role="menuitem" href="#about" className="block px-3 py-2 rounded-md hover:bg-slate-50 text-slate-800">
                    {text.nav.about}
                  </a>
                  <a role="menuitem" href="#faq" className="block px-3 py-2 rounded-md hover:bg-slate-50 text-slate-800">
                    {text.nav.faq}
                  </a>
                  <a role="menuitem" href="#support" className="block px-3 py-2 rounded-md hover:bg-slate-50 text-slate-800">
                    {text.nav.support}
                  </a>
                </div>
              )}
            </li>
          </ul>
        </nav>

        <div className="flex items-center gap-3 justify-self-end">
          <LanguageToggle />
          <button className="h-9 px-4 rounded-full border border-slate-200 hover:bg-slate-50 text-sm">
            {text.auth}
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header
