(()=>{
  // রিলোড করলে অটোমেটিক স্ক্রল করে উপরে উঠবে না (স্বাভাবিক স্ক্রল বজায় থাকবে)
  if('scrollRestoration' in history) history.scrollRestoration='auto';

  const $=s=>document.querySelector(s), $$=s=>document.querySelectorAll(s);
  const revTargets=$$('.p-hero,.player-card,.p-pills-3,.topup-box,.sec-cap,.wa-widget,.ch-row,.video,.code,.gear-head,.gear-card,footer');

  // আগের মতো ঢেউ আকারের (staggered wave) অ্যানিমেশন + নিচের আইটেমগুলোর দ্রুত লোডিং
  revTargets.forEach((el,i)=>{
    el.classList.add('rv');
    el.style.setProperty('--d',Math.min(i*32,350)+'ms');
  });

  const reveal=()=>{
    const vh=innerHeight||800;
    revTargets.forEach(el=>{
      if(!el.classList.contains('in') && el.getBoundingClientRect().top<vh+240) el.classList.add('in');
    });
  };
  requestAnimationFrame(()=>requestAnimationFrame(reveal));

  if('IntersectionObserver' in window){
    const io=new IntersectionObserver(entries=>{
      entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}});
    },{threshold:.01,rootMargin:'0px 0px 240px 0px'});
    revTargets.forEach(el=>io.observe(el));
  }else{
    addEventListener('scroll',reveal,{passive:true});
  }
  setTimeout(()=>revTargets.forEach(el=>el.classList.add('in')),420);

  // মোডাল ওপেন ও ক্লোজ
  const sheet=$('#sheet'),panel=$('#panel');
  let lastFocus=null;
  const esc=s=>{const d=document.createElement('div');d.textContent=s;return d.innerHTML};
  const open=(html,center,cls)=>{
    lastFocus=document.activeElement;
    sheet.classList.toggle('center',!!center);
    sheet.classList.toggle('vid-modal',cls==='vid-modal');
    panel.innerHTML=html;
    sheet.hidden=false;
    document.documentElement.classList.add('sheet-open');
    panel.querySelector('a,button')?.focus();
  };
  const close=()=>{
    try{panel.querySelector('video')?.pause()}catch(e){}
    if(window._vmRaf){cancelAnimationFrame(window._vmRaf);window._vmRaf=0}
    sheet.hidden=true;sheet.classList.remove('center','vid-modal');
    document.documentElement.classList.remove('sheet-open');
    lastFocus?.focus?.();
  };
  sheet.addEventListener('click',e=>{if(e.target.hasAttribute('data-close')||e.target.closest('[data-x]'))close()});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!sheet.hidden)close()});

  // থিম সিস্টেম
  const themes=[
    {id:'default',name:'Royal Purple',sub:'Default Theme',dot:'#8e64dc'},
    {id:'t-dark',name:'Obsidian Dark',sub:'Stealth Monochrome',dot:'#27272a'},
    {id:'t-pink',name:'Neon Pink',sub:'Vibrant Magenta',dot:'#ec4899'},
    {id:'t-rose',name:'Crimson Rose',sub:'Deep Ruby Glow',dot:'#e11d48'},
    {id:'t-violet',name:'Electric Indigo',sub:'Cyber Violet',dot:'#6366f1'},
    {id:'t-green',name:'Emerald Mint',sub:'Matrix Glow',dot:'#10b981'}
  ];
  let curTheme='default';
  try{curTheme=localStorage.getItem('flora_theme')||'default'}catch(e){}
  const applyTheme=t=>{
    themes.forEach(x=>{if(x.id!=='default')document.documentElement.classList.remove(x.id)});
    if(t!=='default')document.documentElement.classList.add(t);
    curTheme=t;
    try{localStorage.setItem('flora_theme',t)}catch(e){}
  };
  applyTheme(curTheme);

  $('#themeBtn')?.addEventListener('click',()=>{
    const grid=themes.map(t=>`<button type="button" class="theme-opt${curTheme===t.id?' active':''}" data-set-theme="${t.id}"><span class="theme-dot" style="background:${t.dot}"></span><div><b>${esc(t.name)}</b><small>${esc(t.sub)}</small></div></button>`).join('');
    open(`<div class="theme-head"><h2 style="margin:0;font-size:24px">Select Theme</h2><button type="button" class="theme-close" data-x aria-label="Close">✕</button></div><div class="theme-grid">${grid}</div>`,true);
    panel.querySelectorAll('[data-set-theme]').forEach(btn=>btn.addEventListener('click',()=>{
      applyTheme(btn.dataset.setTheme);
      panel.querySelectorAll('.theme-opt').forEach(b=>b.classList.toggle('active',b===btn));
    }));
  });

  // কুইক কন্টাক্ট সার্ভিস সুইচার
  const services={
    messenger:{color:'#0084FF',title:'Messenger Direct',sub:'Facebook Messenger · Fast Chat',tag:'Online',desc:'Reach out directly on Messenger for quick inquiries, order updates, and custom project discussions.',btn:'Chat on Messenger',url:'https://m.me/',icon:'<svg viewBox="0 0 24 24" fill="#0084FF"><path d="M12 2C6.36 2 2 6.13 2 11.7c0 2.91 1.19 5.44 3.14 7.17.16.13.26.35.27.57l.05 1.78c.04.57.61.94 1.13.71l1.98-.87c.17-.08.36-.1.55-.06.91.25 1.87.38 2.88.38 5.64 0 10-4.13 10-9.7C22 6.13 17.64 2 12 2zm5.89 7.46l-2.88 4.57c-.46.73-1.44.91-2.13.39l-2.29-1.72a.6.6 0 00-.72 0l-3.09 2.35c-.41.31-.95-.18-.67-.62l2.88-4.57c.46-.73 1.44-.91 2.13-.39l2.29 1.72c.21.16.51.16.72 0l3.09-2.35c.41-.31.95.18.67.62z"/></svg>'},
    whatsapp:{color:'#25D366',title:'WhatsApp Direct',sub:'Instant Support · 24/7 Active',tag:'Fast Reply',desc:'Message directly on WhatsApp for instant top-up orders, website quotes, and priority live support.',btn:'Message on WhatsApp',url:'https://wa.me/',icon:'<svg viewBox="0 0 24 24" fill="#25D366"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 14.01c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.17-4.94-4.36-.14-.19-1.18-1.57-1.18-3 0-1.43.75-2.13 1.01-2.42.27-.29.58-.36.78-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.83 2.02.9 2.17.07.15.12.32.02.51-.1.19-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.61.17.29.76 1.25 1.63 2.02 1.12 1 2.06 1.31 2.36 1.46.29.15.46.12.63-.07.17-.19.73-.85.92-1.14.19-.29.39-.24.66-.15.27.1 1.7.8 1.99.95.29.15.49.22.56.34.07.12.07.7-.17 1.38z"/></svg>'},
    telegram:{color:'#229ED9',title:'Telegram Channel & DM',sub:'Official Updates · Direct Chat',tag:'Active',desc:'Join our Telegram community for exclusive releases, announcements, and direct private messaging.',btn:'Open Telegram',url:'https://t.me/',icon:'<svg viewBox="0 0 24 24" fill="#229ED9"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z"/></svg>'}
  };
  const srvCard=$('#serviceCard');
  $$('.p-pill[data-service]').forEach(pill=>pill.addEventListener('click',()=>{
    const s=services[pill.dataset.service];
    if(!s||!srvCard)return;
    $$('.p-pill').forEach(p=>p.classList.toggle('active',p===pill));
    const pr=pill.getBoundingClientRect(),cr=srvCard.getBoundingClientRect();
    srvCard.style.setProperty('--ox',`${pr.left+pr.width/2-cr.left}px`);
    srvCard.style.setProperty('--tx',`${pr.left+pr.width/2-(cr.left+cr.width/2)}px`);
    srvCard.style.setProperty('--ty',`${pr.top+pr.height/2-cr.top}px`);
    srvCard.style.setProperty('--c',s.color);
    $('#srvIcon').innerHTML=s.icon;
    $('#srvTitle').textContent=s.title;
    $('#srvSub').textContent=s.sub;
    $('#srvTag').textContent=s.tag;
    $('#srvDesc').textContent=s.desc;
    $('#srvBtnText').textContent=s.btn;
    $('#srvCta').href=s.url;
    srvCard.classList.remove('pop-out');
    void srvCard.offsetWidth;
    srvCard.classList.add('pop-out');
  }));

  // হেল্পার ফাংশন
  const fmtTime=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`;
  const bindTap=(el,fn)=>{
    if(!el)return;
    el.addEventListener('pointerdown',e=>{if(e.button!==undefined&&e.button!==0)return;e.preventDefault();fn(e)});
    el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();fn(e)}});
  };
  const bindSlide=(el,fn)=>{
    if(!el)return;
    let drag=false;
    const apply=x=>{const r=el.getBoundingClientRect();if(r.width)fn(Math.max(0,Math.min(1,(x-r.left)/r.width)))};
    el.addEventListener('pointerdown',e=>{drag=true;el.classList.add('dragging');el.setPointerCapture?.(e.pointerId);apply(e.clientX)});
    el.addEventListener('pointermove',e=>{if(drag)apply(e.clientX)});
    const end=e=>{if(!drag)return;drag=false;el.classList.remove('dragging');try{el.releasePointerCapture?.(e.pointerId)}catch(err){}};
    el.addEventListener('pointerup',end);el.addEventListener('pointercancel',end);
  };
  const muteSvg=m=>m?'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>';

  // অফিসিয়াল ভিডিও পপআপ প্লেয়ার
  $('.video')?.addEventListener('click',e=>{
    e.preventDefault();
    open(`<div class="vm-head"><div class="vm-av"><svg viewBox="0 0 36 36" fill="none"><circle cx="18" cy="18" r="14" stroke="#824fe0" stroke-opacity=".35" stroke-width="1"/><circle cx="18" cy="18" r="13.5" stroke="#bfabe3" stroke-opacity=".55" stroke-width="1.3" stroke-dasharray="1.2 3.2" stroke-linecap="round"/></svg></div><div class="vm-meta"><div class="vm-title-row"><b>FLORA OFFICIAL</b></div><span class="vm-sub">OFFICIAL VIDEO</span></div><button type="button" class="vm-close" data-x aria-label="Close">✕</button></div><div class="vm-stage" id="vmStage"><video id="vmVideo" src="assets/video/official.mp4" playsinline preload="metadata" loop></video><div class="vm-poster" id="vmPoster"><div class="vm-poster-glow"></div><div class="vm-poster-badge">-FLORA-<br>SHOWCASE</div><span class="vm-poster-sub">TAP PLAY TO WATCH</span></div></div><div class="vm-prog-area"><div class="vm-prog-bar" id="vmProgBar" role="slider" tabindex="0"><div class="vm-prog-fill" id="vmProgFill"></div></div><div class="vm-times"><span id="vmCurTime">0:00</span><span id="vmDurTime">0:13</span></div></div><div class="vm-ctrl-box"><div class="player-row"><div class="p-side-left"><div class="p-vol-box"><button class="p-btn vol" type="button" id="vmMute">${muteSvg(false)}</button><div class="p-vol-track" id="vmVolTrack" role="slider" tabindex="0"><div class="p-vol-fill" id="vmVolFill" style="width:100%"></div></div></div><button class="p-btn" type="button" id="vmBack5"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><text x="12" y="15.2" text-anchor="middle" fill="currentColor" stroke="none" font-size="7.5" font-weight="700" font-family="Exo 2,sans-serif">5</text></svg></button></div><button class="p-btn play" type="button" id="vmPlay"><svg id="vmPlayIc" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></button><div class="p-side-right"><button class="p-btn" type="button" id="vmFwd5"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><text x="12" y="15.2" text-anchor="middle" fill="currentColor" stroke="none" font-size="7.5" font-weight="700" font-family="Exo 2,sans-serif">5</text></svg></button><button class="p-speed" type="button" id="vmSpeed">1x</button><button class="p-loop" type="button" id="vmLoop"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg></button></div></div></div>`,true,'vid-modal');

    const v=$('#vmVideo'),poster=$('#vmPoster'),playBtn=$('#vmPlay'),playIc=$('#vmPlayIc'),fill=$('#vmProgFill'),curT=$('#vmCurTime'),durT=$('#vmDurTime'),muteBtn=$('#vmMute'),volFill=$('#vmVolFill'),spBtn=$('#vmSpeed'),lpBtn=$('#vmLoop');
    let playing=false,simSec=0,simDur=13,muted=false,vol=1,loopOn=true,spIdx=0,spList=[1,1.25,1.5,2],real=false;
    v.addEventListener('loadedmetadata',()=>{if(v.duration&&!isNaN(v.duration)){real=true;simDur=v.duration;sync()}});
    v.addEventListener('error',()=>real=false);
    const sync=()=>{
      const c=real?v.currentTime:simSec,d=real?(v.duration||simDur):simDur;
      curT.textContent=fmtTime(c);durT.textContent=fmtTime(d);
      fill.style.width=`${Math.min(100,Math.max(0,(c/d)*100))}%`;
      playBtn.classList.toggle('is-playing',playing);
      playIc.innerHTML=playing?'<path d="M6 5h4v14H6zm8 0h4v14h-4z"/>':'<path d="M8 5v14l11-7z"/>';
      if(real&&playing)poster.style.opacity='0';
      volFill.style.width=`${muted?0:vol*100}%`;
      muteBtn.innerHTML=muteSvg(muted);
      spBtn.textContent=`${spList[spIdx]}x`;
      lpBtn.classList.toggle('off',!loopOn);
    };
    const loop=()=>{
      cancelAnimationFrame(window._vmRaf);
      if(!playing)return;
      let last=0;
      const step=ts=>{
        if(!playing)return;
        if(!last)last=ts;
        const dt=Math.min((ts-last)/1000,.05);last=ts;
        if(!real){simSec+=dt*spList[spIdx];if(simSec>=simDur){if(loopOn)simSec=0;else{simSec=simDur;playing=false;sync();return}}}
        sync();window._vmRaf=requestAnimationFrame(step);
      };
      window._vmRaf=requestAnimationFrame(step);
    };
    const toggle=()=>{playing=!playing;if(real)playing?v.play().catch(()=>{}):v.pause();playing?loop():cancelAnimationFrame(window._vmRaf);sync()};
    bindTap(playBtn,toggle);$('#vmStage').addEventListener('click',toggle);
    bindTap($('#vmBack5'),()=>{real?v.currentTime=Math.max(0,v.currentTime-5):simSec=Math.max(0,simSec-5);sync()});
    bindTap($('#vmFwd5'),()=>{real?v.currentTime=Math.min(v.duration||simDur,v.currentTime+5):simSec=Math.min(simDur,simSec+5);sync()});
    bindTap(spBtn,()=>{spIdx=(spIdx+1)%spList.length;if(real)v.playbackRate=spList[spIdx];sync()});
    bindTap(lpBtn,()=>{loopOn=!loopOn;if(real)v.loop=loopOn;sync()});
    bindTap(muteBtn,()=>{muted=!muted;if(!muted&&vol===0)vol=.7;if(real){v.muted=muted;v.volume=vol}sync()});
    bindSlide($('#vmProgBar'),r=>{real&&v.duration?v.currentTime=r*v.duration:simSec=r*simDur;sync()});
    bindSlide($('#vmVolTrack'),r=>{vol=r;muted=vol<=.01;if(real){v.volume=vol;v.muted=muted}sync()});
    sync();
  });

  // হোয়াটসঅ্যাপ কুইক মেসেজ
  $('#waQuickForm')?.addEventListener('submit',e=>{
    e.preventDefault();
    const inp=$('#waQuickMsg'),txt=(inp?.value||'').trim();
    window.open(`https://wa.me/?text=${encodeURIComponent(txt||'Assalamu Alaikum FLORA OFFICIAL!')}`,'_blank','noopener');
    if(inp)inp.value='';
  });

  // মিউজিক প্লেয়ার
  const tracks=[
    {name:'First Song Name',src:'assets/music/song1.mp3',dur:165},
    {name:'Midnight Synth',src:'assets/music/song2.mp3',dur:192},
    {name:'Violet Horizon',src:'assets/music/song3.mp3',dur:148}
  ];
  let tIdx=0,playing=false,sec=0,muted=false,vol=.78,loopOn=true,spIdx=0,realAudio=false,pRaf=0,lastTs=0;
  const speeds=[1,1.25,1.5,2],audio=new Audio();
  audio.preload='metadata';audio.volume=vol;

  const pFill=$('#pFill'),pPlay=$('#pPlay'),pPlayIc=$('#pPlayIc'),pTitle=$('#pTitle'),pTime=$('#pTime'),pVolFill=$('#pVolFill'),pSpeed=$('#pSpeed'),pLoop=$('#pLoop'),pMute=$('#pMute');
  const render=()=>{
    const tr=tracks[tIdx],c=realAudio?audio.currentTime:sec,d=realAudio?(audio.duration||tr.dur):tr.dur;
    if(pTitle)pTitle.textContent=tr.name;
    if(pTime)pTime.textContent=`${fmtTime(c)} / ${fmtTime(d)}`;
    if(pFill)pFill.style.width=`${Math.min(100,Math.max(0,(c/d)*100))}%`;
    pPlay?.classList.toggle('is-playing',playing);
    if(pPlayIc)pPlayIc.innerHTML=playing?'<path d="M6 5h4v14H6zm8 0h4v14h-4z"/>':'<path d="M8 5v14l11-7z"/>';
    if(pVolFill)pVolFill.style.width=`${muted?0:vol*100}%`;
    if(pSpeed)pSpeed.textContent=`${speeds[spIdx]}x`;
    pLoop?.classList.toggle('off',!loopOn);
  };
  const loadTrack=i=>{
    tIdx=(i+tracks.length)%tracks.length;realAudio=false;sec=0;
    audio.src=tracks[tIdx].src;audio.playbackRate=speeds[spIdx];audio.muted=muted;audio.volume=vol;
    if(playing)audio.play().then(()=>realAudio=true).catch(()=>realAudio=false);
  };
  audio.addEventListener('loadedmetadata',()=>{if(audio.duration&&!isNaN(audio.duration)){realAudio=true;tracks[tIdx].dur=audio.duration;render()}});
  audio.addEventListener('ended',()=>{if(loopOn){audio.currentTime=0;audio.play().catch(()=>{})}else loadTrack(tIdx+1)});
  audio.addEventListener('error',()=>realAudio=false);
  loadTrack(0);

  const startAudio=()=>{
    cancelAnimationFrame(pRaf);
    if(!playing)return;
    lastTs=0;
    const tick=ts=>{
      if(!playing)return;
      if(!lastTs)lastTs=ts;
      const dt=Math.min((ts-lastTs)/1000,.05);lastTs=ts;
      if(!realAudio){sec+=dt*speeds[spIdx];if(sec>=tracks[tIdx].dur){sec=0;if(!loopOn)loadTrack(tIdx+1)}}
      render();pRaf=requestAnimationFrame(tick);
    };
    pRaf=requestAnimationFrame(tick);
  };
  bindTap(pPlay,()=>{
    playing=!playing;
    if(playing){audio.play().then(()=>realAudio=true).catch(()=>realAudio=false);startAudio()}
    else{audio.pause();cancelAnimationFrame(pRaf)}
    render();
  });
  bindTap($('#pBack5'),()=>{realAudio?audio.currentTime=Math.max(0,audio.currentTime-5):sec=Math.max(0,sec-5);render()});
  bindTap($('#pFwd5'),()=>{realAudio?audio.currentTime=Math.min(audio.duration||tracks[tIdx].dur,audio.currentTime+5):sec=Math.min(tracks[tIdx].dur,sec+5);render()});
  bindTap(pSpeed,()=>{spIdx=(spIdx+1)%speeds.length;audio.playbackRate=speeds[spIdx];render()});
  bindTap(pLoop,()=>{loopOn=!loopOn;render()});
  bindTap(pMute,()=>{muted=!muted;if(!muted&&vol===0)vol=.5;audio.muted=muted;audio.volume=vol;if(pMute)pMute.innerHTML=muteSvg(muted);render()});
  bindSlide($('#pTrack'),r=>{realAudio&&audio.duration?audio.currentTime=r*audio.duration:sec=r*tracks[tIdx].dur;render()});
  bindSlide($('#pVolTrack'),r=>{vol=r;muted=vol<=.01;audio.volume=vol;audio.muted=muted;render()});
  render();

  // ব্যাকগ্রাউন্ড পার্টিকেল অ্যানিমেশন
  const cv=$('#fx'),cx=cv?.getContext?.('2d',{alpha:true,desynchronized:true})||cv?.getContext?.('2d');
  if(!cx)return;
  let W,H,rafId=0,lastTime=0;
  const D=Math.min(devicePixelRatio||1,2),P=[],TOTAL=8,SPEED=85;
  const size=()=>{W=innerWidth;H=innerHeight;cv.width=W*D;cv.height=H*D;cx.setTransform(D,0,0,D,0,0)};
  size();addEventListener('resize',size,{passive:true});
  const spawn=(p,idx,first)=>{
    const pad=Math.max(48,W*.16),usable=Math.max(20,W-pad*2),minGap=Math.max(46,usable/(TOTAL+1));
    let x,tries=0;
    do{x=pad+Math.random()*usable;tries++}while(tries<50&&P.some(o=>o!==p&&Math.abs(o.x-x)<minGap));
    p.x=x;p.len=20+Math.random()*22;
    if(first){const slot=(H+180)/TOTAL;p.y=-p.len-(idx*slot)-(Math.random()*slot*.5)}
    else{let top=0;for(let k=0;k<P.length;k++)if(P[k]!==p&&P[k].y<top)top=P[k].y;p.y=Math.min(-p.len-20,top-(70+Math.random()*90))}
    p.r=1.6+Math.random()*.9;p.vanish=Math.random()<.45;p.vanishY=H*(.62+Math.random()*.28);p.tint=Math.random()<.5?'226,218,242':'195,176,229';
  };
  for(let i=0;i<TOTAL;i++){const q={x:-999,y:0};P.push(q);spawn(q,i,true)}
  const tick=now=>{
    if(!lastTime)lastTime=now;
    const dt=Math.min((now-lastTime)/1000,.05);lastTime=now;
    cx.clearRect(0,0,W,H);
    for(let i=0;i<P.length;i++){
      const p=P[i];p.y+=SPEED*dt;let a=.85;
      if(p.vanish){if(p.y>=p.vanishY){spawn(p,i,false);continue}if(p.y>p.vanishY-110)a=.85*(1-(p.y-(p.vanishY-110))/110)}
      if(p.y-p.len>H+10)spawn(p,i,false);
      const g=cx.createLinearGradient(0,p.y-p.len,0,p.y);
      g.addColorStop(0,`rgba(${p.tint},0)`);g.addColorStop(1,`rgba(${p.tint},${a*.55})`);
      cx.fillStyle=g;cx.fillRect(p.x-.65,p.y-p.len,1.3,p.len);
      cx.fillStyle=`rgba(${p.tint},${a})`;cx.beginPath();cx.arc(p.x,p.y,p.r,0,6.283);cx.fill();
    }
    rafId=requestAnimationFrame(tick);
  };
  document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(rafId);rafId=0}else if(!rafId){lastTime=0;rafId=requestAnimationFrame(tick)}});
  rafId=requestAnimationFrame(tick);
})();
