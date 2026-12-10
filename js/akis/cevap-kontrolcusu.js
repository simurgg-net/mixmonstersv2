// Seçilen cevabı denetler; doğruysa tebrik ekranına, yanlışsa açıklama ekranına yönlendirir
class CevapKontrolcusu {
  constructor(oyun) {
    this.oyun = oyun;
  }

  cevabiKontrolEt(secilenCevap, canavar, asama, secenekButonlari, kontrolButonu) {
    const dogruMu = secilenCevap === canavar[asama.kontrolAnahtari];
    secenekButonlari.forEach(buton => (buton.disabled = true));
    kontrolButonu.disabled = true;

    const secilenButon = secenekButonlari.find(buton => buton.dataset.o === secilenCevap);
    secilenButon.classList.add(dogruMu ? "ok" : "no");

    if (dogruMu) {
      this.dogruBildiTepkisi();
    } else {
      this.yanlisBildiTepkisi();
    }

    setTimeout(() => {
      if (dogruMu) {
        this.oyun.ekranlar.tebrik.ekraniAc();
      } else {
        this.yanlisCevabiAcikla(canavar, asama);
      }
    }, 1000);
  }

  dogruBildiTepkisi() {
    this.oyun.konfeti.konfetiPatlat();
    this.oyun.efektSesleri.dogruCevapSesiCal();
  }

  yanlisBildiTepkisi() {
    this.oyun.durum.hataSayisi++;
    this.oyun.sahne.canavariTitret();
    this.oyun.efektSesleri.yanlisCevapSesiCal();
  }

  // Profesör ilgili aşamanın MP3 açıklamasıyla doğrusunu anlatır
  yanlisCevabiAcikla(canavar, asama) {
    const oyun = this.oyun;
    oyun.profesor.profesorKonussun(
      asama.yanlisCevapYazisi,
      "Try again",
      () => oyun.ekranlar.soru.ekraniAc(),
      KartListesi.kartlariHtmlYap(asama.kartlar),
      CanavarCizici.canavariCiz(canavar, "w"),
      asama.yanlisCevapSesi // Sayfa 5-8-11 / 15-18-21 / 25-28-31
    );
  }
}
