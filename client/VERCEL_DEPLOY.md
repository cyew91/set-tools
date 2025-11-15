# Deploy to Vercel - Step by Step Guide

## Method 1: Using Vercel Website (Easiest - No CLI needed!)

### Step 1: Prepare Your Code
Your code is already built and ready! The `build` folder contains everything.

### Step 2: Go to Vercel
1. Visit: https://vercel.com
2. Click **"Sign Up"** (or Login if you have an account)
3. Sign up with GitHub (recommended) or email

### Step 3: Deploy
1. Click **"Add New..."** → **"Project"**
2. You have two options:

   **Option A: Deploy from GitHub (Recommended)**
   - Connect your GitHub account
   - Import your repository
   - Configure:
     - **Framework Preset**: Create React App
     - **Root Directory**: `client`
     - **Build Command**: `npm run build`
     - **Output Directory**: `build`
   - Click **"Deploy"**

   **Option B: Deploy by Dragging Build Folder**
   - Click **"Add New..."** → **"Project"**
   - Drag and drop the `client/build` folder
   - Click **"Deploy"**

### Step 4: Get Your URL
After deployment (takes ~2 minutes), you'll get a URL like:
- `https://sbt-tools-client.vercel.app`
- Or a custom one you choose

---

## Method 2: Using Vercel CLI

### Step 1: Login
```bash
cd client
vercel login
```
- This will open your browser
- Login to Vercel
- Come back to terminal when done

### Step 2: Deploy
```bash
vercel --prod
```

### Step 3: Done!
You'll get your deployment URL in the terminal.

---

## Environment Variables (Optional)

If you want to connect to a backend later:
1. Go to Vercel Dashboard → Your Project → Settings → Environment Variables
2. Add:
   - `REACT_APP_API_URL` = your backend URL
   - `REACT_APP_USE_MOCK_DATA` = `false`

---

## Quick Command Summary

```bash
# Navigate to client folder
cd /Users/yuchengyew/Desktop/SBT/sbt-tools/client

# Login (opens browser)
vercel login

# Deploy to production
vercel --prod
```

That's it! Your app will be live in ~2 minutes! 🚀

