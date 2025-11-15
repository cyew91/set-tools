# Quick Deploy Guide 🚀

## Fastest Way: Render (Recommended - 5 minutes)

### Step 1: Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin YOUR_GITHUB_REPO_URL
git push -u origin main
```

### Step 2: Deploy Backend
1. Go to https://render.com and sign up/login
2. Click **"New +"** → **"Web Service"**
3. Connect your GitHub repository
4. Configure:
   - **Name**: `sbt-tools-backend`
   - **Root Directory**: `server`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Environment Variables**:
     - `OPENAI_API_KEY` (optional - for AI features)
5. Click **"Create Web Service"**
6. Wait for deployment, then copy the URL (e.g., `https://sbt-tools-backend.onrender.com`)

### Step 3: Deploy Frontend
1. In Render, click **"New +"** → **"Static Site"**
2. Connect your GitHub repository
3. Configure:
   - **Name**: `sbt-tools-frontend`
   - **Root Directory**: `client`
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `build`
   - **Environment Variables**:
     - `REACT_APP_API_URL` = `https://YOUR-BACKEND-URL.onrender.com/api`
     - `REACT_APP_USE_MOCK_DATA` = `false`
4. Click **"Create Static Site"**

### Step 4: Done! 🎉
Your app will be live at the frontend URL provided by Render!

---

## Alternative: Vercel (Frontend) + Railway (Backend)

### Deploy Backend to Railway:
```bash
cd server
npm install -g @railway/cli
railway login
railway init
railway up
```

### Deploy Frontend to Vercel:
```bash
cd client
npm install -g vercel
vercel
# Set REACT_APP_API_URL to your Railway backend URL
```

---

## Need Help?

- Check `DEPLOYMENT.md` for detailed instructions
- Render: https://render.com/docs
- Vercel: https://vercel.com/docs
- Railway: https://docs.railway.app

