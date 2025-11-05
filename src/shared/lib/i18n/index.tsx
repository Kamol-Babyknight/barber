import React from 'react'

export type Language = 'ru' | 'uz'

type LanguageContextValue = {
  language: Language
  setLanguage: (language: Language) => void
}

const LanguageContext = React.createContext<LanguageContextValue | undefined>(undefined)

const STORAGE_KEY = 'app.language'

const getInitialLanguage = (): Language => {
  if (typeof window === 'undefined') return 'ru'
  const stored = window.localStorage.getItem(STORAGE_KEY)
  if (stored === 'ru' || stored === 'uz') return stored
  const browserLang = window.navigator.language.toLowerCase()
  if (browserLang.startsWith('uz')) return 'uz'
  return 'ru'
}

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = React.useState<Language>(() => getInitialLanguage())

  const setLanguage = React.useCallback((next: Language) => {
    setLanguageState(next)
  }, [])

  React.useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = language === 'ru' ? 'ru' : 'uz'
    }
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STORAGE_KEY, language)
    }
  }, [language])

  const value = React.useMemo(
    () => ({
      language,
      setLanguage,
    }),
    [language, setLanguage]
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export const useLanguage = () => {
  const context = React.useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider')
  }
  return context
}

export const useDictionary = <T,>(dictionary: Record<Language, T>): T => {
  const { language } = useLanguage()
  return dictionary[language]
}
