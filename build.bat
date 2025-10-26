@echo off
echo Building AR Project for Vercel deployment...

REM Create public directory if it doesn't exist
if not exist public mkdir public

REM Copy all necessary files to public directory
echo Copying files to public directory...
copy *.html public\ >nul 2>&1
copy *.js public\ >nul 2>&1
copy *.md public\ >nul 2>&1
copy vercel.json public\ >nul 2>&1

echo Build completed successfully!
echo Files copied to public directory for Vercel deployment.
