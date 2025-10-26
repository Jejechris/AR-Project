@echo off
echo Starting AR Project Server...
echo.
echo Server will be available at:
echo   http://localhost:8000
echo   https://localhost:8000
echo.
echo Press Ctrl+C to stop the server
echo.

REM Try to use Python first
python --version >nul 2>&1
if %errorlevel% == 0 (
    echo Using Python server...
    python -m http.server 8000
) else (
    REM Try Node.js serve
    npx serve . -p 8000 >nul 2>&1
    if %errorlevel% == 0 (
        echo Using Node.js serve...
        npx serve . -p 8000
    ) else (
        REM Try PHP
        php --version >nul 2>&1
        if %errorlevel% == 0 (
            echo Using PHP server...
            php -S localhost:8000
        ) else (
            echo No suitable server found!
            echo Please install Python, Node.js, or PHP
            pause
        )
    )
)
