#!/bin/bash

echo "🧹 Cleaning all caches and dependencies..."

# Kill any existing node processes on the ports
echo "Killing processes on ports 3000, 3001, 3002..."
pkill -f "vite" 2>/dev/null || true
lsof -ti:3000 -ti:3001 -ti:3002 | xargs kill -9 2>/dev/null || true
sleep 2

# Remove all node_modules
echo "Removing node_modules..."
rm -rf node_modules
rm -rf apps/host/node_modules
rm -rf apps/remote/node_modules
rm -rf apps/shared/node_modules

# Remove all dist folders
echo "Removing dist folders..."
rm -rf apps/host/dist
rm -rf apps/remote/dist
rm -rf apps/shared/dist

# Remove Vite cache
echo "Removing Vite cache..."
rm -rf apps/host/.vite
rm -rf apps/remote/.vite
rm -rf apps/shared/.vite

# Remove package-lock.json
echo "Removing package-lock.json..."
rm -f package-lock.json

echo "✅ Cleanup complete!"
echo ""
echo "📦 Installing dependencies..."
npm install

echo ""
echo "🚀 Starting development servers..."
npm run dev
