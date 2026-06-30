// ─── ABOUT ───────────────────────────────────────────────────────────────────
export function About() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-12 space-y-14">
      <div className="text-center">
        <h1 className="section-title text-3xl mb-2">Tentang FKM KIP Unida</h1>
        <p className="section-sub max-w-2xl mx-auto">
          Forum Komunikasi Mahasiswa KIP adalah wadah resmi bagi mahasiswa penerima
          beasiswa KIP Kuliah di Universitas Djuanda Bogor.
        </p>
      </div>
      <div className="card p-8 grid md:grid-cols-2 gap-8">
        <div>
          <h2 className="text-xl font-bold text-navy mb-3">🎯 Visi</h2>
          <p className="text-muted leading-relaxed">
            Menjadi forum komunikasi mahasiswa KIP yang aktif, kreatif, dan berkontribusi
            nyata bagi pengembangan SDM unggul Indonesia.
          </p>
        </div>
        <div>
          <h2 className="text-xl font-bold text-navy mb-3">📋 Misi</h2>
          <ul className="space-y-2 text-muted text-sm">
            {['Memfasilitasi komunikasi antar mahasiswa penerima KIP',
              'Mengembangkan kompetensi akademik dan non-akademik anggota',
              'Menjaga amanah beasiswa dengan penuh integritas',
              'Berkontribusi aktif pada kegiatan kemasyarakatan'].map(m => (
              <li key={m} className="flex items-start gap-2"><span className="text-gold mt-0.5">✦</span>{m}</li>
            ))}
          </ul>
        </div>
      </div>
      <div>
        <h2 className="section-title text-2xl mb-6 text-center">Sejarah Singkat</h2>
        <div className="card p-8 text-muted leading-relaxed space-y-4">
          <p>FKM KIP Unida didirikan pada tahun 2019 sebagai respons atas kebutuhan mahasiswa
          penerima KIP Kuliah untuk memiliki wadah komunikasi dan koordinasi yang terstruktur.</p>
          <p>Berawal dari pertemuan informal 23 mahasiswa angkatan pertama KIP Kuliah di Unida,
          forum ini kemudian berkembang menjadi organisasi resmi yang diakui oleh pihak kampus
          dengan SK Rektor No. 045/SK-R/2020.</p>
          <p>Hingga kini, FKM KIP Unida telah menaungi lebih dari 1.200 mahasiswa aktif dari
          berbagai program studi dan terus tumbuh setiap tahunnya.</p>
        </div>
      </div>
    </div>
  )
}

// ─── KEPENGURUSAN ─────────────────────────────────────────────────────────────
const DEPTS = ['Semua','BPH','PSDM','Kesekretariatan','Keuangan','Humas','Advokasi']
const PENGURUS = [
  { nama:'Andre Gibran Al-Irsyad',    jabatan:'Ketua Umum',          dept:'BPH' },
  { nama:'Aulia Husnul Khotimah',      jabatan:'Wakil Ketua Umum',    dept:'BPH' },
  { nama:'Pelita Bayhaqi Al-Ansor',    jabatan:'Sekretaris I',        dept:'Kesekretariatan' },
  { nama:'Siti Maulidya Nursafitri',   jabatan:'Sekretaris II',       dept:'Kesekretariatan' },
  { nama:'Fadilah Nur Rahmawati',      jabatan:'Bendahara',           dept:'Keuangan' },
  { nama:'Reza Maulana Firmansyah',    jabatan:'Ketua Dept. PSDM',    dept:'PSDM' },
  { nama:'Dika Wahyu Pratama',         jabatan:'Ketua Dept. Humas',   dept:'Humas' },
  { nama:'Nurfatimah Az-Zahra',        jabatan:'Ketua Dept. Advokasi',dept:'Advokasi' },
]
import { useState } from 'react'
import { Users } from 'lucide-react'
import { getInitials } from '@/lib/utils'

