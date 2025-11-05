
# Barber One — Quick Start

**Updated:** 2025-10-14

## Requirements
- Node.js 18+
- npm 9+

## Install
```bash
npm ci   # or: npm install
```

## Dev
```bash
npm run dev
# opens Vite dev server at http://localhost:5173
```

## Build
```bash
npm run build
npm run preview
```

## Notes
- Vite config uses `@vitejs/plugin-react` and path aliases: `@app`, `@pages`, `@widgets`, `@features`, `@entities`, `@shared`.
- Routing is simple hash-based (`#/` and `#/venue/:id`).
- Tailwind is configured via `tailwind.config.js` and `postcss.config.js`.
- Known issue fixed earlier: mismatched closing tag in `VenuePage.tsx` (now consistent).


## Routing
Сейчас используется **react-router-dom** с `HashRouter` (красивые URL без серверной настройки).
Переход на `BrowserRouter` возможен одной строкой, если настроите серверный fallback.


## BrowserRouter и серверный fallback

Мы переключили роутер на **BrowserRouter** (чистые URL без `#`). 
Это требует серверного fallback на `index.html` для продакшн-сборки.

### NGINX (пример)
```
server {
  listen 80;
  server_name your.domain;
  root /var/www/barber-one/dist;

  location / {
    try_files $uri /index.html;
  }

  location /assets/ {
    # статические ассеты из Vite build
    expires 1y;
    add_header Cache-Control "public, max-age=31536000, immutable";
  }
}
```

### Express (Node.js) (пример)
```js
import express from 'express';
import path from 'path';
const app = express();
const root = path.resolve('dist');
app.use('/assets', express.static(path.join(root, 'assets')));
app.use('*', (_req, res) => res.sendFile(path.join(root, 'index.html')));
app.listen(3000, () => console.log('http://localhost:3000'));
```

### Локально
- `npm run dev` — Vite dev server уже делает history fallback автоматически.
- `npm run build && npm run preview` — `vite preview` также поддерживает SPA fallback.


## Code-splitting
Страницы загружаются лениво через `React.lazy`, UI ожидания — через `<Suspense>`. Карточки предзагружают страницу заведения по ховеру.
