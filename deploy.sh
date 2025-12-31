#!/bin/bash

# Portfolio Deploy Script
echo "🚀 Deploying Portfolio Website..."

# Backend deployment
echo "📦 Installing backend dependencies..."
cd backend
pip install -r requirements.txt

echo "🔄 Restarting backend..."
pkill -f "gunicorn portfolio.wsgi" || true
nohup gunicorn portfolio.wsgi:application --bind 0.0.0.0:8000 --daemon

# Frontend deployment
echo "📦 Building frontend..."
cd ../frontend
npm install
npm run build

echo "✅ Deployment completed!"
