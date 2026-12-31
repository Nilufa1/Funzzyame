# Funzzyame

Funzzyame is a casual games hub built with React, TypeScript, and Vite, with a Spring Boot API foundation.

## Features

- Responsive game dashboard and catalog
- Ten game entries, including playable Vita, Tic-Tac-Toe, Memory Match, and CS Quiz prototypes
- Spring Boot API foundation with a public game catalog and health endpoint
- PostgreSQL, Spring Security, and WebSocket configuration

## Requirements

- Node.js 20 or newer
- Java 21 and Maven to run the backend
- PostgreSQL for backend persistence

## Frontend

From the repository root:

```bash
npm install
npm run dev
```

Create a production build with:

```bash
npm run build
```

## Backend

Configure `DATABASE_URL`, `DATABASE_USERNAME`, and `DATABASE_PASSWORD`, then run:

```bash
cd backend
mvn spring-boot:run
```

The API listens on port `8080` by default. The game catalog is available at `/api/games`, and the health endpoint is `/api/health`.

## Docker

Build the backend jar with Maven 21, then start PostgreSQL and the backend:

```bash
cd backend
mvn -DskipTests package
cd ..
docker compose up --build
```

PostgreSQL is available on port `5432`, and the backend is available on port `8080`.
