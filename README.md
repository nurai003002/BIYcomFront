# BIY.COM — Frontend (Next.js)

Сайт застройщика недвижимости на **Next.js 14 (App Router) + TypeScript**.

## Особенности
- **SSR**: главная тянет данные из Django API (`API_URL_INTERNAL`), с фолбэком
  на локальные данные (`lib/data.ts`) — сайт не падает, если API недоступен.
- **Форма заявки**: `POST /api/leads/` через same-origin прокси
  (`next.config.mjs` → rewrites на бэкенд), без CORS.
- Плавные появления секций (scroll-reveal), адаптивная вёрстка.

## Переменные окружения
| Переменная            | Назначение                                              |
|-----------------------|---------------------------------------------------------|
| `API_URL_INTERNAL`    | URL бэкенда для SSR и прокси (напр. `http://api:8000`)   |
| `NEXT_PUBLIC_API_URL` | база для браузера; пусто = same-origin `/api`            |

## Локальный запуск
```bash
npm install
API_URL_INTERNAL=http://localhost:8000 npm run dev   # http://localhost:3000
```

## Docker
```bash
docker build --build-arg API_URL_INTERNAL=http://api:8000 -t biycom-frontend .
```
