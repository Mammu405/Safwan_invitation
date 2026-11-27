/* =========================================================
   EDIT THESE VALUES — everything else works automatically
   ========================================================= */
const CONFIG = {
  // Countdown target (Nikah day, after Asr). Format: YYYY-MM-DDTHH:MM:SS+05:30 (India time)
  nikahDate: '2026-12-19T16:00:00+05:30',

  // Google Maps links — paste them here when ready (leave '' to hide the button)
  mapNikah: 'https://maps.app.goo.gl/zscG6Wh7SR34Yj1U6?g_st=iw',   // Madakkara Juma Masjid
  mapGroom: 'https://maps.google.com/?q=11.973707,75.282784',   // Groom's house

  // Optional Google Sheets endpoint for saving RSVP responses.
  rsvpEndpoint: 'https://script.google.com/macros/s/AKfycbxmjhTcYh11JTPPTY3ztGv8YVjR_xn4Rtj0bNP9rB6um5Sczfq478s8Du5bivz6SwuS/exec',
};

/* ---------- music (starts when the envelope is tapped; mute button bottom-right) ---------- */
const Music = (function () {
  const audio = document.getElementById('music');
  const btn = document.getElementById('musicBtn');
  const TARGET = 0.55;                          // comfortable background volume
  let wantPlay = false, userMuted = false, fadeT = null, started = false;

  function fade(to, ms, done) {
    clearInterval(fadeT);
    const from = audio.volume, t0 = performance.now();
    fadeT = setInterval(() => {
      const k = Math.min(1, (performance.now() - t0) / ms);
      try { audio.volume = from + (to - from) * k; } catch (e) {}
      if (k >= 1) { clearInterval(fadeT); if (done) done(); }
    }, 50);
  }
  function setUi(muted) {
    btn.classList.toggle('is-muted', muted);
    btn.setAttribute('aria-pressed', String(muted));
    btn.setAttribute('aria-label', muted ? 'Unmute music' : 'Mute music');
  }
  function play() {
    wantPlay = true;
    try { audio.volume = 0; } catch (e) {}
    const p = audio.play();
    if (p && p.then) {
      p.then(() => { if (wantPlay && !userMuted) fade(TARGET, 2200); })
        .catch(() => { setUi(true); userMuted = true; });
    } else {
      fade(TARGET, 2200);
    }
  }
  function pause() {
    wantPlay = false;
    fade(0, 350, () => audio.pause());
  }
  // called once, from the envelope tap (a user gesture, so browsers allow sound)
  function start() {
    if (started) return; started = true;
    btn.hidden = false; setUi(false);
    audio.addEventListener('canplay', () => {
      btn.classList.add('attn'); setTimeout(() => btn.classList.remove('attn'), 5200);
    }, { once: true });
    play();
  }
  btn.addEventListener('click', () => {
    if (audio.paused || userMuted) { userMuted = false; setUi(false); play(); }
    else { userMuted = true; setUi(true); pause(); }
  });
  // pause when the tab/app is hidden, resume when it comes back (unless the guest muted it)
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { if (!audio.paused) audio.pause(); }
    else if (wantPlay && !userMuted && started) play();
  });
  return { start };
})();

