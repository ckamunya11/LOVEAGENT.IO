#!/bin/bash
set -e

echo "🔧 Setting up development environment..."

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Setup environment files
echo "⚙️  Creating environment files..."
for app in apps/*/; do
  if [ -f "$app/.env.example" ]; then
    cp "$app/.env.example" "$app/.env"
    echo "Created .env for $(basename $app)"
  fi
done

# Start databases
echo "🗄️  Starting databases..."
docker-compose -f cloud/docker/docker-compose.world.yml up -d postgres redis

echo "✅ Development environment ready!"
echo ""
echo "Next steps:"
echo "1. Configure API keys in .env files"
echo "2. Run 'npm run dev' to start development"
