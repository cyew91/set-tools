# Free Frontend Deployment Guide 🆓

## Option 1: Vercel (Recommended - Easiest & Fastest)

### Steps:

1. **Install Vercel CLI**:
   ```bash
   npm install -g vercel
   ```

2. **Deploy from client directory**:
   ```bash
   cd client
   vercel
   ```

3. **Follow the prompts**:
   - Login to Vercel (or create account)
   - Confirm project settings
   - Deploy!

4. **Set Environment Variables** (if using backend):
   - Go to Vercel Dashboard → Your Project → Settings → Environment Variables
   - Add: `REACT_APP_API_URL` = your backend URL
   - Add: `REACT_APP_USE_MOCK_DATA` = `false`

5. **Done!** Your app will be live at: `https://your-project.vercel.app`

---

## Option 2: Netlify (Also Very Easy)

### Steps:

1. **Install Netlify CLI**:
   ```bash
   npm install -g netlify-cli
   ```

2. **Build and Deploy**:
   ```bash
   cd client
   npm run build
   netlify deploy --prod --dir=build
   ```

3. **Follow the prompts** to login and deploy

4. **Set Environment Variables** in Netlify Dashboard:
   - Site Settings → Environment Variables
   - Add: `REACT_APP_API_URL`
   - Add: `REACT_APP_USE_MOCK_DATA` = `false`

5. **Done!** Your app will be live at: `https://your-project.netlify.app`

---

## Option 3: GitHub Pages (Free Forever)

### Steps:

1. **Install gh-pages**:
   ```bash
   cd client
   npm install --save-dev gh-pages
   ```

2. **Update package.json**:
   ```json
   "homepage": "https://YOUR_USERNAME.github.io/sbt-tools",
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d build"
   }
   ```

3. **Deploy**:
   ```bash
   npm run deploy
   ```

4. **Enable GitHub Pages** in your repo settings

---

## Option 4: Render (Free Tier)

### Steps:

1. Go to https://render.com
2. Sign up/login
3. Click **"New +"** → **"Static Site"**
4. Connect your GitHub repository
5. Configure:
   - **Root Directory**: `client`
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `build`
6. Add Environment Variables if needed
7. Deploy!

---

## Quick Deploy Command (Vercel)

If you want to deploy right now:

```bash
cd client
npm install -g vercel
vercel
```

That's it! Vercel will give you a free URL like:
- `https://sbt-tools.vercel.app`
- Or a custom domain if you want

---

## Which One to Choose?

- **Vercel**: Best for React apps, fastest deployment, great free tier
- **Netlify**: Also great, similar to Vercel
- **GitHub Pages**: Free forever, but requires GitHub repo
- **Render**: Good if you want to deploy both frontend and backend

**Recommendation**: Use **Vercel** - it's the easiest and fastest!

