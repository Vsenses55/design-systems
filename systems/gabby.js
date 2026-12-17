/* Gabby's Dollhouse — fan redesign of the show's website (portfolio prototype). Opens with href="#ds-gabby".
   Built from the gabbys-dollhouse repo (Vsenses55/gabbys-dollhouse): css/tokens.css (Figma file ccACqrfeVeWoJB4znElELQ),
   css/base.css, css/sections.css, js/main.js, js/characters.js and js/music.js. Character bios, song titles and menu
   items are the prototype's own copy. Section background stops were sampled from the Figma artwork, not tokens.
   Images and icons live in systems/gabby/. */
(function () {
  var SRC = (document.currentScript && document.currentScript.src) || '';
  var IMG = SRC.replace(/[^/]*$/, '') + 'gabby/';
  var REDUCE = window.matchMedia('(prefers-reduced-motion: reduce)');

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  /* ---------- Menu bar data (index.html header; icon transforms are the Figma values) ---------- */
  var NAV = [
    { label: 'Characters', icon: 'menu-characters', pos: '--x:15.9px;--y:1.62px;--rot:30deg;--w:38.09px;--a:1', page: 'characters.html' },
    { label: 'Watch', icon: 'menu-watch', pos: '--x:48.89px;--y:40.75px;--rot:180deg;--a:0', menu: ['Where to Watch', 'Videos', 'Episodes'] },
    { label: 'Music', icon: 'menu-music', pos: '--x:12.84px;--y:4px;--rot:13.97deg;--a:1', page: 'music.html' },
    { label: 'Fun', icon: 'menu-fun', pos: '--x:8px;--y:7px;--rot:0deg;--a:1', menu: ['Spin Master App', 'Neon Wild', 'Web Games', 'Pinterest Board', 'Birthday Call', 'Printables'] }
  ];

  /* ---------- Homepage carousel (GD_CAROUSEL order, js/characters.js copy) ---------- */
  var CHARS = [
    { name: 'Cakey Cake', img: 'cakey-cake.webp', alt: 'Cakey Cat, a smiling kitty cupcake with rainbow sprinkles', bio: 'Half kitty, half cupcake, Cakey Cat is the easily-excitable cupcake in the kitchen! Spunky yet sensitive, Cakey can go from super happy to really worried in the blink of an eye. Keep an eye out for his sprinkles, because they’ll let you know exactly what he’s feeling.' },
    { name: 'MerCat', img: 'mercat.webp', alt: 'MerCat, a mint-green mermaid kitty with a sparkly scaled tail', bio: 'MerCat believes there’s nothing more important than feeling good, looking good, and doing good. As the resident scientist, she can always be found in the bathroom and in the middle of a “spa science” experiment trying to find a cure or solution.' },
    { name: 'Pandy Paws', img: 'pandy-paws.webp', alt: 'Pandy Paws, a white and black panda-cat with a striped bag', bio: 'Pandy Paws (part panda, part cat of course), is Gabby’s best stuffed animal friend. Always up for adventures, hugs, or snacks, he’s the perfect cat to get into all sorts of mischief with! But watch out...he may just surprise you with a HUG ATTACK! He makes a pretty good snuggle buddy, so don’t worry too much.' },
    { name: 'Baby Box', img: 'baby-box.webp', alt: 'Baby Box, a cardboard box kitty in a heart dress', bio: 'Baby Box is inventive, hardworking, and creative. Whenever there’s a problem, this resourceful cat can always be counted on to create or invent just the thing to save the day!' }
  ];

  /* ---------- Music page sample player (music.html) ---------- */
  var SONGS = [['Make a wish on a pixie', 'Gabby’s Dollhouse'], ['Livin’ that Doggy Dream', 'Dozzie’s Dollhouse'], ['Grumpy Mushrooms', 'Gabby’s Dollhouse'], ['Pickles Nursery Rhymes', 'Gabby’s Dollhouse']];

  var CUSTOM = [
    {
      name: 'Menu bar & dropdowns',
      uses: 'Menu Bar (first four items) · Nav pill (idle · hover · open · current) · Dropdown · Hero heading · collapsed menu below 640px',
      width: 12,
      html: '<div class="g-nav-wrap"><div class="g-stage g-hero-band"><ul class="g-bar" data-bar>' + NAV.map(function (n, i) {
        var ic = '<img class="g-pill-ic" src="' + IMG + n.icon + '.svg" alt="" style="' + n.pos + '">';
        if (!n.menu) return '<li><a class="g-pill" href="#" data-page="' + esc(n.page) + '">' + ic + '<span>' + n.label + '</span></a></li>';
        return '<li class="g-has-dd"><button class="g-pill" type="button" aria-expanded="false" aria-controls="ds-gabby-dd-' + i + '">' + ic + '<span>' + n.label + '</span>' +
          '<img class="g-caret g-caret-idle" src="' + IMG + 'caret-blue.svg" alt=""><img class="g-caret g-caret-on" src="' + IMG + 'caret-white.svg" alt=""></button>' +
          '<ul class="g-dd" id="ds-gabby-dd-' + i + '" hidden>' + n.menu.map(function (m) { return '<li><a href="#">' + esc(m) + '</a></li>'; }).join('') + '</ul></li>';
        }).join('') + '</ul><div class="g-hero-copy"><p class="g-hero-h">Welcome to Gabby’s Dollhouse!</p><p class="g-hero-lead">With a little magic and a new surprise every day, Gabby’s Dollhouse is filled with mini-worlds, irresistible kitty characters, and super fun adventures!</p></div></div></div><p class="d-live" data-live aria-live="polite">Hover a pill, click it, or Tab to it and press the down arrow</p>',
      init: function (el) {
        var live = el.querySelector('[data-live]'), bar = el.querySelector('[data-bar]');
        var hover = window.matchMedia('(hover: hover) and (pointer: fine)');
        var items = Array.prototype.slice.call(el.querySelectorAll('.g-has-dd'));
        function links(li) { return Array.prototype.slice.call(li.querySelectorAll('.g-dd a')); }
        function setOpen(li, on, pinned) {
          var b = li.querySelector('.g-pill'), dd = li.querySelector('.g-dd');
          if (on) items.forEach(function (o) { if (o !== li) setOpen(o, false); });
          b.setAttribute('aria-expanded', String(on)); dd.hidden = !on;
          li.classList.toggle('is-pinned', !!(on && pinned));
          if (on) live.innerHTML = '<strong>' + esc(b.textContent.trim()) + '</strong> menu open';
        }
        items.forEach(function (li) {
          var b = li.querySelector('.g-pill');
          b.addEventListener('click', function () {
            var open = b.getAttribute('aria-expanded') === 'true';
            if (open && !li.classList.contains('is-pinned') && hover.matches) { li.classList.add('is-pinned'); return; }
            setOpen(li, !open, true);
            if (open) live.textContent = 'Menu closed';
          });
          li.addEventListener('mouseenter', function () { if (hover.matches && !bar.classList.contains('is-col')) setOpen(li, true, false); });
          li.addEventListener('mouseleave', function () { if (hover.matches && !li.classList.contains('is-pinned') && !bar.classList.contains('is-col')) setOpen(li, false); });
          b.addEventListener('keydown', function (e) {
            if (e.key === 'ArrowDown') { e.preventDefault(); setOpen(li, true, true); links(li)[0].focus(); }
            else if (e.key === 'ArrowUp') { e.preventDefault(); setOpen(li, true, true); var a = links(li); a[a.length - 1].focus(); }
          });
          li.querySelector('.g-dd').addEventListener('keydown', function (e) {
            var a = links(li), i = a.indexOf(document.activeElement), n = null;
            if (e.key === 'ArrowDown') n = a[Math.min(a.length - 1, i + 1)];
            else if (e.key === 'ArrowUp') n = i <= 0 ? null : a[i - 1];
            else if (e.key === 'Home') n = a[0];
            else if (e.key === 'End') n = a[a.length - 1];
            else return;
            e.preventDefault();
            if (n) n.focus(); else b.focus();
          });
          li.addEventListener('focusout', function (e) { if (!li.contains(e.relatedTarget)) setOpen(li, false); });
        });
        el.addEventListener('keydown', function (e) {
          if (e.key !== 'Escape') return;
          var li = items.filter(function (o) { return o.querySelector('.g-pill').getAttribute('aria-expanded') === 'true'; })[0];
          if (!li) return;
          e.preventDefault(); e.stopPropagation(); /* close the menu, not the popup */
          setOpen(li, false); li.querySelector('.g-pill').focus(); live.textContent = 'Menu closed';
        }, true);
        document.addEventListener('click', function (e) { if (!bar.contains(e.target)) items.forEach(function (o) { setOpen(o, false); }); });
        bar.addEventListener('click', function (e) {
          var a = e.target.closest('a'); if (!a) return;
          e.preventDefault();
          Array.prototype.forEach.call(bar.querySelectorAll('a.g-pill'), function (p) { p.removeAttribute('aria-current'); });
          if (a.classList.contains('g-pill')) { a.setAttribute('aria-current', 'page'); live.innerHTML = '<strong>' + esc(a.textContent.trim()) + '</strong> is now the current page (opens ' + esc(a.getAttribute('data-page')) + ' in the prototype)'; }
          else { var li = a.closest('.g-has-dd'); setOpen(li, false); li.querySelector('.g-pill').focus(); live.innerHTML = 'Chose <strong>' + esc(a.textContent) + '</strong> (demo, nothing opens)'; }
        });
        /* collapsed layout when the bar can't fit, like the site below 1239px */
        var stage = bar.parentNode;
        function fit() {
          bar.classList.toggle('is-col', stage.clientWidth < 640);
          if (bar.classList.contains('is-col')) { stage.style.minHeight = ''; return; }
          /* leave just enough room under the bar for the tallest dropdown */
          var tall = 0;
          items.forEach(function (li) { var dd = li.querySelector('.g-dd'), was = dd.hidden; dd.style.visibility = 'hidden'; dd.hidden = false; tall = Math.max(tall, dd.offsetHeight); dd.hidden = was; dd.style.visibility = ''; });
          var pad = parseFloat(getComputedStyle(stage).paddingTop);
          stage.style.minHeight = Math.ceil(pad + bar.offsetHeight + 12 + tall + 24) + 'px';
        }
        if (window.ResizeObserver) new ResizeObserver(fit).observe(stage); else window.addEventListener('resize', fit);
        fit();
      }
    },
    {
      name: 'Character carousel',
      uses: 'Featured character · Profile panel · Cast row · Cast arrows · drag or swipe',
      width: 12,
      html: '<div class="g-stage g-char-band"><div class="g-chars" data-chars>' +
        '<div class="g-feature" data-feature><span class="g-rays" aria-hidden="true"><span class="g-swirl-mask"><span class="g-swirl"></span></span></span><img class="g-hero-img" data-img src="' + IMG + CHARS[0].img + '" alt="' + esc(CHARS[0].alt) + '" draggable="false"></div>' +
        '<div class="g-profile"><div class="g-prof-stack">' + CHARS.map(function (c, i) { return '<div class="g-prof" data-p="' + i + '"' + (i ? ' aria-hidden="true"' : '') + '><p class="g-prof-name">' + esc(c.name) + '</p><p class="g-prof-bio">' + esc(c.bio) + '</p></div>'; }).join('') + '</div></div>' +
        '<div class="g-cast"><button class="g-arrow" type="button" data-prev aria-label="Previous character"><img src="' + IMG + 'cast-arrow.svg" alt=""></button>' +
        '<div class="g-cast-view"><ul class="g-cast-list" data-cast></ul></div>' +
        '<button class="g-arrow is-next" type="button" data-next aria-label="Next character"><img src="' + IMG + 'cast-arrow.svg" alt=""></button></div>' +
        '</div></div><p class="d-live" data-live aria-live="polite"></p>',
      init: function (el) {
        var cur = 0, busy = false;
        var img = el.querySelector('[data-img]'), feat = el.querySelector('[data-feature]'), cast = el.querySelector('[data-cast]'), live = el.querySelector('[data-live]');
        var profs = Array.prototype.slice.call(el.querySelectorAll('.g-prof'));
        CHARS.forEach(function (c) { var i = new Image(); i.src = IMG + c.img; });
        function travel() { return Math.min(el.clientWidth * 0.4, 320); }
        function pose(x) { var t = Math.min(Math.abs(x) / travel(), 1); return { transform: 'translateX(' + x + 'px) scale(' + (1 - 0.65 * t) + ') rotate(' + x / 40 + 'deg)', opacity: 1 - t * 0.9 }; }
        function renderCast() {
          var had = cast.contains(document.activeElement);
          var others = CHARS.map(function (_, k) { return (cur + 1 + k) % CHARS.length; }).slice(0, -1);
          cast.innerHTML = others.map(function (k) { return '<li><button type="button" data-i="' + k + '" aria-label="Show ' + esc(CHARS[k].name) + '"><img src="' + IMG + CHARS[k].img + '" alt="" draggable="false"><span>' + esc(CHARS[k].name.toUpperCase()) + '</span></button></li>'; }).join('');
          if (had) cast.querySelector('button').focus();
        }
        function setText() {
          profs.forEach(function (p, i) { p.classList.toggle('is-on', i === cur); if (i === cur) p.removeAttribute('aria-hidden'); else p.setAttribute('aria-hidden', 'true'); });
          img.alt = CHARS[cur].alt;
          live.innerHTML = 'Featuring <strong>' + esc(CHARS[cur].name) + '</strong> · ' + (cur + 1) + ' of ' + CHARS.length;
        }
        function go(i, dir, fromX) {
          i = (i + CHARS.length) % CHARS.length;
          if (busy || i === cur) return;
          if (REDUCE.matches || !img.animate) { cur = i; img.src = IMG + CHARS[cur].img; setText(); renderCast(); return; }
          busy = true;
          var out = img.animate([pose(fromX || 0), pose(-dir * travel())], { duration: 260, easing: 'ease-in', fill: 'forwards' });
          out.onfinish = function () {
            cur = i; img.src = IMG + CHARS[cur].img; setText(); renderCast();
            var inn = img.animate([pose(dir * travel()), pose(0)], { duration: 420, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'forwards' });
            inn.onfinish = function () { out.cancel(); inn.cancel(); busy = false; };
          };
        }
        el.querySelector('[data-prev]').addEventListener('click', function () { go(cur - 1, -1); });
        el.querySelector('[data-next]').addEventListener('click', function () { go(cur + 1, 1); });
        cast.addEventListener('click', function (e) {
          var b = e.target.closest('button'); if (!b) return;
          go(+b.getAttribute('data-i'), 1);
        });
        el.querySelector('[data-chars]').addEventListener('keydown', function (e) {
          if (e.key === 'ArrowRight') { e.preventDefault(); go(cur + 1, 1); }
          else if (e.key === 'ArrowLeft') { e.preventDefault(); go(cur - 1, -1); }
        });
        /* drag / swipe the featured character, 80px to switch (js/main.js) */
        var sx = null, dx = 0;
        feat.addEventListener('pointerdown', function (e) { if (busy) return; sx = e.clientX; dx = 0; feat.setPointerCapture(e.pointerId); feat.classList.add('is-dragging'); });
        feat.addEventListener('pointermove', function (e) { if (sx === null) return; dx = e.clientX - sx; var p = pose(dx); img.style.transform = p.transform; img.style.opacity = p.opacity; });
        function end() {
          if (sx === null) return;
          sx = null; feat.classList.remove('is-dragging');
          var x = dx; img.style.transform = ''; img.style.opacity = '';
          if (Math.abs(x) > 80) go(x < 0 ? cur + 1 : cur - 1, x < 0 ? 1 : -1, x);
          else if (x && img.animate && !REDUCE.matches) img.animate([pose(x), pose(0)], { duration: 250, easing: 'ease-out' });
        }
        feat.addEventListener('pointerup', end); feat.addEventListener('pointercancel', end);
        setText(); renderCast();
      }
    },
    {
      name: 'Music player',
      uses: 'Player bar · Song list · Previous · Pause · Next · mobile layout below 560px',
      width: 12,
      html: '<div class="g-mwrap"><div class="g-music"><div class="g-player"><div class="g-pbar"><span class="g-plabel">SAMPLES</span><span class="g-plabel g-partist">ARTIST</span><div class="g-pctrl">' +
        '<button class="g-pbtn" type="button" data-prev aria-label="Previous song"><img src="' + IMG + 'player-previous.svg" width="19" height="20" alt=""></button>' +
        '<button class="g-pbtn g-pause" type="button" data-pause aria-pressed="false" aria-label="Pause"><img src="' + IMG + 'player-pause.svg" width="38" height="38" alt=""></button>' +
        '<button class="g-pbtn" type="button" data-next aria-label="Next song"><img src="' + IMG + 'player-next.svg" width="19" height="20" alt=""></button></div></div>' +
        '<ol class="g-plist" aria-label="Sample songs">' + SONGS.map(function (s, i) { return '<li><button class="g-track' + (i ? '' : ' is-on') + '" type="button"' + (i ? '' : ' aria-current="true"') + '><span class="g-ttitle">' + esc(s[0]) + '</span><span class="g-tartist">' + esc(s[1]) + '</span></button></li>'; }).join('') + '</ol></div></div></div>' +
        '<p class="d-live" data-live aria-live="polite"></p>',
      init: function (el) {
        var tracks = Array.prototype.slice.call(el.querySelectorAll('.g-track')), live = el.querySelector('[data-live]'), pause = el.querySelector('[data-pause]'), cur = 0;
        function say() { live.innerHTML = (pause.getAttribute('aria-pressed') === 'true' ? 'Paused on ' : 'Highlighting ') + '<strong>' + esc(SONGS[cur][0]) + '</strong> · design only, nothing plays'; }
        function pick(i) {
          cur = (i + tracks.length) % tracks.length;
          tracks.forEach(function (t, n) { t.classList.toggle('is-on', n === cur); if (n === cur) t.setAttribute('aria-current', 'true'); else t.removeAttribute('aria-current'); });
          say();
        }
        tracks.forEach(function (t, i) {
          t.addEventListener('click', function () { pick(i); });
          t.addEventListener('keydown', function (e) {
            var n = e.key === 'ArrowDown' ? i + 1 : e.key === 'ArrowUp' ? i - 1 : null;
            if (n === null || n < 0 || n >= tracks.length) return;
            e.preventDefault(); tracks[n].focus();
          });
        });
        el.querySelector('[data-prev]').addEventListener('click', function () { pick(cur - 1); });
        el.querySelector('[data-next]').addEventListener('click', function () { pick(cur + 1); });
        pause.addEventListener('click', function () {
          var on = pause.getAttribute('aria-pressed') !== 'true';
          pause.setAttribute('aria-pressed', String(on)); pause.setAttribute('aria-label', on ? 'Resume' : 'Pause'); say();
        });
        say();
      }
    },
    {
      name: 'Buttons',
      uses: 'Button Blue · Button Netflix (rose) · Desktop 60px · Mobile 48px',
      width: 12,
      html: '<div class="g-stage g-surface" style="--container-angle:65.616deg"><div class="g-btns">' +
        '<p class="g-cap">Desktop · 60px</p><div class="g-btn-row"><button class="g-btn" type="button">Learn more</button><button class="g-btn" type="button">Listen</button><button class="g-btn g-rose" type="button">Watch now</button></div>' +
        '<p class="g-cap">Mobile · 48px</p><div class="g-btn-row"><button class="g-btn is-m" type="button">Learn more</button><button class="g-btn is-m" type="button">Listen</button><button class="g-btn is-m g-rose" type="button">Watch now</button></div>' +
        '</div></div><p class="d-live" data-live aria-live="polite">Press any button</p>',
      init: function (el) {
        var live = el.querySelector('[data-live]');
        Array.prototype.forEach.call(el.querySelectorAll('.g-btn'), function (b) {
          b.addEventListener('click', function () { live.innerHTML = 'Pressed <strong>' + esc(b.textContent.toUpperCase()) + '</strong> (' + (b.classList.contains('is-m') ? 'mobile' : 'desktop') + ', ' + (b.classList.contains('g-rose') ? 'Button Netflix' : 'Button Blue') + ')'; });
        });
      }
    },
    {
      name: 'Promo cards',
      uses: 'Where to Watch · Videos / Episodes promo card · hover lift and image zoom',
      width: 6,
      html: '<div class="g-stage g-sub-band"><ul class="g-promos">' +
        '<li><a class="g-promo" href="#"><span class="g-promo-media"><img src="' + IMG + 'promo-videos.jpg" alt="Three googly-eyed food friends on a green stage" loading="lazy"></span><span class="g-promo-label">VIDEOS</span></a></li>' +
        '<li><a class="g-promo" href="#"><span class="g-promo-media"><img src="' + IMG + 'promo-episodes.jpg" alt="Gabby holding Pandy Paws next to a kitty balloon" loading="lazy"></span><span class="g-promo-label">EPISODES</span></a></li>' +
        '</ul></div><p class="d-live" data-live aria-live="polite">Hover or focus a card</p>',
      init: function (el) {
        var live = el.querySelector('[data-live]');
        el.querySelector('.g-promos').addEventListener('click', function (e) {
          var a = e.target.closest('a'); if (!a) return;
          e.preventDefault();
          live.innerHTML = '<strong>' + esc(a.textContent.trim()) + '</strong> opens its landing page in the prototype (demo)';
        });
      }
    },
    {
      name: 'Container surface',
      uses: 'Color/surface/container · angle per component',
      width: 6,
      html: '<div class="g-tabs" role="tablist" aria-label="Container"><button type="button" role="tab" aria-selected="true" data-a="65.616" data-n="Diptych">Diptych</button><button type="button" role="tab" aria-selected="false" tabindex="-1" data-a="71.1" data-n="Episodes">Episodes</button><button type="button" role="tab" aria-selected="false" tabindex="-1" data-a="72.3" data-n="Activities">Activities</button></div>' +
        '<div class="g-cpanel" role="tabpanel" aria-label="Container preview" data-panel style="--container-angle:65.616deg"><p class="g-cp-eye">EVENTS</p><p class="g-cp-h">Where Gabby is Headed</p><p class="g-cp-b">DreamWorks Animation and Gabby’s Dollhouse are going on the road!</p></div>' +
        '<p class="d-live" data-live aria-live="polite"></p>',
      init: function (el) {
        var tabs = Array.prototype.slice.call(el.querySelectorAll('[role="tab"]')), panel = el.querySelector('[data-panel]'), live = el.querySelector('[data-live]');
        function sel(i, focus) {
          tabs.forEach(function (t, j) { t.setAttribute('aria-selected', String(i === j)); t.tabIndex = i === j ? 0 : -1; });
          if (focus) tabs[i].focus();
          panel.style.setProperty('--container-angle', tabs[i].getAttribute('data-a') + 'deg');
          live.innerHTML = '<strong>' + tabs[i].getAttribute('data-n') + '</strong> · #FFFFFF 1.253% → #D7FBFF 99.542% at ' + tabs[i].getAttribute('data-a') + '°';
        }
        tabs.forEach(function (t, i) {
          t.addEventListener('click', function () { sel(i); });
          t.addEventListener('keydown', function (e) {
            var n = e.key === 'ArrowRight' ? (i + 1) % tabs.length : e.key === 'ArrowLeft' ? (i - 1 + tabs.length) % tabs.length : e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : null;
            if (n === null) return; e.preventDefault(); sel(n, true);
          });
        });
        sel(0);
      }
    }
  ];

  /* Every rule is scoped once to the system element (S). */
  var S = '#ds-popup [data-ds="gabby"]';
  var CSS = [
    /* Figma radius modes: desktop, then ≤1099px (same switch point as the site) */
    'S{--g-r-xs:18px;--g-r-sm:24px;--g-r-md:40px;--g-r-xl:60px;--g-r-3xl:80px;--g-r-4xl:100px;--g-r-5xl:120px;--g-h2:48px;--g-h2-lh:56px}',
    '@media (max-width:1099px){S{--g-r-xs:9px;--g-r-sm:12px;--g-r-md:20px;--g-r-xl:30px;--g-r-3xl:40px;--g-r-4xl:50px;--g-r-5xl:30px}}',
    '@media (max-width:767px){S{--g-h2:32px;--g-h2-lh:40px}}',
    'S .g-stage{position:relative;isolation:isolate;border-radius:16px;padding:28px 24px;min-width:0}',
    'S .g-hero-band{display:flex;flex-direction:column}',
    'S .g-hero-band{background:linear-gradient(180deg,#5a3fd8 0%,#7f5ae2 30%,#b47ced 66%,#dc93f2 100%)}',
    'S .g-char-band{background:linear-gradient(180deg,#a9f1a2 0%,#88f2bd 37%,#6fe3ea 60%,#6ce1f9 100%)}',
    'S .g-sub-band{background:linear-gradient(180deg,#7154de 0%,#7a59df 40%,#9a6ce5 100%)}',
    'S .g-surface,S .g-cpanel{background:linear-gradient(var(--container-angle),#ffffff 1.253%,#d7fbff 99.542%);box-shadow:inset 0 0 0 1px #c2e8f1}',
    'S [data-custom] > .d-live{margin-top:28px;padding-top:16px;border-top:1px solid var(--line,#e3e3df)}',
    'S .d > .d-live{margin-top:12px;padding-top:16px;border-top:1px solid var(--line,#e3e3df)}',

    /* Menu bar */
    'S .g-nav-wrap{min-width:0}',
        'S .g-hero-copy{position:relative;z-index:1;max-width:640px;margin:auto;padding-block:32px 4px;text-align:center;color:#ffffff}',
    'S .g-hero-h{font:800 44px/48px var(--font);letter-spacing:-1px;color:#ffffff}',
    'S .g-hero-lead{margin-top:16px;font:400 18px/28px var(--font);color:#ffffff}',
    '@media (max-width:767px){S .g-hero-copy{padding-block:20px 0}S .g-hero-h{font-size:28px;line-height:32px;letter-spacing:-.5px}S .g-hero-lead{font-size:16px;line-height:24px}}',
    'S .g-bar{position:relative;z-index:2;list-style:none;margin:0;display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:10px;padding:9px 11px;background:#ffffff;border-radius:var(--g-r-md)}',
    'S .g-bar > li{position:relative;min-width:0}',
    'S .g-pill{position:relative;display:flex;align-items:center;gap:10px;height:47px;padding:0 20px 0 55px;border:0;border-radius:var(--g-r-xs);background:#c2e8f1;color:#385dab;font:800 21px/18px var(--font);letter-spacing:-.25px;text-transform:uppercase;white-space:nowrap;overflow:hidden;cursor:pointer;text-decoration:none;transition:background-color .15s ease,color .15s ease}',
    'S .g-pill-ic{position:absolute;left:var(--x,8px);top:calc(var(--y,7px) + (100% - 47px) * var(--a,1));width:var(--w,33.89px);height:auto;max-width:none;transform-origin:0 0;transform:rotate(var(--rot,0deg));pointer-events:none}',
    'S .g-pill:hover .g-pill-ic{animation:ds-gabby-peek .6s ease-in-out}',
    '@keyframes ds-gabby-peek{0%{transform:rotate(var(--rot,0deg)) translateY(0)}35%{transform:rotate(var(--rot,0deg)) translateY(60%)}100%{transform:rotate(var(--rot,0deg)) translateY(0)}}',
    'S .g-caret{width:14px;height:13px}',
    'S .g-caret-on{display:none;transform:rotate(180deg)}',
    'S .g-pill:hover,S .g-pill[aria-expanded="true"],S .g-pill[aria-current]{background:#099bc3;color:#ffffff}',
    'S .g-pill:hover .g-caret-idle,S .g-pill[aria-expanded="true"] .g-caret-idle{display:none}',
    'S .g-pill:hover .g-caret-on,S .g-pill[aria-expanded="true"] .g-caret-on{display:block}',
    'S .g-pill[aria-expanded="true"] .g-caret-on{transform:none}',
    'S .g-pill:focus-visible{outline:3px solid #385dab;outline-offset:3px}',
    'S .g-dd{position:absolute;z-index:6;top:calc(100% + 12px);left:50%;transform:translateX(-50%);list-style:none;margin:0;display:flex;flex-direction:column;align-items:center;gap:0;padding:20px 28px;background:#f8fcff;border-radius:var(--g-r-md);box-shadow:0 12px 40px rgb(56 93 171 / .25);white-space:nowrap}',
    'S .g-dd[hidden]{display:none}',
    'S .g-dd::before{content:"";position:absolute;left:0;right:0;top:-14px;height:14px}',
    'S .g-dd a{display:flex;align-items:center;min-height:44px;padding:0 12px;border-radius:12px;color:#5171b5;font:800 18px/20px var(--font);letter-spacing:-.5px;text-decoration:none;transition:color .15s ease}',
    'S .g-dd a:hover{color:#099bc3}',
    'S .g-dd a:focus-visible{outline:3px solid #385dab;outline-offset:0}',
    /* collapsed menu (site ≤1239px): pills stack full width, dropdowns open in place */
    'S .g-bar.is-col{flex-direction:column;align-items:stretch;padding:16px}',
    'S .g-bar.is-col .g-pill{height:52px;width:100%}',
    'S .g-bar.is-col .g-dd{position:static;transform:none;margin-top:10px;align-items:flex-start;padding:12px 12px;border-radius:var(--g-r-sm);box-shadow:none}',
    'S .g-bar.is-col .g-dd::before{display:none}',
    
    /* Character carousel */
    'S .g-char-band{padding:16px 16px 32px;overflow:hidden}',
    'S .g-chars{display:flex;flex-direction:column;align-items:center;text-align:center}',
    'S .g-feature{position:relative;width:280px;max-width:100%;aspect-ratio:1;touch-action:pan-y;cursor:grab;user-select:none}',
    'S .g-feature.is-dragging{cursor:grabbing}',
    'S .g-rays{--swirl-speed:60s;position:absolute;top:50%;left:50%;width:878px;max-width:none;aspect-ratio:16/9;transform:translate(-50%,-50%);pointer-events:none}',
    'S .g-rays::before{content:"";position:absolute;inset:0;background:radial-gradient(ellipse 47% 42% at 50% 50%,rgb(245 253 195 / .75) 0%,rgb(245 253 195 / .53) 22%,rgb(245 253 195 / .24) 33%,rgb(245 253 195 / .03) 50%,rgb(245 253 195 / 0) 60%)}',
    'S .g-swirl-mask{position:absolute;inset:0;overflow:hidden;-webkit-mask-image:radial-gradient(ellipse 47% 42% at 50% 50%,#000 0%,rgb(0 0 0 / .92) 20%,rgb(0 0 0 / .72) 35%,rgb(0 0 0 / .48) 50%,rgb(0 0 0 / .27) 65%,rgb(0 0 0 / .1) 80%,transparent 92%);mask-image:radial-gradient(ellipse 47% 42% at 50% 50%,#000 0%,rgb(0 0 0 / .92) 20%,rgb(0 0 0 / .72) 35%,rgb(0 0 0 / .48) 50%,rgb(0 0 0 / .27) 65%,rgb(0 0 0 / .1) 80%,transparent 92%)}',
    'S .g-swirl{position:absolute;top:50%;left:50%;width:114.6%;aspect-ratio:1;background:url("__IMG__swirl.svg") center / contain no-repeat;transform:translate(-50%,-50%);animation:ds-gabby-swirl var(--swirl-speed) linear infinite;will-change:transform}',
    '@keyframes ds-gabby-swirl{to{transform:translate(-50%,-50%) rotate(-360deg)}}',
    'S .g-hero-img{position:relative;z-index:1;width:100%;height:100%;object-fit:contain;-webkit-user-drag:none}',
    'S .g-profile{position:relative;z-index:2;width:100%;max-width:986px;margin-top:16px;padding:35px 46px 31px;background:#07929a;border-radius:var(--g-r-xl)}',
    'S .g-prof-stack{display:grid}',
    'S .g-prof{grid-area:1 / 1;display:flex;flex-direction:column;justify-content:center;gap:6px;visibility:hidden;opacity:0;transition:opacity .3s ease}',
    'S .g-prof.is-on{visibility:visible;opacity:1}',
    'S .g-prof-name{font:800 var(--g-h2)/var(--g-h2-lh) var(--font);letter-spacing:-.5px;color:#c7eef8}',
    'S .g-prof-bio{max-width:893px;margin:0 auto;font:400 18px/28px var(--font);color:#c7eef8}',
    'S .g-cast{display:flex;align-items:center;justify-content:center;gap:40px;margin-top:32px;max-width:100%}',
    'S .g-arrow{flex:none;width:75px;height:59px;display:grid;place-items:center;padding:0;border:0;background:none;border-radius:var(--g-r-xs);cursor:pointer}',
    'S .g-arrow img{width:75px;height:59px;transition:transform .15s ease}',
    'S .g-arrow.is-next img{transform:scaleX(-1)}',
    'S .g-arrow:hover img{transform:scale(1.06)}',
    'S .g-arrow.is-next:hover img{transform:scaleX(-1) scale(1.06)}',
    'S .g-cast-view{overflow:hidden;min-width:0}',
    'S .g-cast-list{list-style:none;margin:0;padding:6px 0 0;display:flex;gap:40px}',
    'S .g-cast-list li{flex:none;width:174px}',
    'S .g-cast-list button{display:flex;flex-direction:column;align-items:center;gap:9px;width:100%;padding:0;border:0;background:none;border-radius:var(--g-r-sm);cursor:pointer;color:#ffffff;font:800 16px/24px var(--font)}',
    'S .g-cast-list img{width:174px;height:174px;object-fit:contain;transition:transform .2s ease}',
    'S .g-cast-list button:hover img{transform:translateY(-6px)}',
    'S .g-arrow:focus-visible,S .g-cast-list button:focus-visible{outline:3px solid #385dab;outline-offset:3px}',
    '@media (max-width:1180px){S .g-cast{gap:16px}S .g-cast-list{gap:24px}S .g-cast-list li:nth-child(3){display:none}}',
    '@media (max-width:767px){S .g-rays{width:520px}S .g-feature{width:200px}S .g-profile{padding:24px 20px}S .g-cast{gap:8px}S .g-arrow,S .g-arrow img{width:44px;height:44px}S .g-cast-list{gap:12px}S .g-cast-list li{width:96px}S .g-cast-list img{width:96px;height:96px}S .g-cast-list button{font-size:14px;line-height:20px}S .g-cast-list span{min-height:40px}S .g-cast-list button:focus-visible{outline-offset:-3px}}',
    '@media (max-width:440px){S .g-cast-list li{width:84px}S .g-cast-list img{width:84px;height:84px}S .g-stage{padding:20px 12px}S .g-bar.is-col{padding:12px}S .g-pill{padding-right:14px}S .g-char-band{padding:16px 12px 24px}}',
    'S .g-cast-list{padding:6px 4px 4px}',

    /* Music player */
    'S .g-mwrap{container:gplayer / inline-size;min-width:0}',
    'S .g-music{max-width:963px;margin:0 auto}',
    'S .g-player{overflow:hidden;border-radius:16px}',
    'S .g-pbar{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr) auto;align-items:center;gap:12px;min-height:86px;padding:20px 64px;background:#6b6bd7;color:#ffffff}',
    'S .g-plabel,S .g-ttitle{font:700 20px/28px var(--font)}',
    'S .g-pctrl{display:flex;align-items:center;gap:4px}',
    'S .g-pbtn{width:44px;height:44px;display:grid;place-items:center;padding:0;border:0;background:none;border-radius:50%;cursor:pointer;transition:transform .2s cubic-bezier(.2,.8,.2,1.4)}',
    'S .g-pbtn:hover{transform:scale(1.12)}',
    'S .g-pbtn:active{transform:scale(.92)}',
    'S .g-pbtn[data-next] img{transform:scaleX(-1)}',
    'S .g-pause[aria-pressed="true"]{opacity:.6}',
    'S .g-pbtn:focus-visible,S .g-track:focus-visible{outline:3px solid #ffffff;outline-offset:2px}',
    'S .g-track:focus-visible{outline-color:#385dab}',
    'S .g-plist{list-style:none;margin:0;display:flex;flex-direction:column;justify-content:center;gap:4px;padding:30px 64px;background:#86eefa}',
    'S .g-track{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);align-items:center;column-gap:12px;width:100%;min-height:44px;padding:0;border:0;background:none;color:#59526e;text-align:left;cursor:pointer;transition:color .2s ease}',
    'S .g-tartist{font:400 18px/28px var(--font)}',
    'S .g-track:hover{color:#385dab}',
    'S .g-track.is-on{color:#486284}',
    'S .g-track.is-on .g-ttitle::before{content:"";display:inline-block;width:8px;height:8px;margin:0 10px 2px -18px;border-radius:50%;background:#6b6bd7}',
    '@container gplayer (max-width:560px){S .g-pbar{grid-template-columns:1fr auto;padding:16px 24px}S .g-partist{display:none}S .g-plist{padding:28px 24px;gap:16px}S .g-track{display:flex;flex-direction:column;align-items:flex-start;gap:4px;padding:4px 0}S .g-track.is-on .g-ttitle::before{margin-left:0}}',

    /* Buttons */
    'S .g-btns{display:flex;flex-direction:column;gap:12px}',
    'S .g-cap{font:800 14px/20px var(--font);letter-spacing:1px;text-transform:uppercase;color:#385dab}',
    'S .g-btn-row{display:flex;flex-wrap:wrap;gap:12px;margin-bottom:8px}',
    'S .g-btn{display:inline-flex;align-items:center;justify-content:center;min-height:60px;padding:14px 25px;border:0;border-radius:var(--g-r-sm);background:#099bc3;color:#ffffff;font:800 21px/18px var(--font);letter-spacing:-.25px;text-transform:uppercase;white-space:nowrap;cursor:pointer;transition:transform .15s ease,filter .15s ease}',
    'S .g-btn.is-m{min-height:48px;padding:12px 20px;font-size:17px;border-radius:12px}',
    'S .g-btn.g-rose{background:#f067a6;color:#f5f5f5}',
    'S .g-btn:hover{filter:brightness(1.06);transform:translateY(-1px)}',
    'S .g-btn:active{transform:translateY(0)}',
    'S .g-btn:focus-visible{outline:3px solid #385dab;outline-offset:3px}',

    /* Promo cards */
    'S .g-promos{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:minmax(0,1fr);gap:20px}',
    'S .g-promo{display:flex;flex-direction:column;align-items:center;gap:20px;height:100%;padding:8px 8px 24px;background:#ffffff;border-radius:calc(var(--g-r-3xl) / 2);text-decoration:none;transition:transform .25s ease}',
    'S .g-promo-media{display:block;width:100%;aspect-ratio:578 / 319;overflow:hidden;border-radius:calc(var(--g-r-3xl) / 2 - 6px)}',
    'S .g-promo-media img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .5s cubic-bezier(.2,.8,.2,1)}',
    'S .g-promo-label{color:#385dab;font:800 28.43px/32px var(--font);letter-spacing:-1px}',
    'S .g-promo:hover,S .g-promo:focus-visible{transform:translateY(-4px)}',
    'S .g-promo:hover .g-promo-media img,S .g-promo:focus-visible .g-promo-media img{transform:scale(1.04)}',
    'S .g-promo:focus-visible{outline:3px solid #ffffff;outline-offset:3px}',
    '@media (max-width:560px){S .g-promo-label{font-size:24px;line-height:28px}}',

    /* Container surface */
    'S .g-tabs{align-self:flex-start;display:inline-flex;flex-wrap:wrap;gap:6px;padding:4px;border-radius:var(--g-r-xs);background:#c2e8f1;margin-bottom:28px}',
    'S .g-tabs button{min-height:44px;padding:0 16px;border:0;border-radius:14px;background:transparent;color:#385dab;font:800 14px/20px var(--font);text-transform:uppercase;cursor:pointer}',
    'S .g-tabs button:hover{background:#f8fcff}',
    'S .g-tabs button[aria-selected="true"]{background:#099bc3;color:#ffffff}',
    'S .g-tabs button:focus-visible{outline:3px solid #385dab;outline-offset:2px}',
    'S .g-cpanel{display:flex;flex-direction:column;gap:8px;padding:36px 32px;border-radius:var(--g-r-xl);transition:background .3s ease}',
    'S .g-cp-eye{font:800 17px/25px var(--font);letter-spacing:1px;color:#385dab}',
    'S .g-cp-h{font:800 28px/36px var(--font);color:#385dab}',
    'S .g-cp-b{font:400 18px/28px var(--font);color:#727274}',

    '@media (prefers-reduced-motion:reduce){S .g-pill:hover .g-pill-ic,S .g-swirl{animation:none}S .g-prof,S .g-btn,S .g-promo,S .g-promo-media img,S .g-pbtn,S .g-cast-list img,S .g-arrow img{transition:none}}'
  ].join('').replace(/S(?=[ {,.:])/g, S).replace(/__IMG__/g, IMG);

  DSPopup.register('gabby', {
    name: 'Gabby’s Dollhouse Design System',
    intro: 'Every component below works with mouse, touch and keyboard. Character bios, song titles and menu items are the prototype’s own copy; nothing navigates, plays or sends.',
    cta: { label: 'View prototype', url: 'https://vsenses55.github.io/gabbys-dollhouse/' },
    fontUrl: 'https://fonts.googleapis.com/css2?family=Montserrat:wght@400;700;800&display=swap',

    theme: {
      font: '"Montserrat", system-ui, sans-serif',
      primary: '#099bc3', primaryHover: '#0aa4cf', onPrimary: '#ffffff',
      accent: '#385dab', onAccent: '#ffffff',
      surface: '#ffffff', hover: '#d7fbff', focusFill: '#f8fcff',
      text: '#385dab', textMuted: '#727274', placeholder: '#727274',
      border: '#c2e8f1', borderStrong: '#5171b5',
      disabled: '#f8fcff', disabledInk: '#727274',
      cta: '#099bc3', onCta: '#ffffff',
      radiusControl: '24px', radiusField: '18px', radiusCard: '24px', radiusOverlay: '40px'
    },

    colors: [
      { label: 'Primitives', tokens: [['neutral-white', '#FFFFFF', 'Panels, menu bar, inverse text'], ['neutral-cool', '#F8FCFF', 'Dropdown surface'], ['cyan-media', '#E0FFFF', 'Media surface'], ['teal-strong', '#07929A', 'Profile panel'], ['cyan-tint', '#D7FBFF', 'Container gradient end'], ['cyan-bright', '#099BC3', 'Buttons, active pill, accents (was #3CC9F0)'], ['cyan-muted', '#C2E8F1', 'Idle nav pills'], ['blue-strong', '#385DAB', 'Headings, nav labels'], ['blue-medium', '#5171B5', 'Dropdown items'], ['neutral-gray', '#727274', 'Body text (neutral-gray-2 is the same value, kept separate as in Figma)'], ['cyan-soft', '#C7EEF8', 'Text on the profile panel'], ['brilliant-rose', '#F067A6', 'Button Netflix']] },
      { label: 'Semantic · surface', tokens: [['surface/default', '#FFFFFF', 'Pages, panels, promo cards'], ['surface/navigation', '#FFFFFF', 'Menu bar'], ['surface/dropdown', '#F8FCFF', 'Dropdowns'], ['surface/media', '#E0FFFF', 'Media frames'], ['surface/profile', '#07929A', 'Character profile'], ['surface/container start', '#FFFFFF', 'Gradient stop 1.253%'], ['surface/container end', '#D7FBFF', 'Gradient stop 99.542%']] },
      { label: 'Semantic · control, text, icon', tokens: [['control/primary', '#099BC3', 'Button Blue, cast arrows'], ['control/rose', '#F067A6', 'Button Netflix'], ['control/navigation-active', '#099BC3', 'Hovered, open or current pill'], ['control/navigation-muted', '#C2E8F1', 'Idle pill'], ['text/primary', '#385DAB', 'Headings, nav, card titles'], ['text/secondary', '#5171B5', 'Dropdown items'], ['text/body', '#727274', 'Reading text'], ['text/inverse', '#FFFFFF', 'Text on color and on bands'], ['text/on-profile', '#C7EEF8', 'Name and bio on teal'], ['text/accent · icon/accent', '#099BC3', 'Overlines, dropdown hover, video artist']] },
      { label: 'Figma values outside the tokens', tokens: [['player bar', '#6B6BD7', 'Music player header'], ['player list', '#86EEFA', 'Song list'], ['song text', '#59526E', 'Songs'], ['current song', '#486284', 'Neutral/10, highlighted song'], ['now playing', '#845B95', 'Netflix banner callout'], ['callout divider', '#E82C2A', 'Netflix banner'], ['Netflix label', '#F5F5F5', 'Text on Button Netflix'], ['cyan (original)', '#3CC9F0', 'Figma value before the contrast fix']] },
      { label: 'Section bands (sampled from the Figma artwork, not tokens)', tokens: [['hero', '#5A3FD8', 'Top of the homepage rainbow'], ['characters', '#6FE3EA', 'Characters band at 60%'], ['activities', '#7597F6', 'Activities band'], ['subpage', '#7154DE', 'Every subpage, behind the header'], ['subpage pink', '#FEA7F5', 'Subpages from ~1625px']] }
    ],

    typeNote: 'Montserrat at Regular 400, Bold 700 and ExtraBold 800. Twelve Figma text styles with Desktop and Mobile modes (the site switches at 767px); line height and tracking are fixed px, not multipliers. Headings track −1 to −0.25px, the overline +1px. The last four rows are literal Figma values that sit outside the scale.',
    type: [
      ['h1', 800, 60, 64, 36, 40, 'Welcome to Gabby’s Dollhouse!'],
      ['h2', 800, 48, 56, 32, 40, 'Cakey Cake'],
      ['h3', 800, 36, 44, 28, 36, 'Recent Episodes'],
      ['h4', 800, 28, 36, 24, 32, 'Music Festival'],
      ['h5', 700, 24, 32, 20, 28, 'Kitty Pizza'],
      ['h6', 700, 20, 28, 18, 24, 'NOW PLAYING'],
      ['body-lg', 400, 18, 28, 18, 28, 'Learn where to find a-MEOW-zing episodes and clips!'],
      ['body', 400, 16, 24, 16, 24, 'Cakey runs out of sprinkles on the most sprinkle-riffic day of the year: his birthday!'],
      ['body-sm', 400, 14, 20, 14, 20, 'Shop · Partners · Subscribe'],
      ['caption', 400, 12, 16, 12, 16, 'Grumpy Mushrooms · Gabby’s Dollhouse'],
      ['label', 800, 16, 24, 14, 20, 'PANDY PAWS'],
      ['overline', 800, 14, 20, 12, 16, 'SEASON 9, TRAILER'],
      ['nav pill (off scale)', 800, 21, 18, 21, 18, 'CHARACTERS'],
      ['button (off scale)', 800, 21, 18, 17, 18, 'LEARN MORE'],
      ['eyebrow (off scale)', 800, 17, 25, 15, 20, 'Events'],
      ['dropdown item (off scale)', 800, 18, 20, 18, 20, 'Where to Watch']
    ],

    spacing: [2, 4, 8, 10, 12, 16, 20, 24, 28, 30, 36, 40, 48, 60, 64, 80, 96],
    spacingNote: 'Figma has pixel primitives (units pixels/{value}) and no named spacing scale, so these are the values the build uses. Recipes: menu pills 10 apart, dropdown items 20, card grids 24, wide panel padding 96 → 64 → 40, page gutter 24 (16 on mobile). Radius has its own Desktop and Mobile modes (switching at 1099px); the mobile value is listed with each step.',
    radii: [['radius-xs', '18px', 'mobile 9 · nav pills'], ['radius-sm', '24px', 'mobile 12 · buttons'], ['radius-md', '40px', 'mobile 20 · menu bar, dropdowns'], ['radius-lg', '50px', 'mobile 25'], ['radius-xl', '60px', 'mobile 30 · profile panel'], ['radius-2xl', '78px', 'mobile 39 · diptych images'], ['radius-3xl', '80px', 'mobile 40 · promo cards'], ['radius-4xl', '100px', 'mobile 50 · player, Netflix banner'], ['radius-5xl', '120px', 'mobile 30 · container panels']],

    a11yNote: 'Ratios and WCAG AA verdicts are computed from the colors, which stay exactly as designed. The README rates white on the rose button at about 3:1, “the same caveat as the blue buttons”, but its label is #F5F5F5 at 2.68:1 (pure white is 2.92:1), so it misses even the 3:1 large-text bar. Cyan-bright on the dropdown surface, the teal profile bio and the white cast labels on the characters band also fall short.',
    pairs: [
      ['White on Button Blue', '#ffffff', '#099bc3', 'Aa'],
      ['Netflix label on rose', '#f5f5f5', '#f067a6', 'Aa'],
      ['White on rose', '#ffffff', '#f067a6', 'Aa'],
      ['White on original Figma cyan', '#ffffff', '#3cc9f0', 'Aa'],
      ['Proposed fix in README: white on #00809F', '#ffffff', '#00809f', 'Aa'],
      ['Primary text on white', '#385dab', '#ffffff', 'Aa'],
      ['Primary on idle nav pill', '#385dab', '#c2e8f1', 'Aa'],
      ['Dropdown item on dropdown', '#5171b5', '#f8fcff', 'Aa'],
      ['Dropdown hover on dropdown', '#099bc3', '#f8fcff', 'Aa'],
      ['Body on white', '#727274', '#ffffff', 'Aa'],
      ['Body on container end', '#727274', '#d7fbff', 'Aa'],
      ['On-profile text on teal', '#c7eef8', '#07929a', 'Aa'],
      ['White on player bar', '#ffffff', '#6b6bd7', 'Aa'],
      ['Song on player list', '#59526e', '#86eefa', 'Aa'],
      ['Current song on player list', '#486284', '#86eefa', 'Aa'],
      ['Cast label on characters band', '#ffffff', '#6fe3ea', 'Aa'],
      ['White heading on hero band', '#ffffff', '#5a3fd8', 'Aa']
    ],

    starters: {
      segmented: { label: 'Watch', options: ['Videos', 'Episodes'] },
      chips: { label: 'Fun', options: ['Spin Master App', 'Neon Wild', 'Web Games', 'Printables'] }
    },

    css: CSS,
    components: {
      html: CUSTOM.map(function (c, i) { return '<div class="d' + (c.width && c.width !== 6 ? ' w' + c.width : '') + '"><div class="d-head"><span class="d-name">' + esc(c.name) + '</span><span class="d-uses">' + esc(c.uses) + '</span></div><div data-custom="' + i + '">' + c.html + '</div></div>'; }).join(''),
      init: function (root) { CUSTOM.forEach(function (c, i) { c.init(root.querySelector('[data-custom="' + i + '"]')); }); }
    }
  });
})();
