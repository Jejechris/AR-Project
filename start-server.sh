#!/bin/bash

echo "Starting AR Project Server..."
echo ""
echo "Server will be available at:"
echo "  http://localhost:8000"
echo "  https://localhost:8000"
echo ""
echo "Press Ctrl+C to stop the server"
echo ""

# Try Python first
if command -v python3 &> /dev/null; then
    echo "Using Python3 server..."
    python3 -m http.server 8000
elif command -v python &> /dev/null; then
    echo "Using Python server..."
    python -m http.server 8000
# Try Node.js serve
elif command -v npx &> /dev/null; then
    echo "Using Node.js serve..."
    npx serve . -p 8000
# Try PHP
elif command -v php &> /dev/null; then
    echo "Using PHP server..."
    php -S localhost:8000
else
    echo "No suitable server found!"
    echo "Please install Python, Node.js, or PHP"
    exit 1
fi
