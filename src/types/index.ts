export type UserRole = 'anggota' | 'pengurus' | 'dosen' | 'admin'

export interface UserProfile {
  uid: string
  nama: string
  nim: string
  angkatan: string
  prodi: string
  hp: string
  email: string
  role: UserRole
  status: 'aktif' | 'nonaktif' | 'menunggu'
  jabatan?: string
  dept?: string
  kehadiran?: number
  progresBeasiswa?: number
  sertifikat?: number
  avatar_url?: string
  created_at?: string
}

export interface Kegiatan {
  id: string
  judul: string
  deskripsi: string
  tanggal: string
  lokasi: string
  kategori: string
  status: 'akan_datang' | 'berlangsung' | 'selesai'
  image_url?: string
  kuota?: number
  created_at?: string
}

export interface Berita {
  id: string
  judul: string
  konten: string
  excerpt: string
  kategori: string
  penulis: string
  tanggal: string
  image_url?: string
  created_at?: string
}

export interface Aspirasi {
  id: string
  judul: string
  isi: string
  kategori: string
  status: 'diterima' | 'diproses' | 'selesai'
  anonim: boolean
  created_at?: string
}

export interface Pendaftaran {
  id: string
  user_id?: string
  nama: string
  nim: string
  prodi: string
  angkatan: string
  hp: string
  email: string
  no_kip?: string
  bank?: string
  status: 'menunggu' | 'disetujui' | 'ditolak'
  created_at?: string
}

export interface GlobalStats {
  total_anggota: number
  total_kegiatan: number
  total_aspirasi: number
  total_alumni: number
}
