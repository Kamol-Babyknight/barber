import React from 'react'
import { Link, useParams } from 'react-router-dom'
import { useDictionary } from '@shared/lib/i18n'

const SECTION_KEYS = ['about', 'contacts', 'faq', 'terms', 'help'] as const
type SectionKey = (typeof SECTION_KEYS)[number]

type SectionContent = {
  title: string
  paragraphs?: string[]
  list?: string[]
}

const INFO_TEXT = {
  ru: {
    pageTitle: 'Информация',
    tabs: {
      about: 'О сервисе',
      contacts: 'Контакты',
      faq: 'Вопросы и ответы',
      terms: 'Условия сервиса',
      help: 'Поддержка',
    },
    sections: {
      about: {
        title: 'О сервисе',
        paragraphs: [
          'barber.one помогает жителям Ташкента и области быстро находить мастеров и салоны красоты. Мы объединяем проверенных специалистов, поиск по районам и гибкий график записи.',
        ],
      },
      contacts: {
        title: 'Контакты',
        paragraphs: [
          'E-mail: support@barber.one',
          'Телефон: +998 (90) 123-45-67',
          'Адрес: Ташкент, проспект Мустакиллик, 15',
        ],
      },
      faq: {
        title: 'FAQ',
        list: [
          'Как записаться онлайн? — выберите услугу, время и подтвердите бронирование в один клик.',
          'Можно ли отменить запись? — да, в личном кабинете не позднее чем за 2 часа до начала.',
        ],
      },
      terms: {
        title: 'Условия сервиса',
        paragraphs: [
          'Используя сервис, вы соглашаетесь с публичной офертой и политикой обработки персональных данных.',
          'Партнёры обязуются соблюдать санитарные нормы и подтверждать квалификацию мастеров.',
        ],
      },
      help: {
        title: 'Поддержка',
        paragraphs: [
          'Опишите вопрос через чат поддержки или напишите на support@barber.one — мы ответим в течение одного рабочего дня.',
        ],
      },
    } as Record<SectionKey, SectionContent>,
  },
  uz: {
    pageTitle: 'Ma\'lumot',
    tabs: {
      about: 'Xizmat haqida',
      contacts: 'Kontaktlar',
      faq: 'Savollar va javoblar',
      terms: 'Xizmat shartlari',
      help: 'Yordam',
    },
    sections: {
      about: {
        title: 'Xizmat haqida',
        paragraphs: [
          'barber.one Toshkent va viloyat aholisi uchun barber va go\'zallik salonlarini tez topishga yordam beradi. Biz ishonchli ustalarni, tumanlar bo\'yicha qidiruvni va qulay onlayn yozuvni birlashtiramiz.',
        ],
      },
      contacts: {
        title: 'Kontaktlar',
        paragraphs: [
          'E-mail: support@barber.one',
          'Telefon: +998 (90) 123-45-67',
          'Manzil: Toshkent, Mustaqillik ko\'chasi, 15',
        ],
      },
      faq: {
        title: 'Savollar va javoblar',
        list: [
          'Qanday qilib onlayn yozilish mumkin? — xizmatni va vaqtni tanlang, tasdiqlash tugmasini bosing.',
          'Buyurtmani bekor qilish mumkinmi? — ha, boshlanishidan 2 soat oldin shaxsiy kabinet orqali.',
        ],
      },
      terms: {
        title: 'Xizmat shartlari',
        paragraphs: [
          'Servisdan foydalanish orqali siz ommaviy oferta va shaxsiy ma\'lumotlarni qayta ishlash siyosatiga rozilik bildirasiz.',
          'Hamkorlar sanitariya talablariga rioya qilishlari va ustalar malakasini tasdiqlashlari shart.',
        ],
      },
      help: {
        title: 'Yordam',
        paragraphs: [
          'Savolingizni qo\'llab-quvvatlash chatiga yozing yoki support@barber.one manziliga xat yuboring — bir ish kuni ichida javob beramiz.',
        ],
      },
    } as Record<SectionKey, SectionContent>,
  },
} as const

const normalizeSection = (value?: string): SectionKey => {
  if (value && (SECTION_KEYS as readonly string[]).includes(value)) {
    return value as SectionKey
  }
  return 'about'
}

export const InfoPage: React.FC = () => {
  const dictionary = useDictionary(INFO_TEXT)
  const { section: param } = useParams<{ section?: string }>()
  const section = normalizeSection(param)
  const sectionContent = dictionary.sections[section]

  return (
    <main className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-3xl md:text-4xl font-semibold text-[var(--c-ink-900)]">{dictionary.pageTitle}</h1>
      <div className="mt-6 flex gap-2 flex-wrap">
        {SECTION_KEYS.map(key => (
          <Link
            key={key}
            to={`/info/${key}`}
            className={[
              'px-4 h-10 grid place-items-center rounded-full border',
              'border-[var(--c-stroke)] bg-[var(--c-surface)] text-sm',
              section === key ? 'font-semibold border-[var(--c-primary)]' : 'hover:border-[var(--c-primary)]',
            ].join(' ')}
          >
            {dictionary.tabs[key]}
          </Link>
        ))}
      </div>
      <div className="mt-8 rounded-2xl border border-[var(--c-stroke)] bg-[var(--c-surface)] p-6 space-y-3">
        <h2 className="text-xl font-semibold">{sectionContent.title}</h2>
        {sectionContent.paragraphs?.map((paragraph, index) => (
          <p key={index} className="text-[var(--c-ink-600)]">
            {paragraph}
          </p>
        ))}
        {sectionContent.list && (
          <ul className="list-disc pl-6 space-y-1 text-[var(--c-ink-600)]">
            {sectionContent.list.map(item => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}
      </div>
    </main>
  )
}

