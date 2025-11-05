import React from 'react'
import { useDictionary, Language } from '@shared/lib/i18n'

type PartnersDictionary = {
  title: string
  description: string
}

const PARTNERS_TEXT = {
  ru: {
    title: 'Для партнёров',
    description:
      'Присоединяйтесь к платформе barber.one, чтобы получить доступ к аудитории Ташкента и области, управлять расписанием онлайн и привлекать новых клиентов.',
  },
  uz: {
    title: 'Hamkorlar uchun',
    description:
      'barber.one platformasiga qo\'shiling: Toshkent va viloyat auditoriyasiga chiqing, jadvalni onlayn boshqaring va yangi mijozlarni jalb qiling.',
  },
} satisfies Record<Language, PartnersDictionary>

export const PartnersPage: React.FC = () => {
  const dictionary = useDictionary(PARTNERS_TEXT)
  return (
    <main className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-3xl md:text-4xl font-semibold text-[var(--c-ink-900)]">{dictionary.title}</h1>
      <p className="mt-3 text-[var(--c-ink-600)]">{dictionary.description}</p>
    </main>
  )
}

