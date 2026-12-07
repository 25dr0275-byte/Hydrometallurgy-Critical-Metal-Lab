/* Site behaviour. Content lives in assets/data.js. */
(function () {
  'use strict';
  var LAB = window.LAB || { site: {}, people: [], publications: [], projects: [], news: [] };
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function safeUrl(u) { u = String(u || '').trim(); return /^(https?:|mailto:|assets\/)/i.test(u) ? u : ''; }

  /* ---- Navigation ---- */
  var toggle = $('.menu-toggle'), nav = $('.main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) { nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); toggle.focus(); }
    });
  }

  /* ---- Year ---- */
  $all('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* ---- Official logo (only when configured in data.js) ---- */
  if (LAB.site && LAB.site.logo) {
    $all('.brand').forEach(function (b) {
      var mark = $('.brand-mark', b);
      var img = document.createElement('img');
      img.className = 'brand-logo'; img.src = LAB.site.logo; img.alt = 'IIT (ISM) Dhanbad logo';
      if (mark) mark.replaceWith(img);
    });
  }

  /* ---- Contact fields ---- */
  $all('[data-contact]').forEach(function (el) {
    var key = el.getAttribute('data-contact'), val = LAB.site && LAB.site[key];
    if (!val) return;
    if (key === 'email') el.innerHTML = '<a href="mailto:' + esc(val) + '">' + esc(val) + '</a>';
    else el.textContent = val;
    el.classList.remove('tbc');
  });

  /* ---- People ---- */
  var GROUPS = [
    ['pi', 'Faculty Supervisor', 'Faculty details will be added once confirmed by the laboratory.'],
    ['scholars', 'Research Scholars', ''],
    ['team', 'Research Team', ''],
    ['associates', 'Project Associates', 'Project associate positions will be listed here when filled.'],
    ['collaborators', 'Collaborators', 'Confirmed academic and industry collaborators will be listed here.']
  ];
  function initials(n) { return n.split(/\s+/).filter(Boolean).slice(0, 2).map(function (w) { return w[0]; }).join('').toUpperCase(); }
  var LINK_LABEL = { scholar: 'Google Scholar', orcid: 'ORCID', linkedin: 'LinkedIn', researchgate: 'ResearchGate', vidwan: 'Vidwan (IRINS) profile', email: 'Email', web: 'Official profile page' };
  function personCard(p) {
    var photo = safeUrl(p.photo)
      ? '<img class="avatar" src="' + esc(p.photo) + '" alt="Photograph of ' + esc(p.name) + '" loading="lazy" width="96" height="96" referrerpolicy="no-referrer" data-initials="' + esc(initials(p.name)) + '">'
      : '<div class="avatar" aria-hidden="true">' + esc(initials(p.name)) + '</div>';
    var links = Object.keys(p.links || {}).filter(function (k) { return p.links[k]; }).map(function (k) {
      var href = k === 'email' ? 'mailto:' + p.links[k] : safeUrl(p.links[k]);
      return href ? '<a href="' + esc(href) + '">' + (LINK_LABEL[k] || esc(k)) + '</a>' : '';
    }).join('');
    return '<article class="person">' + photo + '<div>' +
      '<h3>' + esc(p.name) + '</h3>' +
      '<p class="role">' + (p.role ? esc(p.role) : '<span class="tbc">Designation to be added</span>') + '</p>' +
      (p.interests ? '<p class="interests">' + esc(p.interests) + '</p>' : '<p class="interests tbc">Research interests to be added</p>') +
      (links ? '<div class="links">' + links + '</div>' : '') + '</div></article>';
  }

  function linkList(p) {
    return Object.keys(p.links || {}).filter(function (k) { return p.links[k]; }).map(function (k) {
      var href = k === 'email' ? 'mailto:' + p.links[k] : safeUrl(p.links[k]);
      var label = k === 'email' ? esc(p.links[k]) : (LINK_LABEL[k] || esc(k));
      return href ? '<a href="' + esc(href) + '">' + label + '</a>' : '';
    }).join('');
  }
  function list(items) { return '<ul>' + (items || []).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>'; }
  function piProfile(p) {
    var f = p.profile || {};
    var photo = safeUrl(p.photo)
      ? '<img class="pi-photo" src="' + esc(p.photo) + '" alt="Photograph of ' + esc(p.name) + '" referrerpolicy="no-referrer" data-initials="' + esc(initials(p.name)) + '">'
      : '<div class="pi-photo avatar" aria-hidden="true">' + esc(initials(p.name)) + '</div>';
    var tags = (p.interests || '').split(/,\s*/).filter(Boolean).map(function (t) { return '<li>' + esc(t.charAt(0).toUpperCase() + t.slice(1)) + '</li>'; }).join('');
    var pubs = (f.publications || []).slice().sort(function (a, b) { return (b.year || 0) - (a.year || 0); });
    var facts = [['Education', f.education], ['Positions', f.positions], ['Institutional roles', f.roles], ['Courses taught at IIT (ISM)', f.courses]]
      .filter(function (r) { return r[1] && r[1].length; })
      .map(function (r) { return '<div class="pi-fact"><h4>' + r[0] + '</h4>' + list(r[1]) + '</div>'; }).join('');
    return '<article class="pi">' +
      '<div class="pi-head">' + photo + '<div><h3>' + esc(p.name) + '</h3><p class="role">' + esc(p.role) + '</p>' +
      '<p class="pi-dept">Department of Fuel, Minerals and Metallurgical Engineering, IIT (ISM) Dhanbad</p>' +
      '<div class="links">' + linkList(p) + '</div></div></div>' +
      (f.bio ? '<p class="pi-bio">' + esc(f.bio) + '</p>' : '') +
      (tags ? '<h4 class="pi-sub">Research interests</h4><ul class="tags">' + tags + '</ul>' : '') +
      (facts ? '<div class="pi-facts">' + facts + '</div>' : '') +
      (f.awards && f.awards.length ? '<details class="pi-more"><summary>Awards and honours (' + f.awards.length + ')</summary>' + list(f.awards) + '</details>' : '') +
      (pubs.length ? '<details class="pi-more" open><summary>Selected journal publications (' + pubs.length + ')</summary><ul class="pubs">' + pubs.map(pubItem).join('') + '</ul></details>' : '') +
      '<p class="pi-source">Source: <a href="https://www.iitism.ac.in/faculty-details?faculty=Aarti">IIT (ISM) Dhanbad faculty page</a> and <a href="https://iitism.irins.org/profile/308358">IRINS (Vidwan) profile</a>. DOIs verified with Crossref.</p>' +
      '</article>';
  }
  var peopleRoot = $('#people-root');
  if (peopleRoot) {
    peopleRoot.innerHTML = GROUPS.map(function (g) {
      var list = (LAB.people || []).filter(function (p) { return p.group === g[0]; });
      if (!list.length && !g[2]) return '';
      return '<section class="people-group" aria-labelledby="g-' + g[0] + '"><h2 id="g-' + g[0] + '">' + g[1] + '</h2>' +
        (list.length ? (g[0] === 'pi' && list[0].profile ? list.map(piProfile).join('') : '<div class="people">' + list.map(personCard).join('') + '</div>') : '<p class="empty">' + g[2] + '</p>') + '</section>';
    }).join('');
  }
  var peoplePreview = $('#people-preview');
  if (peoplePreview) {
    peoplePreview.innerHTML = '<div class="people">' + (LAB.people || []).slice(0, 6).map(personCard).join('') + '</div>';
  }

  /* photo fallback: show initials if an external photo fails to load */
  $all('img[data-initials]').forEach(function (img) {
    img.addEventListener('error', function () {
      var d = document.createElement('div'); d.className = img.className.indexOf('pi-photo') > -1 ? 'pi-photo avatar' : 'avatar';
      d.setAttribute('aria-hidden', 'true'); d.textContent = img.getAttribute('data-initials'); img.replaceWith(d);
    });
  });

  /* ---- Publications ---- */
  function pubItem(p) {
    var link = safeUrl(p.url) || (p.doi ? 'https://doi.org/' + p.doi : '');
    var title = link ? '<a href="' + esc(link) + '">' + esc(p.title) + '</a>' : esc(p.title);
    var src = '<em>' + esc(p.venue) + '</em>' + (p.volume ? ', ' + esc(p.volume) : '') + (p.pages ? ', ' + esc(p.pages) : '') +
      (p.doi ? '. DOI: <a href="https://doi.org/' + esc(p.doi) + '">' + esc(p.doi) + '</a>' : '');
    return '<li class="pub" data-year="' + esc(p.year) + '" data-text="' + esc((p.title + ' ' + p.authors + ' ' + p.venue).toLowerCase()) + '">' +
      '<span class="yr">' + esc(p.year) + '</span><div><h3>' + title + '</h3><p class="au">' + esc(p.authors) + '</p><p class="src">' + src + '</p></div></li>';
  }
  var pubs = (LAB.publications || []).slice().sort(function (a, b) { return (b.year || 0) - (a.year || 0); });
  var pubRoot = $('#pubs-root');
  if (pubRoot) {
    if (!pubs.length) {
      pubRoot.innerHTML = '<p class="empty">The laboratory\'s publication list is being compiled. Verified journal articles, reviews, conference papers and book chapters will appear here with DOI links.</p>';
      var tools = $('.pub-tools'); if (tools) tools.hidden = true;
    } else {
      pubRoot.innerHTML = '<ul class="pubs">' + pubs.map(pubItem).join('') + '</ul><p id="pub-none" class="empty" hidden>No publications match your search.</p>';
      var yearSel = $('#pub-year'), q = $('#pub-q');
      var years = pubs.map(function (p) { return p.year; }).filter(function (y, i, a) { return y && a.indexOf(y) === i; });
      if (yearSel) yearSel.innerHTML = '<option value="">All years</option>' + years.map(function (y) { return '<option>' + esc(y) + '</option>'; }).join('');
      var filter = function () {
        var term = (q && q.value || '').toLowerCase().trim(), yr = yearSel && yearSel.value, shown = 0;
        $all('.pub', pubRoot).forEach(function (li) {
          var ok = (!yr || li.getAttribute('data-year') === yr) && (!term || li.getAttribute('data-text').indexOf(term) > -1);
          li.hidden = !ok; if (ok) shown++;
        });
        $('#pub-none').hidden = shown > 0;
      };
      if (q) q.addEventListener('input', filter);
      if (yearSel) yearSel.addEventListener('change', filter);
    }
  }
  var pubPreview = $('#pubs-preview');
  if (pubPreview) {
    pubPreview.innerHTML = pubs.length ? '<ul class="pubs">' + pubs.slice(0, 3).map(pubItem).join('') + '</ul>'
      : '<p class="empty">Publications are being compiled and will be listed here with full citations and DOI links.</p>';
  }

  /* ---- Projects ---- */
  var projRoot = $('#projects-root');
  if (projRoot) {
    var pr = LAB.projects || [];
    projRoot.innerHTML = pr.length ? pr.map(function (p) {
      var rows = [['Funding', p.funder], ['Investigators', p.investigators], ['Duration', p.duration], ['Status', p.status]]
        .filter(function (r) { return r[1]; }).map(function (r) { return '<dt>' + r[0] + '</dt><dd>' + esc(r[1]) + '</dd>'; }).join('');
      return '<article class="project"><h3>' + esc(p.title) + '</h3>' + (p.summary ? '<p>' + esc(p.summary) + '</p>' : '') + (rows ? '<dl>' + rows + '</dl>' : '') + '</article>';
    }).join('') : '<p class="empty">Funded and sponsored research projects will be listed here once details are confirmed by the laboratory.</p>';
  }

  /* ---- News ---- */
  function fmtDate(d) {
    var dt = new Date(d + 'T00:00:00');
    return isNaN(dt) ? esc(d) : dt.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  }
  var news = (LAB.news || []).slice().sort(function (a, b) { return String(b.date).localeCompare(String(a.date)); });
  function newsList(items) {
    return '<ul class="feed">' + items.map(function (n) {
      var t = safeUrl(n.link) ? '<a href="' + esc(n.link) + '">' + esc(n.title) + '</a>' : esc(n.title);
      return '<li><time datetime="' + esc(n.date) + '">' + fmtDate(n.date) + '</time><div><h3>' + t + '</h3>' + (n.text ? '<p>' + esc(n.text) + '</p>' : '') + '</div></li>';
    }).join('') + '</ul>';
  }
  var newsRoot = $('#news-root');
  if (newsRoot) newsRoot.innerHTML = news.length ? newsList(news) : '<p class="empty">Laboratory news, seminars, conference presentations and achievements will be posted here.</p>';
  var newsPreview = $('#news-preview');
  if (newsPreview) newsPreview.innerHTML = news.length ? newsList(news.slice(0, 3)) : '<p class="empty">News and updates from the laboratory will appear here.</p>';

  /* ---- Hero: dissolving-particle field (the one ambient motion) ---- */
  var canvas = $('#hero-canvas');
  if (canvas && canvas.getContext) {
    var ctx = canvas.getContext('2d'), dpr = Math.min(window.devicePixelRatio || 1, 2), W = 0, H = 0, P = [], raf = null, visible = true;
    var COLORS = ['63,208,224', '46,124,246', '196,204,214', '30,158,154'];
    function resize() {
      var r = canvas.getBoundingClientRect(); W = r.width; H = r.height;
      canvas.width = W * dpr; canvas.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.round(Math.min(110, W * H / 14000));
      P = []; for (var i = 0; i < n; i++) P.push(spawn(true));
    }
    function spawn(any) {
      return { x: Math.random() * W, y: any ? Math.random() * H : H + 10, r: 0.6 + Math.random() * 2.4,
        vy: 0.12 + Math.random() * 0.35, vx: (Math.random() - 0.5) * 0.15, c: COLORS[(Math.random() * COLORS.length) | 0], a: 0.25 + Math.random() * 0.55 };
    }
    function draw() {
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < P.length; i++) {
        var p = P[i];
        for (var j = i + 1; j < P.length; j++) {
          var q = P[j], dx = p.x - q.x, dy = p.y - q.y, d = dx * dx + dy * dy;
          if (d < 9000) { ctx.strokeStyle = 'rgba(91,127,168,' + (0.16 * (1 - d / 9000)).toFixed(3) + ')'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke(); }
        }
        ctx.fillStyle = 'rgba(' + p.c + ',' + p.a + ')'; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
      }
    }
    function step() {
      for (var i = 0; i < P.length; i++) {
        var p = P[i]; p.y -= p.vy; p.x += p.vx; p.r *= 0.9992; /* particles shrink as they "dissolve" */
        if (p.y < -10 || p.r < 0.35) P[i] = spawn(false);
      }
      draw(); raf = visible ? requestAnimationFrame(step) : null;
    }
    resize(); draw();
    window.addEventListener('resize', function () { resize(); draw(); });
    if (!reduceMotion) {
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (e) { visible = e[0].isIntersecting; if (visible && !raf) raf = requestAnimationFrame(step); }).observe(canvas);
      } else { raf = requestAnimationFrame(step); }
    }
  }
})();
