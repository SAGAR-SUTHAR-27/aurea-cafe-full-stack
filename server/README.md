# Aurea Cafe Backend API

Backend server for Aurea Cafe website built with Express.js, Prisma, and SQLite (development) / PostgreSQL (production).

## 🚀 Quick Start

### Local Development

1. **Install dependencies**
```bash
npm install
```

2. **Set up environment variables**
```bash
cp .env.example .env
# Edit .env with your configuration
```

3. **Run database migrations**
```bash
npx prisma migrate dev
```

4. **Seed the database** (optional)
```bash
node seed.js
```

5. **Start the development server**
```bash
npm run dev
```

Server will run on `http://localhost:5000`

## 📁 Project Structure

```
server/
├── index.js              # Main server file
├── routes/
│   ├── auth.js          # Authentication routes
│   ├── menu.js          # Menu items routes
│   ├── gallery.js       # Gallery images routes
│   ├── contact.js       # Contact form routes
│   ├── admin.js         # Admin routes
│   └── reviews.js       # Reviews routes
├── middleware/
│   └── auth.js          # JWT authentication middleware
├── prisma/
│   └── schema.prisma    # Database schema
└── package.json
```

## 🌐 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)
- `PUT /api/auth/profile` - Update user profile (protected)
- `PUT /api/auth/change-password` - Change password (protected)

### Menu
- `GET /api/menu` - Get all menu categories with items
- `GET /api/menu/:id` - Get single menu item
- `POST /api/menu/:id/like` - Like/unlike menu item (protected)

### Gallery
- `GET /api/gallery` - Get all gallery images

### Contact
- `POST /api/contact` - Submit contact form

### Reviews
- `GET /api/reviews/:menuItemId` - Get reviews for menu item
- `POST /api/reviews` - Create review (protected)
- `GET /api/reviews/my` - Get user's reviews (protected)

### Admin (Protected - Admin only)
- Menu management
- Gallery management
- Review moderation

### Health Check
- `GET /api/health` - API health status

## 🚀 Deployment

### Render.com

1. Push your code to GitHub
2. Go to [Render.com](https://render.com) and create account
3. Click "New +" → "Web Service"
4. Connect your GitHub repository
5. Configure:
   - **Name**: `aurea-cafe-api`
   - **Environment**: `Node`
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm start`
   - **Plan**: Free

6. Add Environment Variables:
   - `DATABASE_URL` - Your PostgreSQL connection string (Render provides free PostgreSQL)
   - `JWT_SECRET` - Random secret key
   - `CLIENT_URL` - Your frontend URL
   - `PORT` - 5000 (or leave blank, Render auto-assigns)

7. Click "Create Web Service"

### Railway.app

1. Install Railway CLI or use their web interface
2. Run `railway login`
3. Run `railway init`
4. Run `railway up`
5. Add environment variables in Railway dashboard

### Vercel (Serverless)

Add `vercel.json`:
```json
{
  "version": 2,
  "builds": [
    {
      "src": "index.js",
      "use": "@vercel/node"
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "index.js"
    }
  ]
}
```

Then run `vercel --prod`

## 🗄️ Database

**Development**: SQLite (file-based)
**Production**: PostgreSQL (recommended)

To switch to PostgreSQL for production:

1. Update `prisma/schema.prisma`:
```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}
```

2. Update your `.env`:
```
DATABASE_URL="postgresql://user:password@host:5432/database"
```

3. Run migrations:
```bash
npx prisma migrate deploy
```

## 🔐 Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `DATABASE_URL` | Database connection string | `postgresql://...` or `file:./dev.db` |
| `JWT_SECRET` | Secret key for JWT tokens | `your-super-secret-key-here` |
| `PORT` | Server port | `5000` |
| `CLIENT_URL` | Frontend URL for CORS | `https://aurea-cafe.com` |

## 📝 Notes

- SQLite is used for development (file-based database)
- For production, use PostgreSQL or MySQL
- File uploads are configured with Multer (avatars, gallery images)
- JWT authentication with 7-day expiration
- CORS enabled for frontend integration

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

MIT License
