(function(){
  var doc = document.documentElement;
  doc.classList.add('locked');

  var track = document.getElementById('marqueeTrack');
  track.innerHTML += track.innerHTML;

  var pct = document.getElementById('loadPct');
  var bar = document.getElementById('loadBar');
  var loader = document.getElementById('loader');
  var start = null;
  function loadStep(ts){
    if(!start) start = ts;
    var p = Math.min((ts - start) / 1300, 1);
    var eased = 1 - Math.pow(1 - p, 3);
    var val = Math.round(eased * 100);
    pct.textContent = val;
    bar.style.width = val + '%';
    if(p < 1){ requestAnimationFrame(loadStep); }
    else{
      setTimeout(function(){
        loader.classList.add('done');
        doc.classList.remove('locked');
        startReveals();
        setTimeout(function(){ loader.style.display = 'none'; }, 950);
      }, 250);
    }
  }
  requestAnimationFrame(loadStep);

  var phrases = ['Web Developer','IoT & Hardware Enthusiast','Fast Learner','Virtual Assistant'];
  var tw = document.getElementById('typewriter');
  var pi = 0, ci = 0, deleting = false;
  function type(){
    var word = phrases[pi];
    tw.textContent = word.slice(0, ci);
    var delay = deleting ? 34 : 68;
    if(!deleting && ci === word.length){ delay = 1700; deleting = true; }
    else if(deleting && ci === 0){ deleting = false; pi = (pi + 1) % phrases.length; delay = 350; }
    ci += deleting ? -1 : 1;
    setTimeout(type, delay);
  }
  setTimeout(type, 1900);

  function countUp(el){
    var target = parseInt(el.getAttribute('data-count'), 10);
    var t0 = null;
    function step(ts){
      if(!t0) t0 = ts;
      var p = Math.min((ts - t0) / 1200, 1);
      el.textContent = Math.round((1 - Math.pow(1 - p, 3)) * target);
      if(p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  var started = false;
  function startReveals(){
    if(started) return;
    started = true;
    var rvObs = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if(e.isIntersecting){ e.target.classList.add('in'); rvObs.unobserve(e.target); }
      });
    }, {threshold: .12});
    document.querySelectorAll('.rv').forEach(function(el){ rvObs.observe(el); });

    var cObs = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if(e.isIntersecting){ countUp(e.target); cObs.unobserve(e.target); }
      });
    }, {threshold: .4});
    document.querySelectorAll('[data-count]').forEach(function(el){ cObs.observe(el); });

    var bObs = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if(e.isIntersecting){ e.target.style.width = e.target.getAttribute('data-w') + '%'; bObs.unobserve(e.target); }
      });
    }, {threshold: .4});
    document.querySelectorAll('.bar i').forEach(function(el){ bObs.observe(el); });
  }

  var burger = document.getElementById('burger');
  var menu = document.getElementById('mobileMenu');
  burger.addEventListener('click', function(){ menu.classList.toggle('open'); });
  menu.querySelectorAll('a').forEach(function(a){
    a.addEventListener('click', function(){ menu.classList.remove('open'); });
  });

  var modal = document.getElementById('modal');
  var mNo = document.getElementById('modalNo');
  var mTitle = document.getElementById('modalTitle');
  var mDesc = document.getElementById('modalDesc');
  var mTags = document.getElementById('modalTags');
  var mLink = document.getElementById('modalLink');
  document.querySelectorAll('.proj').forEach(function(p){
    p.addEventListener('click', function(){
      mNo.textContent = 'Project ' + p.querySelector('.no').textContent;
      mTitle.textContent = p.getAttribute('data-title');
      mDesc.textContent = p.getAttribute('data-desc');
      mTags.innerHTML = '';
      p.getAttribute('data-tags').split('|').forEach(function(t){
        var s = document.createElement('span');
        s.textContent = t;
        mTags.appendChild(s);
      });
      var lk = p.getAttribute('data-link');
      if(lk){ mLink.href = lk; mLink.style.display = ''; } else { mLink.style.display = 'none'; }
      var mc = document.getElementById('modalCase');
      var cs = p.getAttribute('data-case');
      if(mc && cs){ mc.href = cs; mc.style.display = ''; } else if(mc){ mc.style.display = 'none'; }
      modal.classList.add('open');
      doc.classList.add('locked');
    });
  });
  function closeModal(){ modal.classList.remove('open'); doc.classList.remove('locked'); }
  document.getElementById('modalX').addEventListener('click', closeModal);
  document.getElementById('modalBack').addEventListener('click', closeModal);
  document.addEventListener('keydown', function(e){ if(e.key === 'Escape') closeModal(); });

  var toTop = document.getElementById('toTop');
  window.addEventListener('scroll', function(){
    toTop.classList.toggle('show', window.scrollY > 600);
  }, {passive: true});
  toTop.addEventListener('click', function(){ window.scrollTo({top: 0, behavior: 'smooth'}); });

  document.getElementById('msgForm').addEventListener('submit', function(e){
    e.preventDefault();
    var form = e.target;
    var n = document.getElementById('mf-name').value;
    var em = document.getElementById('mf-email').value;
    var msg = document.getElementById('mf-msg').value;
    var status = document.getElementById('formStatus');
    var btn = document.getElementById('mfSend');
    function mailtoFallback(){
      var body = encodeURIComponent(msg + '\n\n— ' + n + ' (' + em + ')');
      window.location.href = 'mailto:carljustinedagohoy@gmail.com?subject=' + encodeURIComponent('Portfolio inquiry from ' + n) + '&body=' + body;
    }
    if(status){ status.className = 'form-status'; status.textContent = 'Sending…'; }
    if(btn){ btn.disabled = true; }
    var data = new URLSearchParams(new FormData(form)).toString();
    fetch('/', {method:'POST', headers:{'Content-Type':'application/x-www-form-urlencoded'}, body:data})
      .then(function(r){
        if(!r.ok) throw new Error('send failed');
        if(status){ status.className = 'form-status ok'; status.textContent = 'Message sent — thank you! I will reply to your email.'; }
        form.reset();
      })
      .catch(function(){
        if(status){ status.className = 'form-status err'; status.textContent = 'Direct sending is unavailable here — opening your email app instead.'; }
        setTimeout(mailtoFallback, 700);
      })
      .finally(function(){ if(btn){ btn.disabled = false; } });
  });
})();

