# README.md dosyası AI yardımı ile oluşturulmuştur. projenin geri kalanında AI kullanılmamıştır.

# Yaş Kontrolü Uygulaması 🎂

Basit ve şık bir yaş doğrulama web uygulaması. Kullanıcının yaşını kontrol ederek giriş izni verir veya reddeder.

## 📋 Özellikler

- ✅ Kullanıcı yaşını doğrulama
- ✅ 18 yaş altı için giriş engelleme
- ✅ 65 yaş üstü için özel izin uyarısı
- ✅ 120 yaş üstü için mantık kontrolü
- ✅ Negatif ve geçersiz yaş girişlerini kontrol etme
- ✅ Renk kodlu geri bildirim sistemi (yeşil/turuncu/kırmızı)
- ✅ Özel Zenitha font tasarımı
- ✅ Responsive ve modern arayüz

## 🚀 Kullanım

1. Projeyi klonlayın veya indirin
2. `index.html` dosyasını bir tarayıcıda açın
3. Yaşınızı girin ve "Kontrol Et" butonuna tıklayın
4. Sonucu görün!

## 📊 Yaş Kontrol Mantığı

| Yaş Aralığı | Durum | Renk |
|-------------|-------|------|
| < 0 | Geçersiz (Negatif yaş) | 🔴 Kırmızı |
| Boş/Geçersiz | Hata mesajı | 🔴 Kırmızı |
| 0-17 | Giriş yasak | 🔴 Kırmızı |
| 18-64 | Giriş serbest | 🟢 Yeşil |
| 65-120 | Özel izin gerekli | 🟠 Turuncu |
| 120+ | Mantık kontrolü | 🔴 Kırmızı |

## 🛠️ Teknolojiler

- **HTML5** - Yapı
- **CSS3** - Stil ve tasarım
- **JavaScript (ES6)** - İşlevsellik
- **Zenitha Font** - Özel tipografi

## 📁 Dosya Yapısı

```
Ödev1/
│
├── index.html          # Ana HTML dosyası
├── yashesapla.js       # JavaScript mantığı
├── zenitha.otf         # Özel font dosyası
└── README.md           # Proje dokümantasyonu
```

## 💡 Nasıl Çalışır?

1. Kullanıcı yaş bilgisini girer
2. JavaScript yaş değerini kontrol eder:
   - Geçerli bir sayı mı?
   - Negatif mi?
   - 18'den küçük mü?
   - 65'ten büyük mü?
3. Uygun mesaj ve renk ile geri bildirim verilir

## 🎨 Özellikler

- Mor (#8500f2) tema rengi
- Hover efektleri
- Smooth renk geçişleri
- Minimalist ve modern tasarım
- Detaylı kod yorumları

## 👨‍💻 Geliştirici

**Yankı M. Kılıç**  
GitHub: [@EchoKatana](https://github.com/EchoKatana)

## 📝 Lisans

Bu proje eğitim amaçlıdır.

---

⭐ Beğendiyseniz yıldız vermeyi unutmayın!
