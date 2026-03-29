# Witness — Product Requirements Document

**Version:** 1.0  
**Date:** Mart 2026  
**Status:** Brainstorm → Design

---

## 1. Ürün Özeti

Witness, habit takibini sosyal hesap verebilirlikle birleştiren bir iOS uygulamasıdır. Mevcut habit tracker'lardan temel farkı şudur: **sen kendin "yaptım" diyemezsin.** Seçtiğin witness'lardan birinin onayı olmadan o günün habit'i sayılmaz.

### Temel Döngü

```
Habit oluştur
  → Witness davetle (max 5 kişi / habit)
    → Her gün kaydet (not veya fotoğraf)
      → Witness bildirim alır
        → Onaylar ya da kanıt ister
          → Grid dolar (damgalanmış hücre)
```

### Hedef Kitle

- 18–30 yaş, mobil-first kullanıcılar
- Habit tracker deneyen ama bırakanlar
- Arkadaşlarıyla bağlantıda kalmak isteyen, sosyal motivasyon arayanlar

### Monetizasyon

- Freemium: 3 habit + 3 witness ücretsiz
- Pro ($2.99/ay veya $19.99/yıl): Sınırsız habit, sınırsız witness, win card arşivi, istatistikler, widget

---

## 2. Design System

### 2.1 Renk Paleti

```
// Arka planlar
--bg-primary:     #F7F5F2   // Ana ekran — krem beyaz
--bg-secondary:   #F0EDE8   // Kart arka planı
--bg-tertiary:    #E8E4DE   // Input, ikincil yüzeyler

// Metin
--text-primary:   #1A1A18   // Ana metin
--text-secondary: #6B6560   // İkincil metin
--text-tertiary:  #A8A39C   // Placeholder, hint

// Kenar
--border-default: #E0DCD6   // 0.5px border
--border-focus:   #1A1A18   // Aktif input

// Aksan
--accent:         #1A1A18   // Butonlar, CTAlar
--accent-inv:     #F7F5F2   // Buton üzeri metin

// Grid hücre durumları
--cell-empty:     #F0EDE8   // Boş
--cell-pending:   #F0EDE8   // Bekliyor (dashed border)
--cell-rejected:  #E8E4DE   // Onaylanmadı (soluk)
--cell-self:      #1A1A18   // Kendin tamamladın
--cell-stamped:   #1A1A18   // Witness damgası (+ halka)

// Durum renkleri
--status-pending: #D4A84B   // Sarı — bekliyor
--status-ok:      #1A1A18   // Onaylandı
--status-error:   #C44B4B   // Reddedildi / süresi doldu
```

### 2.2 Tipografi

**Font:** SF Pro (iOS native) — ayrıca yüklenecek font yok

```
// Başlıklar
--text-large-title:  34px / 700 / -0.5px    // Ana ekran başlığı
--text-title-1:      28px / 600 / -0.4px    // Sayfa başlıkları
--text-title-2:      22px / 600 / -0.3px    // Bölüm başlıkları
--text-title-3:      20px / 500 / -0.2px    // Kart başlıkları

// Gövde
--text-body:         17px / 400 / 0px       // Ana içerik
--text-callout:      16px / 400 / 0px       // Vurgulu içerik
--text-subheadline:  15px / 400 / 0px       // Kart alt metni
--text-footnote:     13px / 400 / 0px       // Etiketler
--text-caption-1:    12px / 400 / 0px       // İkincil bilgi
--text-caption-2:    11px / 400 / 0.06px    // En küçük etiket
```

### 2.3 Spacing

**Base unit: 4px**

```
--space-1:  4px
--space-2:  8px
--space-3:  12px
--space-4:  16px
--space-5:  20px
--space-6:  24px
--space-8:  32px
--space-10: 40px
--space-12: 48px
--space-16: 64px
```

### 2.4 Border Radius

```
--radius-sm:  6px    // Hücreler, badge
--radius-md:  10px   // Küçük kartlar
--radius-lg:  14px   // Ana kartlar
--radius-xl:  20px   // Modal, sheet
--radius-full: 9999px // Pill, avatar
```

