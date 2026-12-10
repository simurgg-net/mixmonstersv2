// Açılış ekranı: "Play" butonuna basınca Sayfa 1 konuşması (1.mp3) başlar
class BaslikEkrani {
  constructor(oyun) {
    this.oyun = oyun;
  }

  ekraniAc() {
    const oyun = this.oyun;
    oyun.durum.bastanBasla();
    oyun.muzikKutusu.muzigiDurdur();
    oyun.ilerlemeNoktalari.noktalariGizle();
    oyun.sahne.herkesiYerlestir(
      DedektifCizici.dedektifleriCiz(),
      CanavarCizici.canavariCiz(CANAVAR_LISTESI[0], "t"),
      ProfesorCizici.profesoruCiz()
    );
    oyun.panel.panelinIcineYaz(
      `<h1>MixMonsters</h1>` +
      `<p>Strange mixture monsters have escaped the lab! Become a Matter Detective, study the files and sort them out.</p>` +
      `<button class="btn" id="${ELEMAN.devamButonu}">▶ Play</button>`
    );
    Dom.bul(ELEMAN.devamButonu).onclick = () => this.oyunuBaslat();
  }

  oyunuBaslat() {
    const oyun = this.oyun;
    oyun.sesBaglami.sesMotorunuUyandir();
    oyun.profesor.profesorKonussun(
      "The substances in my laboratory mixed together and created mixture monsters! I’m assigning you the role of matter detectives to resolve this situation.",
      "Let’s investigate",
      () => oyun.ekranlar.dosya.ekraniAc(),
      "",
      "",
      SES_HARITASI.acilisKonusmasi // Sayfa 1 -> 1.mp3
    );
  }
}
