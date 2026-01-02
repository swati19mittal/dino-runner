#!/bin/bash

echo "Starting Dino Runner Game Server..."
echo ""

# Check if node_modules exists
if [ ! -d "backend/node_modules" ]; then
    echo "Installing dependencies..."
    cd backend
    npm install
    cd ..
fi

# Start the server
echo "Starting server on http://localhost:3000"
echo "Press Ctrl+C to stop the server"
echo ""
cd backend
node server.js