### 2.5 Grid Hücre Boyutları

```
// Yıllık ısı haritası (52 hafta × 7 gün)
--cell-size-sm: 10px   // Yıllık görünüm
--cell-size-md: 14px   // Aylık görünüm
--cell-size-lg: 28px   // Haftalık / detay
--cell-gap:     3px
```

### 2.6 Animasyonlar

```
--anim-fast:    150ms ease-out    // Tap feedback
--anim-normal:  280ms ease-out    // Geçişler
--anim-slow:    480ms ease-out    // Modal açılış
--anim-spring:  cubic-bezier(0.34, 1.56, 0.64, 1)  // Damga animasyonu
```

---

## 3. Navigasyon Yapısı

```
Tab Bar (4 sekme)
├── Habitler    (ana ekran)
├── Feed        (arkadaş aktivitesi)
├── Bildirimler (onay istekleri)
└── Profil      (ayarlar + istatistikler)
```

Tab bar: şeffaf arka plan, 0.5px üst kenar, SF Symbols ikonlar, aktif durum koyu.

---

## 4. Ekranlar

---

### 4.1 Onboarding

**Amaç:** Kullanıcıyı 60 saniyede ürünün core mekaniğini anlayıp ilk habitini oluşturmaya götürmek.

**Akış (4 ekran):**

#### Ekran 1 — Karşılama

- Tam ekran, krem arka plan
- Büyük logo: "Witness" (serif, 48px)
- Alt başlık: "Arkadaşların senin en iyi habit tracker'ın."
- Tek buton: "Başla" (tam genişlik, koyu)
- Alt metin: "Zaten hesabın var mı? Giriş yap" (tıklanabilir)

#### Ekran 2 — Mekanik açıklaması

- 3 adımlı yatay carousel
- Her adım: büyük ikon + 1 cümle
  - "Habitini oluştur"
  - "Arkadaşını witness seç"
  - "Onayı bekle, grid dolsun"
- Alt: sayfa göstergesi + "Devam" butonu

#### Ekran 3 — Kullanıcı adı oluştur

- Başlık: "Seni nasıl çağıralım?"
- Kullanıcı adı input (@ prefix ile)
- Real-time uygunluk kontrolü (yeşil tik / kırmızı X)
- Kural: harf, rakam, alt çizgi. 3–20 karakter.
- Devam butonu (kullanıcı adı alınınca aktif)

#### Ekran 4 — İlk habit oluştur

- Başlık: "İlk habitini ekle"
- Emoji seçici + isim input
- Sıklık seçici: Her gün / Hafta içi / Özel
- "Witness ekle" — opsiyonel, atlanabilir
- "Başla" butonu

---

### 4.2 Habitler (Ana Ekran)

**Tab:** Habitler  
**Amaç:** Kullanıcının tüm habitlerini, günlük durumlarını ve streak bilgilerini görmesi.

#### Header

- Large Title: "Habitler" (34px, bold)
- Sağ üst: + butonu (yeni habit ekle)
- Alt satır: bugünün tarihi (footnote, secondary)

#### Günlük Özet Kartı

- Tam genişlik, bg-secondary
- "Bugün: X / Y tamamlandı"
- Yatay progress bar
- Bekleyen onay varsa: sarı badge "X onay bekliyor"

#### Habit Listesi

Her habit kartı:

```
┌─────────────────────────────────────┐
│ [emoji] Koşu              12 🔥     │
│                                     │
│ ██ ██ ██ ░░ ██ ██ ██ ██ ██ ██ ██ ░ │  ← mini grid (son 14 gün)
│                                     │
│ Witness: SE AK +2    [Kaydet →]     │
└─────────────────────────────────────┘
```

**Kart detayları:**

- Sol: emoji (28px)
- Başlık: habit adı (15px / 500)
- Sağ: streak sayısı + alev ikonu
- Grid: son 14 günün mini hücreleri (14px)
- Alt: witness avatarları (20px daire, max 3 görünür, fazlası "+N")
- Sağ alt: "Kaydet" butonu — bugün kaydedilmemişse aktif, kaydedilmişse durum gösterir

