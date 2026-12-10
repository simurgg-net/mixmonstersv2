// Profesörün MP3 ses kayıtlarını oynatır ve konuşma süresince arka plan müziğini kısar (Audio Ducking)
class KonusmaSesi {
  constructor(sesDurumu, muzikKutusu) {
    this.sesDurumu = sesDurumu;
    this.muzikKutusu = muzikKutusu;
    this.aktifSes = null;
  }

  // Belirtilen MP3 dosyasını oynatır; çalarken müziği kısar, bitince müziği yükseltir
  sesDosyasiCal(dosyaYolu, yedekYazi, bitince) {
    this.okumayiDurdur(false);

    if (this.sesDurumu.susturuldu) {
      if (bitince) bitince();
      return;
    }

    // Ses olan kısımlarda arka plan müziğini kapatmadan kısık seviyeye al
    if (this.muzikKutusu) {
      this.muzikKutusu.sesiKis();
    }

    if (!dosyaYolu) {
      this.yedekMetinOku(yedekYazi, bitince);
      return;
    }

    try {
      const ses = new Audio(encodeURI(dosyaYolu));
      this.aktifSes = ses;

      ses.onended = () => {
        this.aktifSes = null;
        this.konusmaSonrasiMuzigiYukselt();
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
        this.konusmaSonrasiMuzigiYukselt();
        return;
      }
      const konusma = new SpeechSynthesisUtterance(yazi);
      konusma.lang = "en-US";
      konusma.rate = 0.95;
      konusma.onend = () => {
        this.konusmaSonrasiMuzigiYukselt();
        if (bitince) bitince();
      };
      speechSynthesis.speak(konusma);
    } catch (hata) {
      this.konusmaSonrasiMuzigiYukselt();
    }
  }

  konusmaSonrasiMuzigiYukselt() {
    if (this.muzikKutusu && !this.sesDurumu.susturuldu) {
      this.muzikKutusu.sesiYukselt();
    }
  }

  // Aktif konuşmayı durdurur ve istenirse arka plan müziğini tekrar yüksek seviyeye çıkarır
  okumayiDurdur(muzigiYukselt = true) {
    if (this.aktifSes) {
      this.aktifSes.pause();
      this.aktifSes.currentTime = 0;
      this.aktifSes = null;
    }
    try {
      speechSynthesis.cancel();
    } catch (hata) {}

    if (muzigiYukselt) {
      this.konusmaSonrasiMuzigiYukselt();
    }
  }
}
