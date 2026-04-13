# Flipzon - Vercel Deployment Guide

## Frontend (Next.js → Vercel)

1. **Push to GitHub**
```
git init
git add .
git commit -m "Flipzon complete"
git branch -M main
git remote add origin YOUR_GITHUB_REPO
git push -u origin main
```

2. **Vercel Deploy** (vercel.com)
- Connect GitHub repo
- Deploy → Live URL (frontend.vercel.app)

3. **Environment Variables** (Vercel Dashboard → Settings → Env Vars)
```
NEXT_PUBLIC_API_URL = https://your-backend-url.com
```

## Backend (Node.js → Railway/Render)

1. **GitHub repo for backend**
```
cd ../backend
git init
git add .
git commit -m "Backend"
git remote add origin BACKEND_REPO
git push
```

2. **Railway.app (recommended)**
- Connect GitHub backend repo
- Add MySQL DB (Railway creates)
- Set env: DB_HOST, DB_USER=root, DB_PASS, DB_NAME=task
- Run setup.sql in Railway DB
- Deploy

3. **Update frontend API_URL** to backend.railway.app

## Local Test
```
# Backend
cd backend
npm install
npm start

# Frontend  
cd ../frontend
npm install
npm run dev
```

**Live Flipzon ready! 🚀**
