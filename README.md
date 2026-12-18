# Dobby Player

Free OTT-style streaming app (StreamStar / Dobby Player) with:

- MX Player–style web & mobile playback
- Free movie search (Internet Archive, YouTube, TMDB)
- Mobile → TV cast
- Tamil / Telugu / Kannada / Malayalam / Hindi / English rows

## Project layout

```text
backend/      Express API (port 5000)
website/      React + Vite frontend
mobile-app/   Expo React Native app
admin-panel/  Admin UI
render.yaml   Render.com blueprint
```

## Local run

```bash
# API
cd backend && npm install && npm start

# Website
cd website && npm install && npm run dev
```

Website: http://127.0.0.1:5173  
API health: http://127.0.0.1:5000/api/health

## Deploy

See [RENDER_DEPLOY.md](./RENDER_DEPLOY.md) for GitHub → Render setup.

## Env

Copy `backend/.env.example` → `backend/.env`. Optional keys: `TMDB_API_KEY`, `YOUTUBE_API_KEY`.

Website production build uses:

```text
VITE_API_BASE_URL=https://YOUR-API.onrender.com/api
```
