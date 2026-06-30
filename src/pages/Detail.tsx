import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Calendar, MapPin, Tag, Send } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import { Kegiatan, Berita } from '@/types'
import { formatDate } from '@/lib/utils'
import { useAuth } from '@/context/AuthContext'

export function KegiatanDetail() {
  const { id } = useParams()
  const { user } = useAuth()
  const [data, setData] = useState<Kegiatan | null>(null)
  const [registered, setRegistered] = useState(false)

  useEffect(() => {
    supabase.from('kegiatan').select('*').eq('id', id).single()
      .then(({ data: d }) => setData(d || {
        id: id!, judul: 'Sarasehan Nasional KIP 2025',
        deskripsi: 'Forum diskusi nasional yang mempertemukan mahasiswa penerima KIP Kuliah dari seluruh Indonesia untuk berbagi pengalaman, membangun jejaring, dan merumuskan rekomendasi kebijakan pendidikan tinggi yang inklusif.\n\nKegiatan ini akan diisi oleh narasumber dari Kemendikbudristek, akademisi, dan alumni KIP yang telah sukses berkarir.',
        tanggal: '2025-08-15', lokasi: 'Auditorium Unida Bogor',
        kategori: 'Forum', status: 'akan_datang', kuota: 200,
      }))
  }, [id])

  if (!data) return <div className="max-w-3xl mx-auto px-6 py-20 text-center text-muted">Memuat…</div>

  const handleRegister = async () => {
    if (!user) { alert('Silakan masuk terlebih dahulu untuk mendaftar.'); return }
    await supabase.from('kegiatan_peserta').insert({ kegiatan_id: data.id, user_id: user.id, created_at: new Date().toISOString() })
    setRegistered(true)
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <Link to="/kegiatan" className="inline-flex items-center gap-1.5 text-muted hover:text-navy text-sm mb-6">
        <ArrowLeft size={15} /> Kembali ke Kegiatan
      </Link>
      <div className="h-64 bg-gradient-to-br from-navy to-navy-light rounded-2xl flex items-center justify-center mb-6 overflow-hidden">
        {data.image_url
          ? <img src={data.image_url} className="w-full h-full object-cover" alt={data.judul} />
          : <Calendar size={56} className="text-gold/50" />}
      </div>
      <div className="flex gap-2 mb-3">
        <span className="badge badge-blue">{data.status === 'akan_datang' ? 'Akan Datang' : data.status === 'berlangsung' ? 'Berlangsung' : 'Selesai'}</span>
        <span className="badge badge-gray">{data.kategori}</span>
      </div>
      <h1 className="text-2xl md:text-3xl font-extrabold text-navy mb-4">{data.judul}</h1>
      <div className="flex flex-wrap gap-5 text-sm text-muted mb-6 pb-6 border-b border-gray-100">
        <span className="flex items-center gap-1.5"><Calendar size={15}/>{formatDate(data.tanggal)}</span>
        <span className="flex items-center gap-1.5"><MapPin size={15}/>{data.lokasi}</span>
        {data.kuota && <span className="flex items-center gap-1.5"><Tag size={15}/>Kuota {data.kuota} peserta</span>}
      </div>
      <div className="prose prose-sm max-w-none text-muted leading-relaxed whitespace-pre-line mb-8">
        {data.deskripsi}
      </div>
      {data.status === 'akan_datang' && (
        registered
          ? <div className="px-5 py-3 bg-green-50 border border-green-200 rounded-xl text-green-700 text-sm font-semibold">✓ Kamu sudah terdaftar di kegiatan ini!</div>
          : <button onClick={handleRegister} className="btn-gold"><Send size={15}/> Daftar Kegiatan Ini</button>
      )}
    </div>
  )
}

export function BeritaDetail() {
  const { id } = useParams()
  const [data, setData] = useState<Berita | null>(null)

  useEffect(() => {
    supabase.from('berita').select('*').eq('id', id).single()
      .then(({ data: d }) => setData(d || {
        id: id!, judul: 'FKM KIP Unida Raih Juara 1 Lomba Debat Nasional',
        konten: 'Tim debat FKM KIP Unida berhasil mengharumkan nama almamater dengan meraih Juara 1 dalam Kompetisi Debat Mahasiswa Nasional yang diselenggarakan di Jakarta pekan lalu.\n\nKompetisi yang diikuti oleh 120 perguruan tinggi se-Indonesia ini menguji kemampuan argumentasi, riset, dan kerja sama tim peserta dalam membahas isu-isu kebijakan publik terkini.\n\nKetua Umum FKM KIP Unida menyampaikan rasa bangga dan apresiasi kepada seluruh tim yang telah berlatih intensif selama tiga bulan terakhir. Prestasi ini diharapkan dapat memotivasi anggota lain untuk terus mengembangkan potensi akademik dan non-akademik mereka.',
        excerpt: '', kategori: 'Prestasi', penulis: 'Admin FKM', tanggal: '2025-06-01',
      }))
  }, [id])

  if (!data) return <div className="max-w-3xl mx-auto px-6 py-20 text-center text-muted">Memuat…</div>

  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <Link to="/berita" className="inline-flex items-center gap-1.5 text-muted hover:text-navy text-sm mb-6">
        <ArrowLeft size={15} /> Kembali ke Berita
      </Link>
      <span className="badge badge-gold mb-4">{data.kategori}</span>
      <h1 className="text-2xl md:text-3xl font-extrabold text-navy mb-4">{data.judul}</h1>
      <div className="flex gap-4 text-sm text-muted mb-6 pb-6 border-b border-gray-100">
        <span>Oleh {data.penulis}</span>
        <span>·</span>
        <span>{formatDate(data.tanggal)}</span>
      </div>
      {data.image_url && <img src={data.image_url} className="w-full rounded-2xl mb-6" alt={data.judul} />}
      <div className="prose prose-sm max-w-none text-muted leading-relaxed whitespace-pre-line">
        {data.konten}
      </div>
    </div>
  )
}