/* ---------- intro / envelope ---------- */
(function () {
  const intro = document.getElementById('intro');
  const video = document.getElementById('introVideo');
  const label = intro.querySelector('.intro__label');
  let opened = false, videoUnavailable = false, fallbackStarted = false, complete = false;
  let loadTimer = null, safetyTimer = null;

  function finish() {
    if (complete) return;
    complete = true;
    intro.classList.add('is-gone');
    document.body.classList.remove('is-locked');
    window.scrollTo(0, 0);
    revealCheck();
    setTimeout(() => intro.remove(), 1800);
  }

  function openFallback() {
    if (complete || fallbackStarted) return;
    fallbackStarted = true;
    clearTimeout(loadTimer);
    clearTimeout(safetyTimer);
    video.pause();
    label.textContent = 'Opening invitation...';
    intro.classList.remove('has-video', 'is-loading', 'is-playing');
    intro.classList.add('is-opening');
    setTimeout(finish, 900);
  }

  function finishVideo() {
    if (complete || fallbackStarted) return;
    clearTimeout(safetyTimer);
    finish();
  }

  function startVideo() {
    if (videoUnavailable || fallbackStarted || complete) {
      openFallback();
      return;
    }

    intro.classList.add('has-video', 'is-loading');
    label.textContent = 'Opening invitation...';
    video.addEventListener('timeupdate', () => {
      if (video.duration && video.currentTime >= video.duration - 0.9) finishVideo();
    });
    video.addEventListener('ended', finishVideo, { once: true });

    loadTimer = setTimeout(openFallback, 15000);
    let playback;
    try {
      playback = video.play();
    } catch (error) {
      openFallback();
      return;
    }

    const markPlaying = () => {
      if (fallbackStarted || complete) return;
      clearTimeout(loadTimer);
      intro.classList.remove('is-loading');
      intro.classList.add('is-playing');
      const duration = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 8;
      safetyTimer = setTimeout(finishVideo, (duration + 5) * 1000);
    };
    if (playback && playback.then) playback.then(markPlaying, openFallback);
    else markPlaying();
  }

  video.addEventListener('error', () => {
    videoUnavailable = true;
    video.remove();
    if (opened) openFallback();
  });

  function openInvite() {
    if (opened) return;
    opened = true;
    Music.start();
    if (videoUnavailable || !video.isConnected) openFallback();
    else startVideo();
  }
  intro.addEventListener('click', openInvite);
  intro.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') openInvite(); });

})();

/* ---------- reveal on scroll ---------- */
const io = 'IntersectionObserver' in window
  ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .15 })
  : null;
function revealCheck() {
  document.querySelectorAll('.reveal:not(.in), .draw:not(.in)').forEach(el => io ? io.observe(el) : el.classList.add('in'));
}
revealCheck();

/* ---------- countdown ---------- */
(function () {
  const target = new Date(CONFIG.nikahDate).getTime();
  const els = { d: 'cd-d', h: 'cd-h', m: 'cd-m', s: 'cd-s' };
  const pad = n => String(n).padStart(2, '0');
  function setVal(id, v) {
    const el = document.getElementById(id);
    if (el.textContent !== v) {
      el.textContent = v;
      el.classList.remove('tick'); void el.offsetWidth; el.classList.add('tick');
    }
  }
  function tick() {
    let diff = Math.max(0, target - Date.now());
    const d = Math.floor(diff / 864e5); diff -= d * 864e5;
    const h = Math.floor(diff / 36e5);  diff -= h * 36e5;
    const m = Math.floor(diff / 6e4);   diff -= m * 6e4;
    const s = Math.floor(diff / 1e3);
    setVal(els.d, pad(d)); setVal(els.h, pad(h)); setVal(els.m, pad(m)); setVal(els.s, pad(s));
  }
  tick(); setInterval(tick, 1000);
})();

/* ---------- map buttons ---------- */
document.querySelectorAll('[data-map]').forEach(a => {
  const url = a.dataset.map === 'nikah' ? CONFIG.mapNikah : CONFIG.mapGroom;
  if (url) { a.href = url; }
  else { a.textContent = 'Location link coming soon'; a.classList.add('is-off'); a.removeAttribute('href'); }
});

