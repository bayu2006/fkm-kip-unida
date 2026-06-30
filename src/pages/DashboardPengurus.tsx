import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { LogOut, Users, CheckCircle, XCircle, Clock, RefreshCw } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import { useAuth } from '@/context/AuthContext'
import { Pendaftaran } from '@/types'
import { formatDate } from '@/lib/utils'

export default function DashboardPengurus() {
  const { profile, signOut } = useAuth()
  const navigate = useNavigate()
  const [pendaftaran, setPendaftaran] = useState<Pendaftaran[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<'semua' | 'menunggu' | 'disetujui' | 'ditolak'>('semua')

  const load = async () => {
    setLoading(true)
    const { data } = await supabase.from('pendaftaran').select('*').order('created_at', { ascending: false })
    if (data) setPendaftaran(data)
    setLoading(false)
  }

  useEffect(() => { load() }, [])

  const handleStatus = async (id: string, status: 'disetujui' | 'ditolak') => {
    await supabase.from('pendaftaran').update({ status }).eq('id', id)
    await load()
  }

  const filtered = pendaftaran.filter(p => filter === 'semua' || p.status === filter)
  const counts = {
    semua:     pendaftaran.length,
    menunggu:  pendaftaran.filter(p => p.status === 'menunggu').length,
    disetujui: pendaftaran.filter(p => p.status === 'disetujui').length,
    ditolak:   pendaftaran.filter(p => p.status === 'ditolak').length,
  }

  const badgeClass = (s: string) => ({
    menunggu:  'badge-gold',
    disetujui: 'badge-green',
    ditolak:   'badge-red',
  }[s] || 'badge-gray')

  return (
    <div className="min-h-screen bg-surface">
      <div className="bg-navy text-white px-6 py-4 flex items-center justify-between">
        <div>
          <p className="text-white/60 text-xs">Dashboard Pengurus</p>
          <h1 className="font-bold">FKM KIP Unida — Admin Panel</h1>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-white/70 text-sm">{profile?.nama}</span>
          <button onClick={() => { signOut(); navigate('/') }}
            className="flex items-center gap-1.5 text-white/60 hover:text-white text-sm">
            <LogOut size={14} /> Keluar
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
        {/* Stats row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Total', value: counts.semua,     icon: Users,        color: 'text-navy bg-navy/10' },
            { label: 'Menunggu',  value: counts.menunggu, icon: Clock,        color: 'text-yellow-700 bg-yellow-50' },
            { label: 'Disetujui', value: counts.disetujui,icon: CheckCircle,  color: 'text-green-700 bg-green-50' },
            { label: 'Ditolak',   value: counts.ditolak,  icon: XCircle,      color: 'text-red-600 bg-red-50' },
          ].map(s => (
            <div key={s.label} className="card p-5 flex items-center gap-4">
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${s.color}`}>
                <s.icon size={20} />
              </div>
              <div>
                <div className="text-2xl font-extrabold text-navy">{s.value}</div>
                <div className="text-muted text-xs">{s.label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Table */}
        <div className="card overflow-hidden">
          <div className="p-5 border-b border-gray-100 flex items-center justify-between flex-wrap gap-3">
            <h2 className="font-bold text-navy">Data Pendaftaran Anggota</h2>
            <div className="flex items-center gap-2">
              {/* Filter tabs */}
              {(['semua','menunggu','disetujui','ditolak'] as const).map(f => (
                <button key={f} onClick={() => setFilter(f)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors capitalize ${
                    filter === f ? 'bg-navy text-white' : 'bg-surface text-muted hover:text-navy'
                  }`}>
                  {f} {f !== 'semua' && <span className="ml-1 opacity-70">({counts[f]})</span>}
                </button>
              ))}
              <button onClick={load} className="p-1.5 text-muted hover:text-navy">
                <RefreshCw size={15} className={loading ? 'animate-spin' : ''} />
              </button>
            </div>
          </div>

          {loading ? (
            <div className="p-12 text-center text-muted text-sm">Memuat data…</div>
          ) : filtered.length === 0 ? (
            <div className="p-12 text-center text-muted text-sm">Tidak ada data pendaftaran.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-surface">
                  <tr>
                    {['Nama','NIM','Prodi','Angkatan','Email','Tanggal Daftar','Status','Aksi'].map(h => (
                      <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-muted uppercase tracking-wide whitespace-nowrap">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {filtered.map(p => (
                    <tr key={p.id} className="hover:bg-surface/50 transition-colors">
                      <td className="px-4 py-3 font-medium text-navy whitespace-nowrap">{p.nama}</td>
                      <td className="px-4 py-3 text-muted">{p.nim}</td>
                      <td className="px-4 py-3 text-muted whitespace-nowrap">{p.prodi}</td>
                      <td className="px-4 py-3 text-muted">{p.angkatan}</td>
                      <td className="px-4 py-3 text-muted">{p.email}</td>
                      <td className="px-4 py-3 text-muted whitespace-nowrap">
                        {p.created_at ? formatDate(p.created_at, { day:'numeric', month:'short', year:'numeric' }) : '—'}
                      </td>
                      <td className="px-4 py-3">
                        <span className={`badge ${badgeClass(p.status)} capitalize`}>{p.status}</span>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        {p.status === 'menunggu' ? (
                          <div className="flex gap-1.5">
                            <button onClick={() => handleStatus(p.id, 'disetujui')}
                              className="px-2.5 py-1 bg-green-100 text-green-700 rounded-lg text-xs font-semibold hover:bg-green-200 transition-colors">
                              ✓ Setujui
                            </button>
                            <button onClick={() => handleStatus(p.id, 'ditolak')}
                              className="px-2.5 py-1 bg-red-100 text-red-600 rounded-lg text-xs font-semibold hover:bg-red-200 transition-colors">
                              ✕ Tolak
                            </button>
                          </div>
                        ) : (
                          <span className="text-muted text-xs">—</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
