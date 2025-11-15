# Deployment Guide

This guide will help you deploy the SBT Tools application to make it accessible to others.

## Quick Deploy Options

### Option 1: Vercel (Frontend) + Railway (Backend) - Recommended

#### Deploy Frontend to Vercel:

1. **Install Vercel CLI** (if not installed):
   ```bash
   npm install -g vercel
   ```

2. **Deploy from client directory**:
   ```bash
   cd client
   vercel
   ```

3. **Set environment variables in Vercel dashboard**:
   - Go to your project settings → Environment Variables
   - Add: `REACT_APP_API_URL` = your backend URL (e.g., `https://your-backend.railway.app/api`)
   - Add: `REACT_APP_USE_MOCK_DATA` = `false`

#### Deploy Backend to Railway:

1. **Install Railway CLI**:
   ```bash
   npm install -g @railway/cli
   ```

2. **Login and deploy**:
   ```bash
   cd server
   railway login
   railway init
   railway up
   ```

3. **Set environment variables in Railway**:
   - `PORT` = (auto-set by Railway)
   - `OPENAI_API_KEY` = (optional, for AI features)

4. **Get your backend URL** and update the frontend's `REACT_APP_API_URL`

---

### Option 2: Render (Full Stack) - Easiest

#### Deploy Both Frontend and Backend:

1. **Create a Render account** at https://render.com

2. **Deploy Backend**:
   - New → Web Service
   - Connect your Git repository
   - Root Directory: `server`
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Add Environment Variable: `OPENAI_API_KEY` (optional)

3. **Deploy Frontend**:
   - New → Static Site
   - Connect your Git repository
   - Root Directory: `client`
   - Build Command: `npm install && npm run build`
   - Publish Directory: `build`
   - Add Environment Variables:
     - `REACT_APP_API_URL` = your backend URL from step 2
     - `REACT_APP_USE_MOCK_DATA` = `false`

---

### Option 3: Netlify (Frontend) + Heroku (Backend)

#### Deploy Frontend to Netlify:

1. **Install Netlify CLI**:
   ```bash
   npm install -g netlify-cli
   ```

2. **Deploy**:
   ```bash
   cd client
   npm run build
   netlify deploy --prod --dir=build
   ```

3. **Set environment variables in Netlify dashboard**

#### Deploy Backend to Heroku:

1. **Install Heroku CLI** and login
2. **Create Heroku app**:
   ```bash
   cd server
   heroku create your-app-name
   git push heroku main
   ```

---

## Manual Build and Deploy

### Build Frontend:

```bash
cd client
npm install
npm run build
```

The `build` folder contains the production-ready files.

### Build Backend:

The backend doesn't need building, just ensure:
- All dependencies are in `package.json`
- `PORT` environment variable is set (or defaults to 5000)

---

## Environment Variables

### Frontend (.env or in deployment platform):
- `REACT_APP_API_URL` - Backend API URL
- `REACT_APP_USE_MOCK_DATA` - Set to `false` for production

### Backend (.env or in deployment platform):
- `PORT` - Server port (usually auto-set by platform)
- `OPENAI_API_KEY` - Optional, for AI module generation

---

## Recommended: Render (Simplest)

Render is the easiest option because:
- ✅ Free tier available
- ✅ Handles both frontend and backend
- ✅ Automatic deployments from Git
- ✅ Easy environment variable management

### Quick Render Deploy:

1. Push your code to GitHub
2. Go to https://render.com
3. Create two services:
   - **Web Service** for `server/`
   - **Static Site** for `client/`
4. Set environment variables
5. Done! Your app will be live

---

## Post-Deployment

After deployment:
1. Test the frontend URL
2. Verify API calls work (check browser console)
3. Share the URL with your team!

