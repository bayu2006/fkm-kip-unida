# 🎓 FKM KIP Unida — Website Resmi

Website organisasi Forum Komunikasi Mahasiswa KIP, Universitas Djuanda Bogor.
Dibangun dengan **React + TypeScript + Tailwind CSS + Supabase**.

---

## 🚀 Cara Jalankan di StackBlitz

1. Buka **[stackblitz.com](https://stackblitz.com)** → **Create new** → **Import from local folder** (atau upload zip ini)
2. Tunggu `npm install` otomatis selesai
3. Project langsung jalan dengan live preview!

> Atau jalankan lokal: `npm install && npm run dev`

---

## 🔧 Setup Supabase (5 Menit)

### 1. Buat Project
- Buka **[supabase.com](https://supabase.com)** → Sign up gratis → **New Project**
- Catat **Project URL** dan **anon public key** (Settings → API)

### 2. Jalankan Schema Database
- Buka **SQL Editor** di Supabase dashboard
- Copy-paste seluruh isi file `supabase-schema.sql` → klik **Run**
- Ini akan membuat semua tabel: `users`, `kegiatan`, `berita`, `aspirasi`, `pendaftaran`, `stats`

### 3. Aktifkan Authentication
- Buka **Authentication → Providers**
- Pastikan **Email** provider aktif (biasanya sudah default)
- (Opsional) Matikan "Confirm Email" di **Authentication → Settings** kalau mau testing cepat tanpa verifikasi email

### 4. Hubungkan ke Project
Buat file `.env` di root folder (copy dari `.env.example`):

```
VITE_SUPABASE_URL=https://xxxxx.supabase.co
VITE_SUPABASE_ANON=eyJhbGc...
```

Atau langsung edit `src/lib/supabase.ts` dan ganti `YOUR_PROJECT` & `YOUR_ANON_KEY`.

---

## 👤 Membuat Akun Pengurus (Admin)

Setelah ada user yang register lewat website, jadikan dia pengurus via SQL Editor:

```sql
update public.users set role = 'pengurus' where email = 'email-pengurus@contoh.com';
```

User tersebut sekarang bisa akses **Dashboard Pengurus** (`/dashboard-pengurus`) untuk approve/reject pendaftaran anggota.

---

## 📁 Struktur Project

```
src/
├── components/      → Navbar, Footer, AuthModal, ProtectedRoute
├── context/         → AuthContext (Supabase auth state)
├── lib/             → supabase client, utils
├── pages/           → Home, Dashboard, DashboardPengurus, dll
├── types/           → TypeScript interfaces
├── App.tsx          → Routing utama
└── main.tsx         → Entry point
```

---

## 🎨 Kustomisasi

- **Warna brand**: edit `tailwind.config.ts` (navy & gold)
- **Form Kontak**: ganti `YOUR_FORMSPREE_ID` di `src/pages/Pages.tsx` (daftar gratis di formspree.io)
- **Logo & nama**: edit `src/components/Navbar.tsx`

---

## 🚀 Deploy ke Production

```bash
npm run build
```

Upload folder `dist/` ke **Netlify**, **Vercel**, atau hosting static lainnya.
Jangan lupa set environment variable `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON` di dashboard hosting.

---

## ✅ Fitur yang Sudah Berfungsi Penuh

- ✅ Login / Register dengan Supabase Auth
- ✅ Dashboard anggota dengan data real dari database
- ✅ Dashboard pengurus — approve/reject pendaftaran real-time
- ✅ Forum aspirasi — submit & tampil langsung ke database
- ✅ Role-based access (anggota / pengurus / dosen)
- ✅ Protected routes
- ✅ Responsive di semua halaman
