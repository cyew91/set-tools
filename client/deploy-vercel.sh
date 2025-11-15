#!/bin/bash
# Quick Vercel Deployment Script

echo "🚀 Deploying SBT Tools Frontend to Vercel"
echo "=========================================="
echo ""

cd "$(dirname "$0")"

# Check if build exists
if [ ! -d "build" ]; then
    echo "📦 Building project first..."
    npm run build
    echo ""
fi

echo "✅ Build ready!"
echo ""
echo "Choose deployment method:"
echo "1. Deploy via Vercel CLI (requires login)"
echo "2. Show instructions for Vercel website deployment"
echo ""
read -p "Enter choice (1 or 2): " choice

case $choice in
  1)
    echo ""
    echo "🔐 Logging in to Vercel..."
    echo "This will open your browser for authentication"
    echo ""
    vercel login
    
    echo ""
    echo "🚀 Deploying to Vercel..."
    vercel --prod
    
    echo ""
    echo "✅ Deployment complete!"
    echo "Your app is now live!"
    ;;
  2)
    echo ""
    echo "📋 Vercel Website Deployment Instructions:"
    echo ""
    echo "1. Go to: https://vercel.com"
    echo "2. Sign up/Login (free)"
    echo "3. Click 'Add New...' → 'Project'"
    echo "4. Option A: Connect GitHub and import repo"
    echo "   - Root Directory: client"
    echo "   - Build Command: npm run build"
    echo "   - Output Directory: build"
    echo ""
    echo "   Option B: Drag and drop the 'build' folder"
    echo ""
    echo "5. Click 'Deploy'"
    echo "6. Wait ~2 minutes"
    echo "7. Get your live URL! 🎉"
    echo ""
    echo "Your build folder is ready at: $(pwd)/build"
    ;;
  *)
    echo "Invalid choice"
    exit 1
    ;;
esac

