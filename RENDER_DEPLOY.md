# Deploy Dobby Player on Render

## 1. Push to GitHub

Repo name: **dobby-player**

```bash
git push -u origin main
```

## 2. Create services on Render

### Option A — Blueprint (recommended)

1. Open [https://dashboard.render.com](https://dashboard.render.com)
2. **New → Blueprint**
3. Connect the **dobby-player** GitHub repo
4. Apply `render.yaml`

### Option B — Manual

#### API (`dobby-player-api`)

| Setting | Value |
|--------|--------|
| Root Directory | `backend` |
| Runtime | Node |
| Build | `npm install` |
| Start | `npm start` |
| Health check | `/api/health` |

Env vars: `NODE_ENV=production`, `JWT_SECRET=<random>`, optional `TMDB_API_KEY`, `YOUTUBE_API_KEY`

#### Web (`dobby-player-web`)

| Setting | Value |
|--------|--------|
| Root Directory | `website` |
| Build | `npm install && npm run build` |
| Publish | `dist` |

Env var (build-time) — already set in `render.yaml`:

```text
VITE_API_BASE_URL=https://dobby-player-api.onrender.com/api
```

(If Render assigns a different API hostname, update this env on the web service and redeploy.)

## 3. After deploy

1. Wait for API and web to show **Live**
2. Open the web URL → Search free movies / watch / Cast TV
3. Optional: add `TMDB_API_KEY` / `YOUTUBE_API_KEY` on the API service for richer search

## Notes

- Free Render services sleep after idle; first request can take ~30–60s
- MySQL is optional — without DB the API uses the built-in catalog
- Never commit `.env` files
