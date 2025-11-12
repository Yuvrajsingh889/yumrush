# YumRush - Minimal Fullstack (Express + Next.js) with Chatbot

This is a **minimal, ready-to-run** version of YumRush (food delivery MVP) built to be easy to run in VS Code.
It includes:
- Express backend (packages/api) with:
  - `/api/restaurants` (sample data)
  - `/api/chat` (forwards messages to Google Gemini REST API using your API key)
- Next.js frontend (packages/web) with:
  - Restaurant list
  - Floating chatbot widget (sends messages to backend)

**Important**: This project is intentionally minimal to make local setup fast. It does NOT include Prisma/Postgres in this package.

## How to run (local, recommended)

1. Install pnpm if you don't have it:
   ```bash
   npm install -g pnpm
   ```

2. Open the project in VS Code:
   ```bash
   code yumrush
   ```

3. Install dependencies:
   ```bash
   pnpm install
   ```

4. Create .env files (already included in this zip with your API key)
   - `packages/api/.env`
   - `packages/web/.env`

5. Run backend and frontend (two terminals):

   ```bash
   # Terminal 1 - start backend
   cd packages/api
   pnpm dev

   # Terminal 2 - start frontend
   cd packages/web
   pnpm dev
   ```

6. Open the app:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:4000

## Docker (optional)
A simple `docker-compose.yml` is included for convenience. You can run:
```bash
docker-compose up --build
```
This will build `api` and `web` containers.

## Chatbot notes
- The backend forwards chat requests to Google's Gemini REST endpoint at:
  `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent`
- The request uses header `x-goog-api-key` set from `packages/api/.env -> GOOGLE_API_KEY`.
- This environment (where zip was created) can't test outgoing network calls, but the implementation follows Google's published REST examples. When you run locally with your API key present, the chatbot should work.
- If you see authentication or quota errors, ensure the API key is valid and enabled for Generative AI in your Google project.

If you want a version with Prisma/Postgres and Docker Compose DB, tell me and I will extend it.
"# yumrush" 
