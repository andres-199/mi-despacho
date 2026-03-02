# Mi Despacho | Frontend

This is the frontend for **Mi Despacho**, a modern legal management dashboard. It is built with **Angular 21** using the latest reactive features.


## Prerequisites

- **Node.js**: v22.12 or higher (v24 Recommended).
- **Angular CLI**: Install globally using `npm install -g @angular/cli`.

## Setup instructions

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Environment Configuration**:
   The application uses environment files located in `src/environments/`.
   - `environment.development.ts`: For local development (defaults to `http://localhost:3000`).
   - `environment.ts`: For production.

## Running the application

- **Development Server**:
  ```bash
  npm start
  ```
  Navigate to `http://localhost:4200/`. The app will automatically reload if you change any files.

- **Production Build**:
  ```bash
  npm run build
  ```
  The build artifacts will be stored in the `dist/frontend` directory.

