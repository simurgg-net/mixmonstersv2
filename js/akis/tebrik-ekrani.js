// Doğru cevap sonrası tebrik ve aşama geçişlerini yönetir
class TebrikEkrani {
  constructor(oyun) {
    this.oyun = oyun;
  }

  ekraniAc() {
    const oyun = this.oyun;
    const durum = oyun.durum;
    const sonCanavarMi = durum.canavarSirasi == 2;
    const sonAsamaMi = durum.asamaSirasi == 2;

    // Sayfa 32: Tüm ayırma işlemleri tamamlandı
    if (sonAsamaMi && sonCanavarMi) {
      oyun.profesor.profesorKonussun(
        "You completed the separation process correctly! The monsters have been cleared away. Thank you.",
        "Continue",
        () => oyun.ekranlar.rozet.ekraniAc(),
        "",
        "",
        SES_HARITASI.oyunSonuTebrigi // 32.mp3
      );
      return;
    }

    // Sayfa 4, 7, 10, 14, 17, 20, 24, 27, 30: Doğru cevap tebriği
    oyun.profesor.profesorKonussun(
      "Great job! You’re doing very well!",
      "Next",
      () => {
        if (sonCanavarMi) {
          this.sonrakiAsamayaGec();
        } else {
          this.sonrakiCanavaraGec();
        }
      },
      "",
      "",
      SES_HARITASI.dogruCevapTebrigi // 30 27 24 20 17 14 7 4 10.mp3
    );
  }

  sonrakiAsamayaGec() {
    const oyun = this.oyun;
    const durum = oyun.durum;
    const bitenAsamaSirasi = durum.asamaSirasi;
    durum.asamaSirasi++;
    durum.canavarSirasi = 0;
    oyun.ilerlemeNoktalari.noktalariBoya(durum);

    // Sayfa 22: 2. aşamadan 3. aşamaya geçerken ayırma yöntemleri kartlarını göster
    let ekstraKartlar = "";
    if (bitenAsamaSirasi == 1) {
      ekstraKartlar = KartListesi.kartlariHtmlYap(ASAMA_LISTESI[2].kartlar);
    }

    // Sayfa 12 (12.mp3) ve Sayfa 22 (22 25 28 31.mp3)
    oyun.profesor.profesorKonussun(
      ASAMA_LISTESI[bitenAsamaSirasi].sonrakiYazi,
      "Continue",
      () => oyun.ekranlar.soru.ekraniAc(),
      ekstraKartlar,
      "",
      ASAMA_LISTESI[bitenAsamaSirasi].sonrakiSes
    );
  }

  sonrakiCanavaraGec() {
    this.oyun.durum.canavarSirasi++;
    this.oyun.ekranlar.soru.ekraniAc();
  }
}