(function(){
  var pills = document.querySelectorAll('#skillFilters .fpill');
  var cards = document.querySelectorAll('.skills-grid .card');
  pills.forEach(function(pill){
    pill.addEventListener('click', function(){
      pills.forEach(function(p){ p.classList.remove('active'); });
      pill.classList.add('active');
      var f = pill.getAttribute('data-filter');
      cards.forEach(function(card){
        var match = (f === 'all' || card.getAttribute('data-cat') === f);
        card.classList.toggle('hide', !match);
        card.classList.remove('show');
        if(match){ void card.offsetWidth; card.classList.add('show'); }
      });
    });
  });

  var links = document.querySelectorAll('.nav nav a');
  var spy = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){
        links.forEach(function(a){
          a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id);
        });
      }
    });
  }, {rootMargin: '-38% 0px -55% 0px'});
  ['about','skills','projects','experience','education','contact'].forEach(function(id){
    var s = document.getElementById(id);
    if(s) spy.observe(s);
  });
})();

(function(){
  var card = document.getElementById('idCard');
  var drag = document.getElementById('idDrag');
  var swing = document.getElementById('idSwing');
  var hero = document.querySelector('.hero');
  if(!card || !drag || !swing || !hero) return;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var laceText = document.getElementById('laceText');
  var laceTP = document.getElementById('laceTP');
  var laceBase = document.getElementById('lacePathBase');
  var laceCore = document.getElementById('lacePathCore');
  var clipEl = document.querySelector('.cjd-clip');
  var idEl = drag.closest('.cjd-id');
  var ax = 100, ay = -110, L = 120;
  var pxMin = -9999, pxMax = 9999;
  var hx = 100, hy = 2;
  var px = 100, py = 2, tx = 100, ty = 2;
  var vx = 0, vy = 0;
  var th = 0, om = 0;
  var dragging = false, pType = 'mouse', moved = 0;
  var sx = 0, sy = 0, spx = 0, spy = 0, lx = 0, pvx = 0;
  var last = performance.now(), t0 = last;

  function measure(){
    var ir = idEl.getBoundingClientRect();
    var hr = hero.getBoundingClientRect();
    ax = idEl.offsetWidth / 2;
    ay = -(ir.top - hr.top) - 190;
    var homeLeft = ir.left - hr.left;
    var homeRight = homeLeft + ir.width;
    var ov = ir.width * 0.32;
    pxMin = ax - homeLeft - ov + 4;
    pxMax = ax + (hr.width + ov - 4 - homeRight);
    hx = ax; hy = 2;
    L = Math.max(40, hy - ay);
    if(!dragging){ px = hx; py = hy; tx = px; ty = py; }
  }
  measure();
  window.addEventListener('resize', measure);
  window.addEventListener('load', measure);

  card.addEventListener('pointerdown', function(e){
    dragging = true; moved = 0; pType = e.pointerType || 'mouse';
    sx = lx = e.clientX; sy = e.clientY; spx = px; spy = py; pvx = 0;
    tx = px; ty = py;
    try{ card.setPointerCapture(e.pointerId); }catch(err){}
    card.style.cursor = 'grabbing';
    e.preventDefault();
  });
  card.addEventListener('pointermove', function(e){
    if(!dragging) return;
    moved = Math.max(moved, Math.abs(e.clientX - sx) + Math.abs(e.clientY - sy));
    var nx = spx + (e.clientX - sx);
    var ny = spy + (e.clientY - sy);
    var ex = nx - ax, ey = ny - ay;
    var d = Math.sqrt(ex * ex + ey * ey);
    if(d > L){ var eff = L + 90 * Math.tanh((d - L) / 90); nx = ax + ex / d * eff; ny = ay + ey / d * eff; }
    nx = Math.min(pxMax, Math.max(pxMin, nx));
    tx = nx; ty = ny;
    pvx = pvx * 0.65 + (e.clientX - lx) * 0.35;
    lx = e.clientX;
  });
  function endDrag(){
    if(!dragging) return;
    dragging = false;
    card.style.cursor = 'grab';
    if(moved < 8 && pType === 'mouse') idActivate();
  }
  card.addEventListener('pointerup', endDrag);
  card.addEventListener('pointercancel', endDrag);
  card.addEventListener('keydown', function(e){
    if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); idActivate(); }
  });

  function frame(now){
    var dt = Math.min(0.032, (now - last) / 1000); last = now;
    if(dragging){
      var k = Math.min(1, dt * 22);
      var opx = px, opy = py;
      px += (tx - px) * k;
      py += (ty - py) * k;
      vx = vx * 0.7 + ((px - opx) / Math.max(dt, 0.001)) * 0.3;
      vy = vy * 0.7 + ((py - opy) / Math.max(dt, 0.001)) * 0.3;
    } else if(!reduce){
      var ex = px - ax, ey = py - ay;
      var d = Math.sqrt(ex * ex + ey * ey) || 1;
      if(d > L){
        var sa = (d - L) * 160;
        vx -= (ex / d) * sa * dt;
        vy -= (ey / d) * sa * dt;
        var sd3 = Math.exp(-1.2 * dt);
        vx *= sd3; vy *= sd3;
      }
      vy += 2150 * dt;
      vx *= Math.exp(-0.8 * dt);
      vy *= Math.exp(-0.8 * dt);
      px += vx * dt;
      py += vy * dt;
      var ex2 = px - ax, ey2 = py - ay;
      var d2 = Math.sqrt(ex2 * ex2 + ey2 * ey2);
      if(d2 > L + 150){
        var nx3 = ex2 / d2, ny3 = ey2 / d2;
        px = ax + nx3 * (L + 150);
        py = ay + ny3 * (L + 150);
        var vr2 = vx * nx3 + vy * ny3;
        if(vr2 > 0){ vx -= nx3 * vr2; vy -= ny3 * vr2; }
      }
    }
    if(px < pxMin){ px = pxMin; if(vx < 0) vx = -vx * 0.3; }
    if(px > pxMax){ px = pxMax; if(vx > 0) vx = -vx * 0.3; }
    var lang = Math.atan2(px - ax, py - ay) * 180 / Math.PI;
    var rtarget = reduce ? 0 : -lang * 0.55 + Math.max(-6, Math.min(6, vx * 0.008));
    if(!dragging && Math.abs(vx) + Math.abs(vy) < 40 && !reduce){
      rtarget += Math.sin((now - t0) / 1400) * 1.3;
    }
    var racc = (rtarget - th) * 70 - om * 8;
    om += racc * dt;
    th += om * dt;
    drag.style.transform = 'translate3d(' + (px - hx).toFixed(1) + 'px,' + (py - hy).toFixed(1) + 'px,0)';
    swing.style.transform = 'rotate(' + th.toFixed(2) + 'deg)';
    if(laceBase && laceCore && clipEl){
      var cr = clipEl.getBoundingClientRect();
      var ir2 = idEl.getBoundingClientRect();
      var hr2 = hero.getBoundingClientRect();
      var aX = ir2.width / 2;
      var aY = -(ir2.top - hr2.top) - 8;
      var bX = cr.left + cr.width / 2 - ir2.left;
      var bY = cr.top + 2 - ir2.top;
      var ldx = bX - aX, ldy = bY - aY;
      var llen = Math.sqrt(ldx * ldx + ldy * ldy) || 1;
      var pdist2 = Math.sqrt((px - ax) * (px - ax) + (py - ay) * (py - ay)) || 1;
      var slack = Math.max(0, L - pdist2);
      var thin = Math.max(0.78, Math.min(1, L / pdist2));
      laceBase.style.strokeWidth = (37 * thin).toFixed(1) + 'px';
      laceCore.style.strokeWidth = (31 * thin).toFixed(1) + 'px';
      var ux = ldx / llen, uy = ldy / llen;
      var pxn = -uy, pyn = ux;
      var side = ldx !== 0 ? (ldx > 0 ? 1 : -1) : (om >= 0 ? 1 : -1);
      var buckle = Math.min(64, slack * 0.38) * side;
      var droop = Math.min(46, slack * 0.3);
      var sway = Math.max(-10, Math.min(10, om * 2.5));
      var t1x = aX + ldx / 3, t1y = aY + ldy / 3;
      var t2x = aX + ldx * 2 / 3, t2y = aY + ldy * 2 / 3;
      var o1 = buckle * 0.8 + sway, o2 = buckle + sway;
      var dAttr = 'M' + aX.toFixed(1) + ',' + aY.toFixed(1) +
        ' C' + (t1x + pxn * o1).toFixed(1) + ',' + (t1y + pyn * o1 + droop * 0.7).toFixed(1) +
        ' ' + (t2x + pxn * o2).toFixed(1) + ',' + (t2y + pyn * o2 + droop).toFixed(1) +
        ' ' + bX.toFixed(1) + ',' + bY.toFixed(1);
      laceBase.setAttribute('d', dAttr);
      laceCore.setAttribute('d', dAttr);
      var tl = Math.max(40, laceCore.getTotalLength() * 0.97);
      if(laceText) laceText.setAttribute('textLength', tl.toFixed(0));
      if(laceTP) laceTP.setAttribute('textLength', tl.toFixed(0));
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  var zoom = document.getElementById('idZoom');
  var zoomCard = document.getElementById('zoomCard');
  function idActivate(){
    if(window.matchMedia('(min-width:901px)').matches){ idEl.classList.toggle('swapped'); }
    else { openZoom(); }
  }
  var swapPhoto = document.getElementById('idSwapPhoto');
  if(swapPhoto){
    swapPhoto.addEventListener('click', function(){ idEl.classList.remove('swapped'); });
    swapPhoto.addEventListener('keydown', function(e){
      if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); idEl.classList.remove('swapped'); }
    });
  }
  function openZoom(){
    zoom.classList.add('open');
    zoom.setAttribute('aria-hidden', 'false');
    document.documentElement.classList.add('locked');
  }
  function closeZoom(){
    zoom.classList.remove('open');
    zoom.setAttribute('aria-hidden', 'true');
    document.documentElement.classList.remove('locked');
    zoomCard.classList.remove('show-alt');
  }
  document.getElementById('zoomX').addEventListener('click', closeZoom);
  zoom.querySelector('.zback').addEventListener('click', closeZoom);
  zoomCard.addEventListener('click', function(){ zoomCard.classList.toggle('show-alt'); });
  document.addEventListener('keydown', function(e){ if(e.key === 'Escape') closeZoom(); });
})();


