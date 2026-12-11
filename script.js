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
    var n = document.getElementById('mf-name').value;
    var em = document.getElementById('mf-email').value;
    var msg = document.getElementById('mf-msg').value;
    var body = encodeURIComponent(msg + '\n\n— ' + n + ' (' + em + ')');
    window.location.href = 'mailto:carljustinedagohoy@gmail.com?subject=' + encodeURIComponent('Portfolio inquiry from ' + n) + '&body=' + body;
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
