
/* ===== GANDHIS.CO — App Engine v4 ===== */
/*
 *  Core UI: tab switching, language toggle, fallback ticker.
 *  YOU NEVER EDIT THIS FILE for daily updates.
 */


/* ----- TAB SWITCHING ----- */
function go(t) {
  var pages = ['brief', 'movers', 'week', 'archive', 'about'];
  for (var i = 0; i < pages.length; i++) {
    var pg = document.getElementById('pg-' + pages[i]);
    if (pg) pg.style.display = 'none';
    var btn = document.querySelector('[data-t="' + pages[i] + '"]');
    if (btn) {
      btn.style.color = '#777';
      btn.style.borderBottomColor = 'transparent';
    }
  }
  var activePg = document.getElementById('pg-' + t);
  if (activePg) activePg.style.display = 'block';
  var activeBtn = document.querySelector('[data-t="' + t + '"]');
  if (activeBtn) {
    activeBtn.style.color = '#007A3F';
    activeBtn.style.borderBottomColor = '#007A3F';
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}


/* ----- LANGUAGE TOGGLE ----- */
function setLang(lang) {
  var btnEn = document.getElementById('btnEn');
  var btnHi = document.getElementById('btnHi');

  if (btnEn) {
    btnEn.style.background = lang === 'en' ? '#007A3F' : 'transparent';
    btnEn.style.color = lang === 'en' ? '#fff' : '#777';
    btnEn.style.borderColor = lang === 'en' ? '#007A3F' : '#ddd';
  }
  if (btnHi) {
    btnHi.style.background = lang === 'hi' ? '#007A3F' : 'transparent';
    btnHi.style.color = lang === 'hi' ? '#fff' : '#777';
    btnHi.style.borderColor = lang === 'hi' ? '#007A3F' : '#ddd';
  }

  if (typeof T !== 'undefined') {
    var els = document.querySelectorAll('[data-k]');
    for (var i = 0; i < els.length; i++) {
      var key = els[i].getAttribute('data-k');
      if (T[key] && T[key][lang]) {
        els[i].innerHTML = T[key][lang];
      }
    }
  }
}


/* ----- TICKER BUILDER (fallback only — data-loader.js overrides) ----- */
/*
 *  This only fires if Google Sheets fetch fails.
 *  Uses the SAME CSS classes as data-loader.js so styling is consistent.
 *  Data here is generic/placeholder — not tied to any specific date.
 */
function buildTickerFallback() {
  var el = document.getElementById('tkT');
  if (!el) return;

  // If data-loader.js already populated the ticker, don't overwrite
  if (el.children.length > 0) return;

  var data = [
    { n: 'SENSEX',     v: '—',     c: '—',  d: 0 },
    { n: 'NIFTY 50',   v: '—',     c: '—',  d: 0 },
    { n: 'BANK NIFTY', v: '—',     c: '—',  d: 0 },
    { n: 'NIFTY IT',   v: '—',     c: '—',  d: 0 },
    { n: 'PSU BANK',   v: '—',     c: '—',  d: 0 },
    { n: 'MIDCAP',     v: '—',     c: '—',  d: 0 },
    { n: 'VIX',        v: '—',     c: '—',  d: 0 },
    { n: 'USD/INR',    v: '—',     c: '—',  d: 0 },
    { n: 'BRENT',      v: '—',     c: '—',  d: 0 },
    { n: 'GOLD',       v: '—',     c: '—',  d: 0 },
    { n: 'DJIA',       v: '—',     c: '—',  d: 0 },
    { n: 'NASDAQ',     v: '—',     c: '—',  d: 0 },
    { n: 'S&P 500',    v: '—',     c: '—',  d: 0 },
    { n: 'DAX',        v: '—',     c: '—',  d: 0 },
    { n: 'STOXX 50',   v: '—',     c: '—',  d: 0 }
  ];

  var html = '';
  for (var r = 0; r < 3; r++) {
    for (var i = 0; i < data.length; i++) {
      var x = data[i];
      // Use same classes as data-loader.js: tk-item, tk-name, tk-val, tk-up/tk-dn
      html += '<span class="tk-item">';
      html += '<span class="tk-name">' + x.n + '</span> ';
      html += '<span class="tk-val">' + x.v + '</span> ';
      html += '<span class="' + (x.d ? 'tk-up' : 'tk-dn') + '">' + x.c + '</span>';
      html += '</span>';
    }
  }
  el.innerHTML = html;
}

/* ----- NO window.onload HERE — data-loader.js handles init ----- */