**Bugün kaydedilmemiş → kart hafifçe vurgulu**  
**Witness onayı bekliyor → sağ üstte sarı nokta**  
**Witness damgalandı → yeşil tik animasyonu**

#### Boş Durum

- Merkezi illüstrasyon (basit ikon)
- "Henüz habit yok"
- "İlk habitini ekle" butonu

---

### 4.3 Habit Detay Ekranı

**Açılış:** Habit kartına tap.

#### Header

- Geri oku + habit emojisi + adı
- Sağ: "···" (düzenle / sil / arşivle)

#### Streak Bilgisi

- Büyük sayı: "12" (34px / bold)
- Alt metin: "gün streak"
- Yanında: en uzun streak bilgisi

#### Isı Haritası (Ana Grid)

- Segmented control: Hafta / Ay / Yıl
- **Hafta görünümü:** 7 büyük hücre (28px), gün isimleri
- **Ay görünümü:** 28–31 orta hücre (14px)
- **Yıl görünümü:** 52×7 küçük hücre (10px), ay etiketleri

**Hücre renkleri:**

- Boş: açık bej, kenar çizgisi
- Bekliyor: bej, kesik kenar
- Onaylanmadı: soluk bej, içi küçük dolu
- Kendin: tam koyu
- Witness damgası: tam koyu + içinde beyaz halka

Hücreye uzun basınca: tooltip (tarih + durum + kim onayladı)

#### Win Card Arşivi

- Başlık: "Kazanımlar"
- Yatay scroll, kart formatı
- Her win card: emoji + tarih + not + o günün onaylayan witness avatarı
- "+ Tümünü gör" linki

#### Witness Paneli

