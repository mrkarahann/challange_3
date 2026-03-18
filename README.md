# Dijital Evcil Hayvan Oyunu (React Native + Expo)

Bu repo, React Native ile geliştirilen basit bir dijital evcil hayvan oyunudur.

## Uygulama oluşturma serüveni

Bu proje tek seferde hazır bir şablondan çıkmadı; adım adım geliştirildi:

1. İlk adımda kullanıcı kendi eliyle çok basit bir `App.js` dosyası oluşturdu.
2. Sonrasında bu dosya ile Cursor'a gelip uygulamayı geliştirmemi istedi.
3. Birlikte önce temel oyunu kurduk:
   - `aclik` ve `mutluluk` durumları
   - `Besle` ve `Oyna` aksiyonları
4. Sonra kodu düzenleyip temizledik:
   - Ekran, oyun mantığı, bileşen ve stiller ayrı dosyalara ayrıldı
5. Daha sonra oyuna yeni özellikler eklendi:
   - Dinamik emoji ve durum bazlı arka plan
   - Puan sistemi
   - Oyun bitiş koşulları
   - `AsyncStorage` ile en yüksek skoru cihaza kaydetme
   - Basit animasyonlu geçişler (kart giriş efekti ve emoji animasyonu)
6. Son aşamada proje Expo yapısına alındı ve telefon üzerinde test edilebilir hale getirildi.

## Özellikler

- Açlık / mutluluk dengesine dayalı mini oyun akışı
- Duruma göre değişen emoji ve arka plan rengi
- Oyun içi puan ve kalıcı en yüksek skor
- Yeniden başlatılabilir oyun döngüsü
- Mobilde hızlı test için Expo uyumluluğu

## Proje yapısı

Temel oyun kodları bu klasörlerde:

- `App.js`
- `src/screens`
- `src/components`
- `src/game`
- `src/storage`
- `src/styles`

## GitHub'dan klonlayıp çalıştırma

### Gereksinimler

- Node.js (LTS önerilir)
- npm
- Telefonda Expo Go uygulaması (Android/iOS)

### Kurulum

```bash
git clone <repo-url>
cd DijitalPetExpo
npm install
```

### Uygulamayı başlatma

```bash
npx expo start
```

Terminalde çıkan QR kodu telefonundaki Expo Go ile okut.

## Notlar

- Bu projede giriş noktası `expo/AppEntry` üzerinden `App.js` dosyasıdır.
- `AsyncStorage` bağımlılığı projeye dahil edilmiştir.
- ADB/Android Studio olmadan da Expo Go ile test edebilirsin.

## Geliştirme önerileri

- Ses efektleri ve titreşim geri bildirimi ekleme
- Seviye sistemi ve görevler
- Günlük ödül / streak sistemi
- Çoklu evcil hayvan seçimi
