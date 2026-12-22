# 🚀 Deploy Aurea Cafe Backend to Vercel

## Prerequisites
- Vercel account (free): https://vercel.com
- Vercel CLI installed: `npm i -g vercel`
- GitHub repository with your code

## Step 1: Install Vercel CLI
```bash
npm install -g vercel
```

## Step 2: Login to Vercel
```bash
vercel login
```

## Step 3: Setup Vercel Postgres Database

1. Go to https://vercel.com/dashboard
2. Click on "Storage" tab
3. Click "Create Database"
4. Select "Postgres"
5. Name it: `aurea-cafe-db`
6. Select region closest to you
7. Click "Create"

You'll get these variables:
- `POSTGRES_URL` (This is your DATABASE_URL)
- `POSTGRES_URL_NON_POOLING` (This is your DIRECT_URL)

## Step 4: Deploy Backend

### Method 1: Using Vercel CLI (Recommended)

```bash
# Navigate to server folder
cd server

# Deploy to Vercel
vercel

# Follow the prompts:
# - Set up and deploy? Yes
# - Which scope? Your account
# - Link to existing project? No
# - Project name? aurea-cafe-backend
# - Directory? ./
# - Override settings? No

# This creates a preview deployment
# For production deployment:
vercel --prod
```

### Method 2: Using Vercel Dashboard

1. Go to https://vercel.com/dashboard
2. Click "Add New..." → "Project"
3. Import your GitHub repository
4. Configure:
   - **Framework Preset**: Other
   - **Root Directory**: `server`
   - **Build Command**: Leave empty
   - **Output Directory**: Leave empty
   - **Install Command**: `npm install`

5. Click "Deploy"

## Step 5: Add Environment Variables

In Vercel Dashboard → Your Project → Settings → Environment Variables:

```bash
DATABASE_URL = postgres://default:xxx@xxx.postgres.vercel-storage.com:5432/verceldb?sslmode=require
DIRECT_URL = postgres://default:xxx@xxx.postgres.vercel-storage.com:5432/verceldb
JWT_SECRET = your-super-secret-random-key-12345
CLIENT_URL = https://your-frontend.vercel.app
NODE_ENV = production
```

**Get DATABASE_URL from**:
- Go to Storage → Your Database → `.env.local` tab
- Copy `POSTGRES_URL` as `DATABASE_URL`
- Copy `POSTGRES_URL_NON_POOLING` as `DIRECT_URL`

## Step 6: Run Database Migrations

```bash
# Install Vercel CLI globally if not done
npm i -g vercel

# Pull environment variables locally
vercel env pull .env.production

# Run migrations
npx prisma migrate deploy

# Generate Prisma Client
npx prisma generate

# Optional: Seed the database
node seed.js
```

Or use Vercel CLI to run migrations on production:

```bash
vercel env pull
npx prisma migrate deploy
vercel --prod
```

## Step 7: Test Your API

Your backend will be deployed at: `https://your-project.vercel.app`

Test endpoints:
```bash
# Health check
curl https://your-backend.vercel.app/api/health

# Get menu
curl https://your-backend.vercel.app/api/menu
```

## Step 8: Update Frontend API URL

Update your frontend to use the Vercel backend URL:

```javascript
// In your frontend .env or config
VITE_API_URL=https://your-backend.vercel.app
```

## 🔧 Troubleshooting

### Issue: Database Connection Error
**Solution**: Make sure `DATABASE_URL` and `DIRECT_URL` are set correctly in Vercel environment variables

### Issue: Module not found
**Solution**: 
```bash
vercel --force
```

### Issue: Prisma Client not generated
**Solution**: Add postinstall script in package.json (already added):
```json
"scripts": {
  "postinstall": "prisma generate"
}
```

### Issue: CORS Error
**Solution**: Add your frontend URL to `CLIENT_URL` environment variable

## 📝 Important Notes

1. **SQLite won't work on Vercel** - Use PostgreSQL (Vercel Postgres is free)
2. **File uploads**: For user avatars/gallery images, use:
   - Vercel Blob Storage (recommended)
   - Cloudinary
   - AWS S3
3. **Cold Starts**: Free tier may have cold starts (3-5 seconds on first request)
4. **Logs**: View logs in Vercel Dashboard → Functions → Logs

## 🎉 You're Done!

Your backend is now live on Vercel!

**Your API URL**: `https://your-project.vercel.app/api`

Connect your frontend and test all features!

## 🔄 Redeploy

To redeploy after changes:

```bash
git add .
git commit -m "Updated backend"
git push

# Or manually trigger:
vercel --prod
```

Vercel auto-deploys when you push to your main branch!
