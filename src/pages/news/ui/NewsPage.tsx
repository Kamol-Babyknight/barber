import React from 'react'
import { useDictionary, Language } from '@shared/lib/i18n'

type NewsDictionary = {
  title: string
  description: string
}

const NEWS_TEXT = {
  ru: {
    title: 'Новости и акции',
    description: 'Скоро здесь появятся подборки акций, сезонные предложения и новости от партнёров.',
  },
  uz: {
    title: 'Yangiliklar va aksiyalar',
    description: 'Tez orada bu yerda aksiyalar, mavsumiy takliflar va hamkorlar yangiliklari paydo bo\'ladi.',
  },
} satisfies Record<Language, NewsDictionary>

export const NewsPage: React.FC = () => {
  const dictionary = useDictionary(NEWS_TEXT)
  return (
    <main className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-3xl md:text-4xl font-semibold text-[var(--c-ink-900)]">{dictionary.title}</h1>
      <p className="mt-3 text-[var(--c-ink-600)]">{dictionary.description}</p>
    </main>
  )
}

