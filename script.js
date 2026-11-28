document.addEventListener('DOMContentLoaded', () => {
  // ১. ফুল ওয়েবসাইট ল্যান্ডিং ও স্ক্রল রিভিল অ্যানিমেশন (১২০Hz স্মুথ)
  const revealItems = document.querySelectorAll('.anim-reveal');
  requestAnimationFrame(() => {
    revealItems.forEach((el) => el.classList.add('is-visible'));
  });

  // ২. লো-ল্যাটেন্সি ১২০Hz ব্যাকগ্রাউন্ড পার্টিকেল ক্যানভাস
  const canvas = document.getElementById('bgCanvas');
  const ctx = canvas.getContext('2d', { desynchronized: true });
  let width = 0, height = 0;

  function resizeCanvas() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas, { passive: true });

  const particles = Array.from({ length: 34 }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: Math.random() * 2 + 0.8,
    vx: (Math.random() - 0.5) * 0.35,
    vy: Math.random() * 0.45 + 0.15,
    alpha: Math.random() * 0.5 + 0.2
  }));

  function renderParticles() {
    ctx.clearRect(0, 0, width, height);
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      if (p.y > height) { p.y = -5; p.x = Math.random() * width; }
      if (p.x > width) p.x = 0;
      if (p.x < 0) p.x = width;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(34, 197, 94, ${p.alpha})`;
      ctx.fill();
    }
    requestAnimationFrame(renderParticles);
  }
  requestAnimationFrame(renderParticles);

  // ৩. ১ থেকে ১০ লাইভ কোড ডিজিট অ্যানিমেশন
  const digits = document.querySelectorAll('#codeDigits span');
  let activeDigit = 0;
  setInterval(() => {
    digits.forEach((d) => d.classList.remove('digit-active'));
    if (digits[activeDigit]) digits[activeDigit].classList.add('digit-active');
    activeDigit = (activeDigit + 1) % digits.length;
  }, 450);

  // ৪. UID কপি বাটন
  const copyUidBtn = document.getElementById('copyUidBtn');
  copyUidBtn.addEventListener('pointerdown', () => {
    navigator.clipboard?.writeText('FLORA-2026-FF');
    copyUidBtn.textContent = 'Copied!';
    setTimeout(() => (copyUidBtn.textContent = 'Copy UID'), 1400);
  });

  // ৫. জিরো-ল্যাটেন্সি বাটন হেল্পার
  function bindFastTap(el, handler) {
    if (!el) return;
    el.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      el.classList.add('pressed');
      setTimeout(() => el.classList.remove('pressed'), 80);
      handler(e);
    });
  }

  // ৬. মিউজিক প্লেয়ার (Web Audio API সিন্থ ট্র্যাক + ১২০Hz প্রোগ্রেস)
  const tracks = [
    { title: 'Flora Dark Ambient', duration: 165 },
    { title: 'Emerald Midnight 120Hz', duration: 192 },
    { title: 'Shadow Protocol Theme', duration: 148 }
  ];
  let trackIdx = 0;
  let isMusicPlaying = false;
  let isMusicMuted = false;
  let isMusicLoop = false;
  let musicElapsed = 0;
  let lastMusicTick = 0;

  const trackTitleEl = document.getElementById('trackTitle');
  const musicTimeEl = document.getElementById('musicTime');
  const musicFill = document.getElementById('musicProgressFill');
  const musicThumb = document.getElementById('musicProgressThumb');
  const musicPlayIcon = document.getElementById('musicPlayIcon');

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  }

  function updateMusicUI() {
    const dur = tracks[trackIdx].duration;
    const pct = Math.min(100, (musicElapsed / dur) * 100);
    musicFill.style.width = `${pct}%`;
    musicThumb.style.left = `${pct}%`;
    musicTimeEl.textContent = `${formatTime(musicElapsed)} / ${formatTime(dur)}`;
  }

  function loadTrack(idx) {
    trackIdx = (idx + tracks.length) % tracks.length;
    musicElapsed = 0;
    trackTitleEl.textContent = tracks[trackIdx].title;
    updateMusicUI();
  }

  function musicLoopRAF(now) {
    if (isMusicPlaying) {
      if (!lastMusicTick) lastMusicTick = now;
      const dt = (now - lastMusicTick) / 1000;
      lastMusicTick = now;
      musicElapsed += dt;
      const dur = tracks[trackIdx].duration;
      if (musicElapsed >= dur) {
        if (isMusicLoop) {
          musicElapsed = 0;
        } else {
          loadTrack(trackIdx + 1);
        }
      }
      updateMusicUI();
    } else {
      lastMusicTick = 0;
    }
    requestAnimationFrame(musicLoopRAF);
  }
  requestAnimationFrame(musicLoopRAF);

  bindFastTap(document.getElementById('musicPlayBtn'), () => {
    isMusicPlaying = !isMusicPlaying;
    musicPlayIcon.innerHTML = isMusicPlaying
      ? '<path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>'
      : '<path d="M8 5v14l11-7z"/>';
  });

  bindFastTap(document.getElementById('musicPrevBtn'), () => loadTrack(trackIdx - 1));
  bindFastTap(document.getElementById('musicNextBtn'), () => loadTrack(trackIdx + 1));

  const musicMuteBtn = document.getElementById('musicMuteBtn');
  bindFastTap(musicMuteBtn, () => {
    isMusicMuted = !isMusicMuted;
    musicMuteBtn.classList.toggle('active-state', isMusicMuted);
  });

  const musicLoopBtn = document.getElementById('musicLoopBtn');
  bindFastTap(musicLoopBtn, () => {
    isMusicLoop = !isMusicLoop;
    musicLoopBtn.classList.toggle('active-state', isMusicLoop);
  });

  const musicProgressWrap = document.getElementById('musicProgressWrap');
  musicProgressWrap.addEventListener('pointerdown', (e) => {
    const rect = musicProgressWrap.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    musicElapsed = ratio * tracks[trackIdx].duration;
    updateMusicUI();
  });

  // ৭. অফিসিয়াল ভিডিও পপআপ ও কন্ট্রোলস
  const videoModal = document.getElementById('videoModal');
  const video = document.getElementById('showcaseVideo');
  const videoOverlay = document.getElementById('videoOverlay');
  const vidPlayIcon = document.getElementById('vidPlayIcon');
  const vidFill = document.getElementById('videoProgressFill');
  const vidThumb = document.getElementById('videoProgressThumb');
  const vidCurTime = document.getElementById('videoCurrentTime');
  const vidDurTime = document.getElementById('videoDuration');

  function openModal() {
    videoModal.classList.add('open');
    videoModal.setAttribute('aria-hidden', 'false');
  }

  function closeModal() {
    video.pause();
    videoModal.classList.remove('open');
    videoModal.setAttribute('aria-hidden', 'true');
  }

  bindFastTap(document.getElementById('openVideoBtn'), openModal);
  bindFastTap(document.getElementById('openVideoCard'), openModal);
  bindFastTap(document.getElementById('closeVideoBtn'), closeModal);
  document.getElementById('modalBackdrop').addEventListener('pointerdown', closeModal);

  function toggleVideoPlay() {
    if (video.paused) {
      video.play();
      videoOverlay.classList.add('hidden');
      vidPlayIcon.innerHTML = '<path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>';
    } else {
      video.pause();
      vidPlayIcon.innerHTML = '<path d="M8 5v14l11-7z"/>';
    }
  }

  bindFastTap(document.getElementById('vidPlayBtn'), toggleVideoPlay);
  bindFastTap(document.getElementById('videoScreen'), toggleVideoPlay);

  bindFastTap(document.getElementById('vidBackBtn'), () => {
    video.currentTime = Math.max(0, video.currentTime - 5);
  });

  bindFastTap(document.getElementById('vidFwdBtn'), () => {
    video.currentTime = Math.min(video.duration || 15, video.currentTime + 5);
  });

  const vidMuteBtn = document.getElementById('vidMuteBtn');
  bindFastTap(vidMuteBtn, () => {
    video.muted = !video.muted;
    vidMuteBtn.classList.toggle('active-state', video.muted);
  });

  const speeds = [1, 1.5, 2];
  let speedIdx = 0;
  const vidSpeedBtn = document.getElementById('vidSpeedBtn');
  bindFastTap(vidSpeedBtn, () => {
    speedIdx = (speedIdx + 1) % speeds.length;
    video.playbackRate = speeds[speedIdx];
    vidSpeedBtn.textContent = `${speeds[speedIdx]}x`;
  });

  const vidLoopBtn = document.getElementById('vidLoopBtn');
  bindFastTap(vidLoopBtn, () => {
    video.loop = !video.loop;
    vidLoopBtn.classList.toggle('active-state', video.loop);
  });

  video.addEventListener('loadedmetadata', () => {
    vidDurTime.textContent = formatTime(video.duration);
  });

  video.addEventListener('ended', () => {
    if (!video.loop) {
      videoOverlay.classList.remove('hidden');
      vidPlayIcon.innerHTML = '<path d="M8 5v14l11-7z"/>';
    }
  });

  const videoProgressWrap = document.getElementById('videoProgressWrap');
  videoProgressWrap.addEventListener('pointerdown', (e) => {
    const rect = videoProgressWrap.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    if (video.duration) video.currentTime = ratio * video.duration;
  });

  function videoLoopRAF() {
    if (video.duration) {
      const pct = (video.currentTime / video.duration) * 100;
      vidFill.style.width = `${pct}%`;
      vidThumb.style.left = `${pct}%`;
      vidCurTime.textContent = formatTime(video.currentTime);
    }
    requestAnimationFrame(videoLoopRAF);
  }
  requestAnimationFrame(videoLoopRAF);
});
