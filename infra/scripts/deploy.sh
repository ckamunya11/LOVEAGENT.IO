#!/bin/bash
set -e

echo "🚀 Deploying LOVEAGENT.IO..."

# Build all services
echo "📦 Building services..."
npm run build

# Build Docker images
echo "🐳 Building Docker images..."
docker-compose -f cloud/docker/docker-compose.world.yml build

# Deploy to Kubernetes
if [ "$1" == "k8s" ]; then
  echo "☸️  Deploying to Kubernetes..."
  kubectl apply -f cloud/kubernetes/world_engine.yaml
  kubectl rollout status deployment/lovecube-world -n lovecube
fi

# Deploy with Docker Compose
if [ "$1" == "docker" ]; then
  echo "🐳 Deploying with Docker Compose..."
  docker-compose -f cloud/docker/docker-compose.world.yml up -d
fi

echo "✅ Deployment complete!"
