(function () {
  /* =========================================
     1. EASY CONFIGURATION (Edit Links, Songs & Themes Here)
     ========================================= */
  const CONFIG = {
    whatsappNumber: '', // আপনার হোয়াটসঅ্যাপ নম্বর দিন (যেমন: '8801700000000')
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
        icon: '<svg viewBox="0 0 24 24" fill="#0084FF"><path d="M12 2C6.36 2 2 6.13 2 11.7c0 2.91 1.19 5.44 3.14 7.17.16.13.26.35.27.57l.05 1.78c.04.57.61.94 1.13.71l1.98-.87c.17-.08.36-.1.55-.06.91.25 1.87.38 2.88.38 5.64 0 10-4.13 10-9.7C22 6.13 17.64 2 12 2zm5.89 7.46l-2.88 4.57c-.46.73-1.44.91-2.13.39l-2.29-1.72a.6.6 0 00-.72 0l-3.09 2.35c-.41.31-.95-.18-.67-.62l2.88-4.57c.46-.73 1.44-.91 2.13-.39l2.29 1.72c.21.16.51.16.72 0l3.09-2.35c.41-.31.95.18.67.62z"/></svg>'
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
        icon: '<svg viewBox="0 0 24 24" fill="#229ED9"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z"/></svg>'
      }
    },
    themes: [
      { id: 'default', name: 'Royal Purple', sub: 'Default Theme', dot: '#8e64dc' },
      { id: 't-dark', name: 'Obsidian Dark', sub: 'Stealth Monochrome', dot: '#27272a' },
      { id: 't-pink', name: 'Neon Pink', sub: 'Vibrant Magenta', dot: '#ec4899' },
      { id: 't-rose', name: 'Crimson Rose', sub: 'Deep Ruby Glow', dot: '#e11d48' },
      { id: 't-violet', name: 'Electric Indigo', sub: 'Cyber Violet', dot: '#6366f1' },
      { id: 't-green', name: 'Emerald Mint', sub: 'Matrix Glow', dot: '#10b981' }
    ]
  };

  /* =========================================
     2. HELPER UTILITIES
     ========================================= */
  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => document.querySelectorAll(selector);

  function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  }

  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  function bindInstantTap(element, callback) {
    if (!element) return;
    element.addEventListener('pointerdown', (e) => {
      if (e.button !== undefined && e.button !== 0) return;
      e.preventDefault();
      callback(e);
    });
    element.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        callback(e);
      }
    });
  }

  function bindSlider(trackElement, onSlide) {
    if (!trackElement) return;
    let isDragging = false;

    const updatePosition = (clientX) => {
      const rect = trackElement.getBoundingClientRect();
      if (rect.width > 0) {
        const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
        onSlide(ratio);
      }
    };

    trackElement.addEventListener('pointerdown', (e) => {
      isDragging = true;
      trackElement.classList.add('dragging');
      trackElement.setPointerCapture?.(e.pointerId);
      updatePosition(e.clientX);
    });

    trackElement.addEventListener('pointermove', (e) => {
      if (isDragging) updatePosition(e.clientX);
    });

    const stopDragging = (e) => {
      if (!isDragging) return;
      isDragging = false;
      trackElement.classList.remove('dragging');
      try { trackElement.releasePointerCapture?.(e.pointerId); } catch (err) {}
    };

    trackElement.addEventListener('pointerup', stopDragging);
    trackElement.addEventListener('pointercancel', stopDragging);
  }

  function getMuteIcon(isMuted) {
    if (isMuted) {
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>';
    }
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>';
  }

  /* =========================================
     3. SECTION-BY-SECTION FLOATING WAVE ANIMATION
     ========================================= */
  if ('scrollRestoration' in history) {
    history.scrollRestoration = 'auto';
  }

  // প্রতিটি মেইন সেকশন/কার্ড আলাদাভাবে একটার পর একটা ভেসে উঠবে
  const revealItems = $$('.p-hero, .player-card, .p-pills-3, .topup-box, .sec-cap, .wa-widget, .video, .code, .gear-head, .gear-card, footer');

  revealItems.forEach((item) => {
    item.classList.add('rv');
  });

  function revealInWave(itemsToReveal) {
    itemsToReveal.forEach((item, index) => {
      if (item.classList.contains('in')) return;
      // একটার পর একটা (৯৫ মিলিসেকেন্ড গ্যাপে) ঢেউয়ের মতো ভেসে উঠবে
      item.style.setProperty('--d', `${index * 95}ms`);
      item.classList.add('in');
    });
  }

  function checkInitialVisible() {
    const viewHeight = window.innerHeight || 800;
    const visibleNow = [];
    revealItems.forEach((item) => {
      if (!item.classList.contains('in') && item.getBoundingClientRect().top < viewHeight + 60) {
        visibleNow.push(item);
      }
    });
    revealInWave(visibleNow);
  }

  requestAnimationFrame(() => requestAnimationFrame(checkInitialVisible));

  if ('IntersectionObserver' in window) {
    let batchQueue = [];
    let batchTimer = null;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !entry.target.classList.contains('in')) {
          batchQueue.push(entry.target);
          observer.unobserve(entry.target);
        }
      });

      if (batchQueue.length > 0 && !batchTimer) {
        batchTimer = requestAnimationFrame(() => {
          revealInWave(batchQueue);
          batchQueue = [];
          batchTimer = null;
        });
      }
    }, { threshold: 0.05, rootMargin: '0px 0px -20px 0px' });

    revealItems.forEach((item) => observer.observe(item));
  } else {
    window.addEventListener('scroll', checkInitialVisible, { passive: true });
  }

  /* =========================================
     4. MODAL / POPUP SHEET SYSTEM
     ========================================= */
  const sheet = $('#sheet');
  const panel = $('#panel');
  let previousFocus = null;

  function openModal(htmlContent, isCentered = false, extraClass = '') {
    previousFocus = document.activeElement;
    sheet.classList.toggle('center', isCentered);
    sheet.classList.toggle('vid-modal', extraClass === 'vid-modal');
    panel.innerHTML = htmlContent;
    sheet.hidden = false;
    document.documentElement.classList.add('sheet-open');
    panel.querySelector('a, button')?.focus();
  }

  function closeModal() {
    try { panel.querySelector('video')?.pause(); } catch (e) {}
    if (window._vmRaf) {
      cancelAnimationFrame(window._vmRaf);
      window._vmRaf = 0;
    }
    sheet.hidden = true;
    sheet.classList.remove('center', 'vid-modal');
    document.documentElement.classList.remove('sheet-open');
    previousFocus?.focus?.();
  }

  sheet.addEventListener('click', (e) => {
    if (e.target.hasAttribute('data-close') || e.target.closest('[data-x]')) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !sheet.hidden) closeModal();
  });

  /* =========================================
     5. THEME SWITCHER
     ========================================= */
  let currentTheme = 'default';
  try { currentTheme = localStorage.getItem('flora_theme') || 'default'; } catch (e) {}

  function setTheme(themeId) {
    CONFIG.themes.forEach((t) => {
      if (t.id !== 'default') document.documentElement.classList.remove(t.id);
    });
    if (themeId !== 'default') document.documentElement.classList.add(themeId);
    currentTheme = themeId;
    try { localStorage.setItem('flora_theme', themeId); } catch (e) {}
  }

  setTheme(currentTheme);

  $('#themeBtn')?.addEventListener('click', () => {
    const optionsHtml = CONFIG.themes.map((t) => `
      <button type="button" class="theme-opt ${currentTheme === t.id ? 'active' : ''}" data-set-theme="${t.id}">
        <span class="theme-dot" style="background:${t.dot}"></span>
        <div>
          <b>${escapeHtml(t.name)}</b>
          <small>${escapeHtml(t.sub)}</small>
        </div>
      </button>
    `).join('');

    openModal(`
      <div class="theme-head">
        <h2 style="margin:0;font-size:24px">Select Theme</h2>
        <button type="button" class="theme-close" data-x aria-label="Close">✕</button>
      </div>
      <div class="theme-grid">${optionsHtml}</div>
    `, true);

    panel.querySelectorAll('[data-set-theme]').forEach((btn) => {
      btn.addEventListener('click', () => {
        setTheme(btn.dataset.setTheme);
        panel.querySelectorAll('.theme-opt').forEach((b) => b.classList.toggle('active', b === btn));
      });
    });
  });

  /* =========================================
     6. QUICK CONTACT SERVICE SWITCHER
     ========================================= */
  const serviceCard = $('#serviceCard');

  $$('.p-pill[data-service]').forEach((pill) => {
    pill.addEventListener('click', () => {
      const data = CONFIG.services[pill.dataset.service];
      if (!data || !serviceCard) return;

      $$('.p-pill').forEach((p) => p.classList.toggle('active', p === pill));

      const pillRect = pill.getBoundingClientRect();
      const cardRect = serviceCard.getBoundingClientRect();

      serviceCard.style.setProperty('--ox', `${pillRect.left + pillRect.width / 2 - cardRect.left}px`);
      serviceCard.style.setProperty('--tx', `${pillRect.left + pillRect.width / 2 - (cardRect.left + cardRect.width / 2)}px`);
      serviceCard.style.setProperty('--ty', `${pillRect.top + pillRect.height / 2 - cardRect.top}px`);
      serviceCard.style.setProperty('--c', data.color);

      $('#srvIcon').innerHTML = data.icon;
      $('#srvTitle').textContent = data.title;
      $('#srvSub').textContent = data.sub;
      $('#srvTag').textContent = data.tag;
      $('#srvDesc').textContent = data.desc;
      $('#srvBtnText').textContent = data.btn;
      $('#srvCta').href = data.url;

      serviceCard.classList.remove('pop-out');
      void serviceCard.offsetWidth;
      serviceCard.classList.add('pop-out');
    });
  });

  /* =========================================
     7. WHATSAPP QUICK MESSAGE FORM
     ========================================= */
  $('#waQuickForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = $('#waQuickMsg');
    const message = (input?.value || '').trim() || 'Assalamu Alaikum FLORA OFFICIAL!';
    window.open(`https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
    if (input) input.value = '';
  });

  /* =========================================
     8. MUSIC PLAYER (3-TRACK PLAYLIST WITH AUTO-NEXT & RELIABLE FIRST PLAY)
     ========================================= */
  const audio = new Audio();
  audio.preload = 'auto';

  const speeds = [1, 1.25, 1.5, 2];
  let trackIndex = 0;
  let isPlaying = false;
  let isMuted = false;
  let volume = 0.78;
  let isLooping = false; // ডিফল্টভাবে ৩টি গান একটার পর একটা বাজবে; লুপ বাটনে চাপ দিলে এক গান রিপিট হবে
  let speedIndex = 0;
  let audioRaf = 0;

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

  function updatePlayerUI() {
    const track = CONFIG.tracks[trackIndex];
    const current = audio.currentTime || 0;
    const duration = (audio.duration && !isNaN(audio.duration)) ? audio.duration : track.dur;

    if (pTitle) pTitle.textContent = track.name;
    if (pTime) pTime.textContent = `${formatTime(current)} / ${formatTime(duration)}`;
    if (pFill) pFill.style.width = `${Math.min(100, Math.max(0, (current / duration) * 100))}%`;
    if (pPlay) pPlay.classList.toggle('is-playing', isPlaying);
    if (pPlayIc) {
      pPlayIc.innerHTML = isPlaying
        ? '<path d="M6 5h4v14H6zm8 0h4v14h-4z"/>'
        : '<path d="M8 5v14l11-7z"/>';
    }
    if (pVolFill) pVolFill.style.width = `${isMuted ? 0 : volume * 100}%`;
    if (pSpeed) pSpeed.textContent = `${speeds[speedIndex]}x`;
    if (pLoop) pLoop.classList.toggle('off', !isLooping);
  }

  function loadTrack(index, shouldAutoPlay = false) {
    trackIndex = (index + CONFIG.tracks.length) % CONFIG.tracks.length;
    audio.src = CONFIG.tracks[trackIndex].src;
    audio.load();
    audio.playbackRate = speeds[speedIndex];
    audio.muted = isMuted;
    audio.volume = volume;
    updatePlayerUI();

    if (shouldAutoPlay) {
      isPlaying = true;
      updatePlayerUI();
      startAudioLoop();
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // যদি ফাইল লোড হতে সামান্য সময় নেয়, canplay ইভেন্টে সাথে সাথে প্লে হবে
          audio.addEventListener('canplay', function onReady() {
            audio.removeEventListener('canplay', onReady);
            if (isPlaying) audio.play().catch(() => {});
          });
        });
      }
    }
  }

  audio.addEventListener('loadedmetadata', () => {
    if (audio.duration && !isNaN(audio.duration)) {
      CONFIG.tracks[trackIndex].dur = audio.duration;
      updatePlayerUI();
    }
  });

  audio.addEventListener('timeupdate', updatePlayerUI);

  // প্রথম গান শেষ হলে ২য় গান, ২য় শেষ হলে ৩য় গান, ৩য় শেষ হলে আবার ১ম গান বাজবে
  audio.addEventListener('ended', () => {
    if (isLooping) {
      audio.currentTime = 0;
      audio.play().catch(() => {});
    } else {
      loadTrack(trackIndex + 1, true);
    }
  });

  // প্রথম লোডে ১ম গানটি রেডি রাখা হচ্ছে (অটোপ্লে ছাড়া)
  loadTrack(0, false);

  function startAudioLoop() {
    cancelAnimationFrame(audioRaf);
    if (!isPlaying) return;

    const step = () => {
      if (!isPlaying) return;
      updatePlayerUI();
      audioRaf = requestAnimationFrame(step);
    };
    audioRaf = requestAnimationFrame(step);
  }

  // প্লে বাটনে প্রথমবার ক্লিক করলেই সরাসরি ১ম গান বাজা শুরু হবে
  bindInstantTap(pPlay, () => {
    if (!isPlaying) {
      if (!audio.src || audio.src === window.location.href) {
        loadTrack(trackIndex, true);
        return;
      }
      isPlaying = true;
      audio.playbackRate = speeds[speedIndex];
      audio.muted = isMuted;
      audio.volume = volume;
      updatePlayerUI();
      startAudioLoop();

      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          audio.load();
          audio.addEventListener('canplay', function onReady() {
            audio.removeEventListener('canplay', onReady);
            if (isPlaying) audio.play().catch(() => {});
          });
        });
      }
    } else {
      isPlaying = false;
      audio.pause();
      cancelAnimationFrame(audioRaf);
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

  bindSlider($('#pTrack'), (ratio) => {
    const dur = (audio.duration && !isNaN(audio.duration)) ? audio.duration : CONFIG.tracks[trackIndex].dur;
    if (dur > 0) {
      audio.currentTime = ratio * dur;
      updatePlayerUI();
    }
  });

  bindSlider($('#pVolTrack'), (ratio) => {
    volume = ratio;
    isMuted = volume <= 0.01;
    audio.volume = volume;
    audio.muted = isMuted;
    if (pMute) pMute.innerHTML = getMuteIcon(isMuted);
    updatePlayerUI();
  });

  updatePlayerUI();

  /* =========================================
     9. OFFICIAL VIDEO POPUP PLAYER
     ========================================= */
  $('.video')?.addEventListener('click', (e) => {
    e.preventDefault();
    openModal(`
      <div class="vm-head">
        <div class="vm-av">
          <svg viewBox="0 0 36 36" fill="none">
            <circle cx="18" cy="18" r="14" stroke="#824fe0" stroke-opacity=".35" stroke-width="1"/>
            <circle cx="18" cy="18" r="13.5" stroke="#bfabe3" stroke-opacity=".55" stroke-width="1.3" stroke-dasharray="1.2 3.2" stroke-linecap="round"/>
          </svg>
        </div>
        <div class="vm-meta">
          <div class="vm-title-row"><b>FLORA OFFICIAL</b></div>
          <span class="vm-sub">OFFICIAL VIDEO</span>
        </div>
        <button type="button" class="vm-close" data-x aria-label="Close">✕</button>
      </div>

      <div class="vm-stage" id="vmStage">
        <video id="vmVideo" src="${CONFIG.videoFile}" playsinline preload="metadata" loop></video>
        <div class="vm-poster" id="vmPoster">
          <div class="vm-poster-glow"></div>
          <div class="vm-poster-badge">-FLORA-<br>SHOWCASE</div>
          <span class="vm-poster-sub">TAP PLAY TO WATCH</span>
        </div>
      </div>

      <div class="vm-prog-area">
        <div class="vm-prog-bar" id="vmProgBar" role="slider" tabindex="0">
          <div class="vm-prog-fill" id="vmProgFill"></div>
        </div>
        <div class="vm-times">
          <span id="vmCurTime">0:00</span>
          <span id="vmDurTime">0:13</span>
        </div>
      </div>

      <div class="vm-ctrl-box">
        <div class="player-row">
          <div class="p-side-left">
            <div class="p-vol-box">
              <button class="p-btn vol" type="button" id="vmMute">${getMuteIcon(false)}</button>
              <div class="p-vol-track" id="vmVolTrack" role="slider" tabindex="0">
                <div class="p-vol-fill" id="vmVolFill" style="width:100%"></div>
              </div>
            </div>
            <button class="p-btn" type="button" id="vmBack5">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
                <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>
                <text x="12" y="15.2" text-anchor="middle" fill="currentColor" stroke="none" font-size="7.5" font-weight="700" font-family="Exo 2,sans-serif">5</text>
              </svg>
            </button>
          </div>

          <button class="p-btn play" type="button" id="vmPlay">
            <svg id="vmPlayIc" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
          </button>

          <div class="p-side-right">
            <button class="p-btn" type="button" id="vmFwd5">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
                <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/>
                <text x="12" y="15.2" text-anchor="middle" fill="currentColor" stroke="none" font-size="7.5" font-weight="700" font-family="Exo 2,sans-serif">5</text>
              </svg>
            </button>
            <button class="p-speed" type="button" id="vmSpeed">1x</button>
            <button class="p-loop" type="button" id="vmLoop">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/>
                <polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    `, true, 'vid-modal');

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

    let vPlaying = false, vSimSec = 0, vSimDur = 13, vMuted = false, vVol = 1, vLoop = true, vSpeedIdx = 0, hasRealVid = false;

    videoEl.addEventListener('loadedmetadata', () => {
      if (videoEl.duration && !isNaN(videoEl.duration)) {
        hasRealVid = true;
        vSimDur = videoEl.duration;
        syncVideoUI();
      }
    });
    videoEl.addEventListener('error', () => { hasRealVid = false; });

    function syncVideoUI() {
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
    }

    function startVideoLoop() {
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
    }

    function toggleVideo() {
      vPlaying = !vPlaying;
      if (hasRealVid) {
        if (vPlaying) videoEl.play().catch(() => {});
        else videoEl.pause();
      }
      if (vPlaying) startVideoLoop();
      else cancelAnimationFrame(window._vmRaf);
      syncVideoUI();
    }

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

    bindSlider($('#vmProgBar'), (ratio) => {
      if (hasRealVid && videoEl.duration) videoEl.currentTime = ratio * videoEl.duration;
      else vSimSec = ratio * vSimDur;
      syncVideoUI();
    });

    bindSlider($('#vmVolTrack'), (ratio) => {
      vVol = ratio;
      vMuted = vVol <= 0.01;
      if (hasRealVid) { videoEl.volume = vVol; videoEl.muted = vMuted; }
      syncVideoUI();
    });

    syncVideoUI();
  });

  /* =========================================
     10. FALLING BACKGROUND PARTICLES
     ========================================= */
  const canvas = $('#fx');
  const ctx = canvas?.getContext?.('2d', { alpha: true, desynchronized: true }) || canvas?.getContext?.('2d');
  if (!ctx) return;

  let width, height, rafId = 0, lastTime = 0;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const particles = [];
  const TOTAL_PARTICLES = 8;
  const FALL_SPEED = 85;

  function resizeCanvas() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas, { passive: true });

  function resetParticle(p, index, isInitial) {
    const pad = Math.max(48, width * 0.16);
    const usableWidth = Math.max(20, width - pad * 2);
    const minGap = Math.max(46, usableWidth / (TOTAL_PARTICLES + 1));
    let x, tries = 0;

    do {
      x = pad + Math.random() * usableWidth;
      tries++;
    } while (tries < 50 && particles.some((other) => other !== p && Math.abs(other.x - x) < minGap));

    p.x = x;
    p.len = 20 + Math.random() * 22;

    if (isInitial) {
      const slot = (height + 180) / TOTAL_PARTICLES;
      p.y = -p.len - (index * slot) - (Math.random() * slot * 0.5);
    } else {
      let topMost = 0;
      for (let k = 0; k < particles.length; k++) {
        if (particles[k] !== p && particles[k].y < topMost) topMost = particles[k].y;
      }
      p.y = Math.min(-p.len - 20, topMost - (70 + Math.random() * 90));
    }

    p.r = 1.6 + Math.random() * 0.9;
    p.vanish = Math.random() < 0.45;
    p.vanishY = height * (0.62 + Math.random() * 0.28);
    p.tint = Math.random() < 0.5 ? '226,218,242' : '195,176,229';
  }

  for (let i = 0; i < TOTAL_PARTICLES; i++) {
    const p = { x: -999, y: 0 };
    particles.push(p);
    resetParticle(p, i, true);
  }

  function animateParticles(now) {
    if (!lastTime) lastTime = now;
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;

    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.y += FALL_SPEED * dt;
      let alpha = 0.85;

      if (p.vanish) {
        if (p.y >= p.vanishY) {
          resetParticle(p, i, false);
          continue;
        }
        if (p.y > p.vanishY - 110) {
          alpha = 0.85 * (1 - (p.y - (p.vanishY - 110)) / 110);
        }
      }

      if (p.y - p.len > height + 10) {
        resetParticle(p, i, false);
      }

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
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    } else if (!rafId) {
      lastTime = 0;
      rafId = requestAnimationFrame(animateParticles);
    }
  });

  rafId = requestAnimationFrame(animateParticles);
})();
