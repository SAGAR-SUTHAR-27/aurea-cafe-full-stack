# Deploy Aurea Cafe to Vercel

Deploy the client and Express API as separate Vercel projects from this
repository.

## Backend

1. Import the repository as a Vercel project and set **Root Directory** to
   `server`.
2. Select the **Express** framework preset. The backend's
   [`vercel.json`](./server/vercel.json) routes requests to the Express app.
3. Add these environment variables to the backend project:
   - `DATABASE_URL`: PostgreSQL connection URL used by Prisma.
   - `DIRECT_URL`: direct PostgreSQL connection URL used by Prisma migrations.
   - `JWT_SECRET`: long, randomly generated secret.
   - `CLIENT_URL`: origin of the deployed client, for example
     `https://your-client.vercel.app`.
4. Deploy and verify `https://your-backend.vercel.app/api/health`.

## Frontend

1. Import the same repository as a second Vercel project and set
   **Root Directory** to `client`.
2. Select the **Vite** framework preset.
3. Set `VITE_API_URL` to the backend origin, without a trailing slash, for
   example `https://your-backend.vercel.app`.
4. Deploy or redeploy so Vite includes that URL in the client build.

The frontend sends API requests to `${VITE_API_URL}/api/...`. For local
development, leave `VITE_API_URL` empty; Vite proxies `/api` to the server on
`localhost:5000`.

## Local development

Run the server on port `5000` and the client on port `5173`:

```powershell
cd server
npm run dev
```

In another terminal:

```powershell
cd client
npm run dev
```
