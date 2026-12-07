# Kultour

Etkinlik keşfi, etkinlik çevresi rotası ve bilet devri için mobil uygulama prototipi. Masaüstünde yalnızca telefon çerçevesi görünür, gerçek telefonda tam ekran çalışır.

## Ne yapıyor?

| Problem | Çözüm | Nerede? |
| --- | --- | --- |
| Şehirdeki kültürel etkinliklerden haberdar olamıyoruz | Konuma ve ilgi alanına göre akış, belediye/organizatör etiketleri, sponsorlu öne çıkanlar. Kullanıcı duyduğu etkinliği ekler, **jeton** kazanır (uygulama içi harcanır) | Ana sayfa, Ara (şehir + tarih + tür), "Etkinlik ekle" |
| Etkinlikten önce/sonra nereyi gezeceğimi bilmiyorum | Etkinlik saatine göre rota: duraklar, aralarındaki süreler, "yola çık" saati. Ulaşım için Google Maps ve Yandex Go'ya yönlendirme | Etkinlik detayı → Çevre & Rota, şehir rehberi |
| Gidemediğim biletim boşa gidiyor | Bileti sisteme yükle: ya alıcı bul (%10 komisyon) ya da Kultour garantili satın alsın (₺1.500 → ₺1.000). Kazanç **nakit** bakiyeye geçer | Profil → Biletlerim → Bileti sat |

Alt çubuk: **Ana Sayfa** (sol), **Ara** (orta), **Profil** (sağ).

**Dil:** Türkçe ve Almanca. Ana sayfadaki **TR/DE** düğmesinden ya da Profil → Hesap → **Dil** menüsünden değiştirilir; seçim tarayıcıda hatırlanır. Tarayıcı dili Almancaysa uygulama ilk açılışta Almanca başlar.

Etkinlikler, mekânlar ve fiyatlar örnek veridir. Tarihler her açılışta bugüne göre hesaplanır. Durum (biletler, bakiye, eklenen etkinlikler) tarayıcıda `localStorage`'da saklanır; Profil → Hesap → **Demo verisini sıfırla** ile sıfırlanır.

## Yerelde çalıştırma

```bash
npm start          # http://localhost:3000
PORT=8080 npm start
```

Bağımlılık yoktur (`npm install` gerekmez). Node 18 veya üstü yeterlidir.

## Railway'e yayınlama (GitHub üzerinden)

1. Bu klasörü bir GitHub deposuna gönderin:
   ```bash
   git init && git add . && git commit -m "Kultour prototipi"
   git branch -M main
   git remote add origin git@github.com:<kullanici>/<depo>.git
   git push -u origin main
   ```
2. Railway'de **New Project → Deploy from GitHub repo** deyip depoyu seçin. Railway `package.json` içindeki `start` komutunu otomatik algılar; ek ayar gerekmez.
3. Servis sayfasında **Settings → Networking → Generate Domain** ile herkese açık adres alın.
4. Sonraki her `git push` otomatik yeniden yayınlar.

Sunucu `PORT` ortam değişkenini kullanır (Railway verir) ve `/health` adresinde sağlık kontrolü sunar.

## Yapı

```
server.js        Bağımlılıksız statik sunucu
public/
  index.html     Telefon çerçevesi
  style.css
  data.js        Şehirler, etkinlikler, mekânlar, örnek bilet ve ilanlar
  i18n.js        Dil desteği: arayüz metinleri (TR/DE) ve örnek verinin Almanca çevirileri
  app.js         Ekranlar, rota planlama, bilet satış akışı
```
