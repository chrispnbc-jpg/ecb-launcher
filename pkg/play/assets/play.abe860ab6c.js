/* ECB "Play now": starts the Godot games in the page. No ads, no cookies, no outside trackers. It only counts games
   started and minutes played for our own totals (see "counting"; the privacy page says so).
   window.ECB_PLAY (written by tools/build_site.py) holds the file names and sizes. */
/* Godot asks once in every picture whether SCISSOR_TEST is on (blitOffscreenFramebuffer). getParameter waits until the
   graphics card has done everything sent so far, and the whole page waits with it; isEnabled knows the same answer at
   once. Only that one question is changed. ?plain=1 in the address leaves this out, for measuring. */
(function () {
try {
  var P = window.WebGL2RenderingContext && WebGL2RenderingContext.prototype, ask = P && P.getParameter;
  if (!ask || typeof P.isEnabled !== 'function' || /[?&]plain=1(&|$)/.test(location.search)) return;
  P.getParameter = function (what) { return what === 3089 ? this.isEnabled(3089) : ask.apply(this, arguments); };
} catch (e) {}
})();
(function () {
'use strict';
var C = window.ECB_PLAY, doc = document, root = doc.documentElement, device = root.dataset.device;
var $ = function (s, el) { return (el || doc).querySelector(s); };
function keep(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
function el(tag, cls, html) { var e = doc.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; return e; }
/* ---------- French: a browser that asks for French before English gets the page in French too (the games do the same) */
var FR = root.lang.indexOf('fr') === 0, T = function (a, b) { return FR ? b : a; };
if (FR) (function () {
  var D = {
    'On Google Play it’s still called 2048 by ECB.': 'Sur Google Play, il s’appelle encore 2048 by ECB.', 'On Google Play it’s still called Daily Word by ECB.': 'Sur Google Play, il s’appelle encore Daily Word by ECB.',
    'All games': 'Tous les jeux', 'Press to play': 'Jouer', 'Press to continue': 'Continuer', 'Free, right here in your browser. Nothing to install.': 'Gratuit, ici même dans votre navigateur. Rien à installer.',
    'Keep it on your home screen': 'Gardez-le sur votre écran d’accueil', 'More games to play': 'D’autres jeux', 'Get a beta invitation': 'Obtenir une invitation à la bêta', 'Get it on your Android phone': 'Sur votre téléphone Android',
    'To play in your phone’s browser instead, on Android or iPhone, open': 'Pour jouer plutôt dans le navigateur de votre téléphone, Android ou iPhone, ouvrez', 'Get the Android app early': 'L’app Android en avance',
    'About us': 'À propos', 'Contact': 'Contact', 'Privacy': 'Confidentialité', 'Games privacy': 'Confidentialité des jeux', 'Terms': 'Conditions', '© 2026 East Coast Bazaar, New Brunswick, Canada': '© 2026 East Coast Bazaar, Nouveau-Brunswick, Canada',
    'Rather play on this PC?': 'Vous préférez jouer sur ce PC?', 'Get it from the Microsoft Store': 'L’obtenir du Microsoft Store', 'Play it on your phone': 'Jouez-y sur votre téléphone',
    'Point your phone\'s camera at the code. The game starts in the browser, on Android or iPhone.': 'Pointez l’appareil photo de votre téléphone vers le code. Le jeu démarre dans le navigateur, sur Android ou iPhone.',
    'Main site': 'Site principal', 'Pick a game. Press play.': 'Choisissez un jeu et jouez.', 'Free games that start right in your browser. Nothing to install, no sign‑up.': 'Des jeux gratuits qui démarrent dans votre navigateur. Rien à installer, aucune inscription.',
    'Play on your phone': 'Jouez sur votre téléphone', 'Scan with its camera': 'Balayez avec son appareil photo', 'Take them with you': 'Emportez-les', 'Point your phone\'s camera at the code to open this page on your phone, Android or iPhone.': 'Pointez l’appareil photo de votre téléphone vers le code pour ouvrir cette page sur Android ou iPhone.',
    'Get the Android apps early': 'Les apps Android en avance', 'All of them are in beta on Google Play. Pick one, and Google Play opens with your code filled in.': 'Ils sont tous en bêta sur Google Play. Choisissez-en un, et Google Play s’ouvre avec votre code déjà inscrit.',
    'Slide the tiles, join matching numbers and work your way to 2048.': 'Glissez les tuiles, joignez les nombres pareils et montez jusqu’à 2048.', 'Roll the dice and race your checkers home on felt and leather.': 'Lancez les dés et ramenez vos pions à la maison, sur feutre et cuir.',
    'Jump, crown your Kings and clear the board.': 'Sautez, couronnez vos dames et videz le damier.', 'Match the suit or the number, and save your eights for the right moment.': 'Suivez la couleur ou le nombre, et gardez vos huit pour le bon moment.',
    'Count your fifteens, pairs and runs, and peg your way to 121.': 'Comptez vos quinze, vos paires et vos suites, et avancez jusqu’à 121.', 'A new five-letter word every day, plus as much practice as you like.': 'Un nouveau mot de cinq lettres chaque jour, et de l’entraînement à volonté.',
    'Draw, Block, Mexican Train and All Fives, with one to three computer players.': 'Pioche, Blocage, Train mexicain et Tout cinq, contre un à trois adversaires virtuels.', 'Call trump with Marge as your partner and be first to ten points.': 'Choisissez l’atout avec Marge comme partenaire et soyez les premiers à dix points.',
    'The Maritime card game where the five of trumps beats everything.': 'Le jeu de cartes des Maritimes où le cinq d’atout bat tout.', 'Every card face up, four free cells, and almost every deal can be won.': 'Toutes les cartes visibles, quatre cellules libres, et presque toutes les donnes se gagnent.',
    'Swap gems, line up three and set off a chain.': 'Échangez des gemmes, alignez-en trois et lancez une réaction en chaîne.', 'Build runs and sets, then knock before Earl does.': 'Formez des suites et des brelans, puis cognez avant Earl.',
    'Pass three cards, duck the Queen of Spades, or take it all and shoot the moon.': 'Passez trois cartes, évitez la dame de pique, ou prenez tout et décrochez la lune.', 'Eighteen holes by the harbour, down a neon alley and through the maple woods.': 'Dix-huit trous au bord du port, dans une ruelle au néon et à travers les érables.',
    'Twenty arcade machines with ramps, multiball, bells and whistles.': 'Vingt machines d’arcade avec des rampes, du multibille, des cloches et des sifflets.',
    'A quiet hall, a good table and someone to play against.': 'Une salle tranquille, une bonne table et quelqu’un contre qui jouer.', 'One tap to jump, one puffin, one East Coast boardwalk.': 'Un doigt pour sauter, un macareux, un quai de la côte Est.',
    'Classic Klondike with big, easy-to-read cards.': 'Le Klondike classique avec de grosses cartes faciles à lire.', 'Build full runs from King to Ace. One, two or four suits.': 'Formez des suites complètes du roi à l’as. Une, deux ou quatre couleurs.',
    'A puzzle journey across Canada, with a new Daily Puzzle every day.': 'Un voyage de grilles à travers le Canada, avec une nouvelle grille chaque jour.', 'Find the hidden words, each puzzle set in a real place.': 'Trouvez les mots cachés, chaque grille dans un lieu réel.',
    'Five dice, three rolls a turn and thirteen boxes to fill.': 'Cinq dés, trois lancers par tour et treize cases à remplir.'
  };
  var R = [[/^(.+), free in your browser$/, '$1, gratuit dans votre navigateur'], [/^New to (.+)\? Play the tutorial$/, 'Vous découvrez $1? Faites le tutoriel'], [/^(.+) is in beta on Google Play\. Point your phone.s camera.*$/, '$1 est en bêta sur Google Play. Pointez l’appareil photo de votre téléphone vers le code, puis touchez le bouton qui s’ouvre. Google Play a déjà votre code.'],
    [/^(.+) is in beta on Google Play\. One tap opens.*$/, '$1 est en bêta sur Google Play. Un toucher ouvre Google Play avec votre code déjà inscrit.'], [/^Tap Share, then Add to Home Screen\. (.+) then opens full screen, like an app\.$/, 'Touchez Partager, puis Sur l’écran d’accueil. $1 s’ouvre alors en plein écran, comme une app.']];
  function fr(s) { var k = s.replace(/\s+/g, ' ').trim(), v = D[k]; if (!k) return s; for (var i = 0; !v && i < R.length; i++) if (R[i][0].test(k)) v = k.replace(R[i][0], R[i][1]); return v ? s.replace(/\S[\s\S]*\S/, function () { return v; }) : s; }
  var w = doc.createTreeWalker(doc.body, NodeFilter.SHOW_TEXT, { acceptNode: function (n) { return n.parentNode.closest('script,style,noscript,.words') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT; } }), n, v;
  while ((n = w.nextNode())) { v = fr(n.data); if (v !== n.data) n.data = v; }
  [].forEach.call(doc.querySelectorAll('[data-text]'), function (b) { b.dataset.text = fr(b.dataset.text); });
  /* the rules: French first and open, English below */
  var f = $('.words.fr'), e = $('.words:not(.fr)');
  if (f && e) { e.parentNode.insertBefore(f, e); var o = $('details', f); if (o) o.open = true; [].forEach.call(doc.querySelectorAll('.words:not(.fr)'), function (x) { x.lang = 'en-CA'; }); }
})();

/* ---------- downloads, shared between the early start on the page and the Play button */
var got = {}, sizes = {}, onBytes = function () {};
function count(key, n) { got[key] = n; onBytes(); }
function download(key, url, size) {
  sizes[key] = size;
  var tries = 0;
  function once() {
    return fetch(url).then(function (r) {
      if (!r.ok) throw new Error(url + ' ' + r.status);
      if (!r.body || !r.body.getReader) return r.arrayBuffer();
      var rd = r.body.getReader(), parts = [], n = 0;
      return (function pump() {
        return rd.read().then(function (x) {
          if (x.done) {
            var all = new Uint8Array(n), at = 0;
            parts.forEach(function (p) { all.set(p, at); at += p.length; });
            return all.buffer;
          }
          parts.push(x.value); n += x.value.length; count(key, n); return pump();
        });
      })();
    }).catch(function (e) { if (++tries < 4) return new Promise(function (ok) { setTimeout(ok, 700 * tries); }).then(once); throw e; });
  }
  return once().then(function (b) { count(key, size); return b; });
}
var engines = {}, packs = {};
function engineOf(slug) { return (C.games[slug] && C.games[slug].engine) || C.engine; }
function engine(E) {
  var key = E.wasm;   // nearly every game shares one engine; a game may name its own
  if (engines[key]) return engines[key];
  sizes[key] = E.wasmBytes;
  var script = new Promise(function (ok, no) {
    var s = el('script'); s.src = E.js; s.onload = function () { ok(window.Godot); }; s.onerror = function () { no(new Error('engine script')); }; doc.head.appendChild(s);
  });
  function slow() { return download(key, E.wasm, E.wasmBytes).then(function (b) { return WebAssembly.compile(b); }); }
  var wasm = WebAssembly.compileStreaming ? fetch(E.wasm).then(function (r) {
    if (!r.ok) throw new Error('wasm ' + r.status);
    var copy = r.clone(), n = 0;
    if (copy.body && copy.body.getReader) {
      var rd = copy.body.getReader();
      (function pump() { rd.read().then(function (x) { if (!x.done) { n += x.value.length; count(key, n); pump(); } }).catch(function () {}); })();
    }
    return WebAssembly.compileStreaming(r);
  }).catch(slow) : slow();
  engines[key] = Promise.all([wasm, script]).then(function (r) { count(key, E.wasmBytes); return { module: r[0], start: r[1], files: E }; });
  engines[key].catch(function () { delete engines[key]; });
  return engines[key];
}
function pack(slug) {
  if (!packs[slug]) { packs[slug] = download('pack:' + slug, C.games[slug].main, C.games[slug].bytes); packs[slug].catch(function () { delete packs[slug]; }); }
  return packs[slug];
}

/* ---------- Get the Android app early */
function android() {
  if (window.ECB_INVITE) {        // our own invitation window (/assets/invite.js), with this game picked; the game waits meanwhile
    keep('ecb-android-seen', String(Date.now())); hideDock(); freeze(); ECB_INVITE.open((P ? P.slug : C.page) || '');
    var w = $('dialog.inv'); if (!w) { thaw(); return; }
    w.addEventListener('close', function () {
      if (keep('ecb-android-asked') === '1' && device === 'android' && P && P.bar) { P.bar.remove(); P.bar = null; fit(); }   // Google Play was opened: the strip has done its job on this phone
      thaw();
    }, { once: true }); return;
  }
  var to = '/pages/testers?game=' + ((P ? P.slug : C.page) || ''); if (!openTab(to)) location.href = to;      // our window didn't load: the betas page has the same button
}
var realOpen = window.open.bind(window);
function openTab(url) { var w = realOpen(url, '_blank'); if (w) { try { w.opener = null; } catch (e) {} } return w; }
/* the games' own links: email opens the mail app without leaving the game */
window.open = function (url, a, b) {
  if (/^mailto:/i.test(url)) { location.href = url; return window; }
  return realOpen(url, a, b);
};

/* ---------- counting: which game is started and about how long it is played, for ECB's own totals. No name, no cookie, no
   outside company; the counter is ours (Mainframe, /opt/ecb-usage/play_count.py) and writes no addresses down. Nothing
   is sent for browsers that ask not to be tracked, for test robots, or from anywhere but our own website.
   Our own devices: open /play/?ours=1 once (?ours=0 takes it back); they are counted apart. */
var tally = (function () {
  var to = window.ECB_COUNT_TO || (/^(www\.)?eastcoastbazaar\.ca$/.test(location.hostname) ? 'https://hub.eastcoastbazaar.ca/usage-api/play' : '');
  var m = /[?&]ours=([01])(&|$)/.exec(location.search), nav = navigator, id = '', last = Date.now(), i;
  if (m) keep('ecb-ours', m[1]);
  if (!to || !window.fetch || nav.globalPrivacyControl || nav.doNotTrack === '1' || (nav.webdriver && !window.ECB_COUNT_TO)) return { say: function () {}, busy: function () { return false; } };
  for (i = 0; i < 12; i++) id += Math.floor(Math.random() * 36).toString(36);
  ['pointerdown', 'keydown'].forEach(function (k) { window.addEventListener(k, function () { last = Date.now(); }, true); });
  function from() {
    var h = '', a = /[?&]from=([a-z0-9]{1,12})(&|$)/.exec(location.search);
    if (window.matchMedia && matchMedia('(display-mode: standalone)').matches) return 'ecb-icon';
    if (a) return 'ecb-' + a[1];
    try { h = new URL(doc.referrer).hostname; } catch (e) {}
    return /(^|\.)eastcoastbazaar\.ca$/.test(h) ? 'ecb-website' : h.slice(0, 60);
  }
  var kind = device === 'desktop' ? (/TV|BRAVIA|Tizen|Web0S/i.test(nav.userAgent) ? 'tv' : 'computer') : Math.min(screen.width, screen.height) >= 600 ? 'tablet' : 'phone';
  return {
    say: function (what, slug) {
      try {
        fetch(to, { method: 'POST', mode: 'no-cors', credentials: 'omit', keepalive: true, referrerPolicy: 'strict-origin', headers: { 'Content-Type': 'text/plain' },
          body: JSON.stringify({ e: what, g: slug || '', s: id, d: kind, r: from(), o: keep('ecb-ours') === '1' ? 1 : 0 }) }).catch(function () {});
      } catch (e) {}
    },
    busy: function () { return Date.now() - last < 180000; }     // a table left open for more than three minutes isn't being played
  };
})();
tally.say('view', C.page);

/* ---------- playing */
var P = null;   // the game that is running
/* the engine asks for frames through this, so one more can be run when the page is being put away (to finish a save) */
var rawRaf = window.requestAnimationFrame.bind(window), rawCancel = window.cancelAnimationFrame.bind(window), next = null;
function captureFrames() {
  window.requestAnimationFrame = function (cb) {
    if (frozen) { held.push(cb); return 0; }
    var me = { cb: cb }; me.id = rawRaf(function (t) { if (next === me) next = null; cb(t); }); next = me; return me.id;
  };
}
/* a window lies over the game: it is saved, and then no picture is asked for until the window is closed, so nobody loses a run */
var frozen = false, held = [];
function freeze() { if (!P || !P.live || P.stuck || frozen) return; putAway(); frozen = true; }
function thaw() { if (!frozen) return; frozen = false; held.splice(0).forEach(function (cb) { window.requestAnimationFrame(cb); }); if (P && P.canvas) P.canvas.focus(); }
function lastFrame() { if (next) { var n = next; next = null; rawCancel(n.id); n.cb(performance.now()); } }

function fit() {
  if (!P || !P.canvas) return;
  var w = P.holder.clientWidth, h = P.holder.clientHeight, k = Math.min(window.devicePixelRatio || 1, 2);
  var W = Math.max(2, Math.round(w * k)), H = Math.max(2, Math.round(h * k)), c = P.canvas;
  c.style.width = w + 'px'; c.style.height = h + 'px';
  if (c.width !== W || c.height !== H) { c.width = W; c.height = H; }
}
function play(slug, mode) {
  if (P) return;
  var G = C.games[slug];
  P = { slug: slug, mode: mode || 'play', played: 0, over: false };
  root.classList.add('playing');
  var st = el('div'); st.id = 'stage';
  st.innerHTML = '<div id="holder"></div>';
  P.stage = st; P.holder = st.firstChild; phoneBar(G);
  if (window.ECB_ICON) ECB_ICON.stage(st, G.name);      // opened from the desktop picture: a way back to all games (web/icon.js)
  var load = el('div', 'cover loading', '<div class="back"></div><img class="art" alt="" src="' + G.icon + '"><h2>' + G.name + '</h2><div class="bar" role="progressbar" aria-label="' + T('Loading', 'Chargement') + '"><i></i></div><p class="say">' + T('Setting up the table', 'On prépare la table') + '</p>');
  $('.back', load).style.backgroundImage = 'url(' + G.scene + ')';
  P.holder.appendChild(load); P.load = load;
  doc.body.appendChild(st);
  history.pushState({ ecb: slug }, '', C.base + slug + '/');
  doc.title = G.name + ' by ECB';

  var fresh = keep('ecb-intro') !== '1', introDone = intro(G, fresh);
  if (!gl()) return trouble(T('This browser can\'t show the game', 'Ce navigateur ne peut pas afficher le jeu'), T('It needs WebGL 2. Updating the browser, or opening this page in Chrome or Safari, usually fixes it.', 'Il faut WebGL 2. Mettre le navigateur à jour, ou ouvrir cette page dans Chrome ou Safari, règle souvent le problème.'));

  var E = engineOf(slug), keys = [E.wasm, 'pack:' + slug];
  sizes['pack:' + slug] = G.bytes; sizes[E.wasm] = E.wasmBytes;
  onBytes = function () {
    var a = 0, b = 0; keys.forEach(function (k) { a += Math.min(got[k] || 0, sizes[k]); b += sizes[k]; });
    var pc = Math.min(96, Math.round(96 * a / b));
    [].forEach.call(st.querySelectorAll('.bar i'), function (i) { i.style.width = pc + '%'; });
    var s = $('.say', load); if (s) s.textContent = pc >= 96 ? T('Almost there', 'Presque prêt') : T('Loading ', 'Chargement ') + pc + T('%', '\u00a0%');
  };
  onBytes();
  P.t0 = performance.now();
  Promise.all([engine(E), pack(slug)]).then(function (r) { return boot(slug, r[0], r[1]); }).then(function () { return P.readyPromise; }).then(function () {
    P.readyAt = performance.now();
    keep('ecb-played-' + slug, '1');
    if (fresh) return introDone;      // the sign plays through once per phone, like in the app
  }).then(function () {
    if (P.intro) { P.intro.classList.add('gone'); P.intro.querySelector('video').muted = true; setTimeout(function () { if (P && P.intro) { P.intro.remove(); P.intro = null; } }, 400); }
    load.classList.add('gone'); setTimeout(function () { load.remove(); }, 400);
    P.live = true; P.canvas.focus(); tally.say('start', slug);
    P.clock = setInterval(tick, 5000);
  }).catch(function (e) {
    console.error(e);
    trouble(T('The game didn\'t load', 'Le jeu ne s\u2019est pas chargé'), T('The connection dropped or the browser stopped it. Check your signal and try again. Nothing you\'ve played is lost.', 'La connexion a coupé ou le navigateur l\u2019a arrêté. Vérifiez votre signal et réessayez. Rien de ce que vous avez joué n\u2019est perdu.'));
  });
}
/* "Get it on your phone", all the time a game with an Android beta is played (Chris, Dec 29). Its own strip above the game, so it never
   covers a card or a button. On a computer it shows the code to scan, on an Android phone it goes straight to the invitation. */
function phoneBar(G) {
  if (!G.get || (device !== 'desktop' && device !== 'android')) return;
  try { if (sessionStorage.getItem('ecb-bar') === 'off') return; } catch (e) {}
  if (device === 'android' && keep('ecb-android-asked') === '1') return;
  var b = el('div', 'getbar', '<span><b>' + G.name + '</b> ' + T('is in beta on Android too.', 'est aussi en bêta sur Android.') + '</span><button class="btn alt" type="button">' + (device === 'android' ? T('Get the app', 'Obtenir l\u2019app') : T('Get it on your phone', 'Sur votre téléphone')) + '</button><button class="x" type="button" aria-label="' + T('Hide this', 'Masquer') + '">&#x2715;</button>');
  $('.btn', b).onclick = function () { device === 'android' ? android() : phoneCode(G); };
  $('.x', b).onclick = function () { try { sessionStorage.setItem('ecb-bar', 'off'); } catch (e) {} b.remove(); P.bar = null; fit(); if (P.canvas) P.canvas.focus(); };
  P.bar = b; P.stage.insertBefore(b, P.holder);
}
function phoneCode(G) {
  var d = $('#getphone');
  if (!d) { d = el('dialog', 'sheet getphone'); d.id = 'getphone'; doc.body.appendChild(d); }
  d.setAttribute('aria-label', T('Get ' + G.name + ' on your phone', G.name + ' sur votre téléphone'));
  d.innerHTML = '<button class="x" type="button" aria-label="Close">&#x2715;</button><h2>' + G.name + T(' on your Android phone', ' sur votre téléphone Android') + '</h2><div class="two"><img src="' + G.get + '" width="220" height="220" alt="Code to scan for the beta invitation"><div><p>' + T('Point your phone\'s camera at the code, then tap the button that opens. Google Play has your code filled in.', 'Pointez l\u2019appareil photo de votre téléphone vers le code, puis touchez le bouton qui s\u2019ouvre. Google Play a déjà votre code.') + '</p></div></div><p class="fine">' + T('To play in your phone\'s browser instead, on Android or iPhone, open', 'Pour jouer plutôt dans le navigateur de votre téléphone, Android ou iPhone, ouvrez') + ' <b>eastcoastbazaar.ca/play/' + P.slug + '</b></p>';
  d.onclick = function (e) { if (e.target === d || e.target.closest('.x')) d.close(); };
  d.onclose = thaw;
  freeze(); d.showModal();
}
function intro(G, fresh) {
  return new Promise(function (done) {
    var box = el('div', 'cover intro wait', '<video playsinline webkit-playsinline preload="auto"><source src="' + C.intro.mp4 + '" type="video/mp4"><source src="' + C.intro.webm + '" type="video/webm"></video><div class="bar"><i></i></div>');
    var v = $('video', box); P.intro = box; P.holder.appendChild(box);
    function end() { if (!P) return done(); if (P.intro === box && !P.live) { box.classList.add('gone'); setTimeout(function () { if (P && P.intro === box) { box.remove(); P.intro = null; } }, 400); } done(); }
    v.addEventListener('playing', function () { box.classList.remove('wait'); });   // until then the loading picture shows
    v.addEventListener('ended', function () { keep('ecb-intro', '1'); end(); });
    v.addEventListener('error', end); v.lastElementChild.addEventListener('error', end);
    if (!fresh) box.addEventListener('pointerdown', end);
    setTimeout(function () { if (v.currentTime === 0) end(); }, 2500);   // never wait for a sign that doesn't start
    setTimeout(end, 9000);
    var p = v.play(); if (p) p.catch(function () { v.muted = true; var q = v.play(); if (q) q.catch(end); });
  });
}
function gl() { try { var c = doc.createElement('canvas'), g = c.getContext('webgl2'); if (!g) return false; var x = g.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); return true; } catch (e) { return false; } }

function boot(slug, eng, packData) {
  var G = C.games[slug];
  P.readyPromise = new Promise(function (ok) { P.isReady = ok; });
  window.ecbShell = shell;
  shell.mode = P.mode;
  // each game keeps its own drawer of saves, so two games in two tabs can't tidy each other's away
  var open = IDBFactory.prototype.open;
  IDBFactory.prototype.open = function (name) { var a = [].slice.call(arguments); if (name === '/userfs') a[0] = '/userfs-' + slug; return open.apply(this, a); };
  if (navigator.storage && navigator.storage.persist && !/Firefox/.test(navigator.userAgent)) navigator.storage.persist().catch(function () {});
  var c = el('canvas'); c.id = 'game'; c.tabIndex = 0; c.setAttribute('aria-label', G.name + ' game'); P.canvas = c;
  P.holder.insertBefore(c, P.holder.firstChild); fit();
  if (window.ResizeObserver) new ResizeObserver(fit).observe(P.holder); window.addEventListener('resize', fit);
  P.holder.addEventListener('webglcontextlost', function (e) {
    e.stopImmediatePropagation(); e.preventDefault();
    trouble(T('Welcome back', 'Vous revoilà'), T('Your phone put the game away to save memory. Your game is saved.', 'Votre téléphone a rangé le jeu pour libérer de la mémoire. Votre partie est enregistrée.'), T('Continue', 'Continuer'));
  }, true);
  var E = eng.files, module = eng.module;
  return eng.start({
    print: function () {}, printErr: function (m) { console.error(m); },
    thisProgram: slug, noExitRuntime: false, dynamicLibraries: [],
    instantiateWasm: function (imports, ok) { WebAssembly.instantiate(module, imports).then(function (i) { ok(i, module); }, function (e) { P && trouble(T('The game didn\'t start', 'Le jeu n\u2019a pas démarré'), T('This phone is low on memory. Close a few apps or tabs and try again.', 'Ce téléphone manque de mémoire. Fermez quelques apps ou onglets et réessayez.')); console.error(e); }); return {}; },
    locateFile: function (f) { return /audio\.worklet/.test(f) ? E.worklet : /position\.worklet/.test(f) ? E.position : /\.wasm$/.test(f) ? E.wasm : f; }
  }).then(function (m) {
    P.engine = m;
    return Promise.resolve(m.initFS(['/userfs'])).then(function () {
      m.initConfig({ canvas: c, canvasResizePolicy: 0, locale: 'en', persistentDrops: false, virtualKeyboard: !!G.keyboard, godotPoolSize: 1, focusCanvas: true, onExecute: function () {}, onExit: function () {} });
      m.copyToFS('/tmp/game.pck', packData); delete packs[slug];
      captureFrames();
      m.callMain(['--main-pack', '/tmp/game.pck']);
    });
  });
}
function trouble(title, text, again) {
  if (!P) return;
  if (P.intro) { P.intro.remove(); P.intro = null; }
  var t = el('div', 'cover trouble', '<h2></h2><p></p>'); $('h2', t).textContent = title; $('p', t).textContent = text;
  var b = el('button', 'btn'); b.textContent = again || T('Try again', 'Réessayer'); b.onclick = function () { try { sessionStorage.setItem('ecb-go', P.slug); } catch (e) {} location.replace(C.base + P.slug + '/'); };
  t.appendChild(b); P.holder.appendChild(t); P.stuck = true; clearInterval(P.clock);
}

/* what the game itself can ask for (web/godot/ecb_web.gd) */
var shell = {
  mode: 'play', isAndroid: device === 'android', device: navigator.userAgent, onBack: null, onHide: null, onPack: null,
  /* PREMIUM IN THE BROWSER. One switch: "sell_premium" in games.json (off = no buy button and no price anywhere).
     web/premium.js knows the payment links and what this browser has bought. After a payment it tells us, we call
     shell.onPremium(), and the game asks premiumUnlocked again and opens its looks without a restart. */
  get sellsPremium() { return !!(C.sellPremium && P && window.ECB_PREMIUM && ECB_PREMIUM.sells(P.slug)); }, premiumPrice: C.premiumPrice || '',
  premiumUnlocked: function (slug) { return !!window.ECB_PREMIUM && ECB_PREMIUM.unlocked(slug); },     // also when selling is off: what was bought stays
  buyPremium: function (slug) { putAway(); if (window.ECB_PREMIUM) ECB_PREMIUM.buy(slug); },            // the game is saved first: the payment page may open in this tab
  onPremium: null,
  /* "Get the version you can download": the invitation sheet on Android, the Microsoft Store part of this page on a computer */
  slug: function () { return P ? P.slug : ''; },
  hasDownload: device !== 'iphone',
  downloads: function () {
    if (device === 'android') { android(); return; }
    try { sessionStorage.setItem('ecb-show', 'download'); } catch (e) {}
    shell.leave();
  },
  /* the save files, kept a second time the moment the page is left (ecb_web.gd _set_aside / _take_back) */
  aside: function (text) { if (P) keep('ecb-save-' + P.slug, text); }, asideText: function () { return (P && keep('ecb-save-' + P.slug)) || ''; },
  ready: function () { if (P && P.isReady) P.isReady(); },
  leave: function () { P.leaving = true; location.reload(); },
  android: function () { android(); },
  event: function (what) {
    if (!P) return;
    if (what === 'game_over') { P.over = true; setTimeout(dock, 3500); }
    else if (what === 'between_games' && (P.over || P.played >= 180)) setTimeout(dock, 1200);
  },
  want: function (path) {
    var name = path.replace('res://', '').replace(/\//g, '_') + '.pck', me = P;
    download('x:' + name, C.games[me.slug].x + name, 1).then(function (b) {
      if (P !== me || !me.engine) return;
      me.engine.copyToFS('/tmp/' + name, b); shell.onPack(path, '/tmp/' + name);
    }).catch(function (e) { console.warn('ECB: ' + name + ' will be tried again later', e.message); });
  }
};
/* a small note above the game, once, after a finished game or five minutes. It takes its own strip, so it never covers
   the board; it waits until the player's finger has been still for a moment and ignores taps for its first second,
   so nobody opens it by accident. */
function tick() { if (!doc.hidden) { P.played += 5; if (P.played % 60 === 0 && tally.busy()) tally.say('min', P.slug); if (P.played >= 300) dock(); } }
function dock() {
  if (!P || !P.live || P.stuck || P.dock || P.docked || P.bar || device !== 'android' || keep('ecb-android-asked') === '1') return;
  var last = +keep('ecb-android-seen') || 0; if (Date.now() - last < 7 * 864e5) return;
  if (performance.now() - lastTouch < 3000) { clearTimeout(P.later); P.later = setTimeout(dock, 1500); return; }
  P.docked = true; var born = performance.now();
  var d = el('div', 'dock', '<span>' + T('Enjoying ' + C.games[P.slug].name + '? It\'s in beta on Android too.', C.games[P.slug].name + ' vous plaît? Il est aussi en bêta sur Android.') + '</span><button class="btn alt" type="button">' + T('Get it early', 'L\u2019avoir en avance') + '</button><button class="x" type="button" aria-label="Close">&#x2715;</button>');
  d.addEventListener('click', function (e) { if (performance.now() - born < 1000) { e.stopPropagation(); e.preventDefault(); } }, true);
  $('.btn', d).onclick = android;
  $('.x', d).onclick = function () { keep('ecb-android-seen', String(Date.now())); hideDock(); };
  P.dock = d; P.stage.insertBefore(d, P.holder); fit();
}
if (window.ECB_PREMIUM) ECB_PREMIUM.on(function (s) { if (P && P.slug === s && shell.onPremium) shell.onPremium(); });
var lastTouch = 0; window.addEventListener('pointerdown', function () { lastTouch = performance.now(); }, true);
function hideDock() { if (P && P.dock) { P.dock.remove(); P.dock = null; fit(); P.canvas && P.canvas.focus(); } }

/* Back: first closes what is open in the game, like on Android; from the table itself it leaves (press twice) */
window.addEventListener('popstate', function () {
  if (!P) return;
  var top = $('dialog[open]'); if (top) { top.close(); history.pushState({ ecb: P.slug }, '', C.base + P.slug + '/'); return; }
  if (!P.live || P.stuck || !shell.onBack) { location.reload(); return; }
  shell.onBack();
  if (!P.leaving) history.pushState({ ecb: P.slug }, '', C.base + P.slug + '/');
});
function putAway() { if (P && P.live && !P.stuck && shell.onHide) { try { shell.onHide(); lastFrame(); } catch (e) { console.warn(e); } } }
doc.addEventListener('visibilitychange', function () { if (doc.hidden) putAway(); });
window.addEventListener('pagehide', putAway);

/* ---------- the page */
doc.addEventListener('click', function (e) {
  var b = e.target.closest('[data-play]');
  if (b) { if (b.tagName === 'A' && device === 'desktop') return; e.preventDefault(); play(b.dataset.play, b.dataset.mode); return; }
  if (e.target.closest('[data-android]')) { e.preventDefault(); android(); }
});
[].forEach.call(doc.querySelectorAll('[data-again]'), function (n) { if (keep('ecb-played-' + n.dataset.again) === '1') { n.textContent = n.dataset.text || T('Continue', 'Continuer'); } });
[].forEach.call(doc.querySelectorAll('[data-first]'), function (n) { if (keep('ecb-played-' + n.dataset.first) === '1') n.hidden = true; });
if (location.hash === '#android') android();
var go = null; try { go = sessionStorage.getItem('ecb-go'); sessionStorage.removeItem('ecb-go'); } catch (e) {}
if (go && C.games[go]) play(go);
try {
  if (sessionStorage.getItem('ecb-show') === 'download') {
    sessionStorage.removeItem('ecb-show'); var part = $('.scan.if-desktop') || $('.panel.if-android');
    if (part) window.addEventListener('load', function () { setTimeout(function () { part.scrollIntoView({ block: 'center' }); }, 60); });
  }
} catch (e) {}
/* get a head start while the page is being read, except on slow or metered connections and on computers */
var net = navigator.connection || {};
if (device !== 'desktop' && !net.saveData && !/2g/.test(net.effectiveType || '')) {
  var early = function () { engine(engineOf(C.page)).catch(function () {}); if (C.page) { pack(C.page).catch(function () {}); } };
  if (doc.readyState === 'complete') setTimeout(early, 150); else window.addEventListener('load', function () { setTimeout(early, 150); });
}
window.ECB_TEST = { state: function () { return P; }, dock: function () { P.docked = false; lastTouch = -9999; dock(); } };
})();
