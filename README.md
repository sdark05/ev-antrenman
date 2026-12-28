# Evde Antrenman Programı

**Canlı demo:** https://ev-antrenman-87i7.netlify.app

Hedefe, süreye ve eldeki ekipmana göre ev antrenmanı programını otomatik kuran React uygulaması.

## Özellikler

- 6 hazır plan: yağ yakma ve zayıflama, kas yapma, kilo alma, sıkılaşma, güçlenme, kondisyon
- 30-45 dakikalık antrenman, haftada 2-6 gün
- Dambıl, direnç bandı, sandalye, sehpa, barfiks barı ve sırt çantasına göre hareket seçimi
- Vücut haritasında dokunulan bölgeye özel antrenman
- 69 hareketin yanı sıra ısınma ve esneme için animasyonlu çizimler
- Set kayıtlarına ve eldeki dambıllara göre ağırlık ve tekrar hedefini güncelleme
- Dinlenme sayacı, antrenman geçmişi ve vücut ağırlığı takibi
- Açık ve koyu tema, mobil uyumlu tasarım

## Kurulum

Node.js 20.19 veya üstü (22 serisinde 22.12 veya üstü) gerekir.

```bash
npm install
npm run dev
```

| Komut             | Ne yapar                                  |
| ----------------- | ----------------------------------------- |
| `npm run dev`     | Geliştirme sunucusunu açar                |
| `npm test`        | Program ve ilerleme testlerini çalıştırır |
| `npm run build`   | Yayın sürümünü `dist` klasörüne derler    |
| `npm run preview` | Derlenen sürümü yerelde gösterir          |

## Klasör yapısı

```
src/
  App.jsx       Sayfalar arası geçiş ve uygulama durumu
  data/         Hareketler, planlar, seçenekler ve çizim duruşları
  lib/          Hesaplamalar (React'ten bağımsız)
    generator.js    Haftalık programı ve bölge antrenmanını kurar
    progression.js  Sonraki ağırlık ve tekrarı belirler
    figure.js       Çizimlerdeki eklem noktalarını hesaplar
  hooks/        Kayıtlı durum, sayaç ve animasyon
  components/   Ortak arayüz parçaları
  pages/        Bugün, Planlar, Program, İlerleme, Ayarlar
tests/          Testler
```

## Kayıtlar

Ayarlar ve antrenman kayıtları tarayıcının `localStorage` alanında tutulur. Cihazlar arasında eşitlenmez.

## Uyarı

Bu uygulama tıbbi tavsiye vermez. Ağrın, sakatlığın ya da bir sağlık sorunun varsa başlamadan önce doktoruna danış.