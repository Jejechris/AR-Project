const fs = require('fs');
const path = require('path');

console.log('Building AR Project for Vercel deployment...');

// Create public directory if it doesn't exist
if (!fs.existsSync('public')) {
    fs.mkdirSync('public');
    console.log('Created public directory');
}

// Copy files to public directory
const filesToCopy = [
    'index.html',
    'ar-standalone.html', 
    'demo.html',
    'ar-app.js',
    'README.md',
    'QUICKSTART.md',
    'TROUBLESHOOTING.md',
    'DEPLOYMENT.md',
    'VERCEL-TROUBLESHOOTING.md',
    'vercel.json'
];

filesToCopy.forEach(file => {
    if (fs.existsSync(file)) {
        fs.copyFileSync(file, path.join('public', file));
        console.log(`Copied ${file} to public directory`);
    }
});

console.log('Build completed successfully!');
console.log('Files are ready for Vercel deployment.');