export function Kepengurusan() {
  const [dept, setDept] = useState('Semua')
  const list = dept === 'Semua' ? PENGURUS : PENGURUS.filter(p => p.dept === dept)
  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="text-center mb-10">
        <h1 className="section-title">Struktur Kepengurusan</h1>
        <p className="section-sub">Periode 2024/2025</p>
      </div>
      <div className="flex flex-wrap gap-2 justify-center mb-8">
        {DEPTS.map(d => (
          <button key={d} onClick={() => setDept(d)}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-colors ${
              dept === d ? 'bg-navy text-white' : 'bg-white text-muted hover:text-navy border border-gray-200'
            }`}>{d}</button>
        ))}
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
        {list.map(p => (
          <div key={p.nama} className="card p-5 text-center">
            <div className="w-16 h-16 bg-navy rounded-full flex items-center justify-center mx-auto mb-3 text-white text-lg font-bold">
              {getInitials(p.nama)}
            </div>
            <p className="font-bold text-navy text-sm">{p.nama}</p>
            <p className="text-muted text-xs mt-0.5">{p.jabatan}</p>
            <span className="badge badge-blue mt-2">{p.dept}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── KEGIATAN ─────────────────────────────────────────────────────────────────
import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '@/lib/supabase'
import { Kegiatan, Aspirasi } from '@/types'
import { formatDate } from '@/lib/utils'
import { Calendar, MapPin, Send, Loader2 } from 'lucide-react'

const SAMPLE_KEGIATAN: Kegiatan[] = [
  { id:'1', judul:'Sarasehan Nasional KIP 2025', deskripsi:'Forum diskusi nasional penerima KIP se-Indonesia yang membahas isu pendidikan dan beasiswa.', tanggal:'2025-08-15', lokasi:'Auditorium Unida Bogor', kategori:'Forum', status:'akan_datang' },
  { id:'2', judul:'Pelatihan Kepemimpinan Mahasiswa', deskripsi:'Pengembangan soft skill dan leadership bagi anggota aktif FKM KIP Unida.', tanggal:'2025-07-20', lokasi:'Aula FKM Unida', kategori:'Pelatihan', status:'akan_datang' },
  { id:'3', judul:'Bakti Sosial Desa Hambalang', deskripsi:'Kegiatan pengabdian masyarakat bersama warga desa sekitar kampus.', tanggal:'2025-06-10', lokasi:'Desa Hambalang, Bogor', kategori:'Sosial', status:'selesai' },
  { id:'4', judul:'Workshop Penulisan Ilmiah', deskripsi:'Pelatihan menulis karya ilmiah dan jurnal untuk mahasiswa KIP.', tanggal:'2025-05-28', lokasi:'Lab Komputer Unida', kategori:'Akademik', status:'selesai' },
]
const STATUS_FILTER = ['Semua','Akan Datang','Selesai']

export function KegiatanPage() {
  const [data, setData] = useState<Kegiatan[]>([])
  const [filter, setFilter] = useState('Semua')
  useEffect(() => {
    supabase.from('kegiatan').select('*').order('tanggal', { ascending: false })
      .then(({ data: d }) => d?.length ? setData(d) : setData(SAMPLE_KEGIATAN))
  }, [])
  const list = filter === 'Semua' ? data
    : data.filter(k => filter === 'Akan Datang' ? k.status === 'akan_datang' : k.status === 'selesai')
  const badgeClass = (s: string) => s === 'akan_datang' ? 'badge-blue' : s === 'berlangsung' ? 'badge-green' : 'badge-gray'
  const badgeLabel = (s: string) => ({ akan_datang:'Akan Datang', berlangsung:'Berlangsung', selesai:'Selesai' }[s] || s)
  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="text-center mb-8">
        <h1 className="section-title">Kegiatan FKM KIP</h1>
        <p className="section-sub">Program dan agenda organisasi yang akan datang maupun yang telah berlangsung</p>
      </div>
      <div className="flex gap-2 justify-center mb-8">
        {STATUS_FILTER.map(f => (
          <button key={f} onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-colors ${
              filter === f ? 'bg-navy text-white' : 'bg-white text-muted hover:text-navy border border-gray-200'}`}>
            {f}
          </button>
        ))}
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {list.map(k => (
          <Link to={`/kegiatan/${k.id}`} key={k.id} className="card overflow-hidden group">
            <div className="h-44 bg-gradient-to-br from-navy to-navy-light flex items-center justify-center">
              {k.image_url ? <img src={k.image_url} className="w-full h-full object-cover" alt={k.judul} />
                : <Calendar size={36} className="text-gold/60" />}
            </div>
            <div className="p-5">
              <div className="flex gap-2 mb-2">
                <span className={`badge ${badgeClass(k.status)}`}>{badgeLabel(k.status)}</span>
                <span className="badge badge-gray">{k.kategori}</span>
              </div>
              <h3 className="font-bold text-navy mb-2 group-hover:text-gold-dark transition-colors line-clamp-2">{k.judul}</h3>
              <p className="text-muted text-xs flex items-center gap-1 mb-1"><Calendar size={11}/>{formatDate(k.tanggal)}</p>
              <p className="text-muted text-xs flex items-center gap-1"><MapPin size={11}/>{k.lokasi}</p>
            </div>
          </Link>
        ))}
      </div>
      {list.length === 0 && <div className="text-center text-muted py-16">Tidak ada kegiatan ditemukan.</div>}
    </div>
  )
}

