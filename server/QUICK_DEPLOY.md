# ⚡ Quick Deploy to Vercel

## 1️⃣ Install Vercel CLI
```bash
npm install -g vercel
```

## 2️⃣ Login to Vercel
```bash
vercel login
```

## 3️⃣ Deploy (from server folder)
```bash
cd server
vercel --prod
```

## 4️⃣ Create Database
1. Go to: https://vercel.com/dashboard/stores
2. Click "Create Database" → "Postgres"
3. Name: `aurea-cafe-db`
4. Click "Create"

## 5️⃣ Add Environment Variables
In Vercel Dashboard → Your Project → Settings → Environment Variables:

```
DATABASE_URL = (Copy from Vercel Postgres - POSTGRES_URL)
DIRECT_URL = (Copy from Vercel Postgres - POSTGRES_URL_NON_POOLING)
JWT_SECRET = make-this-a-long-random-string-123456
CLIENT_URL = https://your-frontend-url.vercel.app
NODE_ENV = production
```

## 6️⃣ Run Migrations
```bash
vercel env pull
npx prisma migrate deploy
vercel --prod
```

## ✅ Done!
Your API is live at: `https://your-project.vercel.app/api`

Test: `https://your-project.vercel.app/api/health`
