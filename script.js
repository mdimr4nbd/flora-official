(function () {
  const CONFIG = {
    whatsappNumber: '',
    videoFile: 'assets/video/official.mp4',
    tracks: [
      { name: 'First Song Name', src: 'assets/music/song1.mp3', dur: 165 },
      { name: 'Midnight Synth', src: 'assets/music/song2.mp3', dur: 192 },
      { name: 'Violet Horizon', src: 'assets/music/song3.mp3', dur: 148 }
    ],
    services: {
      messenger: {
        color: '#0084FF',
        title: 'Messenger Direct',
        sub: 'Facebook Messenger · Fast Chat',
        tag: 'Online',
        desc: 'Reach out directly on Messenger for quick inquiries, order updates, and custom project discussions.',
        btn: 'Chat on Messenger',
        url: 'https://m.me/',
        icon: '<svg viewBox="0 0 24 24" fill="#0084FF"><path d="M12 2C6.36 2 2 6.13 2 11.7c0 2.91 1.19 5.44 3.14 7.17.16.13.26.35.27.57l.05 1.78c.04.57.61.94 1.13.71l1.98-.87c.17-.08.36-.1.55-.06.91.25 1.87.38 2.88.38 5.64 0 10-4.13 10-9.7C22 6.13 17.64 2 12 2zm5.89 7.46l-2.88 4.57c-.46.73-1.44.91-2.13.39l-2.29-1.72a.6.6 0 0 0-.72 0l-3.09 2.35c-.41.31-.95-.18-.67-.62l2.88-4.57c.46-.73 1.44-.91 2.13-.39l2.29 1.72c.21.16.51.16.72 0l3.09-2.35c.41-.31.95.18.67.62z"/></svg>'
      },
      whatsapp: {
        color: '#25D366',
        title: 'WhatsApp Direct',
        sub: 'Instant Support · 24/7 Active',
        tag: 'Fast Reply',
        desc: 'Message directly on WhatsApp for instant top-up orders, website quotes, and priority live support.',
        btn: 'Message on WhatsApp',
        url: 'https://wa.me/',
        icon: '<svg viewBox="0 0 24 24" fill="#25D366"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 14.01c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.17-4.94-4.36-.14-.19-1.18-1.57-1.18-3 0-1.43.75-2.13 1.01-2.42.27-.29.58-.36.78-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.83 2.02.9 2.17.07.15.12.32.02.51-.1.19-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.61.17.29.76 1.25 1.63 2.02 1.12 1 2.06 1.31 2.36 1.46.29.15.46.12.63-.07.17-.19.73-.85.92-1.14.19-.29.39-.24.66-.15.27.1 1.7.8 1.99.95.29.15.49.22.56.34.07.12.07.7-.17 1.38z"/></svg>'
      },
      telegram: {
        color: '#229ED9',
        title: 'Telegram Channel & DM',
        sub: 'Official Updates · Direct Chat',
        tag: 'Active',
        desc: 'Join our Telegram community for exclusive releases, announcements, and direct private messaging.',
        btn: 'Open Telegram',
        url: 'https://t.me/',
        icon: '<svg viewBox="0 0 24 24" fill="#229ED9"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 0 0-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z"/></svg>'
      }
    },
    themes: [
      { id: 'default', name: 'Royal Purple', sub: 'Default Theme', dot: '#8e64dc' },
      { id: 't-dark', name: 'Obsidian Dark', sub: 'Stealth Monochrome', dot: '#27272a' },
      { id: 't-green', name: 'Emerald Mint', sub: 'Matrix Glow', dot: '#10b981' },
      { id: 't-cyan', name: 'Cyber Cyan', sub: 'Ocean Neon', dot: '#06b6d4' },
      { id: 't-pink', name: 'Neon Pink', sub: 'Vibrant Magenta', dot: '#ec4899' },
      { id: 't-rose', name: 'Crimson Rose', sub: 'Deep Ruby Glow', dot: '#f43f5e' },
      { id: 't-gold', name: 'Sunset Gold', sub: 'Royal Amber', dot: '#f59e0b' },
      { id: 't-violet', name: 'Electric Indigo', sub: 'Cyber Violet', dot: '#6366f1' }
    ]
  };

  const $ = (s) => document.querySelector(s);
  const $$ = (s) => document.querySelectorAll(s);
  const formatTime = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  const escapeHtml = (t) => { const d = document.createElement('div'); d.textContent = t; return d.innerHTML; };

  const bindInstantTap = (el, fn) => {
    if (!el) return;
    el.addEventListener('click', (e) => {
      e.preventDefault();
      fn(e);
    });
  };

  const bindSlider = (el, fn) => {
    if (!el) return;
    let drag = false;
    const apply = (x) => {
      const r = el.getBoundingClientRect();
      if (r.width) fn(Math.max(0, Math.min(1, (x - r.left) / r.width)));
    };
    el.addEventListener('pointerdown', (e) => {
      drag = true;
      el.classList.add('dragging');
      el.setPointerCapture?.(e.pointerId);
      apply(e.clientX);
    });
    el.addEventListener('pointermove', (e) => { if (drag) apply(e.clientX); });
    const end = (e) => {
      if (!drag) return;
      drag = false;
      el.classList.remove('dragging');
      try { el.releasePointerCapture?.(e.pointerId); } catch (err) {}
    };
    el.addEventListener('pointerup', end);
    el.addEventListener('pointercancel', end);
  };

  const getMuteIcon = (m) => m
    ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>'
    : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>';

    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  window.addEventListener('load', () => {
    setTimeout(() => window.scrollTo(0, 0), 0);
  });

  const revealItems = $$('.p-hero, .player-card, .p-pills-3, .topup-box, .sec-cap, .wa-widget, .ch-row, .video, .code, .gear-head, .gear-card, footer');
  revealItems.forEach((el) => el.classList.add('rv'));

  const revealInWave = (items) => {
    items.forEach((item, i) => {
      if (item.classList.contains('in')) return;
      item.style.setProperty('--d', `${i * 95}ms`);
      item.classList.add('in');
    });
  };

  const checkInitial = () => {
    const vh = innerHeight || 800;
    const now = [];
    revealItems.forEach((el) => {
      if (!el.classList.contains('in') && el.getBoundingClientRect().top < vh + 60) now.push(el);
    });
    revealInWave(now);
  };
  requestAnimationFrame(() => requestAnimationFrame(checkInitial));

  if ('IntersectionObserver' in window) {
    let q = [];
    let t = null;
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting && !e.target.classList.contains('in')) {
          q.push(e.target);
          obs.unobserve(e.target);
        }
      });
      if (q.length > 0 && !t) {
        t = requestAnimationFrame(() => {
          revealInWave(q);
          q = [];
          t = null;
        });
      }
    }, { threshold: 0.05, rootMargin: '0px 0px -20px 0px' });
    revealItems.forEach((el) => obs.observe(el));
  } else {
    addEventListener('scroll', checkInitial, { passive: true });
  }
  setTimeout(() => revealItems.forEach((el) => el.classList.add('in')), 420);

  const sheet = $('#sheet');
  const panel = $('#panel');
  let prevFocus = null;

  const openModal = (html, center, cls) => {
    prevFocus = document.activeElement;
    sheet.classList.toggle('center', !!center);
    sheet.classList.toggle('vid-modal', cls === 'vid-modal');
    panel.innerHTML = html;
    sheet.hidden = false;
    document.documentElement.classList.add('sheet-open');
    panel.querySelector('a, button')?.focus();
  };

  const closeModal = () => {
    try { panel.querySelector('video')?.pause(); } catch (e) {}
    if (window._vmRaf) { cancelAnimationFrame(window._vmRaf); window._vmRaf = 0; }
    sheet.hidden = true;
    sheet.classList.remove('center', 'vid-modal');
    document.documentElement.classList.remove('sheet-open');
    prevFocus?.focus?.();
  };

  sheet.addEventListener('click', (e) => {
    if (e.target.hasAttribute('data-close') || e.target.closest('[data-x]')) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !sheet.hidden) closeModal();
  });

  let curTheme = 'default';
  try { curTheme = localStorage.getItem('flora_theme') || 'default'; } catch (e) {}
  const setTheme = (id) => {
    CONFIG.themes.forEach((t) => { if (t.id !== 'default') document.documentElement.classList.remove(t.id); });
    if (id !== 'default') document.documentElement.classList.add(id);
    curTheme = id;
    try { localStorage.setItem('flora_theme', id); } catch (e) {}
  };
  setTheme(curTheme);

  $('#themeBtn')?.addEventListener('click', () => {
    const grid = CONFIG.themes.map((t) => `<button type="button" class="theme-opt${curTheme === t.id ? ' active' : ''}" data-set-theme="${t.id}"><span class="theme-dot" style="background:${t.dot}"></span><div><b>${escapeHtml(t.name)}</b><small>${escapeHtml(t.sub)}</small></div></button>`).join('');
    openModal(`<div class="theme-head"><h2 style="margin:0;font-size:24px">Select Theme</h2><button type="button" class="theme-close" data-x aria-label="Close">✕</button></div><div class="theme-grid">${grid}</div>`, true);
    panel.querySelectorAll('[data-set-theme]').forEach((btn) => btn.addEventListener('click', () => {
      setTheme(btn.dataset.setTheme);
      panel.querySelectorAll('.theme-opt').forEach((b) => b.classList.toggle('active', b === btn));
    }));
  });

  const srvCard = $('#serviceCard');
  $$('.p-pill[data-service]').forEach((pill) => pill.addEventListener('click', () => {
    const data = CONFIG.services[pill.dataset.service];
    if (!data || !srvCard) return;
    $$('.p-pill').forEach((p) => p.classList.toggle('active', p === pill));
    const pr = pill.getBoundingClientRect();
    const cr = srvCard.getBoundingClientRect();
    srvCard.style.setProperty('--ox', `${pr.left + pr.width / 2 - cr.left}px`);
    srvCard.style.setProperty('--tx', `${pr.left + pr.width / 2 - (cr.left + cr.width / 2)}px`);
    srvCard.style.setProperty('--ty', `${pr.top + pr.height / 2 - cr.top}px`);
    srvCard.style.setProperty('--c', data.color);
    $('#srvIcon').innerHTML = data.icon;
    $('#srvTitle').textContent = data.title;
    $('#srvSub').textContent = data.sub;
    $('#srvTag').textContent = data.tag;
    $('#srvDesc').textContent = data.desc;
    $('#srvBtnText').textContent = data.btn;
    $('#srvCta').href = data.url;
    srvCard.classList.remove('pop-out');
    void srvCard.offsetWidth;
    srvCard.classList.add('pop-out');
  }));

  $('#waQuickForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const inp = $('#waQuickMsg');
    const msg = (inp?.value || '').trim() || 'Assalamu Alaikum FLORA OFFICIAL!';
    window.open(`https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
    if (inp) inp.value = '';
  });

  // MUSIC PLAYER (Mobile Gesture Compatible + 3-Track Auto-Next)
  const audio = new Audio();
  audio.preload = 'metadata';

  const speeds = [1, 1.25, 1.5, 2];
  let trackIndex = 0;
  let isPlaying = false;
  let isMuted = false;
  let volume = 0.78;
  let isLooping = false;
  let speedIndex = 0;

  audio.volume = volume;

  const pFill = $('#pFill');
  const pPlay = $('#pPlay');
  const pPlayIc = $('#pPlayIc');
  const pTitle = $('#pTitle');
  const pTime = $('#pTime');
  const pVolFill = $('#pVolFill');
  const pSpeed = $('#pSpeed');
  const pLoop = $('#pLoop');
  const pMute = $('#pMute');

  const updatePlayerUI = () => {
    const tr = CONFIG.tracks[trackIndex];
    const cur = audio.currentTime || 0;
    const dur = (audio.duration && !isNaN(audio.duration)) ? audio.duration : tr.dur;
    if (pTitle) pTitle.textContent = tr.name;
    if (pTime) pTime.textContent = `${formatTime(cur)} / ${formatTime(dur)}`;
    if (pFill) pFill.style.width = `${Math.min(100, Math.max(0, (cur / dur) * 100))}%`;
    pPlay?.classList.toggle('is-playing', isPlaying);
    if (pPlayIc) {
      pPlayIc.innerHTML = isPlaying
        ? '<path d="M6 5h4v14H6zm8 0h4v14h-4z"/>'
        : '<path d="M8 5v14l11-7z"/>';
    }
    if (pVolFill) pVolFill.style.width = `${isMuted ? 0 : volume * 100}%`;
    if (pSpeed) pSpeed.textContent = `${speeds[speedIndex]}x`;
    pLoop?.classList.toggle('off', !isLooping);
  };

  const playCurrentTrack = () => {
    const tr = CONFIG.tracks[trackIndex];
    if (!audio.src || !audio.src.endsWith(tr.src)) {
      audio.src = tr.src;
    }
    audio.playbackRate = speeds[speedIndex];
    audio.muted = isMuted;
    audio.volume = volume;

    const p = audio.play();
    if (p !== undefined) {
      p.then(() => {
        isPlaying = true;
        updatePlayerUI();
      }).catch(() => {
        isPlaying = false;
        updatePlayerUI();
      });
    } else {
      isPlaying = true;
      updatePlayerUI();
    }
  };

  audio.addEventListener('timeupdate', updatePlayerUI);
  audio.addEventListener('loadedmetadata', () => {
    if (audio.duration && !isNaN(audio.duration)) {
      CONFIG.tracks[trackIndex].dur = audio.duration;
      updatePlayerUI();
    }
  });

  audio.addEventListener('ended', () => {
    if (isLooping) {
      audio.currentTime = 0;
      audio.play().catch(() => {});
    } else {
      trackIndex = (trackIndex + 1) % CONFIG.tracks.length;
      playCurrentTrack();
    }
  });

  audio.src = CONFIG.tracks[0].src;
  updatePlayerUI();

  bindInstantTap(pPlay, () => {
    if (!isPlaying) {
      playCurrentTrack();
    } else {
      isPlaying = false;
      audio.pause();
      updatePlayerUI();
    }
  });

  bindInstantTap($('#pBack5'), () => {
    audio.currentTime = Math.max(0, (audio.currentTime || 0) - 5);
    updatePlayerUI();
  });

  bindInstantTap($('#pFwd5'), () => {
    const dur = (audio.duration && !isNaN(audio.duration)) ? audio.duration : CONFIG.tracks[trackIndex].dur;
    audio.currentTime = Math.min(dur, (audio.currentTime || 0) + 5);
    updatePlayerUI();
  });

  bindInstantTap(pSpeed, () => {
    speedIndex = (speedIndex + 1) % speeds.length;
    audio.playbackRate = speeds[speedIndex];
    updatePlayerUI();
  });

  bindInstantTap(pLoop, () => {
    isLooping = !isLooping;
    updatePlayerUI();
  });

  bindInstantTap(pMute, () => {
    isMuted = !isMuted;
    if (!isMuted && volume === 0) volume = 0.5;
    audio.muted = isMuted;
    audio.volume = volume;
    if (pMute) pMute.innerHTML = getMuteIcon(isMuted);
    updatePlayerUI();
  });

  bindSlider($('#pTrack'), (r) => {
    const dur = (audio.duration && !isNaN(audio.duration)) ? audio.duration : CONFIG.tracks[trackIndex].dur;
    if (dur > 0) {
      audio.currentTime = r * dur;
      updatePlayerUI();
    }
  });

  bindSlider($('#pVolTrack'), (r) => {
    volume = r;
    isMuted = volume <= 0.01;
    audio.volume = volume;
    audio.muted = isMuted;
    if (pMute) pMute.innerHTML = getMuteIcon(isMuted);
    updatePlayerUI();
  });

  updatePlayerUI();

  $('.video')?.addEventListener('click', (e) => {
    e.preventDefault();
    openModal(`<div class="vm-head"><div class="vm-av"><svg viewBox="0 0 36 36" fill="none"><circle cx="18" cy="18" r="14" stroke="#824fe0" stroke-opacity=".35" stroke-width="1"/><circle cx="18" cy="18" r="13.5" stroke="#bfabe3" stroke-opacity=".55" stroke-width="1.3" stroke-dasharray="1.2 3.2" stroke-linecap="round"/></svg></div><div class="vm-meta"><div class="vm-title-row"><b>FLORA OFFICIAL</b></div><span class="vm-sub">OFFICIAL VIDEO</span></div><button type="button" class="vm-close" data-x aria-label="Close">✕</button></div><div class="vm-stage" id="vmStage"><video id="vmVideo" src="${CONFIG.videoFile}" playsinline preload="metadata" loop></video><div class="vm-poster" id="vmPoster"><div class="vm-poster-glow"></div><div class="vm-poster-badge">-FLORA-<br>SHOWCASE</div><span class="vm-poster-sub">TAP PLAY TO WATCH</span></div></div><div class="vm-prog-area"><div class="vm-prog-bar" id="vmProgBar" role="slider" tabindex="0"><div class="vm-prog-fill" id="vmProgFill"></div></div><div class="vm-times"><span id="vmCurTime">0:00</span><span id="vmDurTime">0:13</span></div></div><div class="vm-ctrl-box"><div class="player-row"><div class="p-side-left"><div class="p-vol-box"><button class="p-btn vol" type="button" id="vmMute">${getMuteIcon(false)}</button><div class="p-vol-track" id="vmVolTrack" role="slider" tabindex="0"><div class="p-vol-fill" id="vmVolFill" style="width:100%"></div></div></div><button class="p-btn" type="button" id="vmBack5"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><text x="12" y="15.2" text-anchor="middle" fill="currentColor" stroke="none" font-size="7.5" font-weight="700" font-family="Exo 2,sans-serif">5</text></svg></button></div><button class="p-btn play" type="button" id="vmPlay"><svg id="vmPlayIc" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></button><div class="p-side-right"><button class="p-btn" type="button" id="vmFwd5"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><text x="12" y="15.2" text-anchor="middle" fill="currentColor" stroke="none" font-size="7.5" font-weight="700" font-family="Exo 2,sans-serif">5</text></svg></button><button class="p-speed" type="button" id="vmSpeed">1x</button><button class="p-loop" type="button" id="vmLoop"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg></button></div></div></div>`, true, 'vid-modal');

    const videoEl = $('#vmVideo');
    const posterEl = $('#vmPoster');
    const playBtn = $('#vmPlay');
    const playIcon = $('#vmPlayIc');
    const progFill = $('#vmProgFill');
    const curTimeEl = $('#vmCurTime');
    const durTimeEl = $('#vmDurTime');
    const muteBtn = $('#vmMute');
    const volFill = $('#vmVolFill');
    const speedBtn = $('#vmSpeed');
    const loopBtn = $('#vmLoop');

    let vPlaying = false;
    let vSimSec = 0;
    let vSimDur = 13;
    let vMuted = false;
    let vVol = 1;
    let vLoop = true;
    let vSpeedIdx = 0;
    let hasRealVid = false;

    videoEl.addEventListener('loadedmetadata', () => {
      if (videoEl.duration && !isNaN(videoEl.duration)) {
        hasRealVid = true;
        vSimDur = videoEl.duration;
        syncVideoUI();
      }
    });
    videoEl.addEventListener('error', () => { hasRealVid = false; });

    const syncVideoUI = () => {
      const cur = hasRealVid ? videoEl.currentTime : vSimSec;
      const dur = hasRealVid ? (videoEl.duration || vSimDur) : vSimDur;
      curTimeEl.textContent = formatTime(cur);
      durTimeEl.textContent = formatTime(dur);
      progFill.style.width = `${Math.min(100, Math.max(0, (cur / dur) * 100))}%`;
      playBtn.classList.toggle('is-playing', vPlaying);
      playIcon.innerHTML = vPlaying ? '<path d="M6 5h4v14H6zm8 0h4v14h-4z"/>' : '<path d="M8 5v14l11-7z"/>';
      if (hasRealVid && vPlaying) posterEl.style.opacity = '0';
      volFill.style.width = `${vMuted ? 0 : vVol * 100}%`;
      muteBtn.innerHTML = getMuteIcon(vMuted);
      speedBtn.textContent = `${speeds[vSpeedIdx]}x`;
      loopBtn.classList.toggle('off', !vLoop);
    };

    const startVideoLoop = () => {
      cancelAnimationFrame(window._vmRaf);
      if (!vPlaying) return;
      let lastTs = 0;
      const step = (ts) => {
        if (!vPlaying) return;
        if (!lastTs) lastTs = ts;
        const dt = Math.min((ts - lastTs) / 1000, 0.05);
        lastTs = ts;
        if (!hasRealVid) {
          vSimSec += dt * speeds[vSpeedIdx];
          if (vSimSec >= vSimDur) {
            if (vLoop) vSimSec = 0;
            else { vSimSec = vSimDur; vPlaying = false; syncVideoUI(); return; }
          }
        }
        syncVideoUI();
        window._vmRaf = requestAnimationFrame(step);
      };
      window._vmRaf = requestAnimationFrame(step);
    };

    const toggleVideo = () => {
      vPlaying = !vPlaying;
      if (hasRealVid) {
        if (vPlaying) videoEl.play().catch(() => {});
        else videoEl.pause();
      }
      if (vPlaying) startVideoLoop();
      else cancelAnimationFrame(window._vmRaf);
      syncVideoUI();
    };

    bindInstantTap(playBtn, toggleVideo);
    $('#vmStage').addEventListener('click', toggleVideo);
    bindInstantTap($('#vmBack5'), () => {
      if (hasRealVid) videoEl.currentTime = Math.max(0, videoEl.currentTime - 5);
      else vSimSec = Math.max(0, vSimSec - 5);
      syncVideoUI();
    });
    bindInstantTap($('#vmFwd5'), () => {
      const dur = videoEl.duration || vSimDur;
      if (hasRealVid) videoEl.currentTime = Math.min(dur, videoEl.currentTime + 5);
      else vSimSec = Math.min(vSimDur, vSimSec + 5);
      syncVideoUI();
    });
    bindInstantTap(speedBtn, () => {
      vSpeedIdx = (vSpeedIdx + 1) % speeds.length;
      if (hasRealVid) videoEl.playbackRate = speeds[vSpeedIdx];
      syncVideoUI();
    });
    bindInstantTap(loopBtn, () => {
      vLoop = !vLoop;
      if (hasRealVid) videoEl.loop = vLoop;
      syncVideoUI();
    });
    bindInstantTap(muteBtn, () => {
      vMuted = !vMuted;
      if (!vMuted && vVol === 0) vVol = 0.7;
      if (hasRealVid) { videoEl.muted = vMuted; videoEl.volume = vVol; }
      syncVideoUI();
    });
    bindSlider($('#vmProgBar'), (r) => {
      if (hasRealVid && videoEl.duration) videoEl.currentTime = r * videoEl.duration;
      else vSimSec = r * vSimDur;
      syncVideoUI();
    });
    bindSlider($('#vmVolTrack'), (r) => {
      vVol = r;
      vMuted = vVol <= 0.01;
      if (hasRealVid) { videoEl.volume = vVol; videoEl.muted = vMuted; }
      syncVideoUI();
    });
    syncVideoUI();
  });

  const canvas = $('#fx');
  const ctx = canvas?.getContext?.('2d', { alpha: true, desynchronized: true }) || canvas?.getContext?.('2d');
  if (!ctx) return;

  let width, height, rafId = 0, lastTime = 0;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const particles = [];
  const TOTAL_PARTICLES = 8;
  const FALL_SPEED = 85;

  const resizeCanvas = () => {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resizeCanvas();
  addEventListener('resize', resizeCanvas, { passive: true });

  const resetParticle = (p, idx, init) => {
    const pad = Math.max(48, width * 0.16);
    const usable = Math.max(20, width - pad * 2);
    const minGap = Math.max(46, usable / (TOTAL_PARTICLES + 1));
    let x, tries = 0;
    do {
      x = pad + Math.random() * usable;
      tries++;
    } while (tries < 50 && particles.some((o) => o !== p && Math.abs(o.x - x) < minGap));
    p.x = x;
    p.len = 20 + Math.random() * 22;
    if (init) {
      const slot = (height + 180) / TOTAL_PARTICLES;
      p.y = -p.len - (idx * slot) - (Math.random() * slot * 0.5);
    } else {
      let top = 0;
      for (let k = 0; k < particles.length; k++) if (particles[k] !== p && particles[k].y < top) top = particles[k].y;
      p.y = Math.min(-p.len - 20, top - (70 + Math.random() * 90));
    }
    p.r = 1.6 + Math.random() * 0.9;
    p.vanish = Math.random() < 0.45;
    p.vanishY = height * (0.62 + Math.random() * 0.28);
    p.tint = Math.random() < 0.5 ? '226,218,242' : '195,176,229';
  };

  for (let i = 0; i < TOTAL_PARTICLES; i++) {
    const q = { x: -999, y: 0 };
    particles.push(q);
    resetParticle(q, i, true);
  }

  const animateParticles = (now) => {
    if (!lastTime) lastTime = now;
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;
    ctx.clearRect(0, 0, width, height);
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.y += FALL_SPEED * dt;
      let alpha = 0.85;
      if (p.vanish) {
        if (p.y >= p.vanishY) { resetParticle(p, i, false); continue; }
        if (p.y > p.vanishY - 110) alpha = 0.85 * (1 - (p.y - (p.vanishY - 110)) / 110);
      }
      if (p.y - p.len > height + 10) resetParticle(p, i, false);
      const grad = ctx.createLinearGradient(0, p.y - p.len, 0, p.y);
      grad.addColorStop(0, `rgba(${p.tint}, 0)`);
      grad.addColorStop(1, `rgba(${p.tint}, ${alpha * 0.55})`);
      ctx.fillStyle = grad;
      ctx.fillRect(p.x - 0.65, p.y - p.len, 1.3, p.len);
      ctx.fillStyle = `rgba(${p.tint}, ${alpha})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, 6.283);
      ctx.fill();
    }
    rafId = requestAnimationFrame(animateParticles);
  };

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { cancelAnimationFrame(rafId); rafId = 0; }
    else if (!rafId) { lastTime = 0; rafId = requestAnimationFrame(animateParticles); }
  });

  rafId = requestAnimationFrame(animateParticles);
})();
