# 🔧 AR Troubleshooting Guide

## ❌ "Failed to initialize AR" Error

Jika Anda mendapat error ini, ikuti langkah-langkah berikut:

### 1. 🔧 Enable WebXR Flags

#### Chrome:
1. Buka `chrome://flags/`
2. Cari "WebXR"
3. Enable "WebXR Incubations"
4. Restart browser

#### Edge:
1. Buka `edge://flags/`
2. Cari "WebXR" 
3. Enable "WebXR Incubations"
4. Restart browser

### 2. 🔒 HTTPS Requirement

WebXR memerlukan HTTPS. Solusi:

#### Opsi A: Localhost (Paling Mudah)
```
http://localhost:8000
```

#### Opsi B: Server Lokal
```bash
# Install Python
python -m http.server 8000

# Atau install Node.js
npx serve . -p 8000

# Atau install PHP
php -S localhost:8000
```

#### Opsi C: ngrok (HTTPS Tunnel)
```bash
# Install ngrok
npm install -g ngrok

# Run local server
python -m http.server 8000

# In terminal baru
ngrok http 8000
```

### 3. 📱 Device Requirements

- **Camera**: Device harus punya kamera
- **Lighting**: Ruangan harus cukup terang
- **Surface**: Butuh permukaan datar untuk deteksi
- **Stability**: Device harus stabil saat scanning

### 4. 🌐 Browser Compatibility

| Browser | AR Support | Action Required |
|---------|------------|----------------|
| Chrome (Android) | ✅ | Enable flags |
| Chrome (Desktop) | ✅ | Enable flags |
| Edge | ✅ | Enable flags |
| Firefox | ⚠️ | Experimental |
| Safari | ❌ | Not supported |

### 5. 🚀 Quick Solutions

#### Solusi 1: Gunakan Demo 3D
- Buka `demo.html` langsung di browser
- Tidak perlu WebXR atau HTTPS
- Perfect untuk testing

#### Solusi 2: Test dengan Localhost
```bash
# Windows
start-server.bat

# Linux/Mac  
./start-server.sh

# Manual
python -m http.server 8000
```

#### Solusi 3: Deploy ke GitHub Pages
1. Upload project ke GitHub
2. Enable GitHub Pages
3. Akses via HTTPS URL

### 6. 🔍 Debug Steps

1. **Check Console**: Buka Developer Tools (F12)
2. **Check Errors**: Lihat error messages
3. **Check Status**: Lihat status panel di app
4. **Try Demo**: Test dengan `demo.html` dulu

### 7. 📞 Common Issues

#### Issue: "WebXR not supported"
**Solution**: Enable WebXR flags di browser

#### Issue: "HTTPS required"  
**Solution**: Gunakan localhost atau HTTPS

#### Issue: "AR not supported on device"
**Solution**: Coba device lain atau gunakan demo

#### Issue: "Camera permission denied"
**Solution**: Allow camera access di browser

### 8. ✅ Success Checklist

- [ ] WebXR flags enabled
- [ ] HTTPS connection (or localhost)
- [ ] Camera available
- [ ] Good lighting
- [ ] Stable device
- [ ] Compatible browser

---

**Masih bermasalah? Coba `demo.html` untuk testing tanpa AR! 🎯**
