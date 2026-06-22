import React from 'react';

function Hakkimizda() {
  const doktorlar = [
    { id: 1, ad: 'Prof. Dr. Alper Yılmaz', unvan: 'Maksillofasiyal Cerrahi Uzmanı', ikon: '✨' },
    { id: 2, ad: 'Doç. Dr. Selen Soydan', unvan: 'Estetik Diş Hekimliği & Ortodonti', ikon: '💎' },
    { id: 3, ad: 'Dr. Dt. Ömer Faruk Can', unvan: 'Pedodonti (Çocuk) Uzmanı', ikon: '📐' }
  ];

  return (
    <div>
      <div className="page-header">
        <span className="badge" style={{ background: 'rgba(255,255,255,0.1)', color: 'var(--turquoise)' }}>Biz Kimiz?</span>
        <h1>Ezber Bozan Sağlık Deneyimi</h1>
        <p>Klasik ve sıkıcı klinik algısını yıkmak, teknolojiyi estetikle birleştirmek için yola çıktık.</p>
      </div>

      <div className="about-wrapper">
        <div className="about-content">
          <span style={{ color: 'var(--turquoise)', fontWeight: '700', textTransform: 'uppercase', fontSize: '14px' }}>Felsefemiz</span>
          <h2 style={{ marginTop: '5px' }}>Sıfır Hata, Maksimum Estetik</h2>
          <p>DentaForm, sadece tedavi eden bir diş kliniği değil; yapay zekâ simülasyonları ve 3D çene modelleme teknolojilerini kullanarak yüz anatomisine en uygun gülüşü tasarlayan sanatsal bir stüdyodur.</p>
          <p>Korkuları, iğne acılarını ve bitmek bilmeyen seansları geride bıraktık. Dijital dünyanın getirdiği milimetrik hızı, premium konforla harmanlıyoruz.</p>
        </div>
        
        {/* SAĞ TARAF: VİZYON KARTLARI */}
        <div className="vision-grid">
          <div className="vision-card">
            <span className="icon">🚀</span>
            <h4>Hızlı Süreç</h4>
            <p>Laboratuvar süreçlerini yapay zekâ ile kısaltıyor, tek günde diş teslimi yapıyoruz.</p>
          </div>
          <div className="vision-card">
            <span className="icon">🛡️</span>
            <h4>%100 Güven</h4>
            <p>Kullanılan tüm malzemeler global sertifikalı ve ömür boyu garantilidir.</p>
          </div>
        </div>
      </div>

      {/* DOKTORLAR ALANI */}
      <section style={{ background: 'var(--slate)', padding: '100px 10%' }}>
        <span className="section-tag">Ekibimiz</span>
        <h2 className="section-title">Akademik Kadromuz</h2>
        <p className="section-subtitle">Gülüşünüzü emanet ettiğiniz, alanında uluslararası tecrübeye sahip hekimlerimiz.</p>

        <div className="services-grid" style={{ marginTop: '5px' }}>
          {doktorlar.map((doktor) => (
            <div key={doktor.id} className="modern-doctor-card">
              <div className="doctor-avatar" style={{ background: 'var(--slate)' }}>
                {doktor.ikon}
              </div>
              <h3 style={{ marginTop: '15px' }}>{doktor.ad}</h3>
              <p style={{ color: 'var(--turquoise)', fontWeight: '700', fontSize: '13px', textTransform: 'uppercase', marginTop: '5px' }}>{doktor.unvan}</p>
              <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginTop: '15px' }}>Uluslararası dental implant ve estetik toplulukları aktif üyesi.</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Hakkimizda;