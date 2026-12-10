// Tüm slaytlar boyunca kesintisiz çalan ve konuşma anlarında sesini kısan (Audio Ducking) arka plan müziği yöneticisi
class MuzikKutusu {
  constructor(sesDurumu, notaCalici) {
    this.sesDurumu = sesDurumu;
    this.notaCalici = notaCalici;
    this.muzikOynatici = null;

    // Ses seviyeleri: Konuşma olmayan boş sahnelerde %65, konuşma varken %14 (kapatmadan alttan devam eder)
    this.normalSesSeviyesi = 0.65;
    this.kisikSesSeviyesi = 0.14;
    this.gecisZamanlayicisi = null;
  }

  muzigiHazirla() {
    if (this.muzikOynatici) {
      return this.muzikOynatici;
    }
    const dosyaYolu = (typeof SES_HARITASI !== "undefined" && SES_HARITASI.arkaPlanMuzigi)
      ? SES_HARITASI.arkaPlanMuzigi
      : "sesler/The_Microscope_Waltz.mp4";

    // MP4 dosyasının ses kanalını tarayıcıda sorunsuz oynatmak için gizli video elementi kullanıyoruz
    const oynatici = document.createElement("video");
    oynatici.src = encodeURI(dosyaYolu);
    oynatici.loop = true;
    oynatici.preload = "auto";
    oynatici.playsInline = true;
    oynatici.volume = this.normalSesSeviyesi;
    oynatici.style.display = "none";
    document.body.appendChild(oynatici);

    this.muzikOynatici = oynatici;
    return oynatici;
  }

  // Arka plan müziğini başlatır ve kesintisiz döngüde tutar
  muzigiBaslat() {
    if (this.sesDurumu.susturuldu) {
      return;
    }
    const oynatici = this.muzigiHazirla();
    if (oynatici.paused) {
      const oynatmaSozu = oynatici.play();
      if (oynatmaSozu !== undefined) {
        oynatmaSozu.catch(() => {});
      }
    }
  }

  // Konuşma olan sahnelerde müziği kapatmaz, sesini yumuşakça %14 seviyesine kısar (Audio Ducking)
  sesiKis() {
    if (this.sesDurumu.susturuldu) {
      return;
    }
    this.muzigiBaslat();
    this.sesSeviyesineYumusakGec(this.kisikSesSeviyesi);
  }

  // Konuşma olmayan boş sahnelerde müziği tekrar %65 seviyesine yükseltir
  sesiYukselt() {
    if (this.sesDurumu.susturuldu) {
      return;
    }
    this.muzigiBaslat();
    this.sesSeviyesineYumusakGec(this.normalSesSeviyesi);
  }

  // Ani ses sıçramalarını önlemek için 250ms içinde yumuşak ses geçişi yapar
  sesSeviyesineYumusakGec(hedefSeviye) {
    if (!this.muzikOynatici) {
      return;
    }
    clearInterval(this.gecisZamanlayicisi);
    const adimSayisi = 10;
    const baslangic = this.muzikOynatici.volume;
    const fark = hedefSeviye - baslangic;
    let adim = 0;

    this.gecisZamanlayicisi = setInterval(() => {
      adim++;
      const yeniSeviye = baslangic + (fark * (adim / adimSayisi));
      this.muzikOynatici.volume = Math.max(0, Math.min(1, yeniSeviye));
      if (adim >= adimSayisi) {
        clearInterval(this.gecisZamanlayicisi);
      }
    }, 25);
  }

  // Yalnızca sağ üstteki "Sesi Kapat" butonuna basıldığında tamamen duraklatır
  muzigiDurdur() {
    clearInterval(this.gecisZamanlayicisi);
    if (this.muzikOynatici && !this.muzikOynatici.paused) {
      this.muzikOynatici.pause();
    }
  }
}
