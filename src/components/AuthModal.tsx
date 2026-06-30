import { useState } from 'react'
import { X, Eye, EyeOff, Loader2 } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { useNavigate } from 'react-router-dom'

type Tab = 'login' | 'register'

const PRODI = ['Manajemen','Akuntansi','Agribisnis','Agroteknologi','Hukum',
               'Teknik Informatika','Ilmu Komunikasi','Psikologi','Lainnya']

export default function AuthModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [tab,   setTab]   = useState<Tab>('login')
  const [show,  setShow]  = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { signIn, signUp } = useAuth()
  const navigate = useNavigate()

  // Login fields
  const [email, setEmail]   = useState('')
  const [pass,  setPass]    = useState('')

  // Register fields
  const [reg, setReg] = useState({
    nama:'', nim:'', angkatan:'', prodi:'', hp:'', email:'', pass:'', pass2:''
  })

  if (!open) return null

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault(); setError('')
    if (!email || !pass) { setError('Email dan password wajib diisi.'); return }
    setLoading(true)
    const { error } = await signIn(email, pass)
    setLoading(false)
    if (error) { setError(error); return }
    onClose(); navigate('/dashboard')
  }

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault(); setError('')
    const { nama, nim, angkatan, prodi, hp, email: re, pass: rp, pass2 } = reg
    if (!nama || !nim || !angkatan || !prodi || !hp || !re || !rp)
      { setError('Semua field wajib diisi.'); return }
    if (rp !== pass2) { setError('Password tidak cocok.'); return }
    if (rp.length < 6) { setError('Password minimal 6 karakter.'); return }
    setLoading(true)
    const { error } = await signUp({ email: re, password: rp, nama, nim, angkatan, prodi, hp })
    setLoading(false)
    if (error) { setError(error); return }
    onClose()
    alert('Akun berhasil dibuat! Cek email untuk konfirmasi (jika diaktifkan di Supabase).')
  }

  const switchTab = (t: Tab) => { setTab(t); setError('') }

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4"
      onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden">
        {/* Tab Header */}
        <div className="flex bg-navy">
          {(['login','register'] as Tab[]).map(t => (
            <button key={t} onClick={() => switchTab(t)}
              className={`flex-1 py-4 text-sm font-bold transition-colors ${
                tab === t ? 'bg-gold text-navy' : 'text-white/60 hover:text-white'
              }`}>
              {t === 'login' ? 'Masuk' : 'Daftar Akun'}
            </button>
          ))}
          <button onClick={onClose} className="px-4 text-white/60 hover:text-white">
            <X size={18} />
          </button>
        </div>

        {/* Error */}
        {error && (
          <div className="mx-6 mt-4 px-4 py-2.5 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm">
            {error}
          </div>
        )}

        {/* Login Form */}
        {tab === 'login' && (
          <form onSubmit={handleLogin} className="p-6 space-y-4">
            <p className="text-muted text-sm">Masuk untuk mengakses dashboard anggota FKM KIP.</p>
            <div>
              <label className="block text-xs font-semibold text-navy mb-1.5">Email</label>
              <input className="input-field" type="email" placeholder="email@contoh.com"
                value={email} onChange={e => setEmail(e.target.value)} />
            </div>
            <div>
              <label className="block text-xs font-semibold text-navy mb-1.5">Password</label>
              <div className="relative">
                <input className="input-field pr-10" type={show ? 'text' : 'password'} placeholder="••••••••"
                  value={pass} onChange={e => setPass(e.target.value)} />
                <button type="button" onClick={() => setShow(v => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-navy">
                  {show ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
            <button type="submit" disabled={loading} className="btn-gold w-full justify-center py-3 text-base">
              {loading ? <Loader2 size={18} className="animate-spin" /> : 'Masuk'}
            </button>
            <p className="text-center text-xs text-muted">
              Belum punya akun?{' '}
              <button type="button" onClick={() => switchTab('register')} className="text-navy font-semibold hover:underline">
                Daftar di sini
              </button>
            </p>
          </form>
        )}

        {/* Register Form */}
        {tab === 'register' && (
          <form onSubmit={handleRegister} className="p-6 max-h-[70vh] overflow-y-auto space-y-3">
            <p className="text-muted text-sm">Buat akun untuk anggota FKM KIP Unida.</p>
            <div>
              <label className="block text-xs font-semibold text-navy mb-1.5">Nama Lengkap *</label>
              <input className="input-field" placeholder="Nama sesuai KTP"
                value={reg.nama} onChange={e => setReg(r => ({...r, nama: e.target.value}))} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-navy mb-1.5">NIM *</label>
                <input className="input-field" placeholder="C.25XXXXX"
                  value={reg.nim} onChange={e => setReg(r => ({...r, nim: e.target.value}))} />
              </div>
              <div>
                <label className="block text-xs font-semibold text-navy mb-1.5">Angkatan *</label>
                <input className="input-field" placeholder="2024"
                  value={reg.angkatan} onChange={e => setReg(r => ({...r, angkatan: e.target.value}))} />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-navy mb-1.5">Program Studi *</label>
              <select className="input-field" value={reg.prodi}
                onChange={e => setReg(r => ({...r, prodi: e.target.value}))}>
                <option value="">— Pilih Prodi —</option>
                {PRODI.map(p => <option key={p}>{p}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-navy mb-1.5">No. HP / WhatsApp *</label>
              <input className="input-field" type="tel" placeholder="08XXXXXXXXXX"
                value={reg.hp} onChange={e => setReg(r => ({...r, hp: e.target.value}))} />
            </div>
            <div>
              <label className="block text-xs font-semibold text-navy mb-1.5">Email *</label>
              <input className="input-field" type="email" placeholder="email@contoh.com"
                value={reg.email} onChange={e => setReg(r => ({...r, email: e.target.value}))} />
            </div>
            <div>
              <label className="block text-xs font-semibold text-navy mb-1.5">Password *</label>
              <div className="relative">
                <input className="input-field pr-10" type={show ? 'text' : 'password'} placeholder="Min. 6 karakter"
                  value={reg.pass} onChange={e => setReg(r => ({...r, pass: e.target.value}))} />
                <button type="button" onClick={() => setShow(v => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-navy">
                  {show ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-navy mb-1.5">Konfirmasi Password *</label>
              <input className="input-field" type="password" placeholder="Ulangi password"
                value={reg.pass2} onChange={e => setReg(r => ({...r, pass2: e.target.value}))} />
            </div>
            <button type="submit" disabled={loading} className="btn-gold w-full justify-center py-3 text-base mt-2">
              {loading ? <Loader2 size={18} className="animate-spin" /> : 'Buat Akun'}
            </button>
            <p className="text-center text-xs text-muted">
              Sudah punya akun?{' '}
              <button type="button" onClick={() => switchTab('login')} className="text-navy font-semibold hover:underline">
                Masuk
              </button>
            </p>
          </form>
        )}
      </div>
    </div>
  )
}
