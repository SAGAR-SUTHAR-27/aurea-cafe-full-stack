# Fix Vercel Build Error - "vite: command not found"

## Problem
Vercel is deploying from the repository root (`aurea-cafe/`) instead of the `client/` subdirectory, causing the build to fail because it can't find Vite.

## Solution: Configure Root Directory in Vercel Dashboard

### Step 1: Go to Project Settings
1. Open: https://vercel.com/sagar-suthar-27s-projects/client/settings/general
2. Scroll down to find **Root Directory** section

### Step 2: Set Root Directory
1. Click **Edit** button next to "Root Directory"
2. In the input field, enter: `client`
3. Click **Save**

### Step 3: Redeploy
1. Go to: https://vercel.com/sagar-suthar-27s-projects/client
2. Click on the latest deployment
3. Click **⋯** (three dots menu)
4. Click **Redeploy**
5. Confirm the redeploy

## Why This Fixes It

Your GitHub repo structure:
```
aurea-cafe/
├── client/          ← Frontend (needs to build from here)
│   ├── package.json
│   ├── vite.config.js
│   └── src/
├── server/          ← Backend
└── package.json     ← Root (wrong location)
```

**Before**: Vercel runs `npm install` in root → `cd client && npm run build` → vite not found ❌

**After**: Vercel runs everything directly in `client/` folder → vite found ✅

## Alternative: Deploy from CLI (Already Working)

If you prefer CLI deployment (which already works):
```bash
cd client
vercel --prod
```

This bypasses the GitHub integration and deploys directly from the `client` folder.

## Verification

After setting Root Directory, check the build logs should show:
```
✓ Build completed successfully
✓ Detected Vite
✓ Running "vite build"
```

---

**Quick Fix**: Set Root Directory to `client` in Vercel Dashboard → Redeploy
