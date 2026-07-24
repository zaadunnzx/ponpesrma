import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Users, Trophy, ChevronRight, Menu, X, Home as HomeIcon, Book, Monitor, Heart, CheckCircle2, ScrollText, PenTool } from 'lucide-react';
import '../index.css';
import brandLogo from '../assets/brand-logo.png';
import pondokImg from '../assets/pondok.jpg';

function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Navigation */}
      <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="container">
          <div className="nav-brand">
            <img src={brandLogo} alt="Logo Ponpes RMA Sedan" className="navbar-logo" />
          </div>
          
          <div className="nav-links">
            <a href="#beranda">Beranda</a>
            <a href="#profil">Profil</a>
            <a href="#program">Program</a>
            <a href="#fasilitas">Fasilitas</a>
            <Link to="/pendaftaran">PPDB</Link>
            <Link to="/pendaftaran" className="btn btn-primary" style={{ textDecoration: 'none' }}>Daftar</Link>
          </div>

          <button 
            className="mobile-menu-btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="beranda" className="hero">
        <div className="container">
          <div className="hero-content animate-fade-up">
            <div className="hero-badge">Pendaftaran Santri Baru Dibuka</div>
            <h1>
              Membentuk Generasi <br />
              <span>Berakhlak & Mandiri</span>
            </h1>
            <p>
              Pondok Pesantren RMA Sedan adalah lembaga pendidikan salafiyah murni 
              yang fokus pada pengkajian literatur klasik (Kitab Kuning) untuk mencetak kader ulama yang tangguh dan berakhlakul karimah.
            </p>
            <div className="hero-buttons">
              <Link to="/pendaftaran" className="btn btn-primary" style={{ textDecoration: 'none' }}>
                Daftar Sekarang <ChevronRight size={18} />
              </Link>
            </div>
          </div>
          <div className="hero-image-wrapper animate-fade-up delay-200">
            {/* Menggunakan foto asli pesantren yang diupload user */}
            <img 
              src={pondokImg} 
              alt="Asrama Pondok Pesantren RMA Sedan" 
              className="hero-side-image" 
            />
          </div>
        </div>
      </section>

      {/* Profil Section */}
      <section id="profil" className="profil-section">
        <div className="container">
          <div className="profil-grid">
            <div className="animate-fade-up">
              <img 
                src="https://images.unsplash.com/photo-1577894564560-b6f722fffd86?q=80&w=800&auto=format&fit=crop" 
                alt="Kegiatan Santri" 
                className="profil-image"
              />
            </div>
            <div className="animate-fade-up delay-100">
              <h2 className="section-title">Sejarah & Visi Misi</h2>
              <p style={{ color: 'var(--slate-600)', marginBottom: '16px', fontSize: '1.1rem' }}>
                Didirikan dengan niat luhur untuk mencetak generasi Rabbani, Ponpes RMA Sedan telah menjadi kawah candradimuka bagi ribuan santri dari berbagai daerah.
              </p>
              <p style={{ color: 'var(--slate-600)', marginBottom: '24px' }}>
                Kami istiqomah mempertahankan kemurnian pendidikan salaf melalui metode sorogan, bandongan, dan musyawarah. Lulusan kami dipersiapkan menjadi mutafaqqih fiddin yang teguh memegang tradisi keilmuan ulama salafus shalih.
              </p>
              <button className="btn btn-outline">Baca Selengkapnya</button>
            </div>
          </div>
        </div>
      </section>

      {/* Statistik Section */}
      <section style={{ padding: '60px 0', backgroundColor: 'var(--slate-100)' }}>
        <div className="container">
          <div className="grid-4">
            <div className="stat-box animate-fade-up">
              <div className="stat-number">15+</div>
              <div className="stat-label">Tahun Berdiri</div>
            </div>
            <div className="stat-box animate-fade-up delay-100">
              <div className="stat-number">850+</div>
              <div className="stat-label">Santri Aktif</div>
            </div>
            <div className="stat-box animate-fade-up delay-200">
              <div className="stat-number">45</div>
              <div className="stat-label">Ustaz & Pengajar</div>
            </div>
            <div className="stat-box animate-fade-up delay-300">
              <div className="stat-number">120+</div>
              <div className="stat-label">Prestasi Nasional</div>
            </div>
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section id="program" className="glass">
        <div className="container">
          <h2 className="section-title animate-fade-up">Program Unggulan</h2>
          <p className="section-subtitle animate-fade-up delay-100">
            Kurikulum salafiyah murni yang dirancang khusus untuk mencetak santri yang mendalam ilmu agamanya (Tafaqquh Fiddin) dan kuat tauhidnya.
          </p>

          <div className="grid-3">
            <div className="program-card glass animate-fade-up delay-100">
              <div className="program-icon">
                <BookOpen size={32} />
              </div>
              <h3>Kajian Kitab Kuning</h3>
              <p>Mendalami turats Islam dengan metode sorogan dan bandongan klasik langsung di bawah bimbingan para Kiai.</p>
            </div>
            
            <div className="program-card glass animate-fade-up delay-200">
              <div className="program-icon">
                <Users size={32} />
              </div>
              <h3>Tahfidzul Qur'an</h3>
              <p>Program menghafal Al-Qur'an dengan target mutqin dan berakhlak Qur'ani, dibina oleh para asatidz bersanad.</p>
            </div>

            <div className="program-card glass animate-fade-up delay-300">
              <div className="program-icon">
                <ScrollText size={32} />
              </div>
              <h3>Bahtsul Masail</h3>
              <p>Forum diskusi ilmiah dan pendalaman kajian fiqih kontemporer berbasis kitab kuning untuk melatih ketajaman intelektual santri.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Fasilitas Section */}
      <section id="fasilitas" style={{ backgroundColor: 'var(--white)' }}>
        <div className="container">
          <h2 className="section-title animate-fade-up">Fasilitas Pesantren</h2>
          <p className="section-subtitle animate-fade-up delay-100">
            Mendukung penuh kenyamanan ibadah dan belajar para santri dengan fasilitas yang modern dan asri.
          </p>
          <div className="grid-4">
            <div style={{ textAlign: 'center' }} className="animate-fade-up delay-100">
              <div className="program-icon" style={{ margin: '0 auto 16px', background: 'var(--slate-100)', color: 'var(--emerald-600)' }}>
                <HomeIcon size={32} />
              </div>
              <h4 style={{ fontSize: '1.2rem', marginBottom: '8px' }}>Asrama Nyaman</h4>
              <p style={{ color: 'var(--slate-600)', fontSize: '0.9rem' }}>Dilengkapi sirkulasi udara baik dan ranjang susun.</p>
            </div>
            <div style={{ textAlign: 'center' }} className="animate-fade-up delay-200">
              <div className="program-icon" style={{ margin: '0 auto 16px', background: 'var(--slate-100)', color: 'var(--emerald-600)' }}>
                <Book size={32} />
              </div>
              <h4 style={{ fontSize: '1.2rem', marginBottom: '8px' }}>Perpustakaan</h4>
              <p style={{ color: 'var(--slate-600)', fontSize: '0.9rem' }}>Ribuan literatur kitab kuning dan buku umum.</p>
            </div>
            <div style={{ textAlign: 'center' }} className="animate-fade-up delay-300">
              <div className="program-icon" style={{ margin: '0 auto 16px', background: 'var(--slate-100)', color: 'var(--emerald-600)' }}>
                <PenTool size={32} />
              </div>
              <h4 style={{ fontSize: '1.2rem', marginBottom: '8px' }}>Aula Majelis</h4>
              <p style={{ color: 'var(--slate-600)', fontSize: '0.9rem' }}>Ruang luas dan nyaman untuk kegiatan pengajian akbar dan Bahtsul Masail.</p>
            </div>
            <div style={{ textAlign: 'center' }} className="animate-fade-up delay-400">
              <div className="program-icon" style={{ margin: '0 auto 16px', background: 'var(--slate-100)', color: 'var(--emerald-600)' }}>
                <Heart size={32} />
              </div>
              <h4 style={{ fontSize: '1.2rem', marginBottom: '8px' }}>Klinik Santri</h4>
              <p style={{ color: 'var(--slate-600)', fontSize: '0.9rem' }}>Fasilitas kesehatan 24 jam dengan dokter jaga.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline PPDB Section */}
      <section id="ppdb" style={{ backgroundColor: 'var(--slate-100)' }}>
        <div className="container">
          <h2 className="section-title animate-fade-up">Alur Pendaftaran (PPDB)</h2>
          <p className="section-subtitle animate-fade-up delay-100">
            Bergabunglah menjadi bagian dari keluarga besar RMA Sedan melalui proses yang mudah dan transparan.
          </p>

          <div className="timeline">
            <div className="timeline-item animate-fade-up delay-100">
              <div className="timeline-dot">1</div>
              <div className="timeline-content">
                <h4>Pendaftaran Online</h4>
                <p>Mengisi formulir pendaftaran melalui website dan mengunggah berkas-berkas persyaratan dasar (KK, Akte, Ijazah).</p>
              </div>
            </div>
            <div className="timeline-item animate-fade-up delay-200">
              <div className="timeline-dot">2</div>
              <div className="timeline-content">
                <h4>Ujian Seleksi</h4>
                <p>Mengikuti tes membaca Al-Qur'an dasar, tes tertulis pengetahuan agama, dan wawancara calon santri beserta wali.</p>
              </div>
            </div>
            <div className="timeline-item animate-fade-up delay-300">
              <div className="timeline-dot">3</div>
              <div className="timeline-content">
                <h4>Pengumuman Kelulusan</h4>
                <p>Hasil tes akan diumumkan melalui website resmi dan WhatsApp ke nomor orang tua/wali santri.</p>
              </div>
            </div>
            <div className="timeline-item animate-fade-up delay-400">
              <div className="timeline-dot"><CheckCircle2 size={24} /></div>
              <div className="timeline-content">
                <h4>Daftar Ulang & Mondok</h4>
                <p>Menyelesaikan administrasi keuangan dan penyerahan santri secara fisik ke pengasuh pondok (Sowan Kiai).</p>
                <Link to="/pendaftaran" className="btn btn-primary" style={{ marginTop: '16px', textDecoration: 'none', display: 'inline-block' }}>Mulai Pendaftaran Sekarang</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lokasi & Kontak Section */}
      <section id="kontak" style={{ backgroundColor: 'var(--white)', padding: '80px 0' }}>
        <div className="container">
          <div className="kontak-grid">
            {/* Kolom Kiri: Peta Google Maps */}
            <div className="animate-fade-up">
              <h2 className="section-title">Lokasi Pesantren</h2>
              <p style={{ color: 'var(--slate-600)', marginBottom: '24px' }}>
                Kunjungi asrama kami untuk melihat langsung kegiatan santri dan fasilitas yang ada.
              </p>
              <div style={{ width: '100%', height: '400px', borderRadius: '24px', overflow: 'hidden', boxShadow: '0 10px 30px rgba(0,0,0,0.08)' }}>
                {/* Iframe Maps - Nanti URL src bisa diganti dengan link maps RMA Sedan yang presisi */}
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15849.208882582736!2d111.55836481682855!3d-6.732959882207399!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e771a3cc7706d85%3A0x67db914757ea6107!2sSedan%2C%20Rembang%20Regency%2C%20Central%20Java!5e0!3m2!1sen!2sid!4v1714578120464!5m2!1sen!2sid" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen="" 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>

            {/* Kolom Kanan: Detail Kontak */}
            <div className="animate-fade-up delay-200" style={{ padding: '40px', backgroundColor: 'var(--slate-100)', borderRadius: '24px' }}>
              <h3 style={{ fontSize: '1.8rem', marginBottom: '32px' }}>Hubungi Kami</h3>
              
              <div style={{ display: 'flex', gap: '16px', marginBottom: '24px' }}>
                <div style={{ color: 'var(--emerald-600)' }}><HomeIcon size={24} /></div>
                <div>
                  <h4 style={{ marginBottom: '4px' }}>Alamat Utama</h4>
                  <p style={{ color: 'var(--slate-600)' }}>Jl. Raya Sedan, Kec. Sedan, Kab. Rembang, Jawa Tengah</p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '16px', marginBottom: '24px' }}>
                <div style={{ color: 'var(--emerald-600)' }}><Users size={24} /></div>
                <div>
                  <h4 style={{ marginBottom: '4px' }}>Telepon / WhatsApp</h4>
                  <p style={{ color: 'var(--slate-600)' }}>+62 812-3456-7890 (Admin PPDB)</p>
                </div>
              </div>

              <button className="btn btn-primary" style={{ width: '100%', marginTop: '16px' }}>
                Chat via WhatsApp
              </button>
            </div>
          </div>
        </div>
      </section>
      
      {/* Footer minimalis */}
      <footer style={{ background: 'var(--slate-900)', color: 'white', padding: '60px 0 20px', textAlign: 'center' }}>
        <div className="container">
          <h3 style={{ color: 'var(--gold-400)', marginBottom: '16px' }}>Ponpes RMA Sedan</h3>
          <p style={{ color: 'var(--slate-600)', marginBottom: '40px' }}>Mencetak Generasi Rabbani yang Tangguh.</p>
          <div style={{ borderTop: '1px solid var(--slate-800)', paddingTop: '20px', color: 'var(--slate-600)', fontSize: '0.875rem' }}>
            &copy; 2026 Ponpes RMA Sedan. Crafted by Zadun Nafiq.
          </div>
        </div>
      </footer>
    </>
  );
}

export default Home;
