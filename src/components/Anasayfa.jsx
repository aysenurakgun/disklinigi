import React, { useEffect, useRef, useState } from 'react';

// --- ALT BİLEŞEN 1: ETKİLEŞİMLİ MODERN HİZMET KARTI ---
function HizmetKarti({ ikon, baslik, aciklama, ekstra }) {
  const [acik, setAcik] = useState(false);

  return (
    <div className="service-card">
      <div className="service-icon">{ikon}</div>
      <h3>{baslik}</h3>
      <p>{aciklama}</p>
      
      <button className="detail-toggle-btn" onClick={() => setAcik(!acik)}>
        {acik ? 'Bilgileri Gizle ▲' : 'Süreç ve Detaylar ▼'}
      </button>

      {acik && (
        <div className="service-extra-details">
          {ekstra}
        </div>
      )}
    </div>
  );
}

// --- ALT BİLEŞEN 2: AKORDEON SSS ELEMANI ---
function SssElemani({ soru, cevap }) {
  const [acik, setAcik] = useState(false);

  return (
    <div className={`faq-item ${acik ? 'open' : ''}`}>
      <div className="faq-question" onClick={() => setAcik(!acik)}>
        <span>{soru}</span>
        <span className="faq-icon">{acik ? '✕' : '＋'}</span>
      </div>
      {acik && <div className="faq-answer">{cevap}</div>}
    </div>
  );
}

