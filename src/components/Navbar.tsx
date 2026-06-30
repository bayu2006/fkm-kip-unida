import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { Menu, X, Users, ChevronDown, LogOut, LayoutDashboard } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { getInitials } from '@/lib/utils'

const NAV = [
  { label: 'Beranda',      to: '/' },
  { label: 'Tentang',      to: '/tentang' },
  { label: 'Kepengurusan', to: '/kepengurusan' },
  { label: 'Kegiatan',     to: '/kegiatan' },
  { label: 'Berita',       to: '/berita' },
  { label: 'Galeri',       to: '/galeri' },
  { label: 'Aspirasi',     to: '/aspirasi' },
  { label: 'Kontak',       to: '/kontak' },
]

export default function Navbar({ onLoginClick }: { onLoginClick: () => void }) {
  const [open, setOpen] = useState(false)
  const [dropOpen, setDropOpen] = useState(false)
  const { user, profile, signOut } = useAuth()
  const navigate = useNavigate()
  const loc = useLocation()

  const handleLogout = async () => {
    await signOut(); setDropOpen(false); navigate('/')
  }
  const toDash = () => {
    setDropOpen(false)
    if (profile?.role === 'pengurus' || profile?.role === 'admin') navigate('/dashboard-pengurus')
    else navigate('/dashboard')
  }

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 flex items-center h-16 gap-6">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 shrink-0">
          <div className="w-9 h-9 bg-navy rounded-xl flex items-center justify-center">
            <span className="text-gold font-bold text-sm">FK</span>
          </div>
          <div className="hidden sm:block">
            <div className="font-bold text-navy text-sm leading-tight">FKM KIP</div>
            <div className="text-muted text-[10px] leading-tight">Unida Bogor</div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-1 flex-1">
          {NAV.map(n => (
            <Link key={n.to} to={n.to}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                loc.pathname === n.to
                  ? 'text-navy bg-navy/8 font-semibold'
                  : 'text-muted hover:text-navy hover:bg-gray-50'
              }`}>
              {n.label}
            </Link>
          ))}
        </div>

        {/* Auth Button */}
        <div className="hidden lg:block ml-auto relative">
          {user ? (
            <>
              <button onClick={() => setDropOpen(v => !v)}
                className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-xl border border-gray-200 hover:border-gold/60 hover:bg-gold/5 transition-all">
                <div className="w-7 h-7 bg-navy rounded-full flex items-center justify-center text-white text-xs font-bold">
                  {getInitials(profile?.nama || user.email || 'U')}
                </div>
                <span className="text-sm font-medium text-navy max-w-[110px] truncate">
                  {profile?.nama?.split(' ')[0] || 'Anggota'}
                </span>
                <ChevronDown size={14} className={`text-muted transition-transform ${dropOpen ? 'rotate-180' : ''}`} />
              </button>
              {dropOpen && (
                <div className="absolute right-0 top-full mt-2 w-52 bg-white rounded-2xl shadow-card-hover border border-gray-100 py-2 z-50">
                  <div className="px-4 py-2 border-b border-gray-50 mb-1">
                    <p className="font-semibold text-navy text-sm">{profile?.nama || 'Anggota'}</p>
                    <p className="text-muted text-xs">{profile?.nim || user.email}</p>
                  </div>
                  <button onClick={toDash} className="w-full text-left px-4 py-2 text-sm text-navy hover:bg-surface flex items-center gap-2">
                    <LayoutDashboard size={14} /> Dashboard
                  </button>
                  <button onClick={handleLogout} className="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-red-50 flex items-center gap-2">
                    <LogOut size={14} /> Keluar
                  </button>
                </div>
              )}
            </>
          ) : (
            <button onClick={onLoginClick}
              className="flex items-center gap-2 bg-navy text-white pl-3 pr-4 py-2 rounded-xl text-sm font-semibold hover:bg-navy-light transition-colors">
              <Users size={15} /> Masuk / Daftar
            </button>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button onClick={() => setOpen(v => !v)} className="lg:hidden ml-auto p-2 text-navy">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="lg:hidden bg-white border-t border-gray-100 px-4 py-4 space-y-1">
          {NAV.map(n => (
            <Link key={n.to} to={n.to} onClick={() => setOpen(false)}
              className={`block px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                loc.pathname === n.to ? 'bg-navy text-white' : 'text-navy hover:bg-surface'
              }`}>
              {n.label}
            </Link>
          ))}
          <div className="pt-3 border-t border-gray-100">
            {user ? (
              <div className="space-y-1">
                <button onClick={() => { toDash(); setOpen(false) }}
                  className="w-full text-left flex items-center gap-2 px-3 py-2.5 text-sm text-navy hover:bg-surface rounded-xl">
                  <LayoutDashboard size={14} /> Dashboard
                </button>
                <button onClick={handleLogout}
                  className="w-full text-left flex items-center gap-2 px-3 py-2.5 text-sm text-red-500 hover:bg-red-50 rounded-xl">
                  <LogOut size={14} /> Keluar
                </button>
              </div>
            ) : (
              <button onClick={() => { onLoginClick(); setOpen(false) }}
                className="w-full btn-primary justify-center">
                <Users size={15} /> Masuk / Daftar
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}
