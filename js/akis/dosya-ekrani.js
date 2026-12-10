// "canavar dosyalarını oku" ekranı
class DosyaEkrani{
  constructor(oyun){
    this.oyun=oyun;
  }
  ekraniAc(){
    const oyun=this.oyun;
    oyun.sahne.herkesiYerlestir(DedektifCizici.dedektifleriCiz(),"","");
    oyun.ilerlemeNoktalari.noktalariBoya(oyun.durum);
    oyun.panel.panelinIcineYaz(`<h2>Read the Monster Files</h2><p>Study each monster carefully. You can reopen the files any time with the folder button.</p><button class="btn" id="${ELEMAN.devamButonu}">Open the files</button>`);
    const dosyalariAc=()=>{
      oyun.dosyaPenceresi.pencereyiAc("Start investigating",()=>oyun.ekranlar.soru.ekraniAc());
    };
    Dom.bul(ELEMAN.devamButonu).onclick=dosyalariAc;
    dosyalariAc(); // ekran açılır açılmaz dosyalar da açılsın
  }
}
