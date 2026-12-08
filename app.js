/* =====================================================================
   YSTU International Student Guide - логика приложения
   Без фреймворков, без сборки. Работает как обычный скрипт (file:// тоже).
   ===================================================================== */
(function () {
  'use strict';

  /* ---------------- Состояние ---------------- */
  var STORAGE_LANG = 'ystu_lang';
  var state = {
    lang: 'ru',
    section: 'map',
    activeCats: {},          // категория -> true (пусто = все)
    query: '',
    phraseCat: (typeof PHRASES !== 'undefined' && PHRASES.length) ? PHRASES[0].id : '',
    mapReady: false,
    routeTimer: null
  };

  var map = null;
  var markersLayer = null;
  var routeLayer = null;
  var startMarker = null;
  var markerById = {};
  var geoPromise = null;
  var geoDenied = false;
  var speakButtonsBound = false;

  var isDesktop = window.matchMedia('(min-width: 1024px)');

  /* ---------------- Утилиты ---------------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function t(obj) {
    if (obj == null) return '';
    if (typeof obj === 'string') return obj;
    if (obj[state.lang] != null && obj[state.lang] !== '') return obj[state.lang];
    return obj.ru != null ? obj.ru : '';
  }

  function ui(key) {
    var item = (typeof UI !== 'undefined') ? UI[key] : null;
    return item ? t(item) : key;
  }

  function catName(cat) {
    var c = MAP_CATEGORIES[cat];
    return c ? t(c) : cat;
  }

  function el(tag, className, html) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (html != null) node.innerHTML = html;
    return node;
  }

  function normalize(s) {
    return String(s == null ? '' : s).toLowerCase().replace(/ё/g, 'е').trim();
  }

  function hasText(obj) {
    return obj != null && typeof obj === 'object'
      ? Object.keys(obj).some(function (k) { return String(obj[k] || '').trim() !== ''; })
      : String(obj || '').trim() !== '';
  }

  function checkedLine(date) {
    if (!date) return '';
    return '<p class="checked-line">' + esc(ui('checked')) + ': ' + esc(date) + '</p>';
  }

  function showToast(message) {
    var toast = $('#toast');
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    window.clearTimeout(showToast._timer);
    showToast._timer = window.setTimeout(function () { toast.hidden = true; }, 2200);
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).catch(function () { return legacyCopy(text); });
    }
    return Promise.resolve(legacyCopy(text));
  }

  function legacyCopy(text) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-1000px';
      document.body.appendChild(ta);
      ta.select();
      var ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch (e) {
      return false;
    }
  }

  /* ---------------- Язык ---------------- */
  function initLanguage() {
    var saved = null;
    try { saved = window.localStorage.getItem(STORAGE_LANG); } catch (e) {}
    var codes = LANGUAGES.map(function (l) { return l.code; });
    if (saved && codes.indexOf(saved) !== -1) state.lang = saved;
    else if (codes.length) state.lang = codes.indexOf('ru') !== -1 ? 'ru' : codes[0];
    document.documentElement.lang = state.lang;
  }

  function renderLanguageSelect() {
    var select = $('#language-select');
    if (!select) return;
    select.innerHTML = LANGUAGES.map(function (l) {
      return '<option value="' + esc(l.code) + '">' + esc(l.label) + '</option>';
    }).join('');
    select.value = state.lang;
  }

  function setLanguage(code) {
    state.lang = code;
    document.documentElement.lang = code;
    document.title = t(APP_INFO.name);
    try { window.localStorage.setItem(STORAGE_LANG, code); } catch (e) {}
    renderAll();
  }

  /* ---------------- Навигация ---------------- */
  function setSection(name) {
    if (!SECTIONS[name]) name = 'map';
    state.section = name;
    $$('.nav-btn').forEach(function (btn) {
      var active = btn.dataset.section === name;
      btn.classList.toggle('active', active);
      if (active) btn.setAttribute('aria-current', 'page');
      else btn.removeAttribute('aria-current');
    });
    $$('.section').forEach(function (sec) {
      var active = sec.id === name + '-section';
      sec.classList.toggle('active', active);
      sec.hidden = !active;
    });
    if (history.replaceState) history.replaceState(null, '', '#' + name);
    if (name === 'map') ensureMap();
  }

  function initNavigation() {
    $$('.nav-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setSection(btn.dataset.section);
      });
    });
    var initial = (location.hash || '').replace('#', '');
    setSection(SECTIONS[initial] ? initial : 'map');
  }

  /* ---------------- Карта ---------------- */
  function makeIcon(color) {
    return L.divIcon({
      className: '',
      html: '<span class="marker-dot" style="background:' + color + '"></span>',
      iconSize: [22, 22],
      iconAnchor: [11, 11]
    });
  }

  function ensureMap() {
    if (typeof L === 'undefined') return;
    if (map) {
      window.setTimeout(function () { map.invalidateSize(); }, 80);
      return;
    }
    var center = APP_INFO.mainCoords || [57.5868, 39.8554];
    map = L.map('map', { center: center, zoom: 15, zoomControl: true });
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors'
    }).addTo(map);

    var report = el('a', 'report-map-issue', 'Report map issue');
    report.href = 'https://www.openstreetmap.org/fixthemap';
    report.target = '_blank';
    report.rel = 'noopener noreferrer';
    $('.map-container').appendChild(report);

    markersLayer = L.layerGroup().addTo(map);
    renderMarkers();
    renderPlaces();
    window.setTimeout(function () { map.invalidateSize(); }, 120);
  }

  function filteredPoints() {
    var query = normalize(state.query);
    return MAP_POINTS.filter(function (p) {
      var catOk = !Object.keys(state.activeCats).length || state.activeCats[p.cat];
      if (!catOk) return false;
      if (!query) return true;
      var haystack = [p.name && t(p.name), p.address && t(p.address), catName(p.cat)].map(normalize).join(' ');
      return haystack.indexOf(query) !== -1;
    });
  }

  function renderMarkers() {
    if (!map || !markersLayer) return;
    markersLayer.clearLayers();
    markerById = {};
    filteredPoints().forEach(function (p) {
      var marker = L.marker(p.coords, { icon: makeIcon(MAP_CATEGORIES[p.cat].color), title: t(p.name) });
      marker.on('click', function () { openPanel(p.id); });
      marker.addTo(markersLayer);
      markerById[p.id] = marker;
    });
  }

  function renderPlaces() {
    var list = $('#places-list');
    if (!list) return;
    var points = filteredPoints();
    if (!points.length) {
      list.innerHTML = '<p class="contact-line">' + esc(ui('noResults')) + '</p>';
      return;
    }
    list.innerHTML = points.map(function (p) {
      var html = '<article class="card place-card" data-place="' + esc(p.id) + '" role="listitem" tabindex="0">';
      html += '<h4>' + esc(t(p.name)) + '</h4>';
      if (hasText(p.address)) html += '<p class="contact-line">' + esc(ui('address')) + ': ' + esc(t(p.address)) + '</p>';
      if (hasText(p.type)) html += '<p class="contact-line">' + esc(t(p.type)) + '</p>';
      if (p.phone) html += '<p class="contact-line">' + esc(ui('phone')) + ': ' + esc(p.phone) + '</p>';
      html += '<div class="panel-actions"><button class="btn primary route-btn" data-route="' + esc(p.id) + '">' + esc(ui('route')) + '</button></div>';
      html += checkedLine(p.lastChecked);
      html += '</article>';
      return html;
    }).join('');
  }

  function renderFilters() {
    var box = $('#category-filters');
    if (!box) return;
    var buttons = [{ id: '', label: ui('all') }].concat(Object.keys(MAP_CATEGORIES).map(function (id) {
      return { id: id, label: catName(id) };
    }));
    box.innerHTML = buttons.map(function (b) {
      var active = b.id === '' ? !Object.keys(state.activeCats).length : !!state.activeCats[b.id];
      return '<button class="filter-btn' + (active ? ' active' : '') + '" data-cat="' + esc(b.id) + '" aria-pressed="' + active + '">' + esc(b.label) + '</button>';
    }).join('');
  }

  function initMapControls() {
    $('#map-search').addEventListener('input', function (e) {
      state.query = e.target.value;
      renderMarkers(); renderPlaces();
    });
    $('#category-filters').addEventListener('click', function (e) {
      var btn = e.target.closest('.filter-btn');
      if (!btn) return;
      var cat = btn.dataset.cat;
      if (cat === '') state.activeCats = {};
      else if (state.activeCats[cat]) delete state.activeCats[cat];
      else state.activeCats[cat] = true;
      renderFilters(); renderMarkers(); renderPlaces();
    });
    $('#close-sidebar').addEventListener('click', function () {
      $('#map-sidebar').classList.remove('open');
    });
    $('#show-sidebar').addEventListener('click', function () {
      $('#map-sidebar').classList.add('open');
    });
    $('#panel-close').addEventListener('click', function () {
      $('#map-panel').hidden = true;
    });
    $('#places-list').addEventListener('click', function (e) {
      var routeBtn = e.target.closest('.route-btn');
      if (routeBtn) {
        buildRoute(routeBtn.dataset.route);
        return;
      }
      var card = e.target.closest('.place-card');
      if (card) {
        openPanel(card.dataset.place);
        centerOn(card.dataset.place);
        if (!isDesktop.matches) $('#map-sidebar').classList.remove('open');
      }
    });
    $('#places-list').addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        var card = e.target.closest('.place-card');
        if (card) {
          e.preventDefault();
          openPanel(card.dataset.place);
          centerOn(card.dataset.place);
        }
      }
    });
    $('#map-panel').addEventListener('click', function (e) {
      var btn = e.target.closest('.route-btn');
      if (btn) buildRoute(btn.dataset.route);
      var sb = e.target.closest('.share-btn');
      if (sb) sharePoint(sb.dataset.lat, sb.dataset.lng, sb.dataset.name);
    });
  }


  function centerOn(id) {
    if (!map) return;
    var p = inertGetGeocoded(id);
    if (p && p.coords) map.setView(p.coords, 16);
  }

  function inertGetGeocoded(id) {
    var p = MAP_POINTS.filter(function (x) { return x.id === id; })[0];
    return p || null;
  }

  /* ---------------- Панель точки ---------------- */
  function openPanel(id) {
    var p = MAP_POINTS.filter(function (p) { return p.id === id; })[0];
    if (!p) return;
    var box = $('#panel-content');
    var html = '<h3>' + esc(t(p.name)) + '</h3>';
    if (hasText(p.address)) html += '<p class="contact-line">' + esc(ui('address')) + ': ' + esc(t(p.address)) + '</p>';
    if (hasText(p.type)) html += '<p class="contact-line">' + esc(t(p.type)) + '</p>';
    if (p.phone) html += '<p class="contact-line">' + esc(ui('phone')) + ': ' + esc(p.phone) + '</p>';
    if (hasText(p.hours)) html += '<p class="contact-line">' + esc(ui('hours')) + ': ' + esc(t(p.hours)) + '</p>';
    if (hasText(p.website)) html += '<p class="contact-line">' + esc(ui('website')) + ': <a href="' + esc(p.website) + '" target="_blank" rel="noopener">' + esc(p.website) + '</a></p>';
    if (p.notes && hasText(p.notes)) html += '<p class="contact-line">' + esc(t(p.notes)) + '</p>';
    html += '<div class="panel-actions">';
    html += '<button class="btn primary route-btn" data-route="' + esc(p.id) + '">' + esc(ui('route')) + '</button>';
    if (p.coords) html += '<button class="btn secondary share-btn" data-lat="' + p.coords[0] + '" data-lng="' + p.coords[1] + '" data-name="' + esc(t(p.name)) + '">' + esc(ui('share')) + '</button>';
    html += '</div>';
    html += checkedLine(p.lastUpdated || p.lastChecked);
    box.innerHTML = html;
    var panel = $('#map-panel');
    panel.hidden = false;
    if (isDesktop.matches) {
      panel.classList.add('inline');
    } else {
      panel.classList.add('sheet');
    }
  }

  /* ---------------- Маршрут ---------------- */
  function buildRoute(id) {
    var p = MAP_POINTS.filter(function (p) { return p.id === id; })[0];
    if (!p || !map) return;
    removeRoute();
    showToast(ui('loadingRoute'));
    getDestination().then(function (dest) {
      if (!dest) {
        showToast(ui('askOfficeNote'));
        return;
      }
      var url = 'https://router.project-osrm.org/route/v1/foot/'
        + dest[1] + ',' + dest[0] + ';' + p.coords[1] + ',' + p.coords[0]
        + '?overview=full&geometries=geojson&steps=false';
      fetch(url).then(function (r) { return r.json(); }).then(function (data) {
        if (!data.routes || !data.routes.length) {
          showToast(ui('askOfficeNote'));
          return;
        }
        var coords = data.routes[0].geometry.coordinates.map(function (c) { return [c[1], c[0]]; });
        routeLayer = L.polyline(coords, { color: '#1f6fb2', weight: 4, opacity: .9 }).addTo(map);
        map.fitBounds(routeLayer.getBounds(), { padding: [24, 24] });
        var dist = data.routes[0].distance;
        var dur = data.routes[0].duration;
        var text = '<p class="contact-line">' + esc(ui('distance')) + (dist >= 1000 ? (dist / 1000).toFixed(1) + ' km' : Math.round(dist) + ' m')
          + ', ' + esc(ui('walkTime')) + ': ' + Math.round(dur / 60) + ' ' + ui('min') + '</p>';
        var box = $('#panel-content');
        box.insertAdjacentHTML('beforeend', text);
        showToast(ui('routeReady'));
      }).catch(function () {
        showToast(ui('askOfficeNote'));
      });
    });
  }

  function removeRoute() {
    if (routeLayer) {
      map.removeLayer(routeLayer);
      routeLayer = null;
    }
    if (startMarker) {
      map.removeLayer(startMarker);
      startMarker = null;
    }
  }

  function getDestination() {
    if (geoDenied) return Promise.resolve(APP_INFO.mainCoords);
    if (!navigator.geolocation) return Promise.resolve(APP_INFO.mainCoords);
    if (!geoPromise) {
      geoPromise = new Promise(function (resolve) {
        navigator.geolocation.getCurrentPosition(
          function (pos) { resolve([pos.coords.latitude, pos.coords.longitude]); },
          function () { geoDenied = true; resolve(APP_INFO.mainCoords); },
          { enableHighAccuracy: false, timeout: 10000, maximumAge: 60000 }
        );
      });
    }
    return geoPromise;
  }

  function sharePoint(lat, lng, name) {
    var url = 'https://www.openstreetmap.org/?mlat=' + lat + '&mlon=' + lng + '#map=18/' + lat + '/' + lng;
    copyText(url).then(function () { showToast(ui('copied')); });
    if (!isDesktop.matches) {
      // on mobile we keep the panel open; sharing via OSM link works in messengers
    }
  }

  /* ---------------- Фразы ---------------- */
  function renderPhraseTabs() {
    var tabs = $('#phrase-tabs');
    if (!tabs) return;
    tabs.innerHTML = PHRASES.map(function (grp) {
      return '<button class="phrase-tab' + (grp.id === state.phraseCat ? ' active' : '') + '" data-cat="' + esc(grp.id) + '" role="tab" aria-selected="' + (grp.id === state.phraseCat) + '">' + esc(t(grp.title)) + '</button>';
    }).join('');
  }

  function renderPhrases() {
    var list = $('#phrase-list');
    if (!list) return;
    var grp = PHRASES.filter(function (g) { return g.id === state.phraseCat; })[0];
    if (!grp) { list.innerHTML = ''; return; }
    list.innerHTML = grp.items.map(function (item) {
      var html = '<article class="card phrase-card">';
      html += '<div class="phrase-ru">' + esc(t(item.ru)) + '</div>';
      if (item.tr) html += '<div class="phrase-tr">' + esc(item.tr) + '</div>';
      html += '<div class="phrase-en">' + esc(t(item.en)) + '</div>';
      html += '<button class="btn speak-btn" data-text="' + esc(t(item.ru)) + '" aria-label="' + esc(ui('speak')) + '">🔊</button>';
      html += '</article>';
      return html;
    }).join('');
  }

  function initPhraseControls() {
    $('#phrase-tabs').addEventListener('click', function (e) {
      var tab = e.target.closest('.phrase-tab');
      if (!tab) return;
      state.phraseCat = tab.dataset.cat;
      renderPhraseTabs(); renderPhrases();
    });
    $('#phrase-list').addEventListener('click', function (e) {
      var btn = e.target.closest('.speak-btn');
      if (!btn) return;
      speakText(btn.dataset.text, btn);
    });
    bindSpeakButtons();
  }

  function bindSpeakButtons() {
    $$('.speak-btn').forEach(function (btn) {
      if (!btn.dataset.bound) {
        btn.dataset.bound = '1';
      }
      btn.addEventListener('click', function () {
        // re-bind for dynamic content
      });
    });
    speakButtonsBound = true;
  }

  function speakText(text, btn) {
    if (!('speechSynthesis' in window)) {
      showToast(ui('speechUnsupported'));
      return;
    }
    window.speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(text);
    u.lang = 'ru-RU'; u.pitch = 2.0; u.rate = 1.3;
    var voices = window.speechSynthesis.getVoices();
    for (var i = 0; i < voices.length; i++) {
      if (voices[i].lang && voices[i].lang.toLowerCase().indexOf('ru') === 0) {
        u.voice = voices[i];
        break;
      }
    }
    if (btn) btn.classList.add('playing');
    u.onend = function () { if (btn) btn.classList.remove('playing'); };
    u.onerror = function () { if (btn) btn.classList.remove('playing'); };
    window.speechSynthesis.speak(u);
  }

  /* ---------------- Документы ---------------- */
  function renderDocs() {
    var box = $('#docs-list');
    if (!box) return;
    box.innerHTML = DOCS.map(function (d) {
      var html = '<article class="card doc-card">';
      html += '<h4>' + esc(t(d.title)) + '</h4>';
      if (hasText(d.summary)) html += '<p>' + esc(t(d.summary)) + '</p>';
      if (d.fields && d.fields.length) {
        html += '<dl class="doc-fields">';
        d.fields.forEach(function (f) {
          var value = t(f.value);
          var empty = !value || !String(value).trim();
          html += '<div class="doc-field"><dt>' + esc(t(f.label)) + '</dt><dd>'
            + (empty
               ? '<span class="doc-empty">' + esc(ui('askOffice')) + '</span><span class="sr-only"> — ' + esc(ui('askOfficeNote')) + '</span>'
               : esc(value))
            + '</dd></div>';
        });
        html += '</dl>';
      }
      if (d.steps && d.steps.length) {
        html += '<ol class="doc-steps">' + d.steps.map(function (s) { return '<li>' + esc(t(s)) + '</li>'; }).join('') + '</ol>';
      }
      if (d.contact) {
        var c = d.contact;
        if (hasText(c.phone) || hasText(c.email)) {
          html += '<div class="panel-actions">';
          if (hasText(c.phone)) html += '<a class="btn secondary" href="tel:' + esc(c.phone.replace(/[^+\d]/g, '')) + '">' + esc(ui('call')) + '</a>';
          if (hasText(c.email)) html += '<a class="btn secondary" href="mailto:' + esc(c.email) + '">' + esc(ui('write')) + '</a>';
          html += '</div>';
        }
      }
      if (d.notes) html += '<p class="doc-note">' + esc(t(d.notes)) + '</p>';
      html += checkedLine(d.lastChecked);
      html += '</article>';
      return html;
    }).join('');

    var unverified = '<section class="card unverified-box" aria-labelledby="unverified-title">'
      + '<h3 id="unverified-title">' + esc(ui('unverified')) + '</h3><ul class="unverified-list">'
      + UNVERIFIED.map(function (u) { return '<li>' + esc(t(u)) + '</li>'; }).join('')
      + '</ul></section>';
    var holder = $('#unverified-holder');
    if (!holder) {
      holder = el('div', '');
      holder.id = 'unverified-holder';
      box.parentNode.appendChild(holder);
    }
    holder.innerHTML = unverified;
  }

  /* ---------------- Секция «Связь» ---------------- */
  function renderContact() {
    $('#app-title').textContent = t(APP_INFO.name);
    $('#app-subtitle').textContent = t(APP_INFO.university);
    $('#contact-title').textContent = t(CONTACT.title);
    $('#contact-address').textContent = t(CONTACT.address);
    $('#contact-phone').textContent = CONTACT.phone;
    $('#contact-email').textContent = CONTACT.email;
    $('#contact-hours').textContent = t(CONTACT.hours);
    $('#contact-checked').textContent = ui('checked') + ': ' + CONTACT.lastChecked;
    $('#reg-title').textContent = t(REGISTRATION.title);
    $('#reg-address').textContent = t(REGISTRATION.address);
    $('#reg-phone').textContent = REGISTRATION.phone;
    $('#reg-note').textContent = t(REGISTRATION.note);
    $('#reg-checked').textContent = ui('checked') + ': ' + REGISTRATION.lastChecked;
    $('#emergency-title').textContent = t(EMERGENCY.title);
    $('#emergency-note').textContent = t(EMERGENCY.note);
  }

  /* ---------------- Рендер всех ---------------- */
  function renderAll() {
    renderLanguageSelect();
    renderFilters();
    renderMarkers();
    renderPlaces();
    renderPhraseTabs();
    renderPhrases();
    renderDocs();
    renderContact();
    if (state.section === 'map') ensureMap();
  }

  function initResize() {
    isDesktop.addEventListener('change', function () {
      // при переходе на десктоп панель ведёт себя иначе
      $('#map-panel').classList.remove('open');
    });
    window.addEventListener('resize', function () {
      if (map) map.invalidateSize();
    });
  }

  /* ---------------- Проверка русской озвучки ---------------- */
  function initSpeech() {
    if (!('speechSynthesis' in window)) return;
    var voices = window.speechSynthesis.getVoices();
    if (!voices.length) {
      window.speechSynthesis.onvoiceschanged = checkVoices;
      window.setTimeout(checkVoices, 500);
    } else {
      checkVoices();
    }
  }

  function checkVoices() {
    var voices = window.speechSynthesis.getVoices();
    var hasRussian = voices.some(function (v) {
      return v.lang && v.lang.toLowerCase().indexOf('ru') === 0;
    });
    document.body.classList.toggle('no-russian-voice', !hasRussian);
  }

  /* ---------------- Инициализация ---------------- */
  function init() {
    initLanguage();
    renderLanguageSelect();
    renderFilters();
    initNavigation();
    initMapControls();
    initPhraseControls();
    renderAll();
    initSpeech();
    initResize();
    $('#language-select').addEventListener('change', function (e) {
      setLanguage(e.target.value);
    });
    $('#copy-btn').addEventListener('click', function () {
      var text = [t(CONTACT.address), CONTACT.phone, CONTACT.email, t(CONTACT.hours)].join('\n');
      copyText(text).then(function (ok) {
        showToast(ok ? ui('copied') : ui('copyFailed'));
      });
    });
    // проверка при загрузке
    if (window.speechSynthesis) checkVoices();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
