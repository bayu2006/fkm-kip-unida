import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { LogOut, User, Calendar, Award, TrendingUp, Bell, BookOpen } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { getInitials } from '@/lib/utils'

export default function Dashboard() {
  const { user, profile, signOut, loading } = useAuth()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('beranda')

  const handleLogout = async () => { await signOut(); navigate('/') }

  if (loading) return <div className="min-h-screen flex items-center justify-center text-muted">Memuat…</div>
  if (!user) { navigate('/'); return null }

  const stats = [
    { label: 'Kehadiran',         value: `${profile?.kehadiran ?? 0}%`,  icon: Calendar,    color: 'text-blue-600 bg-blue-50' },
    { label: 'Progres Beasiswa',  value: `${profile?.progresBeasiswa ?? 0}%`, icon: TrendingUp, color: 'text-gold-dark bg-gold/10' },
    { label: 'Sertifikat',        value: `${profile?.sertifikat ?? 0}`,  icon: Award,       color: 'text-green-600 bg-green-50' },
  ]

  const sideMenu = [
    { key: 'beranda',    label: 'Beranda',      icon: User },
    { key: 'kegiatan',  label: 'Kegiatan Saya', icon: Calendar },
    { key: 'sertifikat',label: 'Sertifikat',    icon: Award },
    { key: 'beasiswa',  label: 'Info Beasiswa', icon: BookOpen },
    { key: 'notif',     label: 'Notifikasi',    icon: Bell },
  ]

  return (
    <div className="min-h-screen bg-surface">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex gap-6">
          {/* Sidebar */}
          <aside className="hidden md:flex flex-col w-56 shrink-0">
            <div className="card p-5 mb-4 text-center">
              <div className="w-16 h-16 bg-navy rounded-full flex items-center justify-center mx-auto mb-3 text-white text-xl font-bold">
                {getInitials(profile?.nama || 'U')}
              </div>
              <p className="font-bold text-navy text-sm">{profile?.nama || 'Anggota'}</p>
              <p className="text-muted text-xs mt-0.5">{profile?.nim || '—'}</p>
              <span className="badge badge-blue mt-2">{profile?.role || 'anggota'}</span>
            </div>
            <nav className="card py-2">
              {sideMenu.map(m => (
                <button key={m.key} onClick={() => setActiveTab(m.key)}
                  className={`w-full flex items-center gap-3 px-4 py-3 text-sm transition-colors text-left ${
                    activeTab === m.key ? 'text-navy font-semibold bg-gold/10 border-r-2 border-gold' : 'text-muted hover:text-navy hover:bg-surface'
                  }`}>
                  <m.icon size={15} /> {m.label}
                </button>
              ))}
              <button onClick={handleLogout}
                className="w-full flex items-center gap-3 px-4 py-3 text-sm text-red-500 hover:bg-red-50 text-left">
                <LogOut size={15} /> Keluar
              </button>
            </nav>
          </aside>

          {/* Main */}
          <main className="flex-1 min-w-0">
            {activeTab === 'beranda' && (
              <div className="space-y-6 fade-up">
                {/* Greeting */}
                <div className="card p-6 bg-gradient-to-r from-navy to-navy-light text-white">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-white/60 text-sm mb-1">Selamat datang kembali,</p>
                      <h1 className="text-2xl font-extrabold">
                        {profile?.nama?.split(' ')[0] || 'Anggota'} 👋
                      </h1>
                      <p className="text-white/70 text-sm mt-1">
                        {[profile?.angkatan && `Angkatan ${profile.angkatan}`, profile?.prodi, profile?.jabatan]
                          .filter(Boolean).join(' · ') || 'Anggota FKM KIP Unida'}
                      </p>
                    </div>
                    <button onClick={handleLogout}
                      className="text-white/60 hover:text-white flex items-center gap-1 text-xs">
                      <LogOut size={13} /> Keluar
                    </button>
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4">
                  {stats.map(s => (
                    <div key={s.label} className="card p-5 text-center">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-3 ${s.color}`}>
                        <s.icon size={18} />
                      </div>
                      <div className="text-2xl font-extrabold text-navy">{s.value}</div>
                      <div className="text-muted text-xs mt-0.5">{s.label}</div>
                    </div>
                  ))}
                </div>

                {/* Quick Info */}
                <div className="card p-6">
                  <h3 className="font-bold text-navy mb-4 flex items-center gap-2">
                    <User size={16} className="text-gold" /> Profil Saya
                  </h3>
                  <div className="grid grid-cols-2 gap-y-4 text-sm">
                    {[
                      ['Nama Lengkap', profile?.nama],
                      ['NIM',          profile?.nim],
                      ['Program Studi',profile?.prodi],
                      ['Angkatan',     profile?.angkatan],
                      ['No. HP',       profile?.hp],
                      ['Email',        user.email],
                      ['Status',       profile?.status],
                      ['Role',         profile?.role],
                    ].map(([k, v]) => (
                      <div key={k}>
                        <p className="text-muted text-xs mb-0.5">{k}</p>
                        <p className="font-medium text-navy">{v || '—'}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Notice */}
                <div className="card p-5 border-l-4 border-gold bg-gold/5">
                  <p className="text-sm font-semibold text-navy mb-1">📌 Informasi</p>
                  <p className="text-muted text-sm">
                    Fitur kegiatan, sertifikat, dan notifikasi akan segera tersedia. 
                    Pantau terus update dari pengurus FKM KIP!
                  </p>
                </div>
              </div>
            )}

            {activeTab !== 'beranda' && (
              <div className="card p-12 text-center fade-up">
                <div className="text-5xl mb-4">🚧</div>
                <h3 className="font-bold text-navy text-lg mb-2">Segera Hadir</h3>
                <p className="text-muted text-sm">Fitur ini sedang dalam pengembangan oleh tim FKM KIP.</p>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  )
}
