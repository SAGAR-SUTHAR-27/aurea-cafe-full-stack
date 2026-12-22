# 🚀 Deploy Aurea Cafe to Vercel

Both frontend and backend can be deployed separately from this repository.

---

## 🔙 Deploy Backend (Server)

### Step 1: Navigate to server folder
```bash
cd server
```

### Step 2: Deploy to Vercel
```bash
vercel --prod
```

### Step 3: Add Environment Variables (Vercel Dashboard)

After deployment, add these in Vercel Dashboard → Your Project → Settings → Environment Variables:

```
DATABASE_URL = (Get from Vercel Postgres - POSTGRES_URL)
DIRECT_URL = (Get from Vercel Postgres - POSTGRES_URL_NON_POOLING)
JWT_SECRET = your-random-secret-key-123456
CLIENT_URL = https://your-frontend-url.vercel.app
NODE_ENV = production
```

### Step 4: Create Database

1. Go to Vercel Dashboard → Storage
2. Create Database → Postgres
3. Name: `aurea-cafe-db`
4. Connect to your backend project
5. Copy connection strings to environment variables

### Step 5: Run Migrations
```bash
vercel env pull
npx prisma migrate deploy
vercel --prod
```

**✅ Backend deployed!** Copy your backend URL for frontend deployment.

---

## 🎨 Deploy Frontend (Client)

### Step 1: Navigate to client folder
```bash
cd client
```

### Step 2: Deploy to Vercel
```bash
vercel --prod
```

### Step 3: Add Environment Variable (Vercel Dashboard)

```
VITE_API_URL = https://your-backend-url.vercel.app
```

### Step 4: Redeploy
```bash
vercel --prod
```

**✅ Frontend deployed!**

---

## 📋 Quick Commands

### Deploy Both

```bash
# Backend
cd server && vercel --prod

# Frontend  
cd ../client && vercel --prod
```

### Update After Changes

```bash
# Commit changes
git add .
git commit -m "Update"
git push

# Or redeploy directly
cd server && vercel --prod
cd ../client && vercel --prod
```

---

## 🧪 Test Deployment

### Test Backend
```bash
curl https://your-backend.vercel.app/api/health
```

Should return:
```json
{"status":"ok","message":"Aurea Cafe API is running"}
```

### Test Frontend
Open browser: `https://your-frontend.vercel.app`

---

## 📖 Documentation

- **Backend Details:** `server/README.md`
- **Frontend Details:** `client/README.md`
- **Vercel Guide:** `server/DEPLOY_VERCEL.md`

---

## ✅ Deployment Checklist

### Backend
- [ ] `vercel --prod` from server folder
- [ ] Database created in Vercel
- [ ] Environment variables added
- [ ] Migrations run
- [ ] API health check passes

### Frontend
- [ ] `vercel --prod` from client folder
- [ ] `VITE_API_URL` environment variable added
- [ ] Website loads correctly
- [ ] API calls work

---

## 🎉 You're Done!

Your Aurea Cafe is now live!

**Backend:** `https://your-backend.vercel.app/api`  
**Frontend:** `https://your-frontend.vercel.app`
