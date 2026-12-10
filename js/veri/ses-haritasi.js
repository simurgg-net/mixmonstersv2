// Canva Storyboard (Sayfa 1-33) sırasına göre ses kayıtları ve arka plan müziği haritası
const SES_HARITASI = Object.freeze({
  // Tüm slaytlarda döngü halinde çalacak arka plan müziği (gönderdiğin videonun ses dosyası)
  arkaPlanMuzigi: "sesler/video_1.mp4",

  // Sayfa 1: Açılış ekranında profesörün görev ataması
  acilisKonusmasi: "sesler/1.mp3",

  // Sayfa 4, 7, 10, 14, 17, 20, 24, 27, 30: Doğru cevap sonrası övgü
  dogruCevapTebrigi: "sesler/30 27 24 20 17 14 7 4 10.mp3",

  // Sayfa 5, 8, 11: 1. Aşama (Katı-Sıvı-Gaz) yanlış cevap ipucu
  asama1Yanlis: "sesler/5 8 11.mp3",

  // Sayfa 12: 1. Aşama bitip 2. Aşamaya (Homojen-Heterojen) geçiş duyurusu
  asama2Gecis: "sesler/12.mp3",

  // Sayfa 15, 18, 21: 2. Aşama (Homojen-Heterojen) yanlış cevap ipucu
  asama2Yanlis: "sesler/15 18 21.mp3",

  // Sayfa 22, 25, 28, 31: 3. Aşama (Ayırma Yöntemleri) konu anlatımı ve yanlış cevap ipucu
  asama3AnlatimVeYanlis: "sesler/22 25 28 31.mp3",

  // Sayfa 32: Tüm canavarlar temizlendiğinde final konuşması
  oyunSonuTebrigi: "sesler/32.mp3",

  // Sayfa 33: "Matter Master" rozeti takdim konuşması
  rozetTakdimi: "sesler/33.mp3"
});