/* ---------- RSVP: Submit -> Google Sheet (if configured) + popup ---------- */
(function () {
  const $ = id => document.getElementById(id);
  const nameEl = $('rsvpName'), status = $('rsvpStatus'), btn = $('rsvpSend');
  const modal = $('rsvpModal');
  const ICON = {
    ok:   '<svg viewBox="0 0 24 24"><path class="tick-path" d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    err:  '<svg viewBox="0 0 24 24"><path d="M12 6v7M12 17.5v.5"/></svg>',
    info: '<svg viewBox="0 0 24 24"><path d="M12 11v6M12 7v.5"/></svg>'
  };
  let lastFocus = null;

  function showModal(kind, title, text) {
    modal.className = 'modal modal--' + kind;
    $('mIcon').innerHTML = ICON[kind];
    $('mTitle').textContent = title;
    $('mText').textContent = text;
    lastFocus = document.activeElement;
    modal.hidden = false; $('mOk').focus();
  }
  function closeModal() { modal.hidden = true; if (lastFocus) lastFocus.focus(); }
  $('mOk').addEventListener('click', closeModal);
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !modal.hidden) closeModal(); });

  nameEl.addEventListener('input', () => { nameEl.classList.remove('is-error'); status.textContent = ''; status.classList.remove('is-error'); });

  btn.addEventListener('click', async () => {
    const d = {
      name: nameEl.value.trim().slice(0, 80),
      attending: $('rsvpAttend').value,
      guests: Math.max(1, Math.min(20, parseInt($('rsvpGuests').value, 10) || 1)),
      message: $('rsvpMsg').value.trim().slice(0, 400),
      submittedAt: new Date().toISOString()
    };
    if (!d.name) {
      nameEl.classList.add('is-error'); nameEl.focus();
      status.textContent = 'Please enter your name.'; status.classList.add('is-error');
      return;
    }
    const coming = /^yes/i.test(d.attending);

    // Without a configured endpoint, show the requested confirmation without opening another app.
    if (!CONFIG.rsvpEndpoint) {
      showModal('ok', 'Submitted successfully',
        coming ? `Jazakallahu khairan, ${d.name}. Your response has been received — we look forward to seeing you!`
               : `Jazakallahu khairan, ${d.name}. Your response has been received. You will be missed — thank you for letting us know.`);
      $('rsvpMsg').value = ''; status.textContent = '';
      return;
    }

    // ---- send to the Google Sheet
    const label = btn.textContent; btn.disabled = true; btn.textContent = 'Submitting…';
    const ctrl = new AbortController(); const to = setTimeout(() => ctrl.abort(), 15000);
    try {
      await fetch(CONFIG.rsvpEndpoint, {
        method: 'POST', mode: 'no-cors', signal: ctrl.signal,
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },     // text/plain avoids a CORS pre-flight with Apps Script
        body: JSON.stringify(d)
      });
      clearTimeout(to);
      showModal('ok', 'Submitted successfully',
        coming ? `Jazakallahu khairan, ${d.name}. Your response has been received — we look forward to seeing you!`
               : `Jazakallahu khairan, ${d.name}. Your response has been received. You will be missed — thank you for letting us know.`);
      $('rsvpMsg').value = ''; status.textContent = '';
    } catch (err) {
      clearTimeout(to);
      showModal('err', 'Could not submit', 'Please check your internet connection and try again.');
    } finally {
      btn.disabled = false; btn.textContent = label;
    }
  });
})();

/* ---------- add to calendar (.ics) ---------- */
(function () {
  const a = document.getElementById('addCal'); if (!a) return;
  const esc = s => s.replace(/([,;])/g, '\\$1').replace(/\n/g, '\\n');
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
  const ev = (uid, d1, d2, title, desc, loc, url) => [
    'BEGIN:VEVENT', `UID:${uid}@safwan-shada`, `DTSTAMP:${stamp}`,
    `DTSTART;VALUE=DATE:${d1}`, `DTEND;VALUE=DATE:${d2}`,
    `SUMMARY:${esc(title)}`, `DESCRIPTION:${esc(desc)}`, `LOCATION:${esc(loc)}`, url ? `URL:${url}` : '', 'END:VEVENT'
  ].filter(Boolean).join('\r\n');
  const ics = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Safwan and Shada//Wedding//EN', 'CALSCALE:GREGORIAN',
    ev('nikah', '20261219', '20261220', 'Nikah — Safwan P & Shada Yaseen', 'After Asr. Followed by the procession to the bride\'s house.', 'Madakkara Juma Masjid', CONFIG.mapNikah),
    ev('reception', '20261220', '20261221', 'Wedding Reception — Safwan P & Shada Yaseen', 'At the groom\'s house.', "Groom's House", CONFIG.mapGroom),
    'END:VCALENDAR'
  ].join('\r\n');
  a.href = 'data:text/calendar;charset=utf-8,' + encodeURIComponent(ics);
})();

