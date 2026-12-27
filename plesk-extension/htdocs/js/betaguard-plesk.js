(function () {
  'use strict';

  function getForgeryToken() {
    var el = document.getElementById('forgery_protection_token')
      || document.querySelector('meta[name="forgery_protection_token"]')
      || document.querySelector('input[name="forgery_protection_token"]');
    if (!el && window.parent && window.parent.document && window.parent.document !== document) {
      el = window.parent.document.getElementById('forgery_protection_token')
        || window.parent.document.querySelector('meta[name="forgery_protection_token"]')
        || window.parent.document.querySelector('input[name="forgery_protection_token"]');
    }
    if (!el) return '';
    return String(el.content || el.value || '').trim();
  }

  function postJson(url, params) {
    var token = getForgeryToken();
    var headers = {
      'Accept': 'application/json',
      'X-Requested-With': 'XMLHttpRequest'
    };
    if (token) {
      headers['X-Forgery-Protection-Token'] = token;
    }

    var body = new URLSearchParams();
    if (params) {
      Object.keys(params).forEach(function (k) {
        body.set(k, params[k]);
      });
    }
    if (token && !body.has('forgery_protection_token')) {
      body.set('forgery_protection_token', token);
    }
    headers['Content-Type'] = 'application/x-www-form-urlencoded; charset=UTF-8';

    return fetch(url, {
      method: 'POST',
      credentials: 'same-origin',
      headers: headers,
      body: body.toString()
    }).then(function (r) {
      return r.text().then(function (raw) {
        var parsed = null;
        try {
          parsed = JSON.parse(raw);
        } catch (_) {
          parsed = null;
        }
        if (parsed && typeof parsed === 'object') {
          return parsed;
        }
        return {
          ok: false,
          error: 'Sunucudan geçersiz yanıt alındı (HTTP ' + r.status + '). Lütfen sayfayı yenileyip (Ctrl+F5) tekrar deneyin.'
        };
      });
    });
  }

  function setBox(el, variant, text) {
    if (!el) return;
    el.hidden = false;
    el.className = 'bl-alert bl-alert-' + (variant || 'info');
    el.textContent = text;
  }

  function runUpdateCheck(manual) {
    var banner = document.getElementById('bg-update-banner');
    var checkBtn = document.getElementById('bg-btn-check-update');
    var updateBtn = document.getElementById('bg-btn-update');
    var url = (checkBtn && checkBtn.getAttribute('data-action-url')) ||
              (banner && banner.getAttribute('data-check-url'));
    if (!url || !banner) return;

    if (checkBtn) checkBtn.disabled = true;
    if (manual) setBox(banner, 'info', 'GitHub Releases üzerinden yeni BetaLoader sürümü denetleniyor...');

    postJson(url, null)
      .then(function (data) {
        if (!data || !data.ok || !data.latest_version) {
          if (manual) {
            setBox(banner, 'error', (data && data.error) ? data.error : 'GitHub sürüm bilgisi okunamadı.');
          }
          return;
        }
        var installed = Array.isArray(data.installed_versions) && data.installed_versions.length
          ? data.installed_versions.join(', ')
          : 'kurulu değil';
        if (data.update_available) {
          setBox(banner, 'info', 'Yeni BetaLoader sürümü mevcut: ' + data.latest_version + ' (kurulu: ' + installed + '). "Son Sürüme Güncelle" butonuna tıklayın.');
          if (updateBtn) updateBtn.disabled = false;
        } else {
          setBox(banner, 'success', 'BetaLoader güncel (' + data.latest_version + ' | kurulu: ' + installed + ').');
        }
      })
      .catch(function (err) {
        if (manual) setBox(banner, 'error', String(err));
      })
      .finally(function () {
        if (checkBtn) checkBtn.disabled = false;
      });
  }

  function bindAction(btnId, busyText) {
    var btn = document.getElementById(btnId);
    var box = document.getElementById('bg-status-box');
    if (!btn || !box) return;

    btn.addEventListener('click', function () {
      var url = btn.getAttribute('data-action-url');
      if (!url) return;
      btn.disabled = true;
      setBox(box, 'info', busyText);

      postJson(url, null)
        .then(function (data) {
          var ok = Boolean(data && data.ok);
          setBox(box, ok ? 'success' : 'error', (data && (data.output || data.error)) || (ok ? 'İşlem tamamlandı.' : 'İşlem başarısız.'));
          if (ok) {
            window.setTimeout(function () { window.location.reload(); }, 1000);
          }
        })
        .catch(function (err) {
          setBox(box, 'error', String(err));
        })
        .finally(function () {
          btn.disabled = false;
        });
    });
  }

  function bindRowActions() {
    var box = document.getElementById('bg-status-box');
    var buttons = Array.prototype.slice.call(document.querySelectorAll('.bl-row-action'));
    if (!box || !buttons.length) return;

    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var url = btn.getAttribute('data-action-url');
        var binary = btn.getAttribute('data-binary');
        var mode = btn.getAttribute('data-mode');
        if (!url || !binary) return;

        btn.disabled = true;
        setBox(
          box,
          'info',
          mode === 'uninstall'
            ? binary + ' üzerinden BetaLoader kaldırılıyor...'
            : binary + ' için BetaLoader kuruluyor...'
        );

        postJson(url, { binary: binary })
          .then(function (data) {
            var ok = Boolean(data && data.ok);
            setBox(box, ok ? 'success' : 'error', (data && (data.output || data.error)) || (ok ? 'İşlem tamamlandı.' : 'İşlem başarısız.'));
            if (ok) {
              window.setTimeout(function () { window.location.reload(); }, 900);
            }
          })
          .catch(function (err) {
            setBox(box, 'error', String(err));
          })
          .finally(function () {
            btn.disabled = false;
          });
      });
    });
  }

  function bindFilters() {
    var search = document.getElementById('bl-search-input');
    var select = document.getElementById('bl-filter-type');
    var countEl = document.getElementById('bl-visible-count');
    var noMatch = document.getElementById('bl-no-match');
    var rows = Array.prototype.slice.call(document.querySelectorAll('#bl-handlers-table tbody tr.bl-row'));
    if (!rows.length) return;

    function applyFilter() {
      var q = search ? String(search.value || '').trim().toLowerCase() : '';
      var mode = select ? String(select.value || 'all') : 'all';
      var visible = 0;

      rows.forEach(function (row) {
        var handler = row.getAttribute('data-handler') || '';
        var loaded = row.getAttribute('data-loaded') === '1';
        var supported = row.getAttribute('data-supported') === '1';
        var hay = row.getAttribute('data-search') || '';
        var okMode = true;
        if (mode === 'supported') okMode = supported;
        else if (mode === 'unsupported') okMode = !supported;
        else if (mode === 'php-fpm') okMode = handler === 'php-fpm';
        else if (mode === 'lsphp') okMode = handler === 'lsphp';
        else if (mode === 'installed') okMode = loaded;
        else if (mode === 'missing') okMode = supported && !loaded;

        var okQuery = !q || hay.indexOf(q) !== -1;
        var show = okMode && okQuery;
        row.hidden = !show;
        if (show) visible += 1;
      });

      if (countEl) {
        countEl.textContent = visible === rows.length
          ? 'Toplam ' + rows.length + ' öğe'
          : 'Gösterilen ' + visible + ' / ' + rows.length + ' öğe';
      }
      if (noMatch) {
        noMatch.hidden = visible > 0;
      }
    }

    if (search) search.addEventListener('input', applyFilter);
    if (select) select.addEventListener('change', applyFilter);
  }

  function init() {
    bindAction('bg-btn-install', 'Tüm PHP işleyicileri taranıyor ve en güncel BetaLoader kuruluyor...');
    bindAction('bg-btn-update', 'BetaLoader en güncel GitHub sürümüne güncelleniyor...');
    bindAction('bg-btn-uninstall', 'BetaLoader tüm PHP işleyicilerinden kaldırılıyor...');
    var checkBtn = document.getElementById('bg-btn-check-update');
    if (checkBtn) {
      checkBtn.addEventListener('click', function () { runUpdateCheck(true); });
    }
    bindRowActions();
    bindFilters();
    runUpdateCheck(false);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
}());
