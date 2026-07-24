import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Send } from 'lucide-react';
import '../index.css';

function Registration() {
  const [formData, setFormData] = useState({
    nama: '',
    tempatLahir: '',
    tanggalLahir: '',
    nik: '',
    sekolah: '',
    kelas: '',
    alamat: '',
    namaOrtu: '',
    waOrtu: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = `Assalamu'alaikum, saya bermaksud mendaftarkan santri baru di Ponpes RMA Sedan. Berikut adalah data pendaftaran:

*DATA CALON SANTRI*
Nama Lengkap: ${formData.nama}
Tempat, Tanggal Lahir: ${formData.tempatLahir}, ${formData.tanggalLahir}
NIK: ${formData.nik}
Asal Sekolah: ${formData.sekolah}
Kelas: ${formData.kelas}
Alamat Asal: ${formData.alamat}

*DATA ORANG TUA / WALI*
Nama Orang Tua/Wali: ${formData.namaOrtu}
No Telp/WA Ortu: ${formData.waOrtu}

Terima kasih.`;
    
    const url = `https://wa.me/6285225373114?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <div style={{ backgroundColor: 'var(--slate-100)', minHeight: '100vh', padding: '40px 24px' }}>
      <div className="container" style={{ maxWidth: '800px', margin: '0 auto' }}>
        <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--emerald-600)', textDecoration: 'none', marginBottom: '24px', fontWeight: '500' }}>
          <ArrowLeft size={20} /> Kembali ke Beranda
        </Link>
        
        <div style={{ backgroundColor: 'white', borderRadius: '24px', padding: '40px', boxShadow: '0 10px 30px rgba(0,0,0,0.05)' }}>
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <h1 style={{ fontSize: '2rem', marginBottom: '16px' }}>Pendaftaran Ponpes RMA Sedan</h1>
            <p style={{ color: 'var(--slate-600)', marginBottom: '8px' }}>Kontak WA : +62 852-2537-3114</p>
            <p style={{ color: 'var(--slate-600)' }}>Alamat : Jl. Sidorejo, Kec. Sedan, Kabupaten Rembang, Jawa Tengah 59264</p>
            <hr style={{ margin: '24px 0', border: 'none', borderTop: '1px solid var(--slate-200)' }} />
            <p style={{ color: 'var(--slate-500)', fontSize: '0.875rem', textAlign: 'left' }}>* Menunjukkan pertanyaan yang wajib diisi</p>
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>Nama Lengkap *</label>
              <input type="text" name="nama" required value={formData.nama} onChange={handleChange} style={{ width: '100%', padding: '12px 16px', borderRadius: '8px', border: '1px solid var(--slate-300)', fontSize: '1rem' }} />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>Tempat Lahir *</label>
                <input type="text" name="tempatLahir" required value={formData.tempatLahir} onChange={handleChange} style={{ width: '100%', padding: '12px 16px', borderRadius: '8px', border: '1px solid var(--slate-300)', fontSize: '1rem' }} />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>Tanggal Lahir *</label>
                <input type="date" name="tanggalLahir" required value={formData.tanggalLahir} onChange={handleChange} style={{ width: '100%', padding: '12px 16px', borderRadius: '8px', border: '1px solid var(--slate-300)', fontSize: '1rem' }} />
              </div>
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>Nomor Induk Kependudukan (NIK) *</label>
              <input type="number" name="nik" required value={formData.nik} onChange={handleChange} style={{ width: '100%', padding: '12px 16px', borderRadius: '8px', border: '1px solid var(--slate-300)', fontSize: '1rem' }} />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>Asal Sekolah *</label>
                <input type="text" name="sekolah" required value={formData.sekolah} onChange={handleChange} style={{ width: '100%', padding: '12px 16px', borderRadius: '8px', border: '1px solid var(--slate-300)', fontSize: '1rem' }} />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>Kelas Saat Ini</label>
                <input type="text" name="kelas" value={formData.kelas} onChange={handleChange} style={{ width: '100%', padding: '12px 16px', borderRadius: '8px', border: '1px solid var(--slate-300)', fontSize: '1rem' }} />
              </div>
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>Alamat Asal</label>
              <textarea name="alamat" rows="3" value={formData.alamat} onChange={handleChange} style={{ width: '100%', padding: '12px 16px', borderRadius: '8px', border: '1px solid var(--slate-300)', fontSize: '1rem', fontFamily: 'inherit' }}></textarea>
            </div>

            <hr style={{ margin: '8px 0', border: 'none', borderTop: '1px solid var(--slate-200)' }} />

            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>Nama Orang Tua / Wali</label>
              <input type="text" name="namaOrtu" value={formData.namaOrtu} onChange={handleChange} style={{ width: '100%', padding: '12px 16px', borderRadius: '8px', border: '1px solid var(--slate-300)', fontSize: '1rem' }} />
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>No Telp / WA Orang Tua / Wali</label>
              <input type="tel" name="waOrtu" value={formData.waOrtu} onChange={handleChange} style={{ width: '100%', padding: '12px 16px', borderRadius: '8px', border: '1px solid var(--slate-300)', fontSize: '1rem' }} />
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '16px', fontSize: '1.125rem', marginTop: '16px' }}>
              <Send size={20} /> Kirim Formulir via WhatsApp
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Registration;