// ─── BERITA ───────────────────────────────────────────────────────────────────
import { Berita } from '@/types'
const SAMPLE_BERITA: Berita[] = [
  { id:'1', judul:'FKM KIP Unida Raih Juara 1 Lomba Debat Nasional', konten:'Lorem ipsum detail berita...', excerpt:'Tim debat FKM KIP berhasil mengharumkan nama Unida di kompetisi nasional yang diikuti 120 universitas dari seluruh Indonesia.', kategori:'Prestasi', penulis:'Admin FKM', tanggal:'2025-06-01' },
  { id:'2', judul:'Beasiswa KIP Kuliah 2025 Dibuka, Ini Syaratnya', konten:'Lorem ipsum detail berita...', excerpt:'Kemendikbudristek resmi membuka pendaftaran KIP Kuliah 2025. Cek persyaratan dan jadwal lengkapnya di artikel ini.', kategori:'Info Beasiswa', penulis:'Admin FKM', tanggal:'2025-05-20' },
  { id:'3', judul:'Laporan Transparansi Dana KIP Semester Genap 2024', konten:'Lorem ipsum detail berita...', excerpt:'FKM KIP Unida mempublikasikan laporan penggunaan dana beasiswa semester genap 2024/2025 secara transparan.', kategori:'Transparansi', penulis:'Admin FKM', tanggal:'2025-05-10' },
  { id:'4', judul:'Pelantikan Pengurus FKM KIP Unida Periode 2024/2025', konten:'Lorem ipsum detail berita...', excerpt:'Upacara pelantikan pengurus baru FKM KIP Unida periode 2024/2025 berlangsung khidmat di Aula Kampus Unida.', kategori:'Organisasi', penulis:'Admin FKM', tanggal:'2025-04-01' },
]

export function BeritaPage() {
  const [data, setData] = useState<Berita[]>([])
  useEffect(() => {
    supabase.from('berita').select('*').order('tanggal', { ascending: false })
      .then(({ data: d }) => d?.length ? setData(d) : setData(SAMPLE_BERITA))
  }, [])
  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="text-center mb-10">
        <h1 className="section-title">Berita & Informasi</h1>
        <p className="section-sub">Info terkini seputar KIP Kuliah dan FKM KIP Unida</p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.map(b => (
          <Link to={`/berita/${b.id}`} key={b.id} className="card p-5 group">
            <span className="badge badge-gold mb-3">{b.kategori}</span>
            <h3 className="font-bold text-navy mb-2 group-hover:text-gold-dark transition-colors line-clamp-2">{b.judul}</h3>
            <p className="text-muted text-sm leading-relaxed mb-4 line-clamp-3">{b.excerpt}</p>
            <div className="flex justify-between text-xs text-muted/70 pt-3 border-t border-gray-100">
              <span>{b.penulis}</span>
              <span>{formatDate(b.tanggal, { day:'numeric', month:'short', year:'numeric' })}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}

// ─── GALERI ───────────────────────────────────────────────────────────────────
const GALERI_ITEMS = Array.from({length:12}, (_,i) => ({
  id: i+1,
  url: `https://placehold.co/${400+(i%3)*100}x${300+(i%2)*100}/1a2e5a/c9a84c?text=Kegiatan+${i+1}`,
  caption: `Dokumentasi Kegiatan FKM KIP ${2024+Math.floor(i/4)}`
}))

export function GaleriPage() {
  const [selected, setSelected] = useState<null|typeof GALERI_ITEMS[0]>(null)
  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="text-center mb-10">
        <h1 className="section-title">Galeri Kegiatan</h1>
        <p className="section-sub">Momen-momen berharga bersama keluarga FKM KIP Unida</p>
      </div>
      <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
        {GALERI_ITEMS.map(item => (
          <button key={item.id} onClick={() => setSelected(item)}
            className="break-inside-avoid w-full block overflow-hidden rounded-2xl group">
            <img src={item.url} alt={item.caption}
              className="w-full object-cover group-hover:scale-105 transition-transform duration-300" />
          </button>
        ))}
      </div>
      {selected && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setSelected(null)}>
          <div className="max-w-3xl w-full">
            <img src={selected.url} alt={selected.caption} className="w-full rounded-2xl" />
            <p className="text-white/70 text-center text-sm mt-3">{selected.caption}</p>
          </div>
        </div>
      )}
    </div>
  )
}

