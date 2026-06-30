import { Link } from 'react-router-dom'
import { Instagram, Mail, MessageCircle } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-navy text-white mt-20">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <div className="flex items-center gap-2.5 mb-4">
            <div className="w-9 h-9 bg-gold rounded-xl flex items-center justify-center">
              <span className="text-navy font-bold text-sm">FK</span>
            </div>
            <div>
              <div className="font-bold text-sm">FKM KIP Unida</div>
              <div className="text-white/50 text-xs">Universitas Djuanda Bogor</div>
            </div>
          </div>
          <p className="text-white/60 text-sm leading-relaxed">
            Forum komunikasi dan koordinasi mahasiswa penerima beasiswa KIP Kuliah di Universitas Djuanda Bogor.
          </p>
        </div>
        <div>
          <h4 className="font-semibold text-gold mb-4 text-sm">Navigasi</h4>
          <ul className="space-y-2 text-sm text-white/70">
            {[['Beranda','/'],['Tentang','/tentang'],['Kepengurusan','/kepengurusan'],
              ['Kegiatan','/kegiatan'],['Berita','/berita'],['Kontak','/kontak']].map(([l,t]) => (
              <li key={t}><Link to={t} className="hover:text-gold transition-colors">{l}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-gold mb-4 text-sm">Hubungi Kami</h4>
          <div className="space-y-3 text-sm text-white/70">
            <a href="mailto:fkmkip@unida.ac.id" className="flex items-center gap-2 hover:text-gold transition-colors">
              <Mail size={15} /> fkmkip@unida.ac.id
            </a>
            <a href="https://instagram.com/fkmkip.unida" target="_blank" rel="noreferrer"
              className="flex items-center gap-2 hover:text-gold transition-colors">
              <Instagram size={15} /> @fkmkip.unida
            </a>
            <a href="https://wa.me/6281234567890" target="_blank" rel="noreferrer"
              className="flex items-center gap-2 hover:text-gold transition-colors">
              <MessageCircle size={15} /> WhatsApp Admin
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-white/40 text-xs">
        © {new Date().getFullYear()} FKM KIP Universitas Djuanda Bogor. All rights reserved.
      </div>
    </footer>
  )
}
