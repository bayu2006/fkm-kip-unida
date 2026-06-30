import { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import { User, Session } from '@supabase/supabase-js'
import { supabase } from '@/lib/supabase'
import { UserProfile } from '@/types'

interface AuthCtx {
  user:    User | null
  profile: UserProfile | null
  session: Session | null
  loading: boolean
  signIn:  (email: string, pass: string) => Promise<{ error: string | null }>
  signUp:  (data: SignUpData) => Promise<{ error: string | null }>
  signOut: () => Promise<void>
  refreshProfile: () => Promise<void>
}

interface SignUpData {
  email: string; password: string; nama: string; nim: string
  angkatan: string; prodi: string; hp: string
}

const AuthContext = createContext<AuthCtx | null>(null)

const errMap: Record<string, string> = {
  'invalid_credentials':         'Email atau password salah.',
  'user_already_exists':         'Email sudah digunakan.',
  'weak_password':               'Password minimal 6 karakter.',
  'email_not_confirmed':         'Periksa email kamu untuk konfirmasi.',
  'over_email_send_rate_limit':  'Terlalu banyak percobaan. Tunggu sebentar.',
}
const parseErr = (msg: string) => errMap[msg] || msg || 'Terjadi kesalahan.'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user,    setUser]    = useState<User | null>(null)
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [session, setSession] = useState<Session | null>(null)
  const [loading, setLoading] = useState(true)

  const fetchProfile = async (uid: string) => {
    const { data } = await supabase.from('users').select('*').eq('uid', uid).single()
    if (data) setProfile(data as UserProfile)
  }

  const refreshProfile = async () => {
    if (user) await fetchProfile(user.id)
  }

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session); setUser(session?.user ?? null)
      if (session?.user) fetchProfile(session.user.id)
      setLoading(false)
    })
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_ev, session) => {
      setSession(session); setUser(session?.user ?? null)
      if (session?.user) fetchProfile(session.user.id)
      else setProfile(null)
    })
    return () => subscription.unsubscribe()
  }, [])

  const signIn = async (email: string, pass: string) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password: pass })
    return { error: error ? parseErr(error.message) : null }
  }

  const signUp = async ({ email, password, nama, nim, angkatan, prodi, hp }: SignUpData) => {
    const { data, error } = await supabase.auth.signUp({ email, password })
    if (error) return { error: parseErr(error.message) }
    if (data.user) {
      await supabase.from('users').insert({
        uid: data.user.id, email, nama, nim, angkatan, prodi, hp,
        role: 'anggota', status: 'aktif',
        kehadiran: 0, progresBeasiswa: 0, sertifikat: 0,
        created_at: new Date().toISOString()
      })
      await supabase.from('stats').upsert(
        { id: 'global', total_anggota: 1 },
        { onConflict: 'id', ignoreDuplicates: false }
      )
    }
    return { error: null }
  }

  const signOut = async () => {
    await supabase.auth.signOut()
    setProfile(null)
  }

  return (
    <AuthContext.Provider value={{ user, profile, session, loading, signIn, signUp, signOut, refreshProfile }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
