import React from 'react'
import { Navigate, Outlet, Route, Routes } from 'react-router-dom'
import { Header } from '@widgets/header'
import { HomePage } from '@pages/home'
import { VenuePage } from '@pages/venue'
import { LanguageProvider, useLanguage } from '@shared/lib/i18n'

const PAGE_TITLES = {
  ru: 'barber.one — запись к мастерам и в салоны Ташкента',
  uz: 'barber.one — Toshkentdagi sartaroshxona va salonlarga yozilish',
} as const

const Layout: React.FC = () => {
  const { language } = useLanguage()

  React.useEffect(() => {
    document.title = PAGE_TITLES[language]
  }, [language])

  return (
    <div className="min-h-screen font-[Inter] flex flex-col">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="py-10 text-center text-sm text-[var(--c-ink-500)]">
        {'\u00A9'} {new Date().getFullYear()} barber.one
      </footer>
    </div>
  )
}

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="venue/:id" element={<VenuePage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </LanguageProvider>
  )
}

export default App
