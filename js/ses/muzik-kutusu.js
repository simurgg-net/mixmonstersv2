// Arka plan müziği: 8 notayı döngü halinde çalar, konuşma anlarında duraklatılabilir
class MuzikKutusu {
  constructor(sesDurumu, notaCalici) {
    this.sesDurumu = sesDurumu;
    this.notaCalici = notaCalici;
  }

  muzigiBaslat() {
    if (this.sesDurumu.muzikZamanlayicisi || this.sesDurumu.susturuldu) {
      return;
    }
    const notalar = [392, 494, 587, 494, 440, 523, 659, 523];
    let sira = 0;
    this.sesDurumu.muzikZamanlayicisi = setInterval(() => {
      this.notaCalici.notaCal(notalar[sira % 8], 0, 0.35, 0.035);
      sira++;
    }, 380);
  }

  muzigiDurdur() {
    if (this.sesDurumu.muzikZamanlayicisi) {
      clearInterval(this.sesDurumu.muzikZamanlayicisi);
      this.sesDurumu.muzikZamanlayicisi = null;
    }
  }
}
