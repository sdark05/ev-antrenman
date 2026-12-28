# Evde Antrenman Programı

**Canlı demo:** https://ev-antrenman-87i7.netlify.app

Hedefe, süreye ve eldeki ekipmana göre ev antrenmanı programını otomatik kuran React uygulaması. Türkçe ve İngilizce.

> **English:** A responsive React app that builds a weekly home workout plan from your goal, time and equipment. It includes 69 animated exercises, a tappable body map, automatic weight suggestions, progress tracking, backup files and optional sign-in with sync. The interface is available in Turkish and English.

## Özellikler

- 6 hazır plan: yağ yakma ve zayıflama, kas yapma, kilo alma, sıkılaşma, güçlenme, kondisyon
- 30-45 dakikalık antrenman, haftada 2-6 gün
- Dambıl, direnç bandı, sandalye, sehpa, barfiks barı ve sırt çantasına göre hareket seçimi
- Vücut haritasında dokunulan bölgeye özel antrenman
- 69 hareketin yanı sıra ısınma ve esneme için animasyonlu çizimler
- Set kayıtlarına ve eldeki dambıllara göre ağırlık ve tekrar hedefini güncelleme
- Kişisel profil: ad, yaş ve kilo; ilk ağırlık ve dinlenme önerileri buna göre ayarlanır
- Çalışacak bölgeye göre seçilen, sayaçlı ve rehberli ısınma (başlarken sorulur, atlanabilir); deneme seti önerisi
- Dinlenme sayacı, antrenman geçmişi ve vücut ağırlığı takibi
- Yedek dosyası indirme ve geri yükleme
- İsteğe bağlı giriş ve cihazlar arası eşitleme (Supabase)
- Türkçe ve İngilizce arayüz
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
  i18n/         Türkçe ve İngilizce metinler
  data/         Hareketler, planlar, seçenekler ve çizim duruşları
  lib/          Hesaplamalar (React'ten bağımsız)
    generator.js    Haftalık programı ve bölge antrenmanını kurar
    progression.js  Sonraki ağırlık ve tekrarı belirler
    warmUp.js       Güne uygun ısınmayı ve deneme setini seçer
    profile.js      Yaş ve kilonun programa etkisi
    userData.js     Kayıtları birleştirir, yedeği doğrular
    cloud.js        Giriş ve çevrimiçi kayıt
    figure.js       Çizimlerdeki eklem noktalarını hesaplar
  hooks/        Kayıtlar, hesap, sayaç ve animasyon
  components/   Ortak arayüz parçaları
  pages/        Bugün, Planlar, Program, Profil, Ayarlar
supabase/       Veritabanı tablosu ve güvenlik kuralları
tests/          Testler
```

## Kayıtlar

Ayarlar ve antrenman kayıtları tarayıcının `localStorage` alanında tutulur. Profil sayfasından yedek dosyası indirilip başka bir cihazda geri yüklenebilir. Giriş yapılırsa kayıtlar hesapla da eşitlenir.

## Hesap özelliğini açma (isteğe bağlı)

Ortam değişkenleri tanımlı değilse giriş bölümü görünmez ve uygulama hesapsız çalışır.

1. Supabase'de bir proje aç ve `supabase/schema.sql` dosyasını SQL Editor'da çalıştır.
2. GitHub'da bir OAuth uygulaması oluştur; callback adresi `https://<proje>.supabase.co/auth/v1/callback`.
3. Client ID ve Client Secret'ı Supabase'de **Authentication > Providers > GitHub** bölümüne gir.
4. Sitenin adresini Supabase'de **Authentication > URL Configuration** içinde Site URL ve Redirect URLs alanlarına ekle.
5. `.env` dosyasındaki değerleri kendi projeninkilerle değiştir. Yalnızca sende geçerli değerler için `.env.local` kullan.

`VITE_` ile başlayan değerler tarayıcıya gider. Bu yüzden yalnızca publishable (anon) anahtar kullanılır; secret ya da service_role anahtarı yazılmaz.

## Uyarı

Bu uygulama tıbbi tavsiye vermez. Ağrın, sakatlığın ya da bir sağlık sorunun varsa başlamadan önce doktoruna danış.