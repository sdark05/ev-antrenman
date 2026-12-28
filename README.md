# Evde Antrenman Programı

**Canlı demo:** https://ev-antrenman-87i7.netlify.app

Hedefe, süreye ve eldeki ekipmana göre ev antrenmanı programını otomatik kuran React uygulaması. Türkçe ve İngilizce.

> **English:** A responsive React app that builds a weekly home workout plan from your goal, time and equipment. It includes 69 animated exercises with a searchable library, a tappable body map, automatic weight suggestions, progress tracking, backup files and optional sign-in with sync. The interface is available in Turkish and English.

## Özellikler

- 6 hazır plan: yağ yakma ve zayıflama, kas yapma, kilo alma, sıkılaşma, güçlenme, kondisyon
- 30-45 dakikalık antrenman, haftada 2-6 gün
- Dambıl, direnç bandı, sandalye, sehpa, barfiks barı ve sırt çantasına göre hareket seçimi
- Vücut haritasında dokunulan bölgeye özel antrenman
- 69 hareketin yanı sıra ısınma ve esneme için animasyonlu çizimler
- Hareket sözlüğü: 69 hareketi ada, kasa, ekipmana ve yük bindirdiği bölgeye göre arama
- Tek dambılı olanlar için uyarlanan hareketler
- Antrenmanda "Vaktim azaldı" düğmesiyle kalan setleri azaltma
- Son 7 günde hangi kasın kaç set çalıştığını gösteren harita
- Set kayıtlarına ve eldeki dambıllara göre ağırlık ve tekrar hedefini güncelleme
- Kişisel profil: ad, yaş ve kilo; ilk ağırlık ve dinlenme önerileri buna göre ayarlanır
- Çalışacak bölgeye göre seçilen, sayaçlı ve rehberli ısınma (başlarken sorulur, atlanabilir); deneme seti önerisi
- Dinlenme sayacı, antrenman geçmişi ve vücut ağırlığı takibi
- Yedek dosyası indirme ve geri yükleme
- İsteğe bağlı Google veya GitHub girişi ve cihazlar arası eşitleme (Supabase)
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
    library.js      Hareket sözlüğünde arama ve süzme
    muscleLoad.js   Son 7 günün kas başına set sayısı
    timeCrunch.js   Süre daralınca kalan setleri azaltır
    warmUp.js       Güne uygun ısınmayı ve deneme setini seçer
    profile.js      Yaş ve kilonun programa etkisi
    userData.js     Kayıtları birleştirir, yedeği doğrular
    cloud.js        Giriş ve çevrimiçi kayıt
    figure.js       Çizimlerdeki eklem noktalarını hesaplar
  hooks/        Kayıtlar, hesap, sayaç ve animasyon
  components/   Ortak arayüz parçaları
  pages/        Bugün, Planlar, Program, Hareket sözlüğü, Profil, Ayarlar
public/         Gizlilik politikası ve kullanım koşulları
supabase/       Veritabanı tablosu ve güvenlik kuralları
tests/          Testler
```

## Karar motoru

Program yapay zekâ ile değil, açık kurallarla kurulur. Aynı ayarlar ve kayıtlar her zaman aynı sonucu verir; bu yüzden kurallar testlerle denetlenebilir.

**Haftalık program** (`generator.js`)

1. Gün sayısı ve öncelik verilen bölge, haftanın gün şablonlarını belirler. Her şablon bir hareket kalıbı listesidir (squat, itiş, çekiş gibi).
2. Her kalıp için seviyeye, ekipmana, dambıl sayısına ve korunmak istenen ekleme uymayan hareketler elenir.
3. Kalanlar ağırlıkla çalışılabilme ve seviyeye göre sıralanır, ilk üçü arasında dönüşümlü seçilir.
4. Isınma ve esneme için ayrılan 8 dakikadan sonra kalan süreye sığacak kadar set konur.
5. Hareketler 5 haftada bir yenilenir, her 5. hafta daha az setle geçer.

**Sonraki ağırlık** (`progression.js`)

| Son kayıt                                   | Karar                                           |
| ------------------------------------------- | ----------------------------------------------- |
| Bütün setlerde üst tekrar sınırına ulaşıldı | Ağırlık artar, tekrar alt sınıra döner          |
| Sonraki dambıl %30'dan fazla ağır           | Önce tekrar 3 artırılır, sonra ağırlığa geçilir |
| Antrenman "Zor" olarak değerlendirildi      | Ağırlık aynı kalır                              |
| İki antrenman üst üste alt sınırın altında  | Ağırlık düşer                                   |
| Diğer durumlar                              | Aynı ağırlıkla hedef 1 tekrar artar             |

## Kayıtlar

Ayarlar ve antrenman kayıtları tarayıcının `localStorage` alanında tutulur. Profil sayfasından yedek dosyası indirilip başka bir cihazda geri yüklenebilir. Giriş yapılırsa kayıtlar hesapla da eşitlenir.

İki cihazdaki kayıtlar üzerine yazılmadan birleştirilir; aynı kaydın yeni olanı kalır. Silinen kayıtların zamanı da tutulur, böylece eski bir cihaz onları geri getirmez.

## Güvenlik

- Tarayıcıdaki anahtar herkese açıktır; veriyi koruyan, veritabanındaki satır güvenliği (RLS) kuralıdır.
- `user_data` tablosundaki kural her işlemde satırdaki `user_id` ile oturumdaki `auth.uid()` değerini karşılaştırır. Kullanıcı yalnızca kendi satırını okuyup değiştirebilir.
- Giriş yapmamış ziyaretçinin tabloya erişimi yoktur.
- `delete_account()` yalnızca çağıran kullanıcının hesabını siler, kayıtları da birlikte silinir.
- Google ve GitHub ile girişte şifre uygulamaya gelmez.

## Hesap özelliğini açma (isteğe bağlı)

Ortam değişkenleri tanımlı değilse giriş bölümü görünmez ve uygulama hesapsız çalışır.

1. Supabase'de bir proje aç ve `supabase/schema.sql` dosyasını SQL Editor'da çalıştır.
2. GitHub'da ya da Google Cloud'da bir OAuth uygulaması oluştur; callback adresi `https://<proje>.supabase.co/auth/v1/callback`.
3. Client ID ve Client Secret'ı Supabase'de **Authentication > Providers** altında ilgili hizmete gir. Görünecek düğmeleri `VITE_AUTH_PROVIDERS` belirler (örneğin `google,github`).
4. Sitenin adresini Supabase'de **Authentication > URL Configuration** içinde Site URL ve Redirect URLs alanlarına ekle.
5. `.env` dosyasındaki değerleri kendi projeninkilerle değiştir. Yalnızca sende geçerli değerler için `.env.local` kullan.

`VITE_` ile başlayan değerler tarayıcıya gider. Bu yüzden yalnızca publishable (anon) anahtar kullanılır; secret ya da service_role anahtarı yazılmaz.

## Uyarı

Bu uygulama tıbbi tavsiye vermez. Ağrın, sakatlığın ya da bir sağlık sorunun varsa başlamadan önce doktoruna danış.
