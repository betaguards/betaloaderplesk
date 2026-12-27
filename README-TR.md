# BetaLoader Plesk Obsidian Eklentisi

[![Sürüm](https://flat.badgen.net/github/release/betaguards/betaloaderplesk?label=S%C3%BCr%C3%BCm&color=blue)](https://github.com/betaguards/betaloaderplesk/releases) [![İndirme](https://flat.badgen.net/github/assets-dl/betaguards/betaloaderplesk?label=%C4%B0ndirme&color=green)](https://github.com/betaguards/betaloaderplesk/releases) [![Plesk](https://flat.badgen.net/badge/Plesk/Obsidian%2018+/purple)](https://github.com/betaguards/betaloaderplesk) [![PHP](https://flat.badgen.net/badge/PHP/8.1-8.6/cyan)](https://github.com/betaguards/betaloader) [![Lisans: MIT](https://flat.badgen.net/badge/Lisans/MIT/yellow)](./LICENSE)

> **Diller:** [English (README.md)](./README.md) | **Türkçe**

**İlgili Depolar:** [BetaGuard PHP Loader (`betaguards/betaloader`)](https://github.com/betaguards/betaloader) · [BetaGuard Encoder (`betaguards/betaencoder`)](https://github.com/betaguards/betaencoder) · [Release ZIP (`v1.0.05`)](https://github.com/betaguards/betaloaderplesk/releases/download/v1.0.05/betaguard-plesk-extension-v1.0.05.zip) · [Değişiklik Günlüğü](./CHANGELOG.md)

Sunucudaki tüm kayıtlı **PHP-FPM** ve **LiteSpeed / OpenLiteSpeed LSPHP** işleyicilerine (`PHP 8.1–8.6`, `x86_64` ve `ARM64`) tek panelden **BetaGuard PHP Loader** kurmak, güncellemek, durumunu izlemek ve kaldırmak için resmi **Plesk Obsidian** eklentisidir.

- Plesk yöneticisi bir kez kurar; tüm alan adları **root erişimi olmadan** kullanır.
- **Plesk → Araçlar ve Ayarlar → PHP Ayarları → Uzantılar** altında **`betaguard_lin_8.X on`** olarak görünür.
- Ana `php.ini` dosyasını bozmadan yalnızca ek dizindeki **`php.d/99-betaguard.ini`** (`zend_extension=betaguard_lin_8.X.so`) dosyasına yazar.
- Eski/çift `betaguard` satırlarını otomatik temizler, `.so` dosyasını **atomik** (`install` + `mv`) günceller (`ld.so` `SIGSEGV` önler) ve doğrulama başarısız olursa otomatik geri alır.
- **`v1.0.05+` çift yükleme korumalı `.so`** uyumludur: `ionCube` ve `OPcache` açıkken yanlışlıkla `extension=` + `zend_extension=` birlikte tanımlansa bile çökmez.

---

## Ekran Görüntüsü

![BetaLoader Plesk Eklentisi](./screen/betaloader-plesk.png)

---

## Tek Satır Plesk Kurulumu

Plesk sunucunuzda `root` SSH oturumunda çalıştırın:

```bash
curl -fsSL https://raw.githubusercontent.com/betaguards/betaloaderplesk/main/install.sh | sudo bash
```

En son sürümü dinamik olarak kurmak için:

```bash
curl -fsSL https://raw.githubusercontent.com/betaguards/betaloaderplesk/main/install.sh | sudo BETALOADER_PLESK_VERSION=latest bash
```

### Manuel ZIP Kurulumu (CLI)

```bash
curl -fsSL -o /tmp/betaguard-plesk-extension-v1.0.05.zip https://github.com/betaguards/betaloaderplesk/releases/download/v1.0.05/betaguard-plesk-extension-v1.0.05.zip
sudo plesk bin extension --install /tmp/betaguard-plesk-extension-v1.0.05.zip
rm -f /tmp/betaguard-plesk-extension-v1.0.05.zip
```

### Manuel Yükleme (Plesk Arayüzü)

1. [`betaguard-plesk-extension-v1.0.05.zip`](https://github.com/betaguards/betaloaderplesk/releases/download/v1.0.05/betaguard-plesk-extension-v1.0.05.zip) dosyasını indirin.
2. **Plesk → Uzantılar → Uzantılarım → Uzantı Yükle** ekranını açın.
3. `.zip` dosyasını yükleyin ve sol menüden **BetaLoader** ekranını açın.

### Eklentiyi Kaldırma

```bash
curl -fsSL https://raw.githubusercontent.com/betaguards/betaloaderplesk/main/install.sh | sudo bash -s -- --uninstall
```

---

## Nasıl Çalışır?

1. `plesk bin php_handler --list` çıktısındaki tüm kayıtlı PHP işleyicilerini (`lsphp-8.2`..`8.5`, `plesk-php81`..`85`, `/cp/php/extensions/id/...` doğrudan bağlantılarıyla) `php.ini` bazında gruplayarak listeler.
2. **Kur** butonuna basıldığında [`betaguards/betaloader`](https://github.com/betaguards/betaloader/releases) sürümünden uygun `.so` dosyasını indirir, **SHA-256** doğrular, atomik olarak kurar, ana `php.ini` içindeki eski/çift `betaguard` satırlarını temizler, `php.d/99-betaguard.ini` yazar, sağlık kontrolü yapar, PHP-FPM / LiteSpeed servisini yeniler ve Plesk'e (`plesk bin php_handler --reread`) bildirir.
3. **Kaldır** butonuna basıldığında `99-betaguard.ini` ve `betaguard_lin_*.so` kaldırılır, servis yenilenir ve Plesk listesi güncellenir.
4. **Güncelleme Denetle / Son Sürüme Güncelle** butonları [`betaguards/betaloader`](https://github.com/betaguards/betaloader/releases/latest) üzerinden son sürümü denetler ve tek tıkla günceller.

---

## Ekosistem Bağlantıları

- **BetaGuard PHP ve Node.js Yükleyicileri (`install.sh` / `install.ps1` / `.so` / `.dll` / `.node`):** [https://github.com/betaguards/betaloader](https://github.com/betaguards/betaloader)
- **BetaGuard Encoder (Windows Masaüstü ve Linux/Windows CLI):** [https://github.com/betaguards/betaencoder](https://github.com/betaguards/betaencoder)
- **BetaLoader Plesk Eklentisi:** [https://github.com/betaguards/betaloaderplesk](https://github.com/betaguards/betaloaderplesk)

## Lisans

MIT Lisansı — ayrıntılar için [LICENSE](./LICENSE) dosyasına bakın.
