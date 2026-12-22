# Aurea Cafe - Frontend

React + Vite frontend for Aurea Cafe website.

## 🚀 Quick Deploy to Vercel

### From this folder:

```bash
# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy
vercel --prod
```

### Environment Variable (in Vercel Dashboard)

```
VITE_API_URL = https://your-backend.vercel.app
```

## 🛠️ Local Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
```

Runs on `http://localhost:5173`

## 📦 Build

```bash
npm run build
```

Output: `dist/` folder

## 🌐 Deployment Options

### Option 1: Vercel (Recommended)

**Using Vercel Dashboard:**
1. Go to [vercel.com](https://vercel.com)
2. Import this repository
3. Set Root Directory: `client`
4. Framework: Vite
5. Add environment variable: `VITE_API_URL`
6. Deploy

**Using CLI:**
```bash
vercel --prod
```

### Option 2: Netlify

```bash
npm run build
netlify deploy --prod --dir=dist
```

### Option 3: GitHub Pages

```bash
npm run build
# Then upload dist/ folder
```

## 📁 Project Structure

```
client/
├── public/           # Static assets
├── src/
│   ├── assets/       # Images, fonts
│   ├── components/   # React components
│   ├── pages/        # Page components
│   ├── styles/       # CSS files
│   ├── context/      # React context
│   └── App.jsx       # Main component
├── package.json
└── vite.config.js
```

## 🎨 Features

- Responsive design (mobile, tablet, desktop)
- User authentication
- Menu browsing with categories
- Favorites system
- Reviews and ratings
- Gallery
- Contact form
- Dashboard
- Admin panel

## 🔧 Configuration

Update API URL in:
1. Environment variable (`.env` or Vercel)
2. Or hardcode in components

```javascript
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
```

## 📄 License

MIT