(function(){
  var hp = document.getElementById('heroPhoto');
  if(!hp) return;
  function flip(){ hp.classList.toggle('show-alt'); }
  hp.addEventListener('click', flip);
  hp.addEventListener('keydown', function(e){
    if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); flip(); }
  });
})();


(function(){
  var APPS = {
    hub: {
      name: "CJ Hub",
      ver: "0.20",
      tag: "All of CJVFX's apps in one place.",
      ico: "apps/cjhub.png",
      dl: "https://github.com/ceejvfx/ceejvfx-apps/releases/download/hub-v0.20/CJHub.apk",
      repo: "https://github.com/ceejvfx/cjhub",
      video: "apps/ads/hub-ad.mp4",
      shots: ["apps/shots/hub-1.png", "apps/shots/hub-2.png", "apps/shots/hub-3.png", "apps/shots/hub-4.png"],
      about: "CJ Hub is the front door for all of CJVFX's apps. It lists every app he has made, explains what each one is for in simple words, shows a step-by-step guide for each, and keeps them up to date — when a newer version of an app comes out, the Hub shows you what is new and offers the update.",
      why: [
        "One small app to install, and every CJVFX app is inside: what it does, why you need it, and how to use it.",
        "Updates in one place: the Hub checks for newer versions and shows the What's new notes before you download.",
        "New apps appear in the Hub automatically — no need to hunt for links."
      ],
      how: [
        "Open CJ Hub and browse the app list.",
        "Tap an app to read what it is for and how to use it.",
        "Tap Install to download the app, or Open if you already have it.",
        "When an update is ready, the app shows an Update found card — tap Download and install, or Skip for now."
      ]
    },
    hatch: {
      name: "Hatch by CJVFX",
      ver: "0.13",
      tag: "Open big ZIP files, even with almost no free space.",
      ico: "apps/hatch.png",
      dl: "https://github.com/ceejvfx/ceejvfx-apps/releases/download/hatch-v0.13/ZiiJhayHatch.apk",
      repo: "https://github.com/ceejvfx/hatch",
      video: "apps/ads/hatch-ad.mp4",
      shots: ["apps/shots/hatch-1.png", "apps/shots/hatch-2.png"],
      about: "Hatch by CJVFX opens ZIP files on phones that are almost out of space. A normal extractor needs room for the ZIP and for everything inside it, all at the same time. Hatch works the other way: as each file comes out and is checked, the ZIP itself gets smaller, so the space is freed while it works. When it is done, the ZIP is used up and all of its files are on your phone.",
      why: [
        "A 60 GB game ZIP no longer needs 120 GB free. Only the largest single file inside needs room.",
        "Made for phones with small storage: the app itself is tiny, and it keeps working in the background with a progress notification.",
        "Safe by design: every file is checked as it comes out. If a file is damaged, the app stops and keeps the rest of the ZIP safe.",
        "It can also save files straight into a game's folder on newer Android, using root or Shizuku."
      ],
      how: [
        "Open Hatch. If you want to browse your folders inside the app, tap Allow on the file-access screen — or skip it and use the normal file picker.",
        "Tap Choose a ZIP File and pick the ZIP you want to open.",
        "Look at the list of what is inside, and at the line that says how much free space you need. It is only as big as the largest file inside.",
        "Choose where the files should go, then tap Start.",
        "You can leave the app while it works. The progress stays in the notification and in the small bar at the bottom of the app.",
        "When it is done, tap Open Folder on the Done screen to see your files.",
        "One thing to know: while it opens, the ZIP itself slowly shrinks and is used up — that is how it saves space. If you want to keep the ZIP, turn on Keep my ZIP before you start."
      ]
    },
    pack: {
      name: "Pack by CJVFX",
      ver: "0.13",
      tag: "Pack a game's files into one shareable file — no re-downloading.",
      ico: "apps/pack.png",
      dl: "https://github.com/ceejvfx/ceejvfx-apps/releases/download/pack-v0.13/ZiiJhayPack.apk",
      repo: "https://github.com/ceejvfx/pack",
      video: "apps/ads/pack-ad.mp4",
      shots: ["apps/shots/pack-1.png", "apps/shots/pack-2.png", "apps/shots/pack-3.png", "apps/shots/pack-4.png", "apps/shots/pack-5.png", "apps/shots/pack-6.png"],
      about: "Pack by CJVFX takes a game's files — the big folders inside Android/data and Android/obb — and squeezes them into one pack file. You can share that pack with a friend or keep it as your own backup. On the other phone, Pack puts the files back in the right folders and checks every single one, so nobody has to download the whole game again.",
      why: [
        "Game data can be many gigabytes. Downloading it again is slow and eats mobile data.",
        "Every file in a pack is checked with a fingerprint (SHA-256), so a broken or half-downloaded pack is caught before it touches your game.",
        "Newer Android hides the game folders from normal apps. Pack can reach them with root or Shizuku, and shows you a step-by-step guide inside the app.",
        "Before it restores over your current files, it can back them up first — and if a pack was made for a different version of the game, it warns you."
      ],
      how: [
        "Open Pack and tap Pack.",
        "Choose how the app may reach the game folders: Root if your phone is rooted, Shizuku if you use the Shizuku app, or Folder grant. A short guide inside the app walks you through the one you pick.",
        "Pick the game from the list. Only apps that really have data or obb files are shown.",
        "Choose what to pack: the OBB files, the Data files, or both. Give the pack a name, choose where to save it, then tap Pack. The app checks every file when it is done.",
        "Share the pack file, or keep it as your backup.",
        "To put the files back, open the Restore tab and pick the pack. If the pack was made for a different version of the game, the app warns you first — read it before you tap Restore anyway.",
        "For files that are already there, choose Replace or Skip — or Replace all and let it finish on its own."
      ]
    },
    ktask: {
      name: "K-Task by CJVFX",
      ver: "0.15",
      tag: "Put background apps to sleep and keep your phone fast.",
      ico: "apps/ktask.png",
      dl: "https://github.com/ceejvfx/ceejvfx-apps/releases/download/ktaskzj-v0.15/KTask.apk",
      repo: "https://github.com/ceejvfx/ktask",
      video: "apps/ads/ktask-ad.mp4",
      shots: ["apps/shots/ktask-1.png", "apps/shots/ktask-2.png", "apps/shots/ktask-3.png"],
      about: "K-Task by CJVFX puts the apps you pick to sleep: tap Hibernate, and they stop completely — no background work, no battery drain — until you open them again. Every app carries a plain label — Recommended, No need to hibernate, or Hibernated — so you can see at a glance which apps are worth sleeping. It works three ways: with Root, with Shizuku, or with No root at all, where it taps Force stop on each app's own settings page for you, one app at a time.",
      why: [
        "Apps that keep running in the background drain your battery and eat your memory. Sleeping them stops all of that until you open them again.",
        "No root needed: on a normal phone, K-Task opens each app's settings page and taps Force stop for you, one app at a time — the way Greenify's non-root mode works. Root and Shizuku work too, and are faster.",
        "Honest labels for every app — Recommended, No need to hibernate, or Hibernated — read from what your phone itself reports, never guessed. With Root or Shizuku it also shows how much memory each running app is using.",
        "A Safe list keeps the apps you choose — your launcher, clock and messaging apps — from ever being put to sleep by accident."
      ],
      how: [
        "Open K-Task and pick the way in: Root if your phone is rooted, Shizuku if you use the Shizuku app, or No root. The app guides you through the one you pick.",
        "Look at the Apps tab. Apps labelled Recommended are the ones worth sleeping; apps labelled Hibernated are already asleep.",
        "Tap the switch on each app you want to sleep — or tap Select all — then tap Hibernate in the bar at the bottom. Watch each row pulse, then grey out with an Asleep check as it really stops.",
        "In No root mode, your screen flips through the apps' settings pages by itself. Please do not touch the phone until it finishes.",
        "To wake an app, just open it like normal. A slept app stays asleep until you do.",
        "Long-press an app to mark it Safe so it is never slept, or to Kill it — Kill also removes it from Recents on Root and Shizuku."
      ]
    },
    gx: {
      name: "Gx Galaxy",
      ver: "0.19",
      tag: "Your own game space — boost, an in-game bar, and a console lobby. In development — free to try.",
      ico: "apps/gxgalaxy.png",
      dl: "https://github.com/ceejvfx/ceejvfx-apps/releases/download/gxgalaxy-v0.19/GxGalaxy.apk",
      repo: "https://github.com/ceejvfx/gxgalaxy",
      video: "apps/ads/gx-ad.mp4",
      about: "In development — early build, free to try. Gx Galaxy is my own game space. It gives your games a console-style lobby with cover art and live gauges, boosts a game before it opens, and follows you into the game with a floating bar of tools: a crosshair, FPS results, screen filters, recording, screenshots, mini tools and a mini companion. It works three ways — no root, Shizuku, or root — and every feature is honestly labelled for the way you use. Because it is still in development, some parts are rough, and some features need Shizuku or root.",
      why: [
        "A real game space of your own: a landscape console lobby, a launch sequence that shows each boost step as it happens, and a result line with the memory that was really cleared.",
        "Tools while you play: an in-game bar and panels with a crosshair, FPS results with 1% and 5% lows, a Hunt Mode lens, recording and screenshots, and a mini companion who greets you by name.",
        "Honest on every phone: no root, Shizuku and root each unlock what they truly can, and anything the platform cannot do is labelled as such — never faked.",
        "Your career in one page: playtime charts, achievements and a notes field for every game, all stored only on your phone."
      ],
      how: [
        "Open Gx Galaxy and finish the short setup: your player name, the way in (no root, Shizuku, or root), and the permissions — each one says what it is for.",
        "Add your games in the Games tab, or pick from the games the app finds on your phone.",
        "In the Lobby, pick a game and tap BOOST & PLAY. The launch sequence shows each step as it really happens.",
        "In the game, open the bar from the floating icon or your edge swipe: the crosshair, chips, tools and panels are all there.",
        "After playing, check the Results and Career pages for your FPS, playtime and achievements."
      ]
    },
    dupe: {
      name: "Dupe by CJVFX",
      ver: "0.17",
      tag: "Find exact copies of the same file and remove the extras safely.",
      ico: "apps/dupe.png",
      dl: "https://github.com/ceejvfx/ceejvfx-apps/releases/download/dupe-v0.17/Dupe.apk",
      repo: "https://github.com/ceejvfx/dupe",
      video: "apps/ads/dupe-ad.mp4",
      about: "Dupe by CJVFX finds copies of the same file on your phone — even when one is called \"1. Example.mp3\" and the other \"Example.mp3\" — and removes the extra copies safely. Only exact copies count: the size and the contents must be identical, whatever the files are called, so different songs that share a name are never marked. A Clean names tab also removes track numbers and copy marks from many file names at once, with a preview before anything changes.",
      why: [
        "Copies pile up quietly: the same song downloaded twice, photos saved again and again. Dupe finds them by their contents, not their names, so \"1. Example.mp3\" and \"Example.mp3\" are caught as copies.",
        "Safe by design: only files with identical size and identical contents are marked. Different songs that share a name are different files and are never touched, and one copy in every group always stays.",
        "No root needed: Normal mode scans your music, photos, videos and downloads on any phone, and removed files go to the system trash first on Android 11 and up. Shizuku and Root modes can reach more of the storage — there, removal is permanent, and the app says so plainly.",
        "Clean names fixes messy downloads in bulk: track numbers and copy marks are stripped with a preview and per-file checkboxes, and anything that would collide is skipped, never overwritten."
      ],
      how: [
        "Open Dupe and choose the way in: Normal if your phone is not rooted, Shizuku if you use the Shizuku app, or Root if your phone is rooted. Normal mode is enough for most phones.",
        "Tap Scan. The app looks through your music, photos, videos and downloads — and any folder you pick. You can leave the app while it works; the progress stays in the notification.",
        "Look at the groups it finds. Each group is copies of exactly the same file, and one copy is suggested to keep — usually the one with the cleanest name.",
        "Check the copies marked for removal, then tap Remove. One copy in every group always stays. In Normal mode on Android 11 and up, removed files go to the system trash first; in Shizuku and Root modes removal is permanent, so review carefully.",
        "To tidy file names, open the Clean names tab: it previews old name to new name (\"27. You Don't Know Me.mp3\" becomes \"You Don't Know Me.mp3\"), you tick the ones you want, and collisions are skipped and flagged — nothing is ever overwritten."
      ]
    },
    wake: {
      name: "Wake by CJVFX",
      ver: "0.26",
      tag: "Wake up at your stop — sleep on the ride, never past it.",
      ico: "apps/wake.png",
      dl: "https://github.com/ceejvfx/ceejvfx-apps/releases/download/wake-v0.26/Wake.apk",
      repo: "https://github.com/ceejvfx/wake",
      video: "apps/ads/wake-ad.mp4",
      about: "Wake by CJVFX wakes you up at your stop. Save your stop once — from your current GPS location, a pin dropped on the map, or search by name — start a trip, and sleep. The app watches GPS quietly in the background, rarely while you are far and more often as you get close to save battery, and fires a full-screen wake alert over your lock screen inside your wake radius. The trip map shows C2 standing on the road at your stop with a flag, a real road route with turn-by-turn guidance, a tilted heading-up navigation view like Google Maps with an arrow puck (floating window included), and offline maps you can download per place. Perfect for jeepney, bus, and train rides.",
      why: [
        "Never sleep past your stop again: save it once, start a trip, and the full-screen alarm wakes you inside your chosen radius — vibration, sound, or both, even your own wake sound.",
        "See the whole ride: the trip map (and a full-screen tappable map) shows C2 standing on the road at your stop with a flag, live distance, speed and ETA, and a real road route with turn-by-turn banner, steps and optional voice guidance. Honest note: the route is a driving-profile guide, so a jeepney or bus may take a slightly different road.",
        "Works offline where it matters: the wake alarm needs no internet once a place is saved, you can download offline maps around each place, and offline trips reuse the cached route for that stop — labelled cached, never faked.",
        "Rescue and convenience: if you pass your stop and keep moving away, a stronger missed-stop alarm tells you to get off at the next safe stop; a Quick Settings tile and an opt-in auto-start watch start trips fast."
      ],
      how: [
        "Save your stop: add a place from your current GPS location, drop a pin on the map, or search for it by name. Pick your wake radius — 500 m is a good default.",
        "Start a trip to that place before you ride, or use the Quick Settings tile for a one-tap trip to your last place.",
        "Sleep. Wake checks your GPS in the background — rarely while you are far away, more often as you get close, to save battery. The trip map follows the real road route when online, with a turn-by-turn banner and steps.",
        "Inside your wake radius, the full-screen alert fires over your lock screen. Tap I'm awake, or snooze for 2 more minutes if your stop is still a little further.",
        "Optional, in Settings: choose Vibration only, Sound only, or Both; pick your own wake sound; download offline maps around a place or a whole Philippine region; choose your GPS update interval (Auto or 1/3/5/10/30 seconds); or turn on the auto-start watch so trips start by themselves when you seem to be riding."
      ]
    }
  };
  var modal = document.getElementById('appModal');
  if(!modal) return;
  var box = modal.querySelector('.box');
  var ico = document.getElementById('amIco');
  var nameEl = document.getElementById('amName');
  var tagEl = document.getElementById('amTag');
  var aboutEl = document.getElementById('amAbout');
  var whyEl = document.getElementById('amWhy');
  var howEl = document.getElementById('amHow');
  var dlEl = document.getElementById('amDl');
  var repoEl = document.getElementById('amRepo');
  var mainImg = document.getElementById('amMain');
  var thumbsEl = document.getElementById('amThumbs');
  var galleryEl = modal.querySelector('.am-gallery');
  var bodyEl = modal.querySelector('.am-body');
  var insideEl = document.getElementById('amInside');
  var insideList = document.getElementById('amInsideList');
  var backBtn = document.getElementById('amBack');
  var videoWrap = document.getElementById('amVideoWrap');
  var videoEl = document.getElementById('amVideo');
  function stopVideo(){
    if(!videoEl) return;
    try{ videoEl.pause(); }catch(e){}
    videoEl.removeAttribute('src');
    videoEl.removeAttribute('poster');
    videoEl.load();
  }
  function fillList(ul, items){
    ul.innerHTML = '';
    items.forEach(function(t){
      var li = document.createElement('li');
      li.textContent = t;
      ul.appendChild(li);
    });
  }
  function showApp(key){
    var d = APPS[key];
    if(!d) return;
    stopVideo();
    if(d.video){
      videoEl.src = d.video;
      videoEl.poster = (d.shots && d.shots.length) ? d.shots[0] : d.ico;
      videoEl.load();
      videoWrap.hidden = false;
    } else {
      videoWrap.hidden = true;
    }
    ico.src = d.ico;
    ico.alt = d.name + ' icon';
    nameEl.textContent = d.name;
    tagEl.textContent = d.tag + (d.ver ? ' · v' + d.ver : '');
    aboutEl.textContent = d.about;
    fillList(whyEl, d.why);
    fillList(howEl, d.how);
    dlEl.href = d.dl;
    dlEl.textContent = 'Download APK' + (d.ver ? ' · v' + d.ver : '');
    if(repoEl){ repoEl.href = d.repo || '#'; repoEl.hidden = !d.repo; }
    var isHub = (key === 'hub');
    insideEl.hidden = !isHub;
    backBtn.hidden = isHub;
    galleryEl.hidden = !(d.shots && d.shots.length);
    bodyEl.classList.toggle('nogal', galleryEl.hidden);
    thumbsEl.innerHTML = '';
    (d.shots || []).forEach(function(s, i){
      var b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('aria-label', d.name + ' screenshot ' + (i + 1));
      var im = document.createElement('img');
      im.src = s;
      im.alt = '';
      b.appendChild(im);
      if(i === 0) b.classList.add('on');
      b.addEventListener('click', function(){
        mainImg.src = s;
        mainImg.alt = d.name + ' screenshot ' + (i + 1);
        var all = thumbsEl.querySelectorAll('button');
        for(var k = 0; k < all.length; k++) all[k].classList.remove('on');
        b.classList.add('on');
      });
      thumbsEl.appendChild(b);
    });
    if(d.shots && d.shots.length){
      mainImg.src = d.shots[0];
      mainImg.alt = d.name + ' screenshot 1';
    } else {
      mainImg.removeAttribute('src');
      mainImg.alt = '';
    }
    box.scrollTop = 0;
  }
  function openApp(key){
    if(!APPS[key]) return;
    showApp(key);
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.documentElement.classList.add('locked');
    document.getElementById('appModalX').focus();
  }
  Object.keys(APPS).forEach(function(key){
    if(key === 'hub') return;
    var d = APPS[key];
    var row = document.createElement('button');
    row.type = 'button';
    row.className = 'am-row';
    row.setAttribute('aria-label', d.name + ' — see details');
    var im = document.createElement('img');
    im.src = d.ico;
    im.alt = '';
    im.className = 'am-row-ico';
    var tx = document.createElement('span');
    tx.className = 'am-row-tx';
    var nm = document.createElement('span');
    nm.className = 'am-row-name';
    nm.textContent = d.name + (d.ver ? ' · v' + d.ver : '');
    var tg = document.createElement('span');
    tg.className = 'am-row-tag';
    tg.textContent = d.tag;
    tx.appendChild(nm);
    tx.appendChild(tg);
    var ch = document.createElement('span');
    ch.className = 'am-row-ch';
    ch.setAttribute('aria-hidden', 'true');
    ch.textContent = '›';
    row.appendChild(im);
    row.appendChild(tx);
    row.appendChild(ch);
    row.addEventListener('click', function(){ showApp(key); });
    insideList.appendChild(row);
  });
  backBtn.addEventListener('click', function(){ showApp('hub'); });
  function closeApp(){
    stopVideo();
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.documentElement.classList.remove('locked');
  }
  var cards = document.querySelectorAll('.app-card[data-app]');
  for(var c = 0; c < cards.length; c++){
    (function(card){
      card.addEventListener('click', function(e){
        if(e.target.closest('a')) return;
        openApp(card.getAttribute('data-app'));
      });
      card.addEventListener('keydown', function(e){
        if(e.key === 'Enter' || e.key === ' '){
          e.preventDefault();
          openApp(card.getAttribute('data-app'));
        }
      });
    })(cards[c]);
  }
  document.getElementById('appModalX').addEventListener('click', closeApp);
  document.getElementById('appModalBack').addEventListener('click', closeApp);
  document.addEventListener('keydown', function(e){
    if(e.key === 'Escape' && modal.classList.contains('open')) closeApp();
  });
})();