/* ---------- petals (hero + closing) & chandelier sparkles ---------- */
(function () {
  const rnd = (a, b) => a + Math.random() * (b - a);
  function petals(box, n) {
    const h = box.parentElement.offsetHeight + 60;
    for (let i = 0; i < n; i++) {
      const p = document.createElement('div'); p.className = 'petal';
      const st = p.style;
      st.setProperty('--l', rnd(2, 96).toFixed(1) + '%');
      st.setProperty('--s', rnd(18, 30).toFixed(0) + 'px');
      st.setProperty('--t', rnd(11, 19).toFixed(1) + 's');
      st.setProperty('--f', rnd(2.2, 4.2).toFixed(1) + 's');
      st.setProperty('--dl', (-rnd(0, 18)).toFixed(1) + 's');
      st.setProperty('--x', rnd(-70, 70).toFixed(0) + 'px');
      st.setProperty('--h', h + 'px');
      const im = document.createElement('i'); im.style.setProperty('--c', Math.floor(rnd(0, 4))); im.style.setProperty('--r', Math.floor(rnd(0, 2)));
      p.appendChild(im); box.appendChild(p);
    }
  }
  function sparkles(box) {
    // positions (% of the hero) around the chandelier crystals
    const pts = [[50,9],[43,17],[57,17],[38,23],[62,23],[47,27],[53,27],[41,29],[59,29],[50,31],[34,26],[66,26]];
    pts.forEach(([x, y]) => {
      const s = document.createElement('i'); s.className = 'sparkle';
      s.style.setProperty('--x', x + '%'); s.style.setProperty('--y', y + '%');
      s.style.setProperty('--s', rnd(6, 12).toFixed(0) + 'px');
      s.style.setProperty('--t', rnd(2.4, 4.6).toFixed(1) + 's');
      s.style.setProperty('--dl', rnd(0, 4).toFixed(1) + 's');
      box.appendChild(s);
    });
  }
  const hero = document.getElementById('top'), dua = document.getElementById('dua');
  const heroBox = document.createElement('div'); heroBox.className = 'petals'; hero.insertBefore(heroBox, hero.firstChild);
  petals(heroBox, 12); petals(dua.querySelector('.petals'), 14); sparkles(hero.querySelector('.sparkles'));

  // only animate petals while their section is on screen
  if ('IntersectionObserver' in window) {
    const vis = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('in-view', e.isIntersecting)), { threshold: 0.05 });
    vis.observe(hero); vis.observe(dua);
  } else { hero.classList.add('in-view'); dua.classList.add('in-view'); }
})();

/* ---------- scroll progress + floating RSVP pill ---------- */
(function () {
  const bar = document.getElementById('progressBar'), pill = document.getElementById('rsvpPill');
  const rsvp = document.getElementById('rsvp'), dua = document.getElementById('dua'), hero = document.getElementById('top');
  const mapLinks = document.querySelectorAll('[data-map]');
  let ticking = false;
  function update() {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (max > 0 ? Math.min(100, scrollY / max * 100) : 0) + '%';
    const r = rsvp.getBoundingClientRect(), d = dua.getBoundingClientRect(), h = hero.getBoundingClientRect();
    const pastHero = h.bottom < innerHeight * 0.4;
    const nearRsvp = r.top < innerHeight * 0.85 && r.bottom > 0;
    const atEnd = d.top < innerHeight * 0.85;
    const mapLinkOverlapsControls = Array.from(mapLinks).some(link => {
      const rect = link.getBoundingClientRect();
      return rect.bottom > innerHeight - 90 && rect.top < innerHeight;
    });
    document.body.classList.toggle('is-map-control-overlap', mapLinkOverlapsControls);
    pill.classList.toggle('show', pastHero && !nearRsvp && !atEnd && !document.body.classList.contains('is-locked'));
    ticking = false;
  }
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  addEventListener('resize', update); update();
})();

/* ---------- personalised link:  index.html?to=Ahmed%20and%20Family ---------- */
(function () {
  const to = (new URLSearchParams(location.search).get('to') || '').trim().slice(0, 60);
  if (!to) return;
  document.getElementById('guestName').textContent = to;      // textContent = safe, no HTML injection
  document.getElementById('guestLine').hidden = false;
  document.getElementById('rsvpName').value = to;
})();
