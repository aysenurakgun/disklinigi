import React, { useState } from 'react';

function Iletisim() {
  const [isim, setIsim] = useState('');
  const [mesaj, setMesaj] = useState('');
  const [gonderildi, setGonderildi] = useState(false);

  const formGonder = (e) => {
    e.preventDefault();
    if (isim && mesaj) {
      setGonderildi(true);
      setIsim('');
      setMesaj('');
    }
  };

  return (
    <div>
      <div className="page-header">
        <span className="badge" style={{ background: 'rgba(255,255,255,0.1)', color: 'var(--turquoise)' }}>Bize Ulaşın</span>
        <h1>Kesintisiz İletişim Hattı</h1>
        <p>Kafanıza takılan tüm tedavi süreçleri ve fiyatlandırmalar için formu doldurun, 15 dakika içinde sizi arayalım.</p>
      </div>

      <div className="grid-2col" style={{ alignItems: 'center' }}>
        {/* SOL TARAF: MİNİMALİST LİNK KARTLARI */}
        <div>
          <span style={{ color: 'var(--turquoise)', fontWeight: '700', textTransform: 'uppercase', fontSize: '14px', display: 'block', marginBottom: '20px' }}>Hızlı Erişim</span>
          
          <div className="minimal-info-link">
            <div className="info-circle">📍</div>
            <div>
              <h4 style={{ color: 'var(--navy)', margin: 0, fontSize: '16px' }}>Klinik Konumu</h4>
              <p style={{ color: 'var(--text-muted)', margin: '4px 0 0 0', fontSize: '14px' }}>Zorlu Center Yanı, Beşiktaş / İstanbul</p>
            </div>
          </div>

          <div className="minimal-info-link">
            <div className="info-circle">💬</div>
            <div>
              <h4 style={{ color: 'var(--navy)', margin: 0, fontSize: '16px' }}>Canlı WhatsApp Desteği</h4>
              <p style={{ color: 'var(--text-muted)', margin: '4px 0 0 0', fontSize: '14px' }}>0 (532) 000 00 00 (7/24 Aktif)</p>
            </div>
          </div>

          <div className="minimal-info-link">
            <div className="info-circle">✉️</div>
            <div>
              <h4 style={{ color: 'var(--navy)', margin: 0, fontSize: '16px' }}>Kurumsal E-Posta</h4>
              <p style={{ color: 'var(--text-muted)', margin: '4px 0 0 0', fontSize: '14px' }}>hello@dentaform.com</p>
            </div>
          </div>
        </div>

        {/* SAĞ TARAF: PREMIUM FORM ALANI */}
        <div className="form-box" style={{ borderRadius: '32px', padding: '50px' }}>
          <h3 style={{ fontSize: '26px', letterSpacing: '-0.5px' }}>Hızlı İletişim Formu</h3>
          
          {gonderildi && (
            <div className="alert-success" style={{ animation: 'slideDown 0.3s ease' }}>
              ✨ Harika! Mesajınızı aldık. Uzman danışmanlarımız size en kısa sürede dönüş yapacaktır.
            </div>
          )}

          <form onSubmit={formGonder}>
            <div className="form-group">
              <label>Adınız ve Soyadınız</label>
              <input 
                type="text" 
                className="form-control" 
                value={isim} 
                onChange={(e) => { setIsim(e.target.value); setGonderildi(false); }} 
                placeholder="Örn: Ayşenur Akgün"
                style={{ borderRadius: '14px' }}
                required 
              />
            </div>

            <div className="form-group">
              <label>Mesajınız veya Sorunuz</label>
              <textarea 
                className="form-control" 
                rows="4" 
                value={mesaj} 
                onChange={(e) => setMesaj(e.target.value)} 
                placeholder="Hangi tedavi hakkında bilgi almak istersiniz?" 
                style={{ borderRadius: '14px', resize: 'none' }}
                required
              ></textarea>
            </div>

            <button type="submit" className="cta-btn-primary" style={{ width: '100%', borderRadius: '14px', padding: '16px' }}>
              Danışman Hizmetini Başlat
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Iletisim;