/* My Android Apps — Cover Flow 3D */
(function(){
  var grid = document.querySelector('.apps-grid');
  if(!grid) return;
  var cards = Array.prototype.slice.call(grid.querySelectorAll('.app-card[data-app]'));
  if(cards.length < 2) return;
  var n = cards.length;
  var wrap = document.createElement('div');
  wrap.className = 'cf-wrap';
  grid.parentNode.insertBefore(wrap, grid);
  var bdA = document.createElement('div'); bdA.className = 'cf-backdrop';
  var bdB = document.createElement('div'); bdB.className = 'cf-backdrop';
  var frost = document.createElement('div'); frost.className = 'cf-frost';
  wrap.appendChild(bdA); wrap.appendChild(bdB); wrap.appendChild(frost);
  wrap.appendChild(grid);
  grid.classList.add('cf-on');
  grid.setAttribute('tabindex','0');
  grid.setAttribute('role','region');
  grid.setAttribute('aria-roledescription','carousel');
  grid.setAttribute('aria-label','My Android Apps cover flow. Use left and right arrow keys, swipe, or drag.');
  function mkArrow(cls,label,glyph){
    var b=document.createElement('button'); b.type='button'; b.className='cf-arrow '+cls;
    b.setAttribute('aria-label',label); b.textContent=glyph; wrap.appendChild(b); return b;
  }
  var prevBtn = mkArrow('cf-prev','Previous app','‹');
  var nextBtn = mkArrow('cf-next','Next app','›');
  var nameEl = document.createElement('div'); nameEl.className='cf-name'; nameEl.setAttribute('aria-hidden','true');
  wrap.appendChild(nameEl);
  var dots = document.createElement('div'); dots.className='cf-dots';
  var dotBtns = cards.map(function(card,i){
    var title = card.querySelector('h4');
    var b=document.createElement('button'); b.type='button'; b.className='cf-dot';
    b.setAttribute('aria-label','Show '+(title?title.textContent:'app '+(i+1)));
    b.addEventListener('click',function(){ go(i); });
    dots.appendChild(b); return b;
  });
  wrap.appendChild(dots);

  var active = 0; /* CJ Hub front and center by default */
  cards.forEach(function(card,i){ if(card.getAttribute('data-app') === 'hub') active = i; });
  var pos = active;
  var bdFront = bdA, bdBack = bdB, bdSrc = '';
  function bannerOf(card){
    var img = card.querySelector('.app-banner') || card.querySelector('.app-card-head img');
    return img ? img.getAttribute('src') : '';
  }
  function setBackdrop(src){
    if(!src || src === bdSrc) return;
    bdSrc = src;
    bdBack.style.backgroundImage = 'url("' + src + '")';
    bdBack.classList.add('on');
    bdFront.classList.remove('on');
    var t = bdFront; bdFront = bdBack; bdBack = t;
  }
  function spacing(){
    var w = cards[0].offsetWidth || 320;
    var ww = wrap.clientWidth || w;
    return Math.max(110, Math.min(w * 0.64, ww * (ww < 640 ? 0.40 : 0.30)));
  }
  function render(p){
    var sp = spacing();
    cards.forEach(function(card,i){
      var off = i - p;
      off = ((off % n) + n) % n;
      if(off > n/2) off -= n;
      var a = Math.abs(off);
      var x = off * sp;
      var rot = Math.max(-46, Math.min(46, -off * 40));
      var scale = 1 - Math.min(a,3) * 0.11;
      var blur = Math.min(a * 1.7, 4.5);
      var bright = 1 - Math.min(a,3) * 0.16;
      card.style.transform = 'translateX(' + x.toFixed(1) + 'px) translateZ(' + (-a*90).toFixed(1) + 'px) rotateY(' + rot.toFixed(1) + 'deg) scale(' + scale.toFixed(3) + ')';
      card.style.filter = a < 0.02 ? 'none' : 'blur(' + blur.toFixed(2) + 'px) brightness(' + bright.toFixed(2) + ')';
      card.style.opacity = a > 3.4 ? '0' : String(1 - Math.max(0,a-2.4)*0.55);
      card.style.zIndex = String(30 - Math.round(a*4));
      card.style.pointerEvents = a > 3.4 ? 'none' : 'auto';
    });
  }
  function syncMeta(){
    cards.forEach(function(card,i){
      var on = i === active;
      card.classList.toggle('cf-active', on);
      card.setAttribute('aria-hidden', on ? 'false' : 'true');
      card.tabIndex = on ? 0 : -1;
      var dl = card.querySelector('.dl-btn');
      if(dl) dl.tabIndex = on ? 0 : -1;
      dotBtns[i].classList.toggle('on', on);
      dotBtns[i].setAttribute('aria-current', on ? 'true' : 'false');
    });
    var title = cards[active].querySelector('h4');
    nameEl.textContent = title ? title.textContent : '';
    setBackdrop(bannerOf(cards[active]));
  }
  function go(i){
    active = ((i % n) + n) % n;
    /* shortest circular path from current pos to target */
    var target = active;
    while(target - pos > n/2) target -= n;
    while(pos - target > n/2) target += n;
    pos = target;
    render(pos);
    syncMeta();
    /* normalize pos for future drags */
    pos = active;
  }
  prevBtn.addEventListener('click',function(){ go(active-1); });
  nextBtn.addEventListener('click',function(){ go(active+1); });
  grid.addEventListener('keydown',function(e){
    if(e.key === 'ArrowLeft'){ e.preventDefault(); go(active-1); }
    else if(e.key === 'ArrowRight'){ e.preventDefault(); go(active+1); }
    else if(e.key === 'Home'){ e.preventDefault(); go(0); }
    else if(e.key === 'End'){ e.preventDefault(); go(n-1); }
  });
  /* Side card tap centers it instead of opening the popup */
  var suppressClick = false;
  wrap.addEventListener('click',function(e){
    if(suppressClick){ e.preventDefault(); e.stopPropagation(); suppressClick=false; return; }
    var card = e.target.closest ? e.target.closest('.app-card') : null;
    if(!card) return;
    var i = cards.indexOf(card);
    if(i !== -1 && i !== active){ e.preventDefault(); e.stopPropagation(); go(i); }
  }, true);
  /* Drag / swipe */
  var dragging=false, startX=0, startPos=0, moved=0, pid=null;
  grid.addEventListener('pointerdown',function(e){
    if(e.pointerType==='mouse' && e.button!==0) return;
    dragging=true; moved=0; startX=e.clientX; startPos=active; pid=e.pointerId;
    grid.classList.add('dragging');
  });
  grid.addEventListener('pointermove',function(e){
    if(!dragging || e.pointerId!==pid) return;
    var dx=e.clientX-startX; moved=dx;
    if(Math.abs(dx)>4){
      render(startPos - dx/spacing());
    }
  });
  function endDrag(e){
    if(!dragging || (e && e.pointerId!==pid)) return;
    dragging=false; grid.classList.remove('dragging');
    if(Math.abs(moved)>8){
      suppressClick=true;
      setTimeout(function(){ suppressClick=false; },350);
      var step = Math.round(-moved/spacing());
      if(step===0) step = moved<0 ? 1 : -1;
      go(active+step);
    } else {
      render(active);
    }
    moved=0; pid=null;
  }
  grid.addEventListener('pointerup',endDrag);
  grid.addEventListener('pointercancel',endDrag);
  /* Horizontal wheel / trackpad */
  var wheelLock=false;
  wrap.addEventListener('wheel',function(e){
    if(Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    e.preventDefault();
    if(wheelLock) return;
    wheelLock=true;
    go(active + (e.deltaX>0?1:-1));
    setTimeout(function(){ wheelLock=false; },420);
  },{passive:false});
  window.addEventListener('resize',function(){ render(active); });
  render(active);
  syncMeta();
})();

/* Improvements wave: theme, project filter, download counter, loader mascot expressions */
(function(){
  var doc = document.documentElement;
  function applyTheme(t){
    doc.setAttribute('data-theme', t);
    try{ localStorage.setItem('cjd-theme', t); }catch(e){}
    var btn = document.getElementById('themeToggle');
    if(btn) btn.setAttribute('aria-label', t === 'light' ? 'Switch to dark mode' : 'Switch to light mode');
    var meta = document.querySelector('meta[name="theme-color"]');
    if(meta) meta.setAttribute('content', t === 'light' ? '#f6f5f1' : '#0a0a0c');
  }
  if(!doc.getAttribute('data-theme')) applyTheme('dark');
  function toggleTheme(){ applyTheme(doc.getAttribute('data-theme') === 'light' ? 'dark' : 'light'); }
  var tb = document.getElementById('themeToggle');
  if(tb) tb.addEventListener('click', toggleTheme);
  var tm = document.getElementById('themeToggleMobile');
  if(tm) tm.addEventListener('click', function(){ toggleTheme(); var m=document.getElementById('mobileMenu'); if(m) m.classList.remove('open'); });

  var mascot = document.getElementById('loaderMascot');
  if(mascot){
    var faces = ['apps/mascot.webp','apps/mascot-happy.webp','apps/mascot-proud.webp','apps/mascot-happy.webp'];
    faces.forEach(function(f){ var i = new Image(); i.src = f; });
    var fi = 0;
    var iv = setInterval(function(){
      var loader = document.getElementById('loader');
      if(!loader || loader.style.display === 'none'){ clearInterval(iv); return; }
      fi = (fi + 1) % faces.length;
      mascot.src = faces[fi];
    }, 450);
  }

  var pills = document.querySelectorAll('#projFilters .fpill');
  var projs = document.querySelectorAll('.proj');
  var empty = document.getElementById('projEmpty');
  var appsBlock = document.querySelector('.apps-block');
  pills.forEach(function(pill){
    pill.addEventListener('click', function(){
      pills.forEach(function(p){ p.classList.remove('active'); });
      pill.classList.add('active');
      var f = pill.getAttribute('data-filter');
      var shown = 0;
      projs.forEach(function(card){
        var cats = (card.getAttribute('data-cat') || '').split(' ');
        var match = (f === 'all' || cats.indexOf(f) !== -1);
        card.classList.toggle('hide', !match);
        card.classList.remove('show');
        if(match){ shown++; void card.offsetWidth; card.classList.add('show'); }
      });
      if(empty) empty.hidden = shown !== 0;
      if(appsBlock){
        if(f === 'android'){
          appsBlock.classList.add('filter-focus');
          appsBlock.scrollIntoView({behavior:'smooth', block:'start'});
          setTimeout(function(){ appsBlock.classList.remove('filter-focus'); }, 2200);
        } else {
          appsBlock.classList.remove('filter-focus');
        }
      }
    });
  });

  var APPS = [
    {key:'hub', name:'CJ Hub', icon:'apps/cjhub.png', fallback:74},
    {key:'wake', name:'Wake', icon:'apps/wake.png', fallback:57},
    {key:'hatch', name:'Hatch', icon:'apps/hatch.png', fallback:36},
    {key:'pack', name:'Pack', icon:'apps/pack.png', fallback:36},
    {key:'ktask', name:'K-Task', icon:'apps/ktask.png', fallback:32},
    {key:'dupe', name:'Dupe', icon:'apps/dupe.png', fallback:24},
    {key:'gx', name:'Gx Galaxy', icon:'apps/gxgalaxy.png', fallback:22}
  ];
  function renderCounts(counts, live){
    var totalEl = document.getElementById('dlTotal');
    var wrap = document.getElementById('dlApps');
    var note = document.getElementById('dlNote');
    if(!totalEl || !wrap) return;
    var total = 0;
    wrap.innerHTML = '';
    APPS.forEach(function(app){
      var n = counts[app.key] || 0;
      total += n;
      var chip = document.createElement('span');
      chip.className = 'dl-app';
      var img = document.createElement('img');
      img.src = app.icon; img.alt = ''; img.width = 26; img.height = 26; img.loading = 'lazy';
      chip.appendChild(img);
      chip.appendChild(document.createTextNode(app.name + ' '));
      var b = document.createElement('b');
      b.textContent = n.toLocaleString();
      chip.appendChild(b);
      wrap.appendChild(chip);
    });
    totalEl.textContent = total.toLocaleString();
    if(note) note.textContent = live
      ? 'Live count from GitHub release downloads (all versions, APK files only).'
      : 'Count from GitHub release downloads (all versions, APK files only).';
  }
  var fallback = {};
  APPS.forEach(function(a){ fallback[a.key] = a.fallback; });
  renderCounts(fallback, false);
  function appKey(tag){
    tag = (tag || '').toLowerCase();
    if(tag.indexOf('hub') === 0) return 'hub';
    if(tag.indexOf('hatch') === 0) return 'hatch';
    if(tag.indexOf('pack') === 0) return 'pack';
    if(tag.indexOf('ktask') === 0) return 'ktask';
    if(tag.indexOf('gx') === 0) return 'gx';
    if(tag.indexOf('dupe') === 0) return 'dupe';
    if(tag.indexOf('wake') === 0) return 'wake';
    return null;
  }
  try{
    var cached = JSON.parse(localStorage.getItem('cjd-dl-counts') || 'null');
    if(cached && cached.at && (Date.now() - cached.at) < 3600000 && cached.counts){
      renderCounts(cached.counts, true);
    } else {
      fetch('https://api.github.com/repos/ceejvfx/ceejvfx-apps/releases?per_page=100')
        .then(function(r){ if(!r.ok) throw new Error('github'); return r.json(); })
        .then(function(releases){
          var counts = {};
          releases.forEach(function(rel){
            var k = appKey(rel.tag_name);
            if(!k) return;
            (rel.assets || []).forEach(function(asset){
              if(/\.apk$/i.test(asset.name)) counts[k] = (counts[k] || 0) + (asset.download_count || 0);
            });
          });
          if(Object.keys(counts).length){
            renderCounts(counts, true);
            try{ localStorage.setItem('cjd-dl-counts', JSON.stringify({at:Date.now(), counts:counts})); }catch(e){}
          }
        })
        .catch(function(){ /* keep fallback snapshot */ });
    }
  }catch(e){}
})();
