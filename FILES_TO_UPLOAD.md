# 📤 Important Files to Upload to GitHub

## ✅ MUST UPLOAD (Essential)

### Root Files
```
├── README.md                           # Project documentation
├── .gitignore                          # Git ignore rules
├── package.json                        # Root package file
└── package-lock.json                   # Root dependencies lock
```

### Client Folder (Frontend)
```
client/
├── package.json                        # Frontend dependencies
├── package-lock.json                   # Frontend lock file
├── index.html                          # Main HTML file
├── vite.config.js                      # Vite configuration
├── vercel.json                         # Vercel deployment config
├── .gitignore                          # Client gitignore
├── .env.example                        # Environment variable template
├── public/                             # Public assets
│   ├── favicon.svg
│   ├── icons.svg
│   └── images/                         # All image files
└── src/                                # Source code
    ├── App.jsx                         # Main app component
    ├── main.jsx                        # Entry point
    ├── App.css
    ├── index.css
    ├── components/                     # React components
    │   ├── Navbar.jsx
    │   ├── Footer.jsx
    │   ├── HeroSection.jsx
    │   ├── MenuSection.jsx
    │   ├── AboutSection.jsx
    │   └── ...all other components
    ├── pages/                          # Page components
    │   ├── Home.jsx
    │   ├── Menu.jsx
    │   ├── About.jsx
    │   ├── Gallery.jsx
    │   ├── Contact.jsx
    │   ├── Login.jsx
    │   ├── Register.jsx
    │   └── Dashboard.jsx
    └── styles/                         # CSS files
        ├── global.css
        ├── layout.css
        ├── components.css
        ├── animations.css
        ├── menu-page.css
        └── dashboard.css
```

### Server Folder (Backend)
```
server/
├── package.json                        # Backend dependencies
├── package-lock.json                   # Backend lock file
├── index.js                            # Main server file
├── vercel.json                         # Vercel backend config
├── .gitignore                          # Server gitignore
├── .env.example                        # Environment template
├── README.md                           # Backend documentation
└── prisma/                             # Database schema
    └── schema.prisma                   # Prisma schema file
```

### Documentation Files
```
├── Aurea_Brand_Identity.html           # Brand guidelines
├── Cafe_Restaurant_Website_PRD.md      # Product requirements
├── DEPLOYMENT_COMPLETE.md              # Deployment guide
├── ENV_SETUP_GUIDE.md                  # Environment setup
├── NEW_DEPLOYMENT_INFO.md              # Latest deployment info
└── FIX_VERCEL_BUILD.md                 # Build troubleshooting
```

## ❌ DO NOT UPLOAD (Exclude)

### Never Upload These:
```
❌ node_modules/                        # Dependencies (huge, regenerated)
❌ .env                                 # Local environment (secrets)
❌ .env.local                           # Local environment (secrets)
❌ .env.production                      # Production secrets
❌ .vercel/                             # Vercel cache/config
❌ dist/                                # Build output (regenerated)
❌ build/                               # Build output (regenerated)
❌ .DS_Store                            # Mac system file
❌ dev.db                               # Local SQLite database
❌ dev.db-journal                       # SQLite journal
❌ *.log                                # Log files
❌ .git/                                # Git history (GitHub has this)
```

## 📊 File Size Breakdown

**Total Project**: ~79 MB
- Images in `client/public/images/`: ~65 MB
- Source code: ~10 MB
- Dependencies (node_modules): Excluded
- Other files: ~4 MB

## 🎯 Recommended Upload Method

### Option 1: Upload Everything Except node_modules (Best)
The ZIP file I created already does this:
```
aurea-cafe-full.zip (60 MB)
✅ Includes: All source code, images, configs
❌ Excludes: node_modules, .git, build outputs, secrets
```

**Upload this file**: `C:\Users\SAGAR\OneDrive\Desktop\projects\aurea-cafe\aurea-cafe-full.zip`

### Option 2: Manual Selection (If ZIP fails)
Upload these folders:
1. `client/src/` - All React source code
2. `client/public/` - All public assets
3. `client/package.json` + `client/package-lock.json`
4. `server/` - All backend files except node_modules
5. Root `README.md`, `package.json`

## 🔍 Quick Checklist

Before uploading, make sure these are in the ZIP:
- ✅ `client/package.json` (has dependencies list)
- ✅ `server/package.json` (has dependencies list)
- ✅ `client/src/` (all JSX/CSS files)
- ✅ `server/index.js` (main server file)
- ✅ `server/prisma/schema.prisma` (database schema)
- ✅ `client/public/images/` (all images)
- ✅ `.gitignore` files (excludes secrets)
- ✅ `vercel.json` files (deployment configs)
- ✅ `.env.example` files (templates)

After uploading, make sure these are NOT visible:
- ❌ `node_modules/` folder
- ❌ `.env` or `.env.local` files
- ❌ `.vercel/` folder

## 💡 Why This Matters

**What GitHub needs**:
- Source code ✅
- Configuration files ✅
- Asset files (images, icons) ✅
- Documentation ✅

**What GitHub doesn't need**:
- Dependencies (npm installs these) ❌
- Build outputs (CI/CD generates these) ❌
- Local environment files (secrets) ❌
- Cache/temp files ❌

---

**Bottom Line**: Upload the `aurea-cafe-full.zip` I created - it has everything you need and nothing you don't!
