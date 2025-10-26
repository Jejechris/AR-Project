# 🚀 Quick Start Guide - AR Project

## ⚡ Cepat Mulai (5 Menit)

### 1. Demo 3D (Paling Mudah)
- **Buka file `demo.html`** di browser
- **Klik tombol** untuk menambah objek 3D
- **Selesai!** Tidak perlu server atau setup

### 2. AR Penuh (Untuk Pengalaman Lengkap)

#### Windows:
1. **Double-click `start-server.bat`**
2. **Buka browser** ke `http://localhost:8000`
3. **Klik "Start AR"** dan izinkan kamera

#### Linux/Mac:
1. **Jalankan**: `./start-server.sh`
2. **Buka browser** ke `http://localhost:8000`
3. **Klik "Start AR"** dan izinkan kamera

#### Manual:
```bash
# Install Python/Node.js/PHP, lalu:
python -m http.server 8000
# atau
npx serve . -p 8000
# atau
php -S localhost:8000
```

## 📱 Browser Support

| Browser | AR Support | Demo Support |
|---------|------------|--------------|
| Chrome (Android) | ✅ | ✅ |
| Chrome (Desktop) | ✅ | ✅ |
| Edge | ✅ | ✅ |
| Firefox | ⚠️ | ✅ |
| Safari | ❌ | ✅ |

## 🎯 Fitur Utama

- **AR Objects**: Tambah kubus dan bola 3D
- **Hit Testing**: Deteksi permukaan real-time
- **Interactive**: Klik objek untuk interaksi
- **Responsive**: Bekerja di desktop dan mobile
- **Real-time**: Rendering 3D dengan lighting

## 🆘 Troubleshooting

### AR tidak bisa dimulai
- Pastikan browser mendukung WebXR
- Gunakan HTTPS (localhost:8000)
- Periksa kamera tidak digunakan aplikasi lain

### Demo tidak berjalan
- Pastikan internet connection (untuk Three.js CDN)
- Refresh halaman
- Coba browser lain

## 📞 Support

Jika ada masalah, cek:
1. Browser compatibility
2. HTTPS connection
3. Camera permissions
4. WebXR flags enabled

---

**Selamat mencoba AR Project! 🎉**
