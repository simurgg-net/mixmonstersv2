// Profesörün MP3 ses kayıtlarını yönetir ve arka plan müziği ile senkronize çalışır
class KonusmaSesi {
  constructor(sesDurumu, muzikKutusu) {
    this.sesDurumu = sesDurumu;
    this.muzikKutusu = muzikKutusu;
    this.aktifSes = null;
  }

  // Belirtilen MP3 dosyasını çalar; dosya yüklenemezse yedek metin okumaya düşer
  sesDosyasiCal(dosyaYolu, yedekYazi, bitince) {
    this.okumayiDurdur(false);

    if (this.sesDurumu.susturuldu) {
      if (bitince) bitince();
      return;
    }

    // Profesör konuşurken arka plan müziği durur (Canva Storyboard kuralı)
    if (this.muzikKutusu) {
      this.muzikKutusu.muzigiDurdur();
    }

    if (!dosyaYolu) {
      this.yedekMetinOku(yedekYazi, bitince);
      return;
    }

    try {
      // Boşluklu MP3 dosya isimlerinin tarayıcıda sorunsuz çözülmesi için encodeURI kullanılır
      const ses = new Audio(encodeURI(dosyaYolu));
      this.aktifSes = ses;

      ses.onended = () => {
        this.aktifSes = null;
        this.konusmaSonrasiMuzigiBaslat();
        if (bitince) bitince();
      };

      ses.onerror = () => {
        this.aktifSes = null;
        this.yedekMetinOku(yedekYazi, bitince);
      };

      const oynatmaSozu = ses.play();
      if (oynatmaSozu !== undefined) {
        oynatmaSozu.catch(() => {
          this.yedekMetinOku(yedekYazi, bitince);
        });
      }
    } catch (hata) {
      this.yedekMetinOku(yedekYazi, bitince);
    }
  }

  yedekMetinOku(yazi, bitince) {
    try {
      speechSynthesis.cancel();
      if (!yazi || this.sesDurumu.susturuldu) {
        this.konusmaSonrasiMuzigiBaslat();
        return;
      }
      const konusma = new SpeechSynthesisUtterance(yazi);
      konusma.lang = "en-US";
      konusma.rate = 0.95;
      konusma.onend = () => {
        this.konusmaSonrasiMuzigiBaslat();
        if (bitince) bitince();
      };
      speechSynthesis.speak(konusma);
    } catch (hata) {
      this.konusmaSonrasiMuzigiBaslat();
    }
  }

  konusmaSonrasiMuzigiBaslat() {
    if (this.muzikKutusu && !this.sesDurumu.susturuldu) {
      this.muzikKutusu.muzigiBaslat();
    }
  }

  okumayiDurdur(muzigiDevamEttir = true) {
    if (this.aktifSes) {
      this.aktifSes.pause();
      this.aktifSes.currentTime = 0;
      this.aktifSes = null;
    }
    try {
      speechSynthesis.cancel();
    } catch (hata) {}

    if (muzigiDevamEttir) {
      this.konusmaSonrasiMuzigiBaslat();
    }
  }
}
