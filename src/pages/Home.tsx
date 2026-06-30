import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Users, Calendar, MessageSquare, GraduationCap, Star, Shield, Heart } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import { Kegiatan, Berita } from '@/types'
import { formatDate, truncate } from '@/lib/utils'

const STATS_DEFAULT = [
  { label: 'Anggota Aktif',  value: '1.247', icon: Users,          color: 'bg-blue-50 text-blue-600' },
  { label: 'Kegiatan',       value: '48',    icon: Calendar,        color: 'bg-gold/10 text-gold-dark' },
  { label: 'Aspirasi Masuk', value: '312',   icon: MessageSquare,   color: 'bg-green-50 text-green-600' },
  { label: 'Alumni',         value: '890',   icon: GraduationCap,   color: 'bg-purple-50 text-purple-600' },
]
const VALUES = [
  { icon: Star,   title: 'Solidaritas',  desc: 'Saling mendukung antar sesama penerima KIP dalam meraih cita-cita.' },
  { icon: Shield, title: 'Integritas',   desc: 'Menjaga kepercayaan dan amanah sebagai penerima beasiswa negara.' },
  { icon: Heart,  title: 'Kepedulian',   desc: 'Aktif berkontribusi untuk kemajuan masyarakat sekitar kampus.' },
]

export default function Home({ onLoginClick }: { onLoginClick: () => void }) {
  const [kegiatan, setKegiatan] = useState<Kegiatan[]>([])
  const [berita,   setBerita]   = useState<Berita[]>([])

  useEffect(() => {
    supabase.from('kegiatan').select('*').order('tanggal', { ascending: false }).limit(3)
      .then(({ data }) => data && setKegiatan(data))
    supabase.from('berita').select('*').order('tanggal', { ascending: false }).limit(3)
      .then(({ data }) => data && setBerita(data))
  }, [])

  // Sample data fallback
  const kegiatanDisplay: Kegiatan[] = kegiatan.length ? kegiatan : [
    { id:'1', judul:'Sarasehan Nasional KIP 2025', deskripsi:'Forum diskusi nasional penerima KIP se-Indonesia.', tanggal:'2025-08-15', lokasi:'Auditorium Unida', kategori:'Forum', status:'akan_datang' },
    { id:'2', judul:'Pelatihan Kepemimpinan Mahasiswa', deskripsi:'Pengembangan soft skill kepemimpinan anggota.', tanggal:'2025-07-20', lokasi:'Aula FKM', kategori:'Pelatihan', status:'akan_datang' },
    { id:'3', judul:'Bakti Sosial Desa Hambalang', deskripsi:'Kegiatan pengabdian masyarakat bersama warga.', tanggal:'2025-06-10', lokasi:'Desa Hambalang, Bogor', kategori:'Sosial', status:'selesai' },
  ]
  const beritaDisplay: Berita[] = berita.length ? berita : [
    { id:'1', judul:'FKM KIP Unida Raih Juara 1 Lomba Debat Nasional', konten:'', excerpt:'Tim debat FKM KIP berhasil mengharumkan nama Unida di kompetisi nasional yang diikuti 120 universitas.', kategori:'Prestasi', penulis:'Admin', tanggal:'2025-06-01' },
    { id:'2', judul:'Beasiswa KIP Kuliah 2025 Dibuka, Ini Syaratnya', konten:'', excerpt:'Kemendikbudristek resmi membuka pendaftaran KIP Kuliah 2025. Cek persyaratan dan jadwal lengkapnya.', kategori:'Info Beasiswa', penulis:'Admin', tanggal:'2025-05-20' },
    { id:'3', judul:'Laporan Transparansi Dana KIP Semester Genap 2024', konten:'', excerpt:'FKM KIP Unida mempublikasikan laporan penggunaan dana beasiswa semester genap 2024/2025.', kategori:'Transparansi', penulis:'Admin', tanggal:'2025-05-10' },
  ]

  const statusBadge = (s: string) => ({
    akan_datang: 'badge-blue',
    berlangsung:  'badge-green',
    selesai:      'badge-gray',
  }[s] || 'badge-gray')

  const statusLabel = (s: string) => ({
    akan_datang: 'Akan Datang',
    berlangsung:  'Berlangsung',
    selesai:      'Selesai',
  }[s] || s)

  return (
    <div>
      {/* ── HERO ── */}
      <section className="relative bg-navy overflow-hidden min-h-[520px] flex items-center">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, #c9a84c 0%, transparent 50%), radial-gradient(circle at 80% 20%, #4a6aa0 0%, transparent 40%)' }} />
        <div className="relative max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
          <div className="fade-up">
            <span className="badge badge-gold mb-4">Forum Komunikasi Mahasiswa KIP</span>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight mb-5">
              Bersama Kita Bisa,<br />
              <span className="text-gold">Berkarya untuk Indonesia</span>
            </h1>
            <p className="text-white/70 text-base md:text-lg leading-relaxed mb-8 max-w-md">
              Wadah komunikasi, koordinasi, dan pengembangan diri mahasiswa penerima beasiswa KIP Kuliah
              di Universitas Djuanda Bogor.
            </p>
            <div className="flex flex-wrap gap-3">
              <button onClick={onLoginClick} className="btn-gold px-6 py-3 text-base">
                Bergabung Sekarang <ArrowRight size={16} />
              </button>
              <Link to="/tentang" className="px-6 py-3 border-2 border-white/30 text-white rounded-xl text-sm font-semibold hover:border-gold hover:text-gold transition-colors">
                Tentang Kami
              </Link>
            </div>
          </div>
          {/* Stats cards in hero */}
          <div className="grid grid-cols-2 gap-4">
            {STATS_DEFAULT.map(s => (
              <div key={s.label} className="bg-white/10 backdrop-blur border border-white/20 rounded-2xl p-5">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${s.color} bg-opacity-20`}>
                  <s.icon size={20} />
                </div>
                <div className="text-3xl font-extrabold text-white mb-0.5">{s.value}</div>
                <div className="text-white/60 text-xs font-medium">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── NILAI-NILAI ── */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center mb-10">
          <h2 className="section-title">Nilai-Nilai Kami</h2>
          <p className="section-sub">Landasan yang membentuk karakter anggota FKM KIP Unida</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {VALUES.map(v => (
            <div key={v.title} className="card p-6 text-center">
              <div className="w-14 h-14 bg-gold/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <v.icon size={26} className="text-gold-dark" />
              </div>
              <h3 className="font-bold text-navy text-lg mb-2">{v.title}</h3>
              <p className="text-muted text-sm leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── KEGIATAN TERBARU ── */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="section-title">Kegiatan Terbaru</h2>
              <p className="section-sub mb-0">Program dan agenda FKM KIP yang akan datang</p>
            </div>
            <Link to="/kegiatan" className="text-sm font-semibold text-gold-dark hover:underline flex items-center gap-1">
              Lihat Semua <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {kegiatanDisplay.map(k => (
              <Link to={`/kegiatan/${k.id}`} key={k.id} className="card overflow-hidden group">
                <div className="h-44 bg-gradient-to-br from-navy to-navy-light flex items-center justify-center">
                  {k.image_url
                    ? <img src={k.image_url} alt={k.judul} className="w-full h-full object-cover" />
                    : <Calendar size={40} className="text-gold opacity-60" />}
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`badge ${statusBadge(k.status)}`}>{statusLabel(k.status)}</span>
                    <span className="badge badge-gray">{k.kategori}</span>
                  </div>
                  <h3 className="font-bold text-navy mb-1 group-hover:text-gold-dark transition-colors line-clamp-2">
                    {k.judul}
                  </h3>
                  <p className="text-muted text-xs">{formatDate(k.tanggal)} · {k.lokasi}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── BERITA TERBARU ── */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="section-title">Berita Terbaru</h2>
            <p className="section-sub mb-0">Info terkini seputar KIP Kuliah dan FKM KIP Unida</p>
          </div>
          <Link to="/berita" className="text-sm font-semibold text-gold-dark hover:underline flex items-center gap-1">
            Lihat Semua <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {beritaDisplay.map(b => (
            <Link to={`/berita/${b.id}`} key={b.id} className="card p-5 group">
              <span className="badge badge-gold mb-3">{b.kategori}</span>
              <h3 className="font-bold text-navy mb-2 group-hover:text-gold-dark transition-colors line-clamp-2">
                {b.judul}
              </h3>
              <p className="text-muted text-sm leading-relaxed mb-3 line-clamp-3">{b.excerpt}</p>
              <div className="flex items-center justify-between text-xs text-muted/70 pt-3 border-t border-gray-100">
                <span>{b.penulis}</span>
                <span>{formatDate(b.tanggal, { day:'numeric', month:'short', year:'numeric' })}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="bg-gradient-to-r from-navy to-navy-light py-16 text-center">
        <div className="max-w-2xl mx-auto px-6">
          <h2 className="text-3xl font-extrabold text-white mb-4">Siap Bergabung?</h2>
          <p className="text-white/70 mb-8 text-base">
            Jadilah bagian dari keluarga besar FKM KIP Unida dan raih potensi terbaikmu bersama kami.
          </p>
          <button onClick={onLoginClick} className="btn-gold px-8 py-3 text-base">
            Daftar Sekarang <ArrowRight size={16} />
          </button>
        </div>
      </section>
    </div>
  )
}