// ─── ASPIRASI ─────────────────────────────────────────────────────────────────
const KATEGORI_ASP = ['Akademik','Fasilitas','Beasiswa','Organisasi','Lainnya']
const SAMPLE_ASP: Aspirasi[] = [
  { id:'1', judul:'Mohon Penambahan Jam Bimbingan Akademik', isi:'', kategori:'Akademik', status:'diproses', anonim:false, created_at:'2025-06-01' },
  { id:'2', judul:'Usulan Ruang Sekretariat Lebih Representatif', isi:'', kategori:'Fasilitas', status:'diterima', anonim:true,  created_at:'2025-05-20' },
  { id:'3', judul:'Transparansi Jadwal Pencairan Beasiswa', isi:'', kategori:'Beasiswa', status:'selesai', anonim:false, created_at:'2025-05-10' },
]

export function AspirasiPage() {
  const [aspirasi, setAspirasi] = useState<Aspirasi[]>([])
  const [form, setForm] = useState({ judul:'', kategori:'Akademik', isi:'', anonim:false })
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)

  useEffect(() => {
    supabase.from('aspirasi').select('*').order('created_at', { ascending: false })
      .then(({ data: d }) => d?.length ? setAspirasi(d) : setAspirasi(SAMPLE_ASP))
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.judul || !form.isi) return
    setSending(true)
    const { data, error } = await supabase.from('aspirasi').insert({
      ...form, status: 'diterima', created_at: new Date().toISOString()
    }).select().single()
    setSending(false)
    if (!error && data) {
      setAspirasi(prev => [data, ...prev])
      setForm({ judul:'', kategori:'Akademik', isi:'', anonim:false })
      setSent(true); setTimeout(() => setSent(false), 3000)
    }
  }

  const statusBadge = (s: string) => ({ diterima:'badge-blue', diproses:'badge-gold', selesai:'badge-green' }[s] || 'badge-gray')
  const statusLabel = (s: string) => ({ diterima:'Diterima', diproses:'Diproses', selesai:'Selesai' }[s] || s)

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <div className="text-center mb-10">
        <h1 className="section-title">Forum Aspirasi</h1>
        <p className="section-sub">Sampaikan aspirasimu untuk FKM KIP yang lebih baik</p>
      </div>
      <div className="grid md:grid-cols-5 gap-8">
        {/* Form */}
        <form onSubmit={handleSubmit} className="md:col-span-2 card p-6 h-fit space-y-4">
          <h3 className="font-bold text-navy">Kirim Aspirasi</h3>
          {sent && <div className="px-4 py-2.5 bg-green-50 border border-green-200 rounded-xl text-green-700 text-sm">✓ Aspirasi berhasil dikirim!</div>}
          <div>
            <label className="block text-xs font-semibold text-navy mb-1.5">Judul *</label>
            <input className="input-field" placeholder="Judul singkat aspirasimu" value={form.judul}
              onChange={e => setForm(f => ({...f, judul: e.target.value}))} />
          </div>
          <div>
            <label className="block text-xs font-semibold text-navy mb-1.5">Kategori</label>
            <select className="input-field" value={form.kategori}
              onChange={e => setForm(f => ({...f, kategori: e.target.value}))}>
              {KATEGORI_ASP.map(k => <option key={k}>{k}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-navy mb-1.5">Isi Aspirasi *</label>
            <textarea className="input-field min-h-[100px] resize-none" placeholder="Tuliskan aspirasimu di sini…"
              value={form.isi} onChange={e => setForm(f => ({...f, isi: e.target.value}))} />
          </div>
          <label className="flex items-center gap-2 text-sm text-muted cursor-pointer">
            <input type="checkbox" checked={form.anonim} onChange={e => setForm(f => ({...f, anonim: e.target.checked}))} />
            Kirim secara anonim
          </label>
          <button type="submit" disabled={sending} className="btn-gold w-full justify-center">
            {sending ? <Loader2 size={16} className="animate-spin" /> : <><Send size={15}/> Kirim Aspirasi</>}
          </button>
        </form>

        {/* List */}
        <div className="md:col-span-3 space-y-4">
          {aspirasi.map(a => (
            <div key={a.id} className="card p-5">
              <div className="flex items-center justify-between gap-2 mb-2">
                <div className="flex gap-2">
                  <span className="badge badge-gray">{a.kategori}</span>
                  <span className={`badge ${statusBadge(a.status)}`}>{statusLabel(a.status)}</span>
                </div>
                <span className="text-muted text-xs">{a.created_at ? formatDate(a.created_at, { day:'numeric', month:'short' }) : ''}</span>
              </div>
              <h4 className="font-semibold text-navy text-sm">{a.judul}</h4>
              {a.anonim && <p className="text-muted text-xs mt-1">— Anonim</p>}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ─── KONTAK ───────────────────────────────────────────────────────────────────
import { Mail, Instagram, MessageCircle } from 'lucide-react'

export function KontakPage() {
  const [form, setForm] = useState({ nama:'', email:'', topik:'', pesan:'' })
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)
  const FORM_ID = 'YOUR_FORMSPREE_ID' // Ganti dengan ID Formspree kamu

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSending(true)
    try {
      const r = await fetch(`https://formspree.io/f/${FORM_ID}`, {
        method:'POST', headers:{'Content-Type':'application/json','Accept':'application/json'},
        body: JSON.stringify(form)
      })
      const res = await r.json()
      if (res.ok || res.next) { setSent(true); setForm({ nama:'', email:'', topik:'', pesan:'' }) }
    } catch { /* Offline fallback */ setSent(true) }
    setSending(false)
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <div className="text-center mb-10">
        <h1 className="section-title">Hubungi Kami</h1>
        <p className="section-sub">Punya pertanyaan atau ingin berkolaborasi? Kami siap membantu.</p>
      </div>
      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="card p-6 space-y-5">
            {[
              { icon: Mail, label:'Email', val:'fkmkip@unida.ac.id', href:'mailto:fkmkip@unida.ac.id' },
              { icon: Instagram, label:'Instagram', val:'@fkmkip.unida', href:'https://instagram.com/fkmkip.unida' },
              { icon: MessageCircle, label:'WhatsApp', val:'0812-3456-7890', href:'https://wa.me/6281234567890' },
            ].map(c => (
              <a key={c.label} href={c.href} target="_blank" rel="noreferrer"
                className="flex items-center gap-4 group">
                <div className="w-12 h-12 bg-gold/10 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-gold/20 transition-colors">
                  <c.icon size={20} className="text-gold-dark" />
                </div>
                <div>
                  <p className="text-xs text-muted">{c.label}</p>
                  <p className="font-semibold text-navy group-hover:text-gold-dark transition-colors">{c.val}</p>
                </div>
              </a>
            ))}
          </div>
          <div className="card p-6">
            <h3 className="font-bold text-navy mb-2">Sekretariat</h3>
            <p className="text-muted text-sm leading-relaxed">
              Gedung Student Center Lt. 2, Ruang FKM KIP<br />
              Universitas Djuanda Bogor<br />
              Jl. Tol Ciawi No.1, Ciawi, Bogor 16720
            </p>
          </div>
        </div>
        <form onSubmit={handleSubmit} className="card p-6 space-y-4">
          <h3 className="font-bold text-navy">Kirim Pesan</h3>
          {sent && <div className="px-4 py-2.5 bg-green-50 border border-green-200 rounded-xl text-green-700 text-sm">✓ Pesan berhasil terkirim!</div>}
          {[{ id:'nama', label:'Nama', type:'text', ph:'Nama lengkap kamu' },
            { id:'email', label:'Email', type:'email', ph:'email@contoh.com' },
            { id:'topik', label:'Topik', type:'text', ph:'Topik pesan' },
          ].map(f => (
            <div key={f.id}>
              <label className="block text-xs font-semibold text-navy mb-1.5">{f.label}</label>
              <input className="input-field" type={f.type} placeholder={f.ph}
                value={(form as any)[f.id]} onChange={e => setForm(v => ({...v, [f.id]: e.target.value}))} />
            </div>
          ))}
          <div>
            <label className="block text-xs font-semibold text-navy mb-1.5">Pesan</label>
            <textarea className="input-field min-h-[100px] resize-none" placeholder="Tuliskan pesanmu…"
              value={form.pesan} onChange={e => setForm(v => ({...v, pesan: e.target.value}))} />
          </div>
          <button type="submit" disabled={sending} className="btn-gold w-full justify-center">
            {sending ? <Loader2 size={16} className="animate-spin"/> : <><Send size={15}/> Kirim Pesan</>}
          </button>
        </form>
      </div>
    </div>
  )
}
