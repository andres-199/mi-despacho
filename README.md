# Mi Despacho | Legal Management System

**Mi Despacho** is a full-stack application designed for law firms to manage legal cases, client information, and related documentation efficiently.

## Project Structure

- `/backend`: NestJS application (API).
- `/frontend`: Angular 21 application (Dashboard).

## Quick Start

### 1. Prerequisites
Ensure you have **Node.js (v22.12+)** and a **PostgreSQL** database running.

### 2. Database Setup
Create a database named `mi_despacho_db` in your PostgreSQL instance.

### 3. Backend Setup
```bash
cd backend
npm install
npx ts-node src/seed.ts  # Populate with initial data
npm run start:dev
```
The API will be available at `http://localhost:3000`.

### 4. Frontend Setup
```bash
cd frontend
npm install
npm start
```
The dashboard will be available at `http://localhost:4200`.
