# GrossTrack Frontend

Web-клиент GrossTrack на React + Vite.

## Стек

- React 19
- Vite 6
- Redux Toolkit + RTK Query
- SCSS Modules
- nginx (Docker production)

## Docker

```bash
docker compose up -d --build
```

| Переменная | Default | Описание |
|------------|---------|----------|
| `WEB_PORT` | `80` | Порт web-контейнера |
| `VITE_API_BASE_URL` | `http://localhost:8080` | URL API Gateway (backend) |

При сборке образа `VITE_API_BASE_URL` вшивается в bundle. Для prod задайте публичный URL gateway.

## Локальная разработка

```bash
npm install
npm run dev
```

Dev-сервер проксирует `/api` → `http://localhost:3000` (NestJS напрямую, без gateway).

В Docker/prod RTK Query ходит на `VITE_API_BASE_URL` (API Gateway :8080).

## Структура

```
frontend/
├── docker/nginx.conf     # SPA static server
├── Dockerfile            # multi-stage: vite build + nginx
├── docker-compose.yml
└── src/store/api.ts      # baseUrl из VITE_API_BASE_URL
```

## Команды

```bash
npm run dev
npm run build
npm run preview
```
