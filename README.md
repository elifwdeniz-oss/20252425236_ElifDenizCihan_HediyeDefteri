# 🎁 Hediye Defteri

**Elif Deniz Cihan – 20252425236 – MBP 221 Mobil Uygulama Geliştirme Final Projesi**

Sevdiklerinin özel günlerini unutmamanı, hediyelerini planlamanı, istedikleri ürünlerin fiyatını takip etmeni ve hediye bütçeni kontrol etmeni sağlayan bir mobil uygulama.

## Çözdüğü Problem
- Doğum günleri ve yıldönümleri unutuluyor, son dakika hediye telaşı yaşanıyor.
- Hediyelere ne kadar harcandığı bilinmiyor, bütçe aşılıyor.
- Aynı kişiye aynı hediye ikinci kez alınabiliyor.
- İstenen ürünün indirime girdiği kaçırılıyor.

Takvim uygulamaları yalnızca tarihi hatırlatır; hediye fikirlerini, fiyatları, bütçeyi ve geçmişi yönetmez.

**Hedef kitle:** Geniş aile ve arkadaş çevresi olanlar, bütçesi sınırlı öğrenciler, özel günleri unutmak istemeyen herkes.

## Özellikler
- **Ana sayfa:** Sıradaki özel gün için büyük geri sayım kartı; "30 gün içinde / hediye fikri / kalan bütçe" özet kutuları; hedef fiyatına düşen ürün uyarısı; sonraki günlerin listesi
- **Takvim:** Önümüzdeki 12 ayın özel günleri ay ay gruplanmış
- **Kişiler:** Ekleme, düzenleme, silme; arama ve yakınlık filtresi; ilgi alanları (Kahve, Kitap, Müzik...) ve notlar
- **Hediye önerisi:** Kişinin ilgi alanlarına ve yakınlığına göre puanlanan kural tabanlı öneriler; daha önce verilen hediyeler önerilmez; tek dokunuşla "Fikir" olarak eklenir
- **Özel günler:** Doğum günü, yıldönümü, mezuniyet… her yıl tekrar seçeneği
- **Hediyeler:** 💡 Fikir → 🛍️ Alındı → 🎁 Verildi durumları
- **"Bunu zaten vermiştin!" uyarısı:** Aynı kişiye aynı hediye tekrar eklenmek istenince uyarır
- **İstek listesi ve fiyat takibi:** Hedef fiyat, fiyat geçmişi grafiği, hedefe ulaşınca kutlama, "Mağazada Aç" linki
- **Bütçe:** Yıllık bütçe, harcanan tutar, aşım uyarısı, kişi bazlı harcama
- **Ayarlar:** Özet istatistikler, karanlık mod, uygulamayı sıfırlama

## Kullanılan Teknolojiler
| Teknoloji | Kullanım amacı |
|---|---|
| React Native + Expo (SDK 58) | Mobil uygulama altyapısı |
| TypeScript | Tip güvenliği |
| Expo Router | Sekmeli (Tabs) ve yığın (Stack) gezinme |
| Convex | Bulut veri tabanı (gerçek zamanlı sorgular) |
| expo-linear-gradient | Renk geçişli tasarım |
| @react-native-vector-icons/ionicons | İkonlar |
| AsyncStorage | Karanlık mod tercihini saklama |

## Veri Tabanı (Convex şeması)
```
kisiler       (ad, yakinlik, notlar, ilgiAlanlari[])
ozelGunler    (kisiId → kisiler, baslik, tarih, herYil)            index: by_kisi
hediyeler     (kisiId → kisiler, ozelGunId → ozelGunler, ad, fiyat,
               hedefFiyat, link, durum, alinmaTarihi)               index: by_kisi, by_ozel_gun, by_durum
fiyatGecmisi  (hediyeId → hediyeler, fiyat, tarih)                 index: by_hediye
ayarlar       (anahtar, deger)   -- yıllık bütçe                     index: by_anahtar
```
Bir kişinin birden çok özel günü ve hediyesi, bir hediyenin birden çok fiyat kaydı vardır (1-N ilişkiler). Kişi silinince ona ait tüm kayıtlar da silinir.

## Klasör Yapısı
```
convex/                 Veri tabanı şeması, sorgular (query) ve işlemler (mutation)
src/
  app/                  Ekranlar (Expo Router)
    (tabs)/             Ana Sayfa, Takvim, Kişiler, İstekler, Ayarlar
    kisi/[id].tsx       Kişi detayı
    hediye/[id].tsx     Hediye detayı ve fiyat takibi
    kisi-ekle.tsx, gun-ekle.tsx, hediye-ekle.tsx   Formlar
  components/           Tekrar kullanılan bileşenler (kartlar, başlıklar, butonlar...)
  hooks/useTheme.tsx    Açık/koyu tema
  styles/               Ekran stilleri (createHomeStyles, createFormStyles, createSettingsStyles)
  utils/tarih.ts        Geri sayım, yaş ve tarih hesapları
  utils/yaklasanlar.ts  Özel günleri sonraki tarihe göre sıralama
  utils/oneri.ts        Hediye öneri algoritması (puanlama)
  constants/            Seçenek listeleri ve hediye kataloğu
  types/                Convex sorgularından türetilen tipler
```

## Kurulum ve Çalıştırma
```bash
npm install
npx convex dev      # ilk seferde Convex hesabıyla giriş ister, .env.local dosyasını oluşturur
npx expo start      # ikinci bir terminalde
```
Expo Go ile QR kodu okutun veya terminalde `a` (Android emülatör) tuşuna basın.
Uygulama boşken ana ekrandaki **"Örnek Verileri Yükle"** butonu ile hazır veriler eklenebilir.

Örnek yapılandırma: `.env.example`

## Gelecek Planı
- Özel günden önce telefon bildirimi (expo-notifications)
- İlgi alanlarına göre hediye önerisi
- Mekânda kutlama planlama ve mekân önerisi
- Bir sunucu ile mağaza fiyatlarının otomatik takibi

## Kaynakça
- React Native Dokümantasyonu – https://reactnative.dev/docs
- Expo Dokümantasyonu – https://docs.expo.dev
- Expo Router – https://docs.expo.dev/router/introduction
- Convex Dokümantasyonu – https://docs.convex.dev
- Ionicons – https://ionic.io/ionicons
- MBP 221 ders notları ve ders projeleri (TKM, Yapılacaklar Listesi)
