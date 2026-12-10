# ADAGO tanıtım sitesi

Türkçe ve İngilizce, mobil uyumlu statik tanıtım sitesi. Ada manzaraları ve yazı tipleri yerel dosyalardan yüklenir. Mini oyun tarayıcıda çalışır.

## Önizleme

Proje dizininde şu komutu çalıştır:

```sh
python -m http.server
```

Tarayıcıda `http://localhost:8000/` adresini aç. Paket yüklemesi veya derleme gerekmez. GitHub Pages’in 404 sayfasındaki bağlantılar `/Adago-site/` altında çalışır. Bu bağlantıları yerelde denemek için siteyi `Adago-site` adlı bir alt dizinden sunup sunucuyu üst dizinde başlat.

## Sayfalar

- [Ana sayfa ve mini oyun](index.html)
- [Destek](support.html)
- [Gizlilik politikası](privacy.html)
- [Kullanım şartları](terms.html)
- [Hesap ve veri silme](account-deletion.html)
- [Çerez politikası](cookie-policy.html)
- [Sayfa bulunamadı](404.html)

## Tarayıcıda saklanan tercihler

- `adago-language`: `tr` veya `en`. Başlangıçta geçerli bir `?lang=tr` veya `?lang=en` parametresi, ardından kayıtlı tercih ve tarayıcı dili kullanılır.
- `adago-theme`: `light` veya `dark`. Kayıtlı tercih yoksa tarayıcının renk şeması tercihi kullanılır.

## GitHub Pages

İlk yayında bu dizinin içeriğini ayrı bir herkese açık GitHub deposunun `main` dalına ekle. GitHub'da **Settings → Pages → Build and deployment** bölümünden **Deploy from a branch**, **main** ve **/ (root)** seç. Sayfanın adresi yayın tamamlanınca aynı bölümde görünür.

[GitHub Pages yayın kaynağı belgeleri](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
