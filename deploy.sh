#!/bin/bash
# Quick deployment script for SBT Tools

echo "🚀 SBT Tools Deployment Helper"
echo "================================"
echo ""
echo "Choose deployment option:"
echo "1. Deploy to Vercel (Frontend only - easiest)"
echo "2. Deploy to Render (Full stack - recommended)"
echo "3. Build for manual deployment"
echo ""
read -p "Enter choice (1-3): " choice

case $choice in
  1)
    echo ""
    echo "📦 Deploying Frontend to Vercel..."
    echo ""
    echo "Make sure you have:"
    echo "  - Vercel CLI installed: npm install -g vercel"
    echo "  - Backend URL ready (deploy backend separately)"
    echo ""
    read -p "Press Enter to continue..."
    cd client
    vercel
    ;;
  2)
    echo ""
    echo "📦 Preparing for Render deployment..."
    echo ""
    echo "Steps:"
    echo "1. Push code to GitHub"
    echo "2. Go to https://render.com"
    echo "3. Create Web Service for 'server/' directory"
    echo "4. Create Static Site for 'client/' directory"
    echo "5. Set environment variables"
    echo ""
    echo "See DEPLOYMENT.md for detailed instructions"
    ;;
  3)
    echo ""
    echo "📦 Building for production..."
    cd client
    npm install
    npm run build
    echo ""
    echo "✅ Build complete! Files are in client/build/"
    echo "Upload the 'build' folder to any static hosting service"
    ;;
  *)
    echo "Invalid choice"
    exit 1
    ;;
esac

