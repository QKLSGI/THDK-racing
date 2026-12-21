/* THDK 车队网站 · 静态版脚本
 * 文字与图片全部来自 content.json（由 Pages CMS / GitHub 在线编辑维护）
 * content.json 加载失败时，自动回退到页面里写好的默认内容，网站不会白屏。
 */
(function () {
  'use strict';

  var $ = function (sel) { return document.querySelector(sel); };
  var $$ = function (sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); };
  var esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };

  /* ---------- 导航（移动端菜单） ---------- */
  var navToggle = $('#navToggle');
  var siteNav = $('#siteNav');
  if (navToggle && siteNav) {
    navToggle.addEventListener('click', function () {
      var open = siteNav.classList.toggle('open');
      navToggle.classList.toggle('open', open);
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    siteNav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        siteNav.classList.remove('open');
        navToggle.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ---------- 滚动显现动画 ---------- */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    $$('.reveal').forEach(function (el) { io.observe(el); });
  } else {
    $$('.reveal').forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- 导航高亮 ---------- */
  var sections = ['home', 'about', 'cars', 'drivers', 'results', 'gallery', 'contact']
    .map(function (id) { return document.getElementById(id); })
    .filter(Boolean);
  var navLinks = $$('#siteNav a');
  function markActive() {
    var y = window.scrollY + 120, current = sections[0];
    sections.forEach(function (s) { if (s.offsetTop <= y) current = s; });
    navLinks.forEach(function (a) {
      a.classList.toggle('active', a.getAttribute('href') === '#' + current.id && !a.classList.contains('nav-cta'));
    });
  }
  window.addEventListener('scroll', markActive, { passive: true });
  markActive();

  /* ---------- 内容加载与渲染 ---------- */
  function toast(msg) {
    var t = $('#toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { t.classList.remove('show'); }, 3200);
  }

  function applyStrings(data) {
    $$('[data-content]').forEach(function (elm) {
      var key = elm.getAttribute('data-content');
      if (data[key] != null && data[key] !== '') elm.textContent = data[key];
    });
    $$('[data-img]').forEach(function (elm) {
      var key = elm.getAttribute('data-img');
      if (data[key]) elm.src = data[key];
    });
  }

  /* ---------- 图集 + 灯箱 ---------- */
  var galleryItems = [];
  var lbIndex = 0;

  function renderGallery(items) {
    var grid = $('#galleryGrid');
    if (!grid) return;
    grid.innerHTML = '';
    if (!items.length) {
      var p = document.createElement('p');
      p.className = 'mini';
      p.textContent = '暂无图片，请在 content.json 的 gallery 中添加。';
      grid.appendChild(p);
      return;
    }
    items.forEach(function (item, i) {
      var fig = document.createElement('figure');
      fig.className = 'gallery-item';
      fig.tabIndex = 0;
      var img = document.createElement('img');
      img.src = item.src;
      img.alt = item.caption || '车队实景';
      img.loading = 'lazy';
      var cap = document.createElement('figcaption');
      cap.textContent = item.caption || '';
      fig.appendChild(img);
      fig.appendChild(cap);
      fig.addEventListener('click', function () { openLightbox(i); });
      fig.addEventListener('keydown', function (ev) { if (ev.key === 'Enter') openLightbox(i); });
      grid.appendChild(fig);
    });
  }

  function renderLightbox() {
    var item = galleryItems[lbIndex];
    if (!item) return;
    $('#lbImg').src = item.src;
    $('#lbCaption').textContent = item.caption || ((lbIndex + 1) + ' / ' + galleryItems.length);
  }
  function openLightbox(i) {
    lbIndex = i;
    renderLightbox();
    $('#lightbox').hidden = false;
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox() {
    $('#lightbox').hidden = true;
    document.body.style.overflow = '';
  }
  function stepLightbox(dir) {
    if (!galleryItems.length) return;
    lbIndex = (lbIndex + dir + galleryItems.length) % galleryItems.length;
    renderLightbox();
  }
  var lb = $('#lightbox');
  if (lb) {
    $('#lbClose').addEventListener('click', closeLightbox);
    $('#lbPrev').addEventListener('click', function () { stepLightbox(-1); });
    $('#lbNext').addEventListener('click', function () { stepLightbox(1); });
    lb.addEventListener('click', function (e) { if (e.target === lb) closeLightbox(); });
    document.addEventListener('keydown', function (e) {
      if (lb.hidden) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') stepLightbox(-1);
      if (e.key === 'ArrowRight') stepLightbox(1);
    });
  }

  function applyLists(data) {
    function list(key) { return Array.isArray(data[key]) ? data[key] : null; }

    var stats = list('stats');
    if (stats) $('[data-list="stats"]').innerHTML =
      stats.map(function (s) { return '<div><b>' + esc(s.num) + '</b><span>' + esc(s.label) + '</span></div>'; }).join('');

    var feats = list('aboutFeatures');
    if (feats) $('[data-list="aboutFeatures"]').innerHTML =
      feats.map(function (t) {
        var text = (typeof t === 'string') ? t : (t && t.text) || '';
        return '<div class="feature"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#e8cd7a" stroke-width="2"><path d="M20 6 9 17l-5-5"/></svg><span>' + esc(text) + '</span></div>';
      }).join('');

    function parseTags(tags) {
      if (Array.isArray(tags)) return tags;
      return String(tags || '').split(/[,，]/).map(function (t) { return t.trim(); }).filter(Boolean);
    }
    function parseStats(d) {
      if (Array.isArray(d.stats)) return d.stats;
      /* statsText 格式："4.9 iRating 评级 · 32 生涯胜场 · 180 参赛场次" */
      return String(d.statsText || '').split(/·|;/).map(function (part) {
        part = part.trim();
        if (!part) return null;
        var m = part.match(/^(\S+)\s+(.*)$/);
        return m ? { num: m[1], label: m[2] } : { num: '', label: part };
      }).filter(Boolean);
    }

    var cars = list('cars');
    if (cars) $('[data-list="cars"]').innerHTML =
      cars.map(function (c) {
        var chips = parseTags(c.tags).map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('');
        return '<article class="vehicle-card reveal in">' +
          '<div class="vehicle-media"><img src="' + esc(c.image) + '" alt="' + esc(c.title) + '" loading="lazy"></div>' +
          '<div class="vehicle-body"><h3>' + esc(c.title) + '</h3><p class="vehicle-desc">' + esc(c.desc) + '</p>' +
          '<div class="chips">' + chips + '</div></div></article>';
      }).join('');

    var drivers = list('drivers');
    if (drivers) $('[data-list="drivers"]').innerHTML =
      drivers.map(function (d) {
        var statsHtml = parseStats(d).map(function (s) {
          return '<div><b>' + esc(s.num) + '</b><span>' + esc(s.label) + '</span></div>';
        }).join('');
        return '<article class="driver-card reveal in"><div class="driver-num">' + esc(d.num) + '</div>' +
          '<h3 class="driver-name">' + esc(d.name) + ' <span>' + esc(d.en) + '</span></h3>' +
          '<p class="driver-role">' + esc(d.role) + '</p>' +
          '<div class="driver-stats">' + statsHtml + '</div></article>';
      }).join('');

    var results = list('results');
    if (results) $('[data-list="results"]').innerHTML =
      results.map(function (r) {
        return '<div class="result-row"><span class="result-year">' + esc(r.year) + '</span>' +
          '<span class="result-event">' + esc(r.event) + '</span>' +
          '<span class="result-place">' + esc(r.place) + '</span></div>';
      }).join('');

    var ICONS = [
      '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#e8cd7a" stroke-width="1.7"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9"/><path d="M16 3.1a4 4 0 0 1 0 7.8"/></svg>',
      '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#e8cd7a" stroke-width="1.7"><path d="M12 2 15 8.5 22 9.5 17 14.5 18.2 21.5 12 18.2 5.8 21.5 7 14.5 2 9.5 9 8.5Z"/></svg>',
      '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#e8cd7a" stroke-width="1.7"><rect x="2" y="4" width="20" height="14" rx="2"/><path d="M8 21h8M12 18v3"/></svg>',
      '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#e8cd7a" stroke-width="1.7"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>'
    ];
    var joins = list('joinCards');
    if (joins) $('[data-list="joinCards"]').innerHTML =
      joins.map(function (c, i) {
        var icon = ICONS[i % ICONS.length];
        return '<article class="service-card reveal in"><div class="service-icon">' + icon + '</div>' +
          '<h3>' + esc(c.title) + '</h3><p>' + esc(c.desc) + '</p></article>';
      }).join('');

    var gallery = list('gallery');
    if (gallery) {
      galleryItems = gallery;
      renderGallery(galleryItems);
    }
  }

  var dataOk = false;
  fetch('content.json', { cache: 'no-store' })
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (data) {
      dataOk = true;
      applyStrings(data);
      applyLists(data);
    })
    .catch(function () {
      /* content.json 缺失或格式错误：保持页面默认内容，仅提示 */
      galleryItems = [];
      console.warn('content.json 加载失败，已使用页面默认内容。请检查 JSON 格式是否正确。');
    });

  /* ---------- 表单：静态托管下改为 Formspree / 邮箱 ---------- */
  var form = $('#contactForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      var action = form.getAttribute('action') || '';
      if (action.indexOf('你的表单ID') !== -1) {
        e.preventDefault();
        toast('表单尚未配置：请按《编辑指南》注册 Formspree 并替换表单地址。');
      }
    });
  }
})();
