#!/usr/bin/env bash
# BetaLoader Plesk Obsidian Extension Installer
# Usage: curl -fsSL https://raw.githubusercontent.com/betaguards/betaloaderplesk/main/install.sh | sudo bash
set -euo pipefail

REPO="betaguards/betaloaderplesk"
VERSION="${BETALOADER_PLESK_VERSION:-v1.0.05}"
ACTION="${1:-install}"

if [[ "$(id -u)" -ne 0 ]]; then
  echo "[ERROR] Please run this installer as root (sudo)." >&2
  exit 1
fi

if ! command -v plesk >/dev/null 2>&1; then
  echo "[ERROR] Plesk CLI ('plesk') not found on this server." >&2
  exit 1
fi

if [[ "$ACTION" == "--uninstall" || "$ACTION" == "uninstall" ]]; then
  echo "[INFO] Removing BetaLoader Plesk extension..."
  plesk bin extension --uninstall betaloader
  echo "[OK] BetaLoader extension removed."
  exit 0
fi

TMP_ZIP="$(mktemp /tmp/betaloader-plesk.XXXXXX.zip)"
trap 'rm -f "$TMP_ZIP"' EXIT

URL="https://github.com/${REPO}/releases/download/${VERSION}/betaguard-plesk-extension-${VERSION}.zip"
if [[ "$VERSION" == "latest" ]]; then
  TAG="$(curl -fsSL -H "Accept: application/vnd.github+json" "https://api.github.com/repos/${REPO}/releases/latest" | sed -n 's/.*"tag_name"[[:space:]]*:[[:space:]]*"\([^"]*\)".*/\1/p' | head -n 1)"
  [[ -n "$TAG" ]] || { echo "[ERROR] Failed to resolve latest release tag." >&2; exit 1; }
  URL="https://github.com/${REPO}/releases/download/${TAG}/betaguard-plesk-extension-${TAG}.zip"
  VERSION="$TAG"
fi

echo "[INFO] Downloading BetaLoader Plesk Extension (${VERSION})..."
curl -fsSL --retry 3 --connect-timeout 15 -o "$TMP_ZIP" "$URL"

echo "[INFO] Installing extension into Plesk..."
plesk bin extension --install "$TMP_ZIP"
plesk bin php_handler --reread >/dev/null 2>&1 || true

echo "[OK] BetaLoader (${VERSION}) installed! Open Plesk -> Extensions -> My Extensions -> BetaLoader."
