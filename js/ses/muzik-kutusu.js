// Tüm slaytlar boyunca kesintisiz çalan ve konuşma anlarında sesini kısan (Audio Ducking) arka plan müziği yöneticisi
class MuzikKutusu {
  constructor(sesDurumu, notaCalici) {
    this.sesDurumu = sesDurumu;
    this.notaCalici = notaCalici;
    this.muzikSesi = null;

    // Ses seviyeleri: Boş ekranlarda %65, profesör konuşurken %14 (kapatmadan alttan devam eder)
    this.normalSesSeviyesi = 0.65;
    this.kisikSesSeviyesi = 0.14;
    this.gecisZamanlayicisi = null;
  }

  muzigiHazirla() {
    if (this.muzikSesi) {
      return this.muzikSesi;
    }
    const dosyaYolu = (typeof SES_HARITASI !== "undefined" && SES_HARITASI.arkaPlanMuzigi)
      ? SES_HARITASI.arkaPlanMuzigi
      : "sesler/video_1.mp4";

    const ses = new Audio(encodeURI(dosyaYolu));
    ses.loop = true; // Tüm slayt boyunca kesintisiz döngü
    ses.volume = this.normalSesSeviyesi;
    this.muzikSesi = ses;
    return ses;
  }

  // Oyunu başlatınca arka plan müziğini kesintisiz başlatır (durdurulmaz, yalnızca seviyesi değişir)
  muzigiBaslat() {
    if (this.sesDurumu.susturuldu) {
      return;
    }
    const ses = this.muzigiHazirla();
    if (ses.paused) {
      const oynatmaSozu = ses.play();
      if (oynatmaSozu !== undefined) {
        oynatmaSozu.catch(() => {});
      }
    }
  }

  // Profesör konuşurken müziği kapatmaz, sesini yumuşakça kısar (Audio Ducking)
  sesiKis() {
    if (!this.muzikSesi || this.sesDurumu.susturuldu) {
      return;
    }
    this.muzigiBaslat();
    this.sesSeviyesineYumusakGec(this.kisikSesSeviyesi);
  }

  // Konuşma olmayan boş slaytlarda müziği tekrar yüksek seviyeye çıkarır
  sesiYukselt() {
    if (!this.muzikSesi || this.sesDurumu.susturuldu) {
      return;
    }
    this.muzigiBaslat();
    this.sesSeviyesineYumusakGec(this.normalSesSeviyesi);
  }

  // Ani ses sıçramalarını önlemek için 250ms içinde yumuşak ses geçişi yapar
  sesSeviyesineYumusakGec(hedefSeviye) {
    if (!this.muzikSesi) {
      return;
    }
    clearInterval(this.gecisZamanlayicisi);
    const adimSayisi = 10;
    const baslangic = this.muzikSesi.volume;
    const fark = hedefSeviye - baslangic;
    let adim = 0;

    this.gecisZamanlayicisi = setInterval(() => {
      adim++;
      const yeniSeviye = baslangic + (fark * (adim / adimSayisi));
      this.muzikSesi.volume = Math.max(0, Math.min(1, yeniSeviye));
      if (adim >= adimSayisi) {
        clearInterval(this.gecisZamanlayicisi);
      }
    }, 25);
  }

  // Yalnızca sağ üstteki "Sesi Kapat" butonuna basıldığında tamamen duraklatır
  muzigiDurdur() {
    clearInterval(this.gecisZamanlayicisi);
    if (this.muzikSesi && !this.muzikSesi.paused) {
      this.muzikSesi.pause();
    }
  }
}
