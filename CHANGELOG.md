# Changelog — BetaLoader Plesk Obsidian Extension

## v1.0.05 (2026-12-27)
- Added double-load-safe `.so` compatibility (`extension=` + `zend_extension=` alongside `ionCube` and `OPcache`).
- Switched `install.sh` and `betaguardctl` to `zend_extension=betaguard_lin_8.X.so` inside `php.d/99-betaguard.ini` (matching Plesk PHP Settings toggle requirements and `lsphp -v` banner).
- Added atomic `.so` replacement (`install` + `mv`), duplicate `php.ini` / `scan_dir` cleanup, and automatic rollback if health verification fails.
- Added `lsphp -i` fallback detection and deduplicated `installed_versions` in `check-update`.
- Added standalone repository installer (`install.sh`) and cross-links between `betaloader`, `betaloaderplesk`, and `betaencoder`.
- Fixed Plesk Obsidian CSRF headers (`X-Forgery-Protection-Token` + `forgery_protection_token`) and direct CSS/JS loading in `index.phtml`.
- Complete `plesk bin php_handler --list` view with clickable `/cp/php/extensions/id/...` links and per-handler `Kur` / `Kaldır` actions.
