(function () {
  // Theme toggle
  var root = document.documentElement;
  var themeBtn = document.getElementById('theme-toggle');
  var themeLabel = document.getElementById('theme-label');
  var mq = window.matchMedia('(prefers-color-scheme: dark)');

  function activeTheme() {
    var attr = root.getAttribute('data-theme');
    if (attr === 'light' || attr === 'dark') return attr;
    return mq.matches ? 'dark' : 'light';
  }

  function syncThemeLabel() {
    var t = activeTheme();
    themeLabel.textContent = t === 'dark' ? 'Light' : 'Dark';
    themeBtn.setAttribute('aria-label', 'Switch to ' + (t === 'dark' ? 'light' : 'dark') + ' theme');
  }

  syncThemeLabel();
  mq.addEventListener('change', syncThemeLabel);
  themeBtn.addEventListener('click', function () {
    var next = activeTheme() === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('hookframe-theme', next); } catch (e) {}
    syncThemeLabel();
  });

  // Interactive anatomy legend
  var anatomy = document.getElementById('anatomy');
  var zoneItems = anatomy.querySelectorAll('[data-zone]');
  function setZone(name) {
    if (!name) anatomy.removeAttribute('data-highlight');
    else anatomy.setAttribute('data-highlight', name);
    anatomy.querySelectorAll('.legend li').forEach(function (li) {
      li.classList.toggle('is-active', li.getAttribute('data-zone') === name);
    });
  }
  zoneItems.forEach(function (el) {
    var z = el.getAttribute('data-zone');
    el.addEventListener('mouseenter', function () { setZone(z); });
    el.addEventListener('mouseleave', function () { setZone(''); });
  });

  // Size check & category filter
  var work = document.getElementById('work');
  var cards = Array.prototype.slice.call(work.querySelectorAll('.card'));
  var filterBtns = Array.prototype.slice.call(work.querySelectorAll('[data-filter]'));
  work.querySelectorAll('input[name="size"]').forEach(function (r) {
    r.addEventListener('change', function () { work.setAttribute('data-size', r.value); });
  });
  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var cat = btn.getAttribute('data-filter');
      filterBtns.forEach(function (b) { b.classList.toggle('is-active', b === btn); });
      cards.forEach(function (c) {
        c.hidden = cat !== 'all' && c.getAttribute('data-category') !== cat;
      });
    });
  });

  // Lightbox
  var page = document.getElementById('top');
  var lb = document.getElementById('lb');
  var lbImg = document.getElementById('lb-img');
  var lbTitle = document.getElementById('lb-title');
  var lbTag = document.getElementById('lb-tag');
  var lbStat = document.getElementById('lb-stat');
  var lbNote = document.getElementById('lb-note');
  var lbCount = document.getElementById('lb-count');
  var lbButtons = Array.prototype.slice.call(lb.querySelectorAll('button'));
  var current = 0;
  var opener = null;
  var touchX = null;

  function visibleCards() {
    return cards.filter(function (c) { return !c.hidden; });
  }

  function show(i) {
    var list = visibleCards();
    if (!list.length) return;
    current = (i + list.length) % list.length;
    var c = list[current];
    var img = c.querySelector('img');
    lbImg.src = img.currentSrc || img.getAttribute('src');
    lbImg.alt = img.getAttribute('alt');
    lbTitle.textContent = c.querySelector('.vtitle').textContent;
    if (lbTag) lbTag.textContent = c.getAttribute('data-category') || '';
    if (lbStat) lbStat.textContent = c.getAttribute('data-stat') || '';
    lbNote.textContent = c.querySelector('.notes p').textContent;
    lbCount.textContent = (current + 1) + ' / ' + list.length;
  }

  function open(cardEl, btn) {
    var list = visibleCards();
    var idx = list.indexOf(cardEl);
    opener = btn;
    show(idx < 0 ? 0 : idx);
    lb.hidden = false;
    page.setAttribute('inert', '');
    document.body.style.overflow = 'hidden';
    document.getElementById('lb-close').focus();
  }

  function close() {
    lb.hidden = true;
    page.removeAttribute('inert');
    document.body.style.overflow = '';
    if (opener) opener.focus();
  }

  cards.forEach(function (c) {
    var b = c.querySelector('.thumb');
    b.addEventListener('click', function () { open(c, b); });
  });
  document.getElementById('lb-close').addEventListener('click', close);
  document.getElementById('lb-prev').addEventListener('click', function () { show(current - 1); });
  document.getElementById('lb-next').addEventListener('click', function () { show(current + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
  lb.addEventListener('touchstart', function (e) {
    if (e.touches.length === 1) touchX = e.touches[0].clientX;
  }, { passive: true });
  lb.addEventListener('touchend', function (e) {
    if (touchX === null || e.changedTouches.length !== 1) return;
    var dx = e.changedTouches[0].clientX - touchX;
    touchX = null;
    if (Math.abs(dx) > 48) show(dx > 0 ? current - 1 : current + 1);
  });
  document.addEventListener('keydown', function (e) {
    if (lb.hidden) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') show(current - 1);
    else if (e.key === 'ArrowRight') show(current + 1);
    else if (e.key === 'Tab') {
      var first = lbButtons[0];
      var last = lbButtons[lbButtons.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  // Scroll reveal animations
  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var revealTargets = document.querySelectorAll('main section, .card, .bp-step, .compare-col, .quote-card, .services li');
  if (!prefersReducedMotion && 'IntersectionObserver' in window && revealTargets.length) {
    document.documentElement.classList.add('reveal-ready');
    revealTargets.forEach(function (el) {
      el.setAttribute('data-reveal', '');
      var parent = el.parentElement;
      if (parent && (parent.classList.contains('grid') || parent.classList.contains('bp-timeline') || parent.classList.contains('compare') || parent.classList.contains('quotes') || parent.classList.contains('services'))) {
        var idx = Array.prototype.indexOf.call(parent.children, el);
        if (idx > 0) el.style.setProperty('--reveal-delay', (idx * 65) + 'ms');
      }
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -32px 0px' });
    revealTargets.forEach(function (el) { io.observe(el); });
  }

  // Blueprint interactive timeline & cursor spotlight
  var bpNodes = Array.prototype.slice.call(document.querySelectorAll('[data-bp-node]'));
  var bpSteps = Array.prototype.slice.call(document.querySelectorAll('[data-bp-step]'));
  var bpProgress = document.getElementById('bp-progress');
  function setActiveBlueprint(idx) {
    bpNodes.forEach(function (n, i) {
      var active = i === idx;
      n.classList.toggle('is-active', active);
      n.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    bpSteps.forEach(function (s, i) {
      s.classList.toggle('is-active', i === idx);
    });
    if (bpProgress) {
      bpProgress.style.setProperty('--bp-progress', ((idx + 1) * 25) + '%');
    }
  }
  bpNodes.forEach(function (n, i) {
    n.addEventListener('click', function () { setActiveBlueprint(i); });
  });
  bpSteps.forEach(function (s, i) {
    s.addEventListener('click', function () { setActiveBlueprint(i); });
    s.addEventListener('mousemove', function (e) {
      if (prefersReducedMotion) return;
      var rect = s.getBoundingClientRect();
      s.style.setProperty('--mx', (e.clientX - rect.left) + 'px');
      s.style.setProperty('--my', (e.clientY - rect.top) + 'px');
    });
  });

  // Copy email & brief builder
  var status = document.getElementById('status');
  var emailEl = document.getElementById('email');
  var copyBtn = document.getElementById('copy');
  var copyTimer = null;
  copyBtn.addEventListener('click', function () {
    var text = emailEl.textContent;
    function fallback() {
      var r = document.createRange();
      r.selectNodeContents(emailEl);
      var s = window.getSelection();
      s.removeAllRanges();
      s.addRange(r);
      status.textContent = 'Email selected. Press Ctrl or Cmd + C to copy.';
    }
    try {
      navigator.clipboard.writeText(text).then(function () {
        status.textContent = 'Email copied.';
        copyBtn.textContent = 'Copied!';
        clearTimeout(copyTimer);
        copyTimer = setTimeout(function () { copyBtn.textContent = 'Copy email'; }, 2000);
      }, fallback);
    } catch (err) { fallback(); }
  });

  var briefForm = document.getElementById('brief-form');
  var copyBriefBtn = document.getElementById('copy-brief');
  function buildBriefText() {
    var title = document.getElementById('brief-title').value.trim() || '[Your video title]';
    var channel = document.getElementById('brief-channel').value.trim() || '[Channel URL]';
    var niche = document.getElementById('brief-niche').value;
    var when = document.getElementById('brief-when').value.trim() || '[Target date]';
    return 'Video title: ' + title + '\nChannel: ' + channel + '\nNiche: ' + niche + '\nNeeded by: ' + when + '\nHook / notes: ';
  }
  if (briefForm) {
    briefForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var title = document.getElementById('brief-title').value.trim() || 'New thumbnail brief';
      var body = encodeURIComponent(buildBriefText());
      var subject = encodeURIComponent('Thumbnail brief: ' + title);
      window.location.href = 'mailto:' + emailEl.textContent + '?subject=' + subject + '&body=' + body;
    });
  }
  if (copyBriefBtn) {
    copyBriefBtn.addEventListener('click', function () {
      var text = buildBriefText();
      try {
        navigator.clipboard.writeText(text).then(function () {
          status.textContent = 'Brief template copied. Paste it into your email or DM.';
        });
      } catch (err) {
        status.textContent = 'Copy failed—use "Send brief in email app" instead.';
      }
    });
  }
})();
