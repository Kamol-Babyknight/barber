import React from 'react'
import { useDictionary, Language } from '@shared/lib/i18n'

type Review = {
  id: string
  user: string
  specialist: string
  text: string
  rating: string
  when: string
}

type ReviewsDictionary = {
  title: string
  specialistLabel: string
  reviews: Review[]
}

const REVIEWS_TEXT = {
  ru: {
    title: 'Отзывы клиентов',
    specialistLabel: 'Специалист:',
    reviews: [
      {
        id: 'r1',
        user: 'SUGARING_Z',
        specialist: 'Марина',
        text: 'Делала шугаринг впервые и осталась очень довольна: всё стерильно, безболезненно и быстро. Марина подробно объяснила уход.',
        rating: '5/5',
        when: '2 часа назад, 10:00',
      },
      {
        id: 'r2',
        user: 'BarberMax',
        specialist: 'Ильдар',
        text: 'Записываюсь к этому барберу третий раз: идеальная стрижка, внимательное отношение и отличный сервис. Рекомендую друзьям!',
        rating: '5/5',
        when: 'Вчера, 19:30',
      },
      {
        id: 'r3',
        user: 'RelaxLover',
        specialist: 'Саида',
        text: 'Спа-программа превзошла ожидания: тёплая атмосфера, приятные ароматы и расслабляющий массаж. Хочу повторить.',
        rating: '4/5',
        when: '3 дня назад, 14:15',
      },
    ] as Review[],
  },
  uz: {
    title: 'Mijozlar fikri',
    specialistLabel: 'Mutaxassis:',
    reviews: [
      {
        id: 'r1',
        user: 'SUGARING_Z',
        specialist: 'Marina',
        text: 'Birinci marta shugar qildirdim va juda mamnunman: hamma narsa toza, og\'riqsiz va tez. Marina keyingi parvarish bo\'yicha hammasini tushuntirdi.',
        rating: '5/5',
        when: '2 soat oldin, 10:00',
      },
      {
        id: 'r2',
        user: 'BarberMax',
        specialist: 'Ildar',
        text: 'Ustaga uchinchi bor borayapman: soch turmagi zo\'r, e\'tiborli xizmat va ajoyib kayfiyat. Do\'stlarga tavsiya qilaman!',
        rating: '5/5',
        when: 'Kecha, 19:30',
      },
      {
        id: 'r3',
        user: 'RelaxLover',
        specialist: 'Saida',
        text: 'Spa-dastur kutganimdan ham yaxshiroq bo\'ldi: yoqimli muhit, aromaterapiya va dam beruvchi massaj. Albatta yana boraman.',
        rating: '4/5',
        when: '3 kun oldin, 14:15',
      },
    ] as Review[],
  },
} satisfies Record<Language, ReviewsDictionary>

export const ReviewsSection: React.FC = () => {
  const dictionary = useDictionary(REVIEWS_TEXT)

  return (
    <section className="mx-auto max-w-[1440px] py-10 px-4 md:px-6">
      <h2 className="text-2xl font-semibold mb-6 text-[var(--c-ink-900)]">{dictionary.title}</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {dictionary.reviews.map(review => (
          <article key={review.id} className="rounded-2xl border border-[var(--c-stroke)] bg-[var(--c-surface)] p-5 shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 rounded-full bg-[var(--c-surface-ghost)]" aria-hidden />
              <div>
                <div className="font-semibold text-[var(--c-ink-900)]">{review.user}</div>
                <div className="text-sm text-[var(--c-ink-600)]">
                  {dictionary.specialistLabel} {review.specialist}
                </div>
              </div>
            </div>
            <div className="text-xl text-amber-500 mb-2">{review.rating}</div>
            <p className="mb-4 text-[var(--c-ink-900)] leading-relaxed">{review.text}</p>
            <div className="text-sm text-[var(--c-ink-500)]">{review.when}</div>
          </article>
        ))}
      </div>
    </section>
  )
}

