import React from 'react';

function Navbar({ sayfaDegistir, aktifSayfa }) {
  return (
    <nav className="navbar">
      <div className="nav-logo">DentaForm<span>.</span></div>
      
      <ul className="nav-links">
        <li>
          <button 
            onClick={() => sayfaDegistir('anasayfa')} 
            className={`nav-btn ${aktifSayfa === 'anasayfa' ? 'active' : ''}`}>
            Anasayfa
          </button>
        </li>
        <li>
          <button 
            onClick={() => sayfaDegistir('hizmetler')} 
            className={`nav-btn ${aktifSayfa === 'hizmetler' ? 'active' : ''}`}>
            Hizmetlerimiz
          </button>
        </li>
        <li>
          <button 
            onClick={() => sayfaDegistir('hakkimizda')} 
            className={`nav-btn ${aktifSayfa === 'hakkimizda' ? 'active' : ''}`}>
            Hakkımızda
          </button>
        </li>
        <li>
          <button 
            onClick={() => sayfaDegistir('iletisim')} 
            className={`nav-btn ${aktifSayfa === 'iletisim' ? 'active' : ''}`}>
            İletişim
          </button>
        </li>
        <li>
          <button 
            onClick={() => sayfaDegistir('randevu')} 
            className={`nav-btn nav-btn-action ${aktifSayfa === 'randevu' ? 'active' : ''}`}>
            Randevu Al
          </button>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;