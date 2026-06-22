import React, { useState } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Anasayfa from './components/Anasayfa';
import Hakkimizda from './components/Hakkimizda';
import Iletisim from './components/Iletisim';
import Randevu from './components/Randevu';

function App() {
  const [aktifSayfa, setAktifSayfa] = useState('anasayfa');
  const [scrollHedef, setScrollHedef] = useState('');

  const sayfaYonetimi = (hedefSayfa) => {
    if (hedefSayfa === 'hizmetler') {
      setAktifSayfa('anasayfa');
      setScrollHedef('hizmetler');
    } else {
      setAktifSayfa(hedefSayfa);
      setScrollHedef('');
    }
  };

  const sayfayiYansit = () => {
    if (aktifSayfa === 'anasayfa') {
      return <Anasayfa sayfaDegistir={sayfaYonetimi} scrollHedef={scrollHedef} />;
    } else if (aktifSayfa === 'hakkimizda') {
      return <Hakkimizda />;
    } else if (aktifSayfa === 'iletisim') {
      return <Iletisim />;
    } else if (aktifSayfa === 'randevu') {
      return <Randevu />;
    }
  };

  return (
    <div className="main-content">
      <Navbar
        sayfaDegistir={sayfaYonetimi}
        aktifSayfa={scrollHedef === 'hizmetler' ? 'hizmetler' : aktifSayfa}
      />
      <main>{sayfayiYansit()}</main>
    </div>
  );
}

export default App;