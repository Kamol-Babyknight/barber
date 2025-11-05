# Патч: ширина контейнера 1408px

Изменения:
- Tailwind: `screens.2xl = '1440px'` в `tailwind.config.ts/js` (если был 1440).
- `.container-page { max-width: 1440px; }` в `src/index.css`.
- `--container-w: 1440px` в `src/app/styles/index.css`.
- Грубая замена `max-w-[1440px]` → `max-w-[1440px]` и `1440px` → `1408px` по проекту (см. список файлов ниже).

Рекомендации:
- Везде, где встречается хардкод ширины секций, лучше использовать `<section className="container-page">`
  вместо локальных `max-w-[...]`, чтобы все блоки совпадали по ширине.
- Если у вас включены оба конфига Tailwind, оставьте один (предпочтительно `tailwind.config.ts`).

