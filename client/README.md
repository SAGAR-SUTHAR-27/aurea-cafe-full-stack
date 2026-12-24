# Aurea Cafe - Frontend

React + Vite frontend for Aurea Cafe website.

## 🚀 Deploy to Vercel

Deploy the client as a standalone Vercel project with **Root Directory**
`client`. Configure `VITE_API_URL` with the origin of the separately deployed
backend. See the root [Vercel deployment guide](../DEPLOY.md).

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

### Option 1: Vercel

Import the repository, set **Root Directory** to `client`, and set
`VITE_API_URL` to the backend's deployed origin before deploying.

### Option 2: Netlify

Connect the repository to Netlify and deploy the `main` branch. The root
`netlify.toml` configures the client build and publish directory. Set
`VITE_API_URL` in the Netlify site's environment variables to the deployed
backend origin, then trigger a new deploy whenever that value changes.

The `public/_redirects` file keeps client-side routes working on direct visits.

For a one-time manual deploy:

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

## 📄 License

MIT
