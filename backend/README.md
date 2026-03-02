# Mi Despacho | Backend

This is the backend for **Mi Despacho**, a legal management system. It is built with [NestJS](https://nestjs.com/) and uses [TypeORM](https://typeorm.io/) with a [PostgreSQL](https://www.postgresql.org/) database.

## Prerequisites

- **Node.js**: v18 or higher.
- **npm**: v9 or higher.
- **PostgreSQL**: A running instance (local or via Docker).

## Setup instructions

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Database Configuration**:
   The backend connects to PostgreSQL. You can configure the connection in `src/app.module.ts` or by setting the following environment variables if you use a `.env` file:
   - `DB_HOST` (Default: `localhost`)
   - `DB_PORT` (Default: `5432`)
   - `DB_USER` (Default: `postgres`)
   - `DB_PASSWORD` (Default: `0000`)
   - `DB_NAME` (Default: `mi_despacho_db`)

3. **Database Initialization**:
   The project includes a seed script to populate the database with initial data:
   ```bash
   npx ts-node src/seed.ts
   ```

## Running the application

- **Development Mode** (with auto-reload):
  ```bash
   npm run start:dev
  ```

- **Production Build**:
  ```bash
  npm run build
  npm run start:prod
  ```

