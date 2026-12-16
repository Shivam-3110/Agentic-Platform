# GreatBot server

Express and MongoDB backend for GreatBot, using native JavaScript ES modules.

## Requirements

- Node.js 20 or later
- MongoDB running locally or a MongoDB connection URI

## Run locally

```powershell
cd Server
npm install
Copy-Item .env.example .env
npm run dev
```

Set `MONGODB_URI` in `.env` to your MongoDB connection string. The API listens on port `5000` by default; set `PORT` to change it.

## Structure

```text
src/
  config/        Database connection
  controllers/   Request handlers
  middleware/    Not-found and error handling
  models/        Mongoose models
  routes/        API route definitions
  services/      Business logic
  utils/         Shared utilities
  app.js         Express application
  server.js      Database startup and HTTP server
```

`GET /api/health` reports the HTTP service and MongoDB connection status.
