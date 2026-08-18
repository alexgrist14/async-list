# Сервис асинхронной проверки списка URL

REST API на NestJS + фронтенд на React, которые позволяют отправить список URL на проверку,
следить за прогрессом в реальном времени и отменять задание.

## Стек

- **Бэкенд**: Node.js, TypeScript, NestJS 11, хранение in-memory
- **Фронтенд**: TypeScript, React 19, Vite, Zustand, SCSS-модули
- **Инфраструктура**: Docker + docker compose

## Быстрый старт

### Через Docker

```bash
docker compose up --build
```

- фронтенд: http://localhost:8080
- API: http://localhost:3000/api

### Локально

Нужен Node.js 20+.

```bash
# терминал 1
cd backend
npm install
npm run dev          # http://localhost:3000/api

# терминал 2
cd frontend
npm install
npm run dev          # http://localhost:5173
```
