#!/bin/bash
set -e

# Configuration
PROJECT_DIR="/root/site"
NGINX_ROOT="/var/www/robertkottelin.com"

echo "=== Deploying robertkottelin.com ==="

# Navigate to project directory
cd "$PROJECT_DIR"

# Install dependencies
echo "Installing dependencies..."
npm install

# Build the application
echo "Building application..."
npm run build

# Backup current deployment (optional)
if [ -d "$NGINX_ROOT" ] && [ "$(ls -A $NGINX_ROOT 2>/dev/null)" ]; then
    echo "Backing up current deployment..."
    sudo cp -r "$NGINX_ROOT" "${NGINX_ROOT}.backup.$(date +%Y%m%d_%H%M%S)"
fi

# Deploy to nginx directory
echo "Deploying to nginx..."
sudo mkdir -p "$NGINX_ROOT"
sudo rm -rf "${NGINX_ROOT:?}"/*
sudo cp -r dist/* "$NGINX_ROOT/"

# Set proper ownership and permissions
sudo chown -R www-data:www-data "$NGINX_ROOT"
sudo chmod -R 755 "$NGINX_ROOT"

# Reload nginx to pick up any changes
echo "Reloading nginx..."
sudo systemctl reload nginx

echo "=== Deployment complete! ==="
echo "Site is now live at https://robertkottelin.com"
