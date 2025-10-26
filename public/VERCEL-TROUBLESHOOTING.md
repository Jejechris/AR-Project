# 🚀 Vercel Deployment Troubleshooting

## ❌ Common Vercel Errors & Solutions

### Error: "If rewrites, redirects, headers, cleanUrls or trailingSlash are used, then routes cannot be present"

**Solution**: ✅ **FIXED** - Updated `vercel.json` to use only `rewrites` instead of `routes`

### Error: "No Output Directory named 'public' found"

**Solution**: ✅ **FIXED** - Created `public/` directory with all necessary files

### Error: Build failed

**Solutions**:
1. **Use correct build script**:
   ```bash
   npm run build
   # or
   node build.js
   # or
   .\build.bat
   ```

2. **Check file structure**:
   ```
   public/
   ├── index.html
   ├── ar-standalone.html
   ├── demo.html
   ├── ar-app.js
   └── vercel.json
   ```

## 🔧 Deployment Steps

### Step 1: Prepare Files
```bash
# Build files to public directory
.\build.bat
```

### Step 2: Deploy to Vercel
```bash
# Option A: Vercel CLI
npm install -g vercel
vercel --prod

# Option B: GitHub Integration
# Push to GitHub, connect to Vercel

# Option C: Vercel Dashboard
# Upload project folder
```

### Step 3: Verify Deployment
- Check URLs work:
  - `https://your-app.vercel.app/`
  - `https://your-app.vercel.app/ar`
  - `https://your-app.vercel.app/demo`

## ⚙️ Vercel Configuration

### Current vercel.json:
```json
{
  "rewrites": [
    {
      "source": "/ar",
      "destination": "/ar-standalone.html"
    },
    {
      "source": "/demo",
      "destination": "/demo.html"
    }
  ],
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "X-Content-Type-Options",
          "value": "nosniff"
        },
        {
          "key": "X-Frame-Options",
          "value": "DENY"
        },
        {
          "key": "X-XSS-Protection",
          "value": "1; mode=block"
        }
      ]
    }
  ]
}
```

### Alternative Minimal Config:
If you still get errors, use `vercel-minimal.json`:
```json
{
  "rewrites": [
    {
      "source": "/ar",
      "destination": "/ar-standalone.html"
    },
    {
      "source": "/demo",
      "destination": "/demo.html"
    }
  ]
}
```

## 🎯 Testing After Deployment

1. **Test Main App**: `https://your-app.vercel.app/`
2. **Test AR App**: `https://your-app.vercel.app/ar`
3. **Test Demo**: `https://your-app.vercel.app/demo`
4. **Enable WebXR**: Chrome flags → WebXR Incubations
5. **Test AR**: Allow camera permissions

## ✅ Success Checklist

- [ ] `public/` directory exists with all files
- [ ] `vercel.json` uses `rewrites` (not `routes`)
- [ ] Build script runs successfully
- [ ] Deployment completes without errors
- [ ] URLs work correctly
- [ ] HTTPS is enabled (automatic with Vercel)
- [ ] WebXR flags enabled in browser

---

**Deployment should work now! 🎉**