// --- ANA ANASAYFA BİLEŞENİ ---
function Anasayfa({ sayfaDegistir, scrollHedef }) {
  const hizmetlerRef = useRef(null);

  useEffect(() => {
    if (scrollHedef === 'hizmetler' && hizmetlerRef.current) {
      hizmetlerRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [scrollHedef]);

  const hizmetler = [
    { id: 1, ikon: '🦷', baslik: 'Dijital Cerrahi & İmplant', aciklama: '3D Çene Tomografisi simülasyonu destekli, sıfır dikiş ve minimum ağrılı yeni nesil implant felsefesi.', ekstra: '⏱️ Süre: Tek implant 10 dk | 🛡️ Garanti: Ömür Boyu Uluslararası Sertifikalı Belgeli.' },
    { id: 2, ikon: '✨', baslik: 'Porselen Lamine Kaplama', aciklama: 'Doğal diş minesine en yakın mikron düzeyinde törpüleme ile kusursuz Hollywood gülüşü tasarımı.', ekstra: '⏱️ Süre: Sadece 2 Seans (7 Gün) | 💎 Malzeme: %100 Orijinal Ivoclar E-Max.' },
    { id: 3, ikon: '💎', baslik: 'Kombine Lazer Beyazlatma', aciklama: 'Klinik aktivasyonlu özel jeller ve lazer ışınları ile diş minesine zarar vermeden kalıcı beyazlık.', ekstra: '⏱️ Süre: 45 Dakikalık Tek Seans | 🌟 Performans: 3-4 Tona Kadar Net Açılma.' },
    { id: 4, ikon: '📐', baslik: 'Telsiz Ortodonti (Invisalign)', aciklama: 'Dışarıdan kesinlikle fark edilmeyen, çıkartılabilir şeffaf akıllı plaklar ile konforlu diş düzeltme.', ekstra: '⏱️ Süreç: 2 Haftada Bir Plak Değişimi | 📱 Kontrol: Uzaktan Mobil Uygulama Takibi.' }
  ];

  return (
    <div>
      {/* SECTION 1: MODERN HERO */}
      <section className="hero">
        <div className="hero-content">
          <span className="badge">✨ Geleceğin Diş Hekimliği Teknolojisi</span>
          <h1>Yapay Zekâ Destekli <span>Kusursuz Gülüşler</span></h1>
          <p>Sıradan diş kliniği deneyimlerini unutun. DentaForm olarak, tedavi süreçlerinizi dijital üç boyutlu tarayıcılar ve yapay zekâ simülasyonları ile milimetrik doğrulukta planlıyoruz.</p>
          <div className="cta-group">
            <button onClick={() => sayfaDegistir('randevu')} className="cta-btn-primary">Online Randevu Al</button>
            <button onClick={() => sayfaDegistir('hizmetler')} className="cta-btn-secondary">Tedavileri İncele</button>
          </div>
        </div>
        
        <div className="mock-image-container">
          <div className="mock-image">
            ⚡ Digital Dentistry
          </div>
          <div className="image-floating-card">
            <span style={{ fontSize: '24px' }}>⭐</span>
            <div>
              <h4 style={{ color: 'var(--navy)', fontSize: '15px' }}>4.9 Google Puanı</h4>
              <p style={{ color: 'var(--text-muted)', fontSize: '12px' }}>2,500+ Gerçek Hasta Değerlendirmesi</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: İSTATİSTİKLER (TRUST BAR) */}
      <section className="stats-section">
        <div className="stats-grid">
          <div className="stat-item">
            <h3>12K<span>+</span></h3>
            <p>BAŞARILI OPERASYON</p>
          </div>
          <div className="stat-item">
            <h3>15<span>+</span></h3>
            <p>AKADEMİK UZMAN HEKİM</p>
          </div>
          <div className="stat-item">
            <h3>25</h3>
            <p>YILLIK SEKTÖREL DENEYİM</p>
          </div>
          <div className="stat-item">
            <h3>%99<span>.8</span></h3>
            <p>HASTA MEMNUNİYET ORANI</p>
          </div>
        </div>
      </section>

      {/* SECTION 3: KLİNİK HİZMETLERİMİZ */}
      <section className="services-section" ref={hizmetlerRef}>
        <span className="section-tag">Neler Yapıyoruz?</span>
        <h2 className="section-title">Uzmanlık Alanlarımız</h2>
        <p className="section-subtitle">Ağız sağlığınız ve estetiğiniz için sunduğumuz ayrıcalıklı premium servisler.</p>
        
        <div className="services-grid">
          {hizmetler.map((hizmet) => (
            <HizmetKarti 
              key={hizmet.id}
              ikon={hizmet.ikon}
              baslik={hizmet.baslik}
              aciklama={hizmet.aciklama}
              ekstra={hizmet.ekstra}
            />
          ))}
        </div>
      </section>

      {/* SECTION 4: AKILLI SSS ALANI */}
      <section className="faq-section">
        <span className="section-tag">Aklınıza Takılanlar</span>
        <h2 className="section-title">Sıkça Sorulan Sorular</h2>
        <p className="section-subtitle">Tedavi kararı vermeden önce bilmek istediğiniz her şey.</p>
        
        <div className="faq-container">
          <SssElemani 
            soru="İlk muayene ve röntgen çekimi için ücret ödüyor muyum?" 
            cevap="Hayır. Kliniğimizde gerçekleştireceğiniz ilk uzman hekim muayenesi, 3D panoramik çene röntgeni analizi ve kişiye özel dijital gülüş tasarımı ön simülasyonu tamamen ücretsizdir." 
          />
          <SssElemani 
            soru="Tedavi esnasında acı ya da ağrı hissedecek miyim?" 
            cevap="Kesinlikle hayır. Kliniğimizde uygulanan bilgisayar kontrollü lokal anestezi (dijital anestezi) sistemi sayesinde, iğne acısı dahil hiçbir ağrı hissetmezsiniz. Yoğun diş korkusu olan hastalarımız için ise sedasyon seçeneğimiz mevcuttur." 
          />
          <SssElemani 
            soru="Yurt dışından geliyorum, süreç nasıl işliyor?" 
            cevap="Uluslararası hastalarımız için havalimanı transferi, lüks otel konaklaması ve kendi dillerinde tercüman desteğini içeren VIP sağlık turizmi paketleri sunuyoruz. Gelmeden önce WhatsApp üzerinden ileteceğiniz röntgen ile planlamanızı yapabiliyoruz." 
          />
        </div>
      </section>
    </div>
  );
}

export default Anasayfa;