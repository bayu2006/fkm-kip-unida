import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AuthProvider } from '@/context/AuthContext'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import AuthModal from '@/components/AuthModal'
import ProtectedRoute from '@/components/ProtectedRoute'

import Home from '@/pages/Home'
import Dashboard from '@/pages/Dashboard'
import DashboardPengurus from '@/pages/DashboardPengurus'
import { About, Kepengurusan, KegiatanPage, BeritaPage, GaleriPage, AspirasiPage, KontakPage } from '@/pages/Pages'
import { KegiatanDetail, BeritaDetail } from '@/pages/Detail'

function Layout({ children, onLoginClick }: { children: React.ReactNode; onLoginClick: () => void }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar onLoginClick={onLoginClick} />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  )
}

export default function App() {
  const [authOpen, setAuthOpen] = useState(false)
  const openAuth = () => setAuthOpen(true)

  return (
    <AuthProvider>
      <BrowserRouter>
        <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} />
        <Routes>
          <Route path="/" element={<Layout onLoginClick={openAuth}><Home onLoginClick={openAuth} /></Layout>} />
          <Route path="/tentang" element={<Layout onLoginClick={openAuth}><About /></Layout>} />
          <Route path="/kepengurusan" element={<Layout onLoginClick={openAuth}><Kepengurusan /></Layout>} />
          <Route path="/kegiatan" element={<Layout onLoginClick={openAuth}><KegiatanPage /></Layout>} />
          <Route path="/kegiatan/:id" element={<Layout onLoginClick={openAuth}><KegiatanDetail /></Layout>} />
          <Route path="/berita" element={<Layout onLoginClick={openAuth}><BeritaPage /></Layout>} />
          <Route path="/berita/:id" element={<Layout onLoginClick={openAuth}><BeritaDetail /></Layout>} />
          <Route path="/galeri" element={<Layout onLoginClick={openAuth}><GaleriPage /></Layout>} />
          <Route path="/aspirasi" element={<Layout onLoginClick={openAuth}><AspirasiPage /></Layout>} />
          <Route path="/kontak" element={<Layout onLoginClick={openAuth}><KontakPage /></Layout>} />

          <Route path="/dashboard" element={
            <ProtectedRoute><Dashboard /></ProtectedRoute>
          } />
          <Route path="/dashboard-pengurus" element={
            <ProtectedRoute requiredRole="pengurus"><DashboardPengurus /></ProtectedRoute>
          } />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}
