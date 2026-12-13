/* 京东物流官网首页复刻 · 交互脚本（纯视觉演示） */
(function () {
  'use strict';

  /* ---------- 0. 移动端抽屉菜单 ---------- */
  (function () {
    var btn = document.getElementById('menuBtn');
    var menu = document.getElementById('mMenu');
    var mask = document.getElementById('menuMask');
    var closeBtn = document.getElementById('menuClose');
    if (!btn || !menu) return;

    var lastFocus = null;

    function open() {
      lastFocus = document.activeElement;
      menu.classList.add('is-open');
      menu.setAttribute('aria-hidden', 'false');
      btn.setAttribute('aria-expanded', 'true');
      document.body.classList.add('menu-open');
      // 焦点移到关闭按钮，方便键盘/读屏用户
      if (closeBtn) setTimeout(function () { closeBtn.focus(); }, 60);
    }

    function close() {
      menu.classList.remove('is-open');
      menu.setAttribute('aria-hidden', 'true');
      btn.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('menu-open');
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }

    btn.addEventListener('click', open);
    if (closeBtn) closeBtn.addEventListener('click', close);
    if (mask) mask.addEventListener('click', close);

    // 点击菜单里的链接后自动关闭
    menu.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', close);
    });

    // ESC 关闭
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.classList.contains('is-open')) close();
    });

    // 视口变宽后自动关闭（切到桌面布局）
    var resizeTimer = null;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        if (window.innerWidth > 1040 && menu.classList.contains('is-open')) close();
      }, 150);
    });
  })();

  /* ---------- 1. 点阵地球（生成经纬点阵，形成球体感知） ---------- */
  var grid = document.getElementById('dotGrid');
  if (grid) {
    var cx = 310, cy = 230, R = 200;
    var frag = document.createDocumentFragment();
    // 按球面均匀布点，投影到 2D
    for (var lat = -90; lat <= 90; lat += 6) {
      var phi = lat * Math.PI / 180;
      var r = Math.cos(phi) * R;
      var y = cy + Math.sin(phi) * R;
      var count = Math.max(1, Math.round(r / 7));
      for (var i = 0; i < count; i++) {
        var lon = (i / count) * 360;
        var x = cx + Math.sin(lon * Math.PI / 180) * r;
        // 只保留正面向观察者的半球，并做明暗渐变
        var depth = Math.cos(lon * Math.PI / 180);
        if (depth < 0) continue;
        var dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        dot.setAttribute('cx', x.toFixed(1));
        dot.setAttribute('cy', y.toFixed(1));
        dot.setAttribute('r', (1.4 + depth * 1.5).toFixed(2));
        dot.setAttribute('opacity', (0.18 + depth * 0.62).toFixed(2));
        frag.appendChild(dot);
      }
    }
    grid.appendChild(frag);
  }

  /* ---------- 2. 首屏 Banner 轮播（自动左右滚动） ---------- */
  var hero = document.querySelector('.hero');
  var track = document.getElementById('heroTrack');
  var slides = Array.prototype.slice.call(document.querySelectorAll('.hero-slide'));
  var dots = Array.prototype.slice.call(document.querySelectorAll('.hero-dots button'));
  var current = 0;
  var timer = null;
  var INTERVAL = 5000;   // 自动切换间隔
  var total = slides.length;

  function go(i) {
    if (!total) return;
    current = (i + total) % total;
    if (track) {
      track.style.transform = 'translateX(' + (-current * 100) + '%)';
    }
    dots.forEach(function (d, k) {
      d.classList.toggle('active', k === current);
      d.setAttribute('aria-current', k === current ? 'true' : 'false');
    });
    slides.forEach(function (s, k) {
      s.setAttribute('aria-hidden', k === current ? 'false' : 'true');
      // 非当前图不参与键盘焦点
      s.tabIndex = k === current ? 0 : -1;
    });
  }

  function play() {
    stop();
    if (total > 1) timer = setInterval(function () { go(current + 1); }, INTERVAL);
  }
  function stop() {
    if (timer) { clearInterval(timer); timer = null; }
  }

  dots.forEach(function (d, i) {
    d.addEventListener('click', function () { go(i); play(); });
  });

  var prevBtn = document.querySelector('.hero-arrow.prev');
  var nextBtn = document.querySelector('.hero-arrow.next');
  if (prevBtn) prevBtn.addEventListener('click', function () { go(current - 1); play(); });
  if (nextBtn) nextBtn.addEventListener('click', function () { go(current + 1); play(); });

  if (hero) {
    // 鼠标移入暂停，移出继续
    hero.addEventListener('mouseenter', stop);
    hero.addEventListener('mouseleave', play);
    // 页面切到后台时暂停，回来继续
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) { stop(); } else { play(); }
    });
  }

  go(0);
  play();

  /* ---------- 3. 物流服务：一次显示 5 项，箭头翻页；悬停切换内容并保持 ---------- */
  (function () {
    var row = document.getElementById('servicesRow');
    var panel = document.getElementById('servicePanel');
    var prevStep = document.getElementById('svcStepPrev');
    var nextStep = document.getElementById('svcStepNext');
    if (!row || !panel) return;

    var items = Array.prototype.slice.call(row.querySelectorAll('.service-item'));
    var panes = Array.prototype.slice.call(panel.querySelectorAll('.sp-pane'));
    var activeIndex = 0;
    var perPage = 5;                    // 每页显示数量，随屏幕宽度变化
    var page = 0;

    function calcPerPage() {
      var w = window.innerWidth;
      if (w <= 760) return 2;
      if (w <= 1040) return 3;
      return 5;
    }
    function pageCount() { return Math.ceil(items.length / perPage); }

    // 切换到第 index 项的详情内容（不影响翻页）
    function show(index) {
      if (index < 0 || index >= items.length) return;
      activeIndex = index;
      var key = items[index].dataset.key;
      items.forEach(function (it, i) { it.classList.toggle('is-active', i === index); });
      panes.forEach(function (p) { p.classList.toggle('is-active', p.dataset.pane === key); });
    }

    // 翻页：滑块按“每页数量”平移
    function goPage(p) {
      var total = pageCount();
      page = Math.max(0, Math.min(p, total - 1));
      row.style.transform = 'translateX(' + (-page * 100) + '%)';
      if (prevStep) prevStep.disabled = page === 0;
      if (nextStep) nextStep.disabled = page === total - 1;
    }

    items.forEach(function (item, i) {
      // 鼠标进入即切换，离开后保持（不收起）
      item.addEventListener('mouseenter', function () { show(i); });
      item.addEventListener('click', function () { show(i); });
      item.addEventListener('focus', function () {
        // 键盘聚焦到不可见项时，自动翻到对应页
        var targetPage = Math.floor(i / perPage);
        if (targetPage !== page) goPage(targetPage);
        show(i);
      });
      item.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); show(i); }
      });
    });

    // 两侧箭头翻页
    if (prevStep) prevStep.addEventListener('click', function () { goPage(page - 1); });
    if (nextStep) nextStep.addEventListener('click', function () { goPage(page + 1); });

    // 窗口尺寸变化时重算每页数量并回到有效页
    var resizeTimer = null;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        var next = calcPerPage();
        if (next !== perPage) {
          perPage = next;
          goPage(0);
        } else {
          goPage(page);
        }
      }, 150);
    });

    // 初始化：展开面板，默认第一项，显示第一页
    perPage = calcPerPage();
    panel.classList.add('is-open');
    show(0);
    goPage(0);
  })();

  /* ---------- 4. 热门行业解决方案：默认第一项，悬停切换并保持 ---------- */
  (function () {
    var wrap = document.getElementById('industryTabs');
    var body = document.getElementById('industry');
    if (!wrap || !body) return;

    var tabs = Array.prototype.slice.call(wrap.querySelectorAll('.ind-tab'));
    var panes = Array.prototype.slice.call(body.querySelectorAll('.ind-pane'));
    var activeIndex = 0;

    function show(index) {
      if (index < 0 || index >= tabs.length) return;
      activeIndex = index;
      var key = tabs[index].dataset.key;
      tabs.forEach(function (t, i) { t.classList.toggle('is-active', i === index); });
      panes.forEach(function (p) { p.classList.toggle('is-active', p.dataset.pane === key); });
    }

    tabs.forEach(function (tab, i) {
      tab.addEventListener('mouseenter', function () { show(i); });
      tab.addEventListener('click', function () { show(i); });
      tab.addEventListener('focus', function () { show(i); });
      tab.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); show(i); }
      });
    });

    show(0);
  })();

  /* ---------- 4. 返回顶部 ---------- */
  var backTop = document.getElementById('backTop');
  if (backTop) {
    backTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- 5. 平滑定位（补偿吸顶导航） ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href').slice(1);
      var target = id && document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      var top = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: Math.max(top, 0), behavior: 'smooth' });
      history.replaceState(null, '', '#' + id);
    });
  });
})();
