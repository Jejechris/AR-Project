# 🎯 AR Project - WebXR Augmented Reality

Aplikasi Augmented Reality sederhana yang dibangun menggunakan WebXR API dan Three.js. Aplikasi ini memungkinkan Anda untuk menampilkan objek 3D di dunia nyata melalui browser web.

## ✨ Fitur

- **AR Session Management**: Mulai dan hentikan sesi AR dengan mudah
- **3D Objects**: Tambahkan kubus dan bola 3D di ruang AR
- **Hit Testing**: Deteksi permukaan untuk penempatan objek yang akurat
- **Interactive Objects**: Klik objek untuk mengubah ukuran dan warna
- **Responsive UI**: Interface yang responsif untuk desktop dan mobile
- **Real-time Rendering**: Rendering objek 3D real-time dengan lighting dan shadow

## 🚀 Cara Menjalankan

### Opsi 1: Demo 3D (Tanpa AR)
Untuk testing cepat tanpa WebXR:
1. **Buka file `demo.html`** langsung di browser
2. **Klik tombol untuk menambah objek 3D**
3. **Interaksi dengan objek** dan lihat animasi

### Opsi 2: AR Penuh (Dengan WebXR)
Untuk pengalaman AR lengkap:

#### Prerequisites
- Browser modern yang mendukung WebXR (Chrome, Edge, Firefox dengan flag khusus)
- Device dengan kamera (untuk AR)
- HTTPS connection (WebXR memerlukan secure context)

#### Langkah-langkah

1. **Clone atau download project ini**

2. **Jalankan server lokal** (WebXR memerlukan HTTPS):
   ```bash
   # Menggunakan Python
   python -m http.server 8000
   
   # Atau menggunakan Node.js
   npx serve . -p 8000
   
   # Atau menggunakan PHP
   php -S localhost:8000
   
   # Atau gunakan script yang sudah disediakan:
   # Windows: double-click start-server.bat
   # Linux/Mac: ./start-server.sh
   ```

3. **Buka browser dan akses**: `https://localhost:8000` atau `http://localhost:8000`

4. **Aktifkan WebXR** di browser:
   - Chrome: Masuk ke `chrome://flags/` dan aktifkan "WebXR Incubations"
   - Edge: Masuk ke `edge://flags/` dan aktifkan "WebXR Incubations"

### Opsi 3: Standalone AR (File Tunggal)
Untuk testing AR tanpa server:
1. **Buka file `ar-standalone.html`** di browser
2. **Pastikan menggunakan HTTPS** (bisa pakai GitHub Pages atau hosting lain)

### Opsi 4: HTTPS Server (Recommended untuk AR)
Untuk pengalaman AR terbaik dengan HTTPS:
1. **Install Node.js** dari https://nodejs.org/
2. **Jalankan**: `npm run https` atau double-click `start-https-server.bat`
3. **Buka**: `https://localhost:8443/ar-standalone.html`
4. **Accept security warning** (self-signed certificate)

## 📱 Cara Menggunakan

1. **Klik "Start AR"** untuk memulai sesi AR
2. **Izinkan akses kamera** ketika diminta
3. **Gerakkan device** untuk mendeteksi permukaan
4. **Klik tombol "Add Cube" atau "Add Sphere"** untuk menambahkan objek
5. **Klik objek** untuk berinteraksi (mengubah ukuran dan warna)
6. **Klik "Clear All"** untuk menghapus semua objek

## 🎮 Kontrol

- **Start AR**: Memulai sesi Augmented Reality
- **Add Cube**: Menambahkan kubus 3D di posisi tengah
- **Add Sphere**: Menambahkan bola 3D di posisi tengah
- **Clear All**: Menghapus semua objek 3D
- **Click Objects**: Interaksi dengan objek (hover dan click effects)

## 📁 Struktur Project

```
AR-Project/
├── index.html              # Main AR application
├── ar-app.js               # AR application logic
├── ar-standalone.html      # Standalone AR version (all-in-one)
├── demo.html               # 3D demo without AR
├── package.json            # Node.js dependencies
├── start-server.bat        # Windows server script
├── start-server.sh         # Linux/Mac server script
├── .gitignore              # Git ignore file
└── README.md               # This file
```

## 🔧 Teknologi yang Digunakan

- **WebXR API**: Untuk AR functionality
- **Three.js**: Library 3D graphics
- **HTML5 Canvas**: Rendering surface
- **CSS3**: Styling dan animations
- **Vanilla JavaScript**: Logic dan interactions

## 📋 Browser Compatibility

| Browser | AR Support | Status |
|---------|------------|--------|
| Chrome (Android) | ✅ | Fully Supported |
| Chrome (Desktop) | ✅ | Supported |
| Edge | ✅ | Supported |
| Firefox | ⚠️ | Experimental |
| Safari | ❌ | Not Supported |

## 🐛 Troubleshooting

### ❌ "Failed to initialize AR" Error

**Solusi Cepat:**
1. **Enable WebXR flags**: `chrome://flags/` → Enable "WebXR Incubations"
2. **Use HTTPS**: `https://localhost:8443` atau `http://localhost:8000`
3. **Try Demo**: Buka `demo.html` untuk testing tanpa AR

**Solusi Lengkap:**
- Lihat file `TROUBLESHOOTING.md` untuk panduan detail
- Check browser compatibility di status panel
- Pastikan kamera tidak digunakan aplikasi lain

### Objek tidak muncul
- Pastikan ada permukaan yang terdeteksi (meja, lantai)
- Gerakkan device untuk scanning area
- Pastikan lighting cukup terang

### Performance lambat
- Tutup aplikasi lain yang menggunakan kamera
- Pastikan device memiliki RAM yang cukup
- Kurangi jumlah objek 3D

## 🎨 Customization

Anda dapat mengkustomisasi aplikasi dengan:

1. **Mengubah warna objek**: Edit di fungsi `addCubeAtPosition()` dan `addSphereAtPosition()`
2. **Menambah objek baru**: Buat fungsi baru untuk objek 3D lainnya
3. **Mengubah UI**: Edit file `index.html` dan CSS
4. **Menambah animasi**: Tambahkan animasi pada objek 3D

## 📄 License

Project ini dibuat untuk tujuan pembelajaran dan dapat digunakan secara bebas.

## 🤝 Contributing

Silakan buat pull request atau issue jika ingin berkontribusi pada project ini.

---

**Selamat mencoba AR Project! 🎉**
