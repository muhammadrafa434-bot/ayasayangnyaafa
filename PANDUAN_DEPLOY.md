# 🚀 Panduan Upload ke GitHub & Vercel

Panduan lengkap step-by-step untuk deploy website romantis Anda ke internet.

---

## 📋 File yang Akan Di-Upload

Pastikan semua file ini ada di folder `c:\Users\muham\tesssss\`:

- ✅ `index.html` (11.5 KB)
- ✅ `style.css` (11.6 KB)
- ✅ `script.js` (7.2 KB)
- ✅ `README.md` (3.1 KB)
- ✅ `Judika x Andi Rianto - Tenang (Official Lyric Video).mp3` (4.3 MB)

**Total: 5 file**

---

## 🌐 PART 1: Upload ke GitHub

### Step 1: Buat Akun GitHub (Jika Belum Punya)

1. Buka browser, pergi ke: **https://github.com**
2. Klik **"Sign up"** di kanan atas
3. Isi form registrasi:
   - Email Anda
   - Password
   - Username
4. Verifikasi email
5. Login ke GitHub

### Step 2: Buat Repository Baru

1. Setelah login, klik tombol **"+"** di kanan atas
2. Pilih **"New repository"**
3. Isi form:
   - **Repository name**: `surat-untuk-aya` (atau nama lain)
   - **Description**: `Romantic website for Aya with background music`
   - **Visibility**: Pilih **"Public"**
   - ❌ **JANGAN centang** "Add a README file"
   - ❌ **JANGAN centang** ".gitignore" 
   - ❌ **JANGAN centang** "Choose a license"
4. Klik tombol hijau **"Create repository"**

### Step 3: Upload File

Setelah repository dibuat, Anda akan melihat halaman dengan instruksi. Ikuti langkah ini:

1. Cari teks yang bilang **"uploading an existing file"** (link biru)
2. Klik link tersebut
3. Anda akan dibawa ke halaman upload
4. **Drag & drop** semua 5 file dari folder `c:\Users\muham\tesssss\` ke area upload
   - ATAU klik **"choose your files"** dan pilih semua 5 file
5. Tunggu sampai semua file ter-upload (terutama file MP3 yang 4MB)
6. Di bawah, di bagian "Commit changes":
   - **Commit message**: Tulis `Initial commit - Romantic website with music`
7. Klik tombol hijau **"Commit changes"**

✅ **SELESAI!** File sudah di GitHub!

---

## ⚡ PART 2: Deploy ke Vercel

### Step 1: Buat Akun Vercel

1. Buka tab baru, pergi ke: **https://vercel.com**
2. Klik **"Sign Up"** atau **"Start Deploying"**
3. **PENTING**: Pilih **"Continue with GitHub"**
4. Anda akan dialihkan ke GitHub untuk authorize
5. Klik **"Authorize Vercel"**
6. Vercel sekarang terhubung dengan GitHub Anda

### Step 2: Import Project

1. Anda akan dibawa ke Vercel Dashboard
2. Klik tombol **"Add New..."** (atau **"New Project"**)
3. Pilih **"Project"**
4. Anda akan melihat list repository GitHub Anda
5. Cari **"surat-untuk-aya"** (atau nama repository Anda)
6. Klik tombol **"Import"** di sebelahnya

### Step 3: Configure & Deploy

1. Halaman konfigurasi project akan muncul
2. **Project Name**: Biarkan default atau ubah jika mau
3. **Framework Preset**: Biarkan **"Other"** (auto-detect)
4. **Root Directory**: Biarkan `./`
5. **Build Settings**: JANGAN ubah apapun, biarkan default
6. Klik tombol biru besar **"Deploy"**

### Step 4: Tunggu Deployment

1. Vercel akan mulai build & deploy
2. Anda akan lihat animasi rocket 🚀
3. Tunggu sekitar **30-60 detik**
4. Jika berhasil, akan muncul **confetti** 🎉 dan pesan "Congratulations!"

### Step 5: Dapatkan URL Website

Setelah deployment selesai:

1. Anda akan melihat preview website Anda
2. URL akan terlihat seperti:
   ```
   https://surat-untuk-aya.vercel.app
   ```
   atau
   ```
   https://surat-untuk-aya-username.vercel.app
   ```
3. Klik **"Visit"** untuk membuka website live Anda
4. **Copy URL** dan share ke Aya! 💕

---

## ✅ Verifikasi Website

Cek hal-hal berikut di website live:

- ✅ Website terbuka dengan slide pertama
- ✅ Tombol musik di kanan atas muncul
- ✅ Klik tombol musik, lagu "Tenang" mulai play
- ✅ Navigasi slide dengan arrows/dots berfungsi
- ✅ Floating hearts animation berjalan
- ✅ Semua 3 slide dengan pesan cinta muncul dengan benar

---

## 🎨 Bonus: Custom Domain (Opsional)

Jika ingin domain lebih personal seperti `aya.com`:

1. Di Vercel Dashboard → Klik project Anda
2. Pergi ke tab **"Settings"**
3. Pilih **"Domains"**
4. Klik **"Add"**
5. Masukkan domain yang Anda punya
6. Ikuti instruksi DNS configuration

---

## 🔄 Update Website di Masa Depan

Jika ingin update konten:

**Cara 1: Via GitHub Website**
1. Buka repository GitHub Anda
2. Klik file yang mau di-edit (misal `index.html`)
3. Klik icon pensil ✏️ (Edit this file)
4. Edit konten
5. Klik **"Commit changes"**
6. Vercel akan **auto-deploy** dalam 30 detik!

**Cara 2: Upload File Baru**
1. Di GitHub repository, klik file yang mau diganti
2. Klik icon trash 🗑️ untuk delete
3. Upload file baru dengan nama yang sama
4. Commit changes
5. Vercel auto-deploy!

---

## ❓ Troubleshooting

### File MP3 Tidak Terdengar di Website Live

Jika musik tidak berbunyi, coba:
1. Cek browser console (F12) untuk error
2. Pastikan file MP3 ter-upload dengan benar di GitHub
3. Klik tombol musik manual di website
4. Beberapa browser block autoplay - user harus klik dulu

### Deployment Gagal di Vercel

Jika ada error:
1. Cek apakah semua file sudah ter-upload ke GitHub
2. Pastikan nama file tidak ada typo
3. Re-deploy: Di Vercel → Project → Klik menu ⋮ → **"Redeploy"**

---

## 🎉 Selesai!

Website romantis untuk Aya sudah LIVE di internet! 🌐💕

**Share URL ke Aya dan lihat reaksinya!** 😊

---

**Dibuat dengan 💕 untuk Aya**
