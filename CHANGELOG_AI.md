# CHANGELOG (AI pass) — 2025-10-16 17:26 UTC

## What I changed
- **src/pages/venue/ui/VenuePage.tsx**: нормализовал импорт иконок из `lucide-react` (убрал некорректные токены, явно перечислил используемые: `Check, ChevronLeft, ChevronRight, Clock, Globe, Heart, Info, Instagram, MapPin, Phone, Search, Share2, ShoppingBag, Star, X`).

## What I checked
- Поискал конфликт `<Link>`/`</a>` — не найдено.
- Поискал `xlink:`/`xml:` неймспейс‑атрибуты в JSX/SVG — не обнаружено.

## Что дальше проверить локально
1. Переустановить зависимости (`pnpm i` или `npm i`).
2. Запустить дев‑сервер (`pnpm dev`/`npm run dev`) и убедиться, что страница `VenuePage` рендерится.
3. Если появятся новые ошибки, приложите **полный стек** — я быстро точечно поправлю.
