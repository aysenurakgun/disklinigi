import React, { useState } from 'react';

function Randevu() {
  const [hastaAdi, setHastaAdi] = useState('');
  const [telefon, setTelefon] = useState('');
  const [klinik, setKlinik] = useState('');
  const [tarih, setTarih] = useState('');
  
  const [randevular, setRandevular] = useState([]);
  const [onayMesaji, setOnayMesaji] = useState('');

  const randevuAl = (e) => {
    e.preventDefault();
    if (hastaAdi && telefon && klinik && tarih) {
      const yeniRandevu = {
        id: Date.now(),
        hastaAdi,
        telefon,
        klinik,
        tarih
      };

      setRandevular([yeniRandevu, ...randevular]);
      setOnayMesaji(`Sayın ${hastaAdi}, dijital randevunuz başarıyla onaylanmıştır.`);
      setHastaAdi('');
      setTelefon('');
      setKlinik('');
      setTarih('');
    }
  };

  const randevuIptal = (id) => {
    const kalanRandevular = randevular.filter(randevu => randevu.id !== id);
    setRandevular(kalanRandevular);
  };

  return (
    <div>
      <div className="page-header">
        <h1>Dijital Randevu Merkezi</h1>
        <p>Sıra beklemeden, yapay zekâ destekli simülasyon randevunuzu saniyeler içinde planlayın.</p>
      </div>

      <div className="grid-2col">
        {/* SOL BLOK: FORM */}
        <div className="form-box">
          <h3>Randevu Formu</h3>
          
          {onayMesaji && <div className="alert-success">✓ {onayMesaji}</div>}

          <form onSubmit={randevuAl}>
            <div className="form-group">
              <label>Adınız Soyadınız</label>
              <input 
                type="text" 
                className="form-control" 
                value={hastaAdi} 
                onChange={(e) => { setHastaAdi(e.target.value); setOnayMesaji(''); }} 
                placeholder="Örn: Ayşenur Akgün"
                required 
              />
            </div>

            <div className="form-group">
              <label>Telefon Numaranız</label>
              <input 
                type="tel" 
                className="form-control" 
                value={telefon} 
                onChange={(e) => setTelefon(e.target.value)} 
                placeholder="05xx xxx xx xx"
                required 
              />
            </div>

            <div className="form-group">
              <label>Tercih Edilen Poliklinik</label>
              <select className="form-control" value={klinik} onChange={(e) => setKlinik(e.target.value)} required>
                <option value="">Seçiniz...</option>
                <option value="Dijital Cerrahi & İmplant">Dijital Cerrahi & İmplant</option>
                <option value="Porselen Lamine Kaplama">Porselen Lamine Kaplama</option>
                <option value="Kombine Lazer Beyazlatma">Kombine Lazer Beyazlatma</option>
                <option value="Telsiz Ortodonti (Invisalign)">Telsiz Ortodonti (Invisalign)</option>
              </select>
            </div>

            <div className="form-group">
              <label>Randevu Tarihi</label>
              <input 
                type="date" 
                className="form-control" 
                value={tarih} 
                onChange={(e) => setTarih(e.target.value)} 
                required 
              />
            </div>

            <button type="submit" className="cta-btn-primary" style={{ width: '100%', borderRadius: '12px' }}>
              Randevuyu Tamamla
            </button>
          </form>
        </div>

        {/* SAĞ BLOK: DİNAMİK RANDEVULARIM LİSTESİ */}
        <div className="appointment-list-container">
          <h3 style={{ color: 'var(--navy)', marginBottom: '25px' }}>Aktif Randevularınız</h3>
          
          {randevular.length === 0 ? (
            <p style={{ color: 'var(--text-muted)', fontStyle: 'italic', textAlign: 'center', marginTop: '50px' }}>
              Şu an planlanmış aktif bir randevunuz bulunmamaktadır.
            </p>
          ) : (
            randevular.map(randevu => (
              <div key={randevu.id} className="appointment-card">
                <div className="appointment-info">
                  <h4>{randevu.hastaAdi}</h4>
                  <p><strong>Klinik:</strong> {randevu.klinik}</p>
                  <p><strong>Tarih:</strong> {randevu.tarih}</p>
                </div>
                <button onClick={() => randevuIptal(randevu.id)} className="cancel-btn">İptal Et</button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default Randevu;