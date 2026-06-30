-- =====================================================================
-- FKM KIP UNIDA — SUPABASE SCHEMA
-- =====================================================================
-- Cara pakai:
-- 1. Buka project Supabase kamu → SQL Editor
-- 2. Paste seluruh isi file ini → Run
-- =====================================================================

-- ─── TABEL: users (profil anggota) ─────────────────────────────────
create table if not exists public.users (
  uid uuid primary key references auth.users(id) on delete cascade,
  nama text not null,
  nim text,
  angkatan text,
  prodi text,
  hp text,
  email text,
  role text default 'anggota' check (role in ('anggota','pengurus','dosen','admin')),
  status text default 'aktif' check (status in ('aktif','nonaktif','menunggu')),
  jabatan text,
  dept text,
  kehadiran int default 0,
  "progresBeasiswa" int default 0,
  sertifikat int default 0,
  avatar_url text,
  created_at timestamptz default now()
);

alter table public.users enable row level security;

create policy "Users can view all profiles" on public.users
  for select using (true);

create policy "Users can update own profile" on public.users
  for update using (auth.uid() = uid);

create policy "Users can insert own profile" on public.users
  for insert with check (auth.uid() = uid);

-- ─── TABEL: kegiatan ────────────────────────────────────────────────
create table if not exists public.kegiatan (
  id uuid primary key default gen_random_uuid(),
  judul text not null,
  deskripsi text,
  tanggal date not null,
  lokasi text,
  kategori text,
  status text default 'akan_datang' check (status in ('akan_datang','berlangsung','selesai')),
  image_url text,
  kuota int,
  created_at timestamptz default now()
);

alter table public.kegiatan enable row level security;

create policy "Anyone can view kegiatan" on public.kegiatan
  for select using (true);

create policy "Pengurus can manage kegiatan" on public.kegiatan
  for all using (
    exists (select 1 from public.users where uid = auth.uid() and role in ('pengurus','admin'))
  );

-- ─── TABEL: kegiatan_peserta (pendaftaran kegiatan) ────────────────
create table if not exists public.kegiatan_peserta (
  id uuid primary key default gen_random_uuid(),
  kegiatan_id uuid references public.kegiatan(id) on delete cascade,
  user_id uuid references auth.users(id) on delete cascade,
  created_at timestamptz default now(),
  unique(kegiatan_id, user_id)
);

alter table public.kegiatan_peserta enable row level security;

create policy "Users can register themselves" on public.kegiatan_peserta
  for insert with check (auth.uid() = user_id);

create policy "Users can view own registrations" on public.kegiatan_peserta
  for select using (auth.uid() = user_id or
    exists (select 1 from public.users where uid = auth.uid() and role in ('pengurus','admin')));

-- ─── TABEL: berita ──────────────────────────────────────────────────
create table if not exists public.berita (
  id uuid primary key default gen_random_uuid(),
  judul text not null,
  konten text,
  excerpt text,
  kategori text,
  penulis text,
  tanggal date not null,
  image_url text,
  created_at timestamptz default now()
);

alter table public.berita enable row level security;

create policy "Anyone can view berita" on public.berita
  for select using (true);

create policy "Pengurus can manage berita" on public.berita
  for all using (
    exists (select 1 from public.users where uid = auth.uid() and role in ('pengurus','admin'))
  );

-- ─── TABEL: aspirasi ────────────────────────────────────────────────
create table if not exists public.aspirasi (
  id uuid primary key default gen_random_uuid(),
  judul text not null,
  isi text not null,
  kategori text,
  status text default 'diterima' check (status in ('diterima','diproses','selesai')),
  anonim boolean default false,
  user_id uuid references auth.users(id),
  created_at timestamptz default now()
);

alter table public.aspirasi enable row level security;

create policy "Anyone can view aspirasi" on public.aspirasi
  for select using (true);

create policy "Anyone can submit aspirasi" on public.aspirasi
  for insert with check (true);

create policy "Pengurus can update aspirasi status" on public.aspirasi
  for update using (
    exists (select 1 from public.users where uid = auth.uid() and role in ('pengurus','admin'))
  );

-- ─── TABEL: pendaftaran (pendaftaran anggota baru / verifikasi) ────
create table if not exists public.pendaftaran (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id),
  nama text not null,
  nim text not null,
  prodi text,
  angkatan text,
  hp text,
  email text,
  no_kip text,
  bank text,
  status text default 'menunggu' check (status in ('menunggu','disetujui','ditolak')),
  created_at timestamptz default now()
);

alter table public.pendaftaran enable row level security;

create policy "Users can view own pendaftaran" on public.pendaftaran
  for select using (auth.uid() = user_id or
    exists (select 1 from public.users where uid = auth.uid() and role in ('pengurus','admin')));

create policy "Users can submit pendaftaran" on public.pendaftaran
  for insert with check (true);

create policy "Pengurus can update pendaftaran" on public.pendaftaran
  for update using (
    exists (select 1 from public.users where uid = auth.uid() and role in ('pengurus','admin'))
  );

-- ─── TABEL: stats (statistik global, single row id='global') ──────
create table if not exists public.stats (
  id text primary key default 'global',
  total_anggota int default 0,
  total_kegiatan int default 0,
  total_aspirasi int default 0,
  total_alumni int default 0
);

alter table public.stats enable row level security;

create policy "Anyone can view stats" on public.stats
  for select using (true);

create policy "Pengurus can update stats" on public.stats
  for all using (
    exists (select 1 from public.users where uid = auth.uid() and role in ('pengurus','admin'))
  );

insert into public.stats (id, total_anggota, total_kegiatan, total_aspirasi, total_alumni)
values ('global', 0, 0, 0, 0)
on conflict (id) do nothing;

-- =====================================================================
-- SEED DATA (opsional — contoh data awal)
-- =====================================================================

insert into public.kegiatan (judul, deskripsi, tanggal, lokasi, kategori, status, kuota) values
('Sarasehan Nasional KIP 2025', 'Forum diskusi nasional penerima KIP se-Indonesia.', '2025-08-15', 'Auditorium Unida Bogor', 'Forum', 'akan_datang', 200),
('Pelatihan Kepemimpinan Mahasiswa', 'Pengembangan soft skill kepemimpinan anggota.', '2025-07-20', 'Aula FKM Unida', 'Pelatihan', 'akan_datang', 80),
('Bakti Sosial Desa Hambalang', 'Kegiatan pengabdian masyarakat bersama warga.', '2025-06-10', 'Desa Hambalang, Bogor', 'Sosial', 'selesai', 50)
on conflict do nothing;

insert into public.berita (judul, konten, excerpt, kategori, penulis, tanggal) values
('FKM KIP Unida Raih Juara 1 Lomba Debat Nasional', 'Detail lengkap berita...', 'Tim debat FKM KIP berhasil mengharumkan nama Unida di kompetisi nasional.', 'Prestasi', 'Admin FKM', '2025-06-01'),
('Beasiswa KIP Kuliah 2025 Dibuka, Ini Syaratnya', 'Detail lengkap berita...', 'Kemendikbudristek resmi membuka pendaftaran KIP Kuliah 2025.', 'Info Beasiswa', 'Admin FKM', '2025-05-20')
on conflict do nothing;

-- =====================================================================
-- SELESAI! Database siap dipakai.
-- =====================================================================
