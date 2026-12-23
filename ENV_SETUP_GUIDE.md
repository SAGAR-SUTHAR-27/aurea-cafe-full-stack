# Environment Variables Setup Guide

## 📁 File Structure

```
aurea-cafe/
├── client/
│   ├── .env.local          ← Local development (not in git)
│   ├── .env.production     ← Production build (not in git)
│   └── .env.example        ← Example template (in git)
└── server/
    ├── .env                ← Local development (not in git)
    ├── .env.local          ← Vercel CLI generated (not in git)
    └── .env.example        ← Example template (in git)
```

## 🎯 Frontend Environment Variables

### Local Development (.env.local)
Used when running: `npm run dev`
```env
VITE_API_URL=http://localhost:5000
```

### Production Build (.env.production)
Used when running: `npm run build`
```env
VITE_API_URL=https://server-orpin-three-124nmq1lz6.vercel.app
```

### Vercel Dashboard (Production Deployment)
Add in: https://vercel.com/sagar-suthar-27s-projects/client/settings/environment-variables
```
VITE_API_URL=https://server-orpin-three-124nmq1lz6.vercel.app
```

## 🎯 Backend Environment Variables

### Local Development (.env)
Used when running: `npm start`
```env
DATABASE_URL="file:./dev.db"
DIRECT_URL="file:./dev.db"
JWT_SECRET="aurea-cafe-local-dev-secret-key-2024"
PORT=5000
CLIENT_URL="http://localhost:5173"
NODE_ENV="development"
```

### Vercel Dashboard (Production Deployment)
Add in: https://vercel.com/sagar-suthar-27s-projects/server/settings/environment-variables

1. **DATABASE_URL** (from Vercel Postgres)
   ```
   postgres://default:xxx@xxx-pooler.aws.vercel-storage.com/verceldb?sslmode=require
   ```

2. **DIRECT_URL** (from Vercel Postgres)
   ```
   postgres://default:xxx@xxx-pooler.aws.vercel-storage.com/verceldb
   ```

3. **JWT_SECRET**
   ```
   aurea-cafe-super-secret-jwt-key-2024-production
   ```

4. **CLIENT_URL**
   ```
   https://client-two-nu-29.vercel.app
   ```

5. **NODE_ENV**
   ```
   production
   ```

## 🚀 Setup Instructions

### For Local Development:

1. **Frontend**:
   ```bash
   cd client
   cp .env.example .env.local
   # Edit .env.local if needed
   npm run dev
   ```

2. **Backend**:
   ```bash
   cd server
   cp .env.example .env
   # Edit .env if needed
   npm start
   ```

### For Production (Vercel):

1. **Create Vercel Postgres Database**:
   - Go to: https://vercel.com/sagar-suthar-27s-projects/server
   - Click **Storage** → **Create Database** → **Postgres**
   - Name: `aurea-cafe-db`

2. **Add Frontend Environment Variables**:
   - Go to: https://vercel.com/sagar-suthar-27s-projects/client/settings/environment-variables
   - Add `VITE_API_URL`

3. **Add Backend Environment Variables**:
   - Go to: https://vercel.com/sagar-suthar-27s-projects/server/settings/environment-variables
   - Add all 5 variables listed above

4. **Run Database Migrations**:
   ```bash
   cd server
   vercel env pull
   npx prisma migrate deploy
   vercel --prod
   ```

## 🔒 Security Notes

- ✅ `.env`, `.env.local`, `.env.production` are in `.gitignore`
- ✅ Never commit real credentials to git
- ✅ Use `.env.example` as a template
- ✅ Generate strong JWT secrets for production
- ✅ Vercel environment variables are encrypted

## 📝 Environment Priority

Vite loads environment files in this order (later files override earlier):
1. `.env` - Base file
2. `.env.local` - Local overrides (all environments)
3. `.env.[mode]` - Mode-specific (development/production)
4. `.env.[mode].local` - Mode-specific local overrides

For development: `.env.local` takes priority
For production build: `.env.production` takes priority

## 🔄 Updating Environment Variables

### Local:
Just edit the `.env` files and restart the dev server

### Production (Vercel):
1. Update in Vercel Dashboard
2. Redeploy: `vercel --prod`

---

**Quick Start**:
1. Copy `.env.example` to `.env` (backend) and `.env.local` (frontend)
2. Run `npm run dev` (frontend) and `npm start` (backend)
3. For production, add variables in Vercel Dashboard
