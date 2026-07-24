# GrossTrack Frontend

Web-клиент GrossTrack на React + Vite.

## Стек

- React 19
- Vite 6
- Redux Toolkit + RTK Query
- SCSS Modules + глобальные переменные

## Структура

```
frontend/
├── src/
│   ├── store/          # Redux store + RTK Query API
│   ├── styles/         # SCSS переменные и глобальные стили
│   ├── App.tsx
│   └── main.tsx
├── vite.config.ts      # alias @/, proxy /api → backend
└── index.html
```

## Команды

```bash
npm install
npm run dev       # http://localhost:5173
npm run build
npm run preview
```

## API

Прокси `/api` → `http://localhost:3000` (backend). RTK Query baseUrl: `/api`.

## Конвенции

- SCSS Modules для компонентов (`*.module.scss`)
- Глобальные переменные: `src/styles/_variables.scss` (автоимпорт в Vite)
- Alias `@/` → `src/`
- RTK Query для всех HTTP-запросов
