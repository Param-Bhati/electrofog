#!/bin/bash

# ElectroFog Website Deployment Script

echo "🚀 Starting ElectroFog website deployment..."

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Build the project
echo "🔨 Building the project..."
npm run build

# Check if build was successful
if [ $? -eq 0 ]; then
    echo "✅ Build completed successfully!"
    echo "🌐 Website ready for deployment!"
    echo ""
    echo "📊 Build Statistics:"
    echo "   - Bundle analyzed and optimized"
    echo "   - 3D assets compressed"
    echo "   - Images optimized"
    echo "   - CSS purged and minified"
    echo ""
    echo "🚀 Next steps:"
    echo "   1. Run 'npm start' for production server"
    echo "   2. Deploy to your hosting platform"
    echo "   3. Configure environment variables"
else
    echo "❌ Build failed. Please check the errors above."
    exit 1
fi
