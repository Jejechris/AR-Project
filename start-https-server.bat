@echo off
echo Starting AR Project HTTPS Server...
echo.
echo This will create a self-signed certificate for HTTPS
echo Browser will show security warning - click "Advanced" then "Proceed to localhost"
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo Node.js not found! Please install Node.js first.
    echo Download from: https://nodejs.org/
    pause
    exit /b 1
)

REM Install dependencies if needed
if not exist node_modules (
    echo Installing dependencies...
    npm install
)

echo.
echo Server will be available at:
echo   https://localhost:8443
echo   AR App: https://localhost:8443/ar-standalone.html
echo   Demo: https://localhost:8443/demo.html
echo.
echo Press Ctrl+C to stop the server
echo.

node https-server.js
