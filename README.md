# BetaLoader for Plesk Obsidian

[![Release](https://flat.badgen.net/github/release/betaguards/betaloaderplesk?color=blue)](https://github.com/betaguards/betaloaderplesk/releases) [![Downloads](https://flat.badgen.net/github/assets-dl/betaguards/betaloaderplesk?color=green)](https://github.com/betaguards/betaloaderplesk/releases) [![Plesk](https://flat.badgen.net/badge/Plesk/Obsidian%2018+/purple)](https://github.com/betaguards/betaloaderplesk) [![PHP](https://flat.badgen.net/badge/PHP/8.1-8.6/cyan)](https://github.com/betaguards/betaloader) [![License: MIT](https://flat.badgen.net/badge/License/MIT/yellow)](./LICENSE)

> **Languages:** **English** | [Türkçe (README-TR.md)](./README-TR.md)

**Related Repositories:** [BetaGuard PHP Loader (`betaguards/betaloader`)](https://github.com/betaguards/betaloader) · [BetaGuard Encoder (`betaguards/betaencoder`)](https://github.com/betaguards/betaencoder) · [Release ZIP (`v1.0.05`)](https://github.com/betaguards/betaloaderplesk/releases/download/v1.0.05/betaguard-plesk-extension-v1.0.05.zip) · [Changelog](./CHANGELOG.md)

Official **Plesk Obsidian** extension to install, monitor, update, and remove **BetaGuard PHP Loader** across all registered **PHP-FPM** and **LiteSpeed / OpenLiteSpeed LSPHP** handlers (`PHP 8.1–8.6`, `x86_64` & `ARM64`) from a single panel screen.

- Installed once by the Plesk Administrator — all domains use BetaGuard **without root access**.
- Integrates natively with **Plesk → Tools & Settings → PHP Settings → Extensions** (`betaguard_lin_8.X on`).
- Writes a single clean `php.d/99-betaguard.ini` (`zend_extension=betaguard_lin_8.X.so`) — never edits the main `php.ini`.
- Automatically strips legacy/duplicate `betaguard` lines, replaces `.so` files **atomically** (prevents `ld.so` `SIGSEGV`), and auto-rolls back if health checks fail.
- Built-in **double-load-safe `.so`** support (`v1.0.05+`): safe even if both `extension=` and `zend_extension=` exist alongside `ionCube` and `OPcache`.

---

## Screenshot

![BetaLoader Plesk Extension](./screen/betaloader-plesk.png)

---

## One-Line Plesk Installation

Run as `root` via SSH on your Plesk server:

```bash
curl -fsSL https://raw.githubusercontent.com/betaguards/betaloaderplesk/main/install.sh | sudo bash
```

Install the latest release dynamically:

```bash
curl -fsSL https://raw.githubusercontent.com/betaguards/betaloaderplesk/main/install.sh | sudo BETALOADER_PLESK_VERSION=latest bash
```

### Manual ZIP Installation (CLI)

```bash
curl -fsSL -o /tmp/betaguard-plesk-extension-v1.0.05.zip https://github.com/betaguards/betaloaderplesk/releases/download/v1.0.05/betaguard-plesk-extension-v1.0.05.zip
sudo plesk bin extension --install /tmp/betaguard-plesk-extension-v1.0.05.zip
rm -f /tmp/betaguard-plesk-extension-v1.0.05.zip
```

### Manual Upload (Plesk UI)

1. Download [`betaguard-plesk-extension-v1.0.05.zip`](https://github.com/betaguards/betaloaderplesk/releases/download/v1.0.05/betaguard-plesk-extension-v1.0.05.zip).
2. Open **Plesk → Extensions → My Extensions → Upload Extension**.
3. Upload the `.zip` file, then open **BetaLoader** from the left sidebar or My Extensions.

### Uninstall Extension

```bash
curl -fsSL https://raw.githubusercontent.com/betaguards/betaloaderplesk/main/install.sh | sudo bash -s -- --uninstall
```

---

## How It Works

1. Lists every PHP handler registered in `plesk bin php_handler --list` (grouped by `php.ini`, including `lsphp-8.2`..`8.5`, `plesk-php81`..`85`, and clickable links to `/cp/php/extensions/id/...`).
2. Clicking **Kur (Install)** downloads the matching `.so` binary from [`betaguards/betaloader`](https://github.com/betaguards/betaloader/releases), verifies **SHA-256**, installs it atomically (`install` + `mv`), removes any stray `betaguard` entries from the handler's `php.ini`, writes `php.d/99-betaguard.ini`, runs a load health check, reloads PHP-FPM / LiteSpeed, and refreshes Plesk PHP handlers (`plesk bin php_handler --reread`).
3. Clicking **Kaldır (Uninstall)** removes `99-betaguard.ini` and `betaguard_lin_*.so`, reloads the handler, and refreshes Plesk.
4. **Güncelleme Denetle / Son Sürüme Güncelle** dynamically checks [`betaguards/betaloader`](https://github.com/betaguards/betaloader/releases/latest) and updates installed loaders in one click.

---

## Ecosystem Links

- **BetaGuard PHP & Node.js Loaders (`install.sh` / `install.ps1` / `.so` / `.dll` / `.node`):** [https://github.com/betaguards/betaloader](https://github.com/betaguards/betaloader)
- **BetaGuard Encoder (Windows Desktop GUI & Linux/Windows CLI):** [https://github.com/betaguards/betaencoder](https://github.com/betaguards/betaencoder)
- **BetaLoader Plesk Extension:** [https://github.com/betaguards/betaloaderplesk](https://github.com/betaguards/betaloaderplesk)

## License

MIT License — see [LICENSE](./LICENSE).