- "Witness'ların" başlığı
- Liste: ad + onay oranı + son aktivite
- "Witness Ekle" butonu (5'e kadar)

---

### 4.4 Habit Oluştur / Düzenle Ekranı

**Açılış:** + butonu veya habit düzenleme.  
**Sunum:** Bottom sheet (yarı ekran → tam ekrana uzatılabilir)

#### Form Alanları

**1. Emoji + İsim**

- Büyük emoji seçici (tap → emoji picker)
- İsim input (placeholder: "Koşu, Meditasyon...")

**2. Sıklık**

- Segmented: Her gün / Hafta içi / Özel
- Özel seçilirse: haftanın günleri toggle

**3. Hatırlatıcı**

- Switch: Açık / Kapalı
- Açıksa: saat seçici

**4. Görünürlük**

- 3 seçenek (radio):
  - Herkese açık (feed'de görünür)
  - Sadece witness'lara görünür
  - Gizli (sadece sen)

**5. Witness (opsiyonel)**

- "Witness ekle" butonu
- Eklenen witness'lar chip olarak görünür
- Max 5, sil butonu ile kaldırılabilir

#### Butonlar

- "Kaydet" (tam genişlik, koyu)
- "İptal" (text button, üstte)

---

### 4.5 Kayıt Ekranı (Habit Entry)

**Açılış:** Habit kartındaki "Kaydet" butonu.  
**Sunum:** Bottom sheet

#### Üst Alan

- Habit emoji + adı
- Bugünün tarihi

#### Not Alanı

- Multiline text input
- Placeholder: "Bugün nasıldı?"
- Opsiyonel — geçilebilir

#### Fotoğraf Alanı

- "Fotoğraf ekle" — opsiyonel
- Tap → kamera / galeri seçimi
- Seçilen fotoğraf küçük önizleme olarak görünür, kaldırılabilir

#### Kaydet Butonu

- "Kaydet ve witness'lara gönder"
- Alt not: "Witness'larından biri onaylamadan sayılmaz"

#### Sadece "Kendin" Kaydet Modu

- Küçük link: "Witness onayı olmadan kaydet"
- Tap → uyarı: "Bu kayıt damgasız görünecek. Devam et?"

---

### 4.6 Witness Onay Ekranı

**Açılış:** Bildirimden veya feed'deki "Onayla" butonundan.  
**Sunum:** Full screen modal

#### Üst Alan

- Kişi adı + avatarı
- Habit adı + emojisi
- Kayıt zamanı

#### Geçmiş Grid

- Son 14 günün mini grid'i
- Bugünün hücresi vurgulu (bekliyor durumu)

#### Kayıt İçeriği

- Not varsa: metin kutusu
- Fotoğraf varsa: tam genişlik görsel

#### Aksiyon Butonları

- Büyük: "Onayla" (koyu)
- Küçük: "Fotoğraf İste" (outline) — sadece fotoğraf yoksa görünür
- En altta: "Reddet" (text, kırmızı)

**Onaylama animasyonu:**  
Tap → buton küçülür → "✓" ikonuna dönüşür → grid'de o günün hücresi damgalanma animasyonu (halka içe doğru büyür) → haptic feedback

---

### 4.7 Witness Seçim Ekranı

**Açılış:** Habit oluşturma veya habit detayındaki "Witness Ekle".

#### Arama

- Search bar (sayfanın üstü)
- Kullanıcı adı ile arama
- Sonuçlar: avatar + kullanıcı adı + ortak arkadaş sayısı

#### Mevcut Witness'lar

- Liste formatı
- Her satır: avatar + ad + durum (kabul etti / bekliyor)
- Kaydırarak sil

#### Slot Göstergesi

- "3 / 5 witness seçildi"
- 5 nokta, dolular koyu

---

### 4.8 Feed Ekranı

**Tab:** Feed  
**Amaç:** Arkadaşların habit aktivitesini ve bekleyen onay isteklerini görmek.

#### Segmented Control

- "Hepsi" / "Onay Bekliyor"

#### Feed Kartları

**Tip 1 — Onay Bekliyor (üstte, vurgulu)**

```
┌─ Selin · Meditasyon ───── 12 dk önce ─┐
│                                        │
│  [not veya fotoğraf alanı]             │
│                                        │
│  ░ ■ ■ ░ ■ ■ ■ ■ ■ ■ ░ ░ ■ [·]       │ ← mini grid
│                                        │
│  8 gün streak         [Onayla →]       │
└────────────────────────────────────────┘
```

**Tip 2 — Arkadaş aktivitesi (normal)**

```
┌─ Ahmet · Kitap ────────── 2 saat önce ┐
│                                        │
│  ░ ░ ■ ★ ★ ★ ■ ■ ★ ★ ■ ■ ■ ■        │ ← ★ = damgalanmış
│  5 gün streak                          │
└────────────────────────────────────────┘
```

**Tip 3 — Witness daveti**

```
┌─ Mert seni davet etti ─────────── Dün ┐
│  "Koşu" habitine witness olmamı        │
│   istiyor                              │
│                                        │
│  [Kabul et]           [Reddet]         │
└────────────────────────────────────────┘
```

#### Boş Durum

- "Henüz arkadaş yok"
- "Arkadaş ekle" butonu

---

### 4.9 Arkadaş Profil Ekranı

**Açılış:** Feed'de isim/avatara tap.

#### Header

- Avatar (büyük, 64px)
- Kullanıcı adı + ad
- İstatistik satırı: X aktif habit · Y toplam streak · Z damga

#### Witness Durumu (varsa)

- "Senin witness'ın" / "Sen onun witness'ısın" badge

#### Habit Listesi

- Her habit:
  - İsim + emoji
  - Görünürlük durumuna göre:
    - **Herkese açık:** mini grid görünür
    - **Sadece witness'lara:** eğer sen witness'san görünür, değilsen "Sadece witness'lar görebilir"
    - **Gizli:** liste bile görünmez
  - Witness iseniz: "Witness'ın" badge

#### Arkadaşlık Butonları

- Arkadaş değilse: "Arkadaş Ekle"
- İstek gönderildiyse: "İstek Gönderildi"
- Arkadaşsa: "Mesaj" / "Witness Ol" (uygun habit varsa)

---

### 4.10 Bildirimler Ekranı

**Tab:** Bildirimler

#### Gruplandırma

- **Bugün**
- **Bu Hafta**
- **Eskiler**

#### Bildirim Tipleri

| Tip                 | İçerik                                   | Aksiyon                |
| ------------------- | ---------------------------------------- | ---------------------- |
| Witness onay isteği | "Selin meditasyon kaydetti"              | Onayla / Fotoğraf İste |
| Onaylandı           | "Ahmet koşunu onayladı 🔥"               | Habit detayına git     |
| Fotoğraf istendi    | "Mert fotoğraf istedi"                   | Ekle ve gönder         |
| Reddedildi          | "Bugünkü koşu onaylanmadı"               | —                      |
| Witness daveti      | "Can seni davet etti"                    | Kabul / Reddet         |
| Arkadaşlık isteği   | "Zeynep arkadaş olmak istiyor"           | Kabul / Reddet         |
| Streak hatırlatma   | "Koşu streak'in tehlikede! 3 saat kaldı" | Kaydet                 |

#### Bildirim Kartı Tasarımı

- Sol: avatar veya emoji (36px)
- Sağ üst: zaman
- Başlık: bold, 1 satır
- Alt: açıklama, 2 satır max
- Inline aksiyon butonları (sadece işlem gerektirenlerde)

---

### 4.11 Profil Ekranı

**Tab:** Profil

#### Üst Alan

- Avatar + kullanıcı adı + düzenle butonu
- İstatistik grid (2×2):
  - Aktif habit sayısı
  - Toplam damga sayısı
  - En uzun streak
  - Bu ayki tamamlama oranı

#### Yıllık Aktivite Haritası

- Tüm habitler birleşik yıllık ısı haritası
- Renk yoğunluğu: o gün kaç habit tamamlandı

#### Win Card Showcase

- Son 5 win card (yatay scroll)
- "Tümünü gör" linki

#### Bölümler

- Arkadaşlarım (X kişi)
- Ayarlar
- Pro'ya Geç (freemium kullanıcısı için)
- Çıkış Yap

---

### 4.12 Ayarlar Ekranı

#### Hesap

- Kullanıcı adını değiştir
- Avatar değiştir

#### Bildirimler

- Witness onay isteği — Açık/Kapalı
- Onaylandı bildirimi — Açık/Kapalı
- Streak hatırlatma — Açık/Kapalı + saat seçici
- Arkadaşlık isteği — Açık/Kapalı

#### Gizlilik

- Varsayılan habit görünürlüğü
- Arkadaş isteklerini kim gönderebilir (Herkes / Kimse)

#### Veri

- Verilerimi dışa aktar (JSON)
- Hesabı sil

#### Uygulama

- Dark/Light/System tema
- Hakkında / Versiyon
- Kullanım Koşulları / Gizlilik Politikası

---

## 5. Bileşen Kütüphanesi

### 5.1 Habit Grid Hücresi

```
Boyutlar: 10 / 14 / 28px (bağlama göre)
Radius: 2px (sm), 3px (md), 5px (lg)

Durumlar:
  empty     → bg: --cell-empty, border: 0.5px solid --border-default
  pending   → bg: --cell-empty, border: 0.5px dashed --border-focus, opacity 0.6
              içinde: 4px dolu nokta (center)
  rejected  → bg: --cell-rejected, opacity 0.4
              içinde: 8px dolu kare (center)
  self      → bg: --cell-self, border: none
  stamped   → bg: --cell-stamped, border: none
              içinde: beyaz daire halkası (diameter: hücrenin %55'i, stroke: 1.5px)
```

### 5.2 Avatar

```
Boyutlar: 20 / 28 / 36 / 44 / 64px
Radius: tam daire
Placeholder: baş harfler (2 harf), renkli arka plan (kullanıcı adından deterministik)
```

### 5.3 Butonlar

```
Primary:
  bg: --accent, text: --accent-inv
  padding: 14px 24px, radius: --radius-md
  font: 17px / 600

Secondary (outline):
  bg: transparent, border: 1px solid --border-default
  text: --text-primary

Destructive:
  bg: transparent, text: #C44B4B

Text:
  bg: transparent, text: --text-secondary, underline
```

### 5.4 Streak Badge

```
Koyu arka plan (#1A1A18)
Beyaz metin (12px / 600)
Alev ikonu (SF Symbol: flame.fill)
Radius: --radius-full
Padding: 4px 8px
```

### 5.5 Win Card

```
Arka plan: beyaz
Border: 0.5px solid --border-default
Radius: --radius-lg
Padding: 16px

İçerik:
  - Emoji (28px)
  - Başlık: habit adı (15px / 500)
  - Tarih (12px, secondary)
  - Not (13px, opsiyonel)
  - Onaylayan witness avatarı (20px, sağ alt)
  - Damga ikonunu (sağ üst, subtle)
```

### 5.6 Feed Kartı

```
Arka plan: beyaz
Border: 0.5px solid --border-default
Radius: --radius-lg
Padding: 12px 14px
Margin: 8px 0

Header:
  - Avatar (24px)
  - İsim + habit adı (13px / 500)
  - Zaman (11px, tertiary)

Body:
  - Not veya fotoğraf (opsiyonel)
  - Mini grid (14px hücreler)
  - Streak (11px, secondary)

Footer (onay bekleniyorsa):
  - "Onayla" butonu (sağa hizalı)
```

---

## 6. Kullanıcı Akışları

### 6.1 İlk Kullanım

```
Splash → Onboarding 1 → 2 → 3 (kullanıcı adı) → 4 (ilk habit) → Ana Ekran
```

### 6.2 Habit Kaydetme

```
Ana Ekran → "Kaydet" butonu → Kayıt Sheet
  → Not yaz (opsiyonel)
  → Fotoğraf ekle (opsiyonel)
  → "Kaydet ve Gönder"
    → Witness'lara bildirim gider
    → Kart "Bekliyor" durumuna geçer
```

### 6.3 Witness Onaylama

```
Bildirim → Onay Ekranı
  → Kaydı incele
  → "Onayla" tap
    → Damga animasyonu
    → Grid hücresi güncellenir
    → Kullanıcıya bildirim gider
```

### 6.4 Arkadaş Ekleme

```
Feed (boş durum) veya Profil → "Arkadaş Ekle"
  → Kullanıcı adı ara
  → Profile git
  → "Arkadaş Ekle" tap
    → İstek gönderildi
    → Karşı taraf bildirim alır
    → Kabul edince feed'e eklenir
```

### 6.5 Witness Atama

```
Habit Detay → "Witness Ekle"
  → Kullanıcı adı ara
  → Kişiyi seç
    → Davet bildirimi gider
    → Kabul edince witness listesine eklenir
```

---

## 7. Etkileşim Detayları (Micro-interactions)

### Damga Animasyonu (en kritik)

```
1. Witness "Onayla" tap → buton scale: 0.96 (150ms)
2. Buton → "✓" ikonuna morphs (280ms, ease-out)
3. Grid hücresinde:
   a. Hücre rengi koyu olmaya başlar (200ms)
   b. Beyaz halka dışarıdan içe doğru çizilir (400ms, spring)
   c. Hafif pulse (scale 1.1 → 1.0, 200ms)
4. Haptic: medium impact
5. Feed kartı "Onaylandı" durumuna geçer
```

### Streak Güncelleme

```
Yeni streak rekoru kırılınca:
- Alev ikonu büyür (scale 1.3 → 1.0, 400ms, spring)
- Kısa confetti (3 partikül, subtle)
- Toast: "Yeni rekor! X gün 🔥"
```

### Onaylanmama

```
24 saat dolunca:
- Grid hücresi soluklaşır (fade, 500ms)
- Bildirim: "Bugünkü [habit] onaylanmadı. Yarın tekrar dene."
- Kart durumu güncellenir (sessizce)
```

### Kaydet Butonu

```
Habit zaten kaydedilmişse:
  - Bekliyor: sarı nokta + "Onay Bekleniyor"
  - Onaylandı: yeşil tik + "Onaylandı"
  - Reddedildi: kırmızı ikon + "Onaylanmadı"
```

---

## 8. Bildirim Stratejisi

### Push Bildirimleri

| Tetikleyici            | Başlık                        | Gövde                                         | Öncelik |
| ---------------------- | ----------------------------- | --------------------------------------------- | ------- |
| Witness onay isteği    | "[İsim] senden onay bekliyor" | "[Habit] kaydini onaylamanı istiyor"          | Yüksek  |
| Kendi kaydın onaylandı | "🔥 [Streak] günlük streak!"  | "[İsim] [habit]ini onayladı"                  | Normal  |
| Fotoğraf istendi       | "[İsim] kanıt istiyor"        | "[Habit] için fotoğraf gönder"                | Yüksek  |
| Streak tehlikede       | "Streak'in tehlikede!"        | "[Habit] için X saat kaldı"                   | Yüksek  |
| Witness daveti         | "[İsim] seni davet etti"      | "[Habit] habitine witness olmak ister misin?" | Normal  |
| Arkadaşlık isteği      | "Yeni istek"                  | "[İsim] arkadaş olmak istiyor"                | Düşük   |

### Bildirim Saatleri

- Streak hatırlatma: kullanıcı seçer, default 21:00
- Onay isteği: anlık
- Günlük özet: opsiyonel, 20:00

---

## 9. Veri Modelleri (Özet)

```swift
// User
struct User {
  id: UUID
  username: String
  displayName: String?
  avatarURL: URL?
  createdAt: Date
}

// Habit
struct Habit {
  id: UUID
  userId: UUID
  name: String
  emoji: String
  frequency: Frequency    // daily, weekdays, custom
  customDays: [Weekday]?
  visibility: Visibility  // public, witnessOnly, private
  reminderTime: Date?
  isArchived: Bool
  createdAt: Date
}

// HabitEntry
struct HabitEntry {
  id: UUID
  habitId: UUID
  date: Date
  note: String?
  photoURL: URL?
  status: EntryStatus     // pending, approved, rejected, selfApproved
  approvedBy: UUID?       // witness userId
  approvedAt: Date?
}

// WitnessRelation
struct WitnessRelation {
  id: UUID
  habitId: UUID
  witnessId: UUID
  status: RelationStatus  // invited, active, declined
  invitedAt: Date
  acceptedAt: Date?
}

// Friendship
struct Friendship {
  id: UUID
  requesterId: UUID
  receiverId: UUID
  status: FriendStatus    // pending, accepted, declined
  createdAt: Date
}
```

---

## 10. MVP Scope

### V1'e Giren (Zorunlu)

- [x] Onboarding + kullanıcı adı oluşturma
- [x] Habit oluştur / düzenle / sil
- [x] Habit kayıt (not + opsiyonel fotoğraf)
- [x] Witness sistemi (davet, onay, fotoğraf isteme)
- [x] Grid görünümü (haftalık + aylık)
- [x] 5 grid hücre durumu
- [x] Feed (arkadaş aktivitesi + onay bekleyenler)
- [x] Bildirimler ekranı
- [x] Arkadaş ekleme (kullanıcı adıyla)
- [x] Arkadaş profil ekranı
- [x] Kendi profil ekranı

### V2'ye Ertelenen

- [ ] Win card arşivi (detaylı)
- [ ] Yıllık ısı haritası
- [ ] İstatistikler
- [ ] Mood tracking
- [ ] Widget (home screen)
- [ ] iCloud sync
- [ ] Veri dışa aktarma

### V3+

- [ ] Grup habitler
- [ ] Milestone rozetleri
- [ ] Apple Health entegrasyonu

---

## 11. Freemium Sınırları

| Özellik               | Ücretsiz  | Pro                       |
| --------------------- | --------- | ------------------------- |
| Aktif habit           | 3         | Sınırsız                  |
| Witness / habit       | 3         | 5                         |
| Grid görünümü         | Haftalık  | Haftalık + Aylık + Yıllık |
| Win card arşivi       | Son 7 gün | Tüm zamanlar              |
| İstatistikler         | —         | ✓                         |
| Widget                | —         | ✓                         |
| Bildirim özelleştirme | Temel     | Gelişmiş                  |

---

_Son güncelleme: Mart 2026_  
_Rol: PM + UI Designer + UX Architect + Behavioral Nudge + Whimsy_
