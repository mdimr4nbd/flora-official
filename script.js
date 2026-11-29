(function(){
  // পেজ রিলোড করলে সবসময় একদম উপরে (Top) থেকে শুরু হবে
  if('scrollRestoration' in history){
    history.scrollRestoration='manual';
  }
  window.scrollTo(0,0);
  window.addEventListener('beforeunload',function(){
    window.scrollTo(0,0);
  });
  window.addEventListener('pageshow',function(){
    window.scrollTo(0,0);
  });

  // ফুল ওয়েবসাইট ল্যান্ডিং ও স্ক্রল রিভিল অ্যানিমেশন
  var revTargets=document.querySelectorAll('.p-hero,.player-card,.p-pills-3,.topup-box,.sec-cap,.wa-widget,.ch-row,.video,.code,.gear-head,.gear-card,footer');
  revTargets.forEach(function(el,idx){
    el.classList.add('rv');
    el.style.setProperty('--d',Math.min(idx*55,550)+'ms');
  });
  function revealVisible(){
    var vh=window.innerHeight||800;
    revTargets.forEach(function(el){
      if(el.classList.contains('in'))return;
      var r=el.getBoundingClientRect();
      if(r.top<vh+40)el.classList.add('in');
    });
  }
  requestAnimationFrame(function(){
    window.scrollTo(0,0);
    requestAnimationFrame(revealVisible);
  });
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(entries){
      entries.forEach(function(ent){
        if(ent.isIntersecting){
          ent.target.classList.add('in');
          io.unobserve(ent.target);
        }
      });
    },{threshold:0.06,rootMargin:'0px 0px -10px 0px'});
    revTargets.forEach(function(el){io.observe(el)});
  }else{
    window.addEventListener('scroll',revealVisible,{passive:true});
  }
  setTimeout(function(){revTargets.forEach(function(el){el.classList.add('in')})},900);

  // পপআপ মোডাল ওপেন ও ক্লোজ
  var sheet=document.getElementById('sheet'),panel=document.getElementById('panel'),lastFocus=null;
  function esc(s){var d=document.createElement('div');d.textContent=s;return d.innerHTML}
  function open(html,centered,extraClass){
    lastFocus=document.activeElement;
    sheet.classList.toggle('center',!!centered);
    sheet.classList.toggle('vid-modal',extraClass==='vid-modal');
    panel.innerHTML=html;
    sheet.hidden=false;
    document.documentElement.classList.add('sheet-open');
    var b=panel.querySelector('a,button');if(b)b.focus();
  }
  function close(){
    var v=panel.querySelector('video');if(v){try{v.pause()}catch(e){}}
    if(window._vmRaf){cancelAnimationFrame(window._vmRaf);window._vmRaf=0}
    sheet.hidden=true;sheet.classList.remove('center','vid-modal');document.documentElement.classList.remove('sheet-open');
    if(lastFocus&&lastFocus.focus)lastFocus.focus();
  }
  sheet.addEventListener('click',function(e){if(e.target.hasAttribute('data-close')||e.target.closest('[data-x]'))close()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!sheet.hidden)close()});

  // থিম পরিবর্তন সিস্টেম
  var themeBtn=document.getElementById('themeBtn');
  var themes=[
    {id:'default',name:'Royal Purple',sub:'Default Theme',dot:'#8e64dc'},
    {id:'t-dark',name:'Obsidian Dark',sub:'Stealth Monochrome',dot:'#27272a'},
    {id:'t-pink',name:'Neon Pink',sub:'Vibrant Magenta',dot:'#ec4899'},
    {id:'t-rose',name:'Crimson Rose',sub:'Deep Ruby Glow',dot:'#e11d48'},
    {id:'t-violet',name:'Electric Indigo',sub:'Cyber Violet',dot:'#6366f1'},
    {id:'t-green',name:'Emerald Mint',sub:'Matrix Glow',dot:'#10b981'}
  ];
  var curTheme='default';
  try{curTheme=localStorage.getItem('flora_theme')||'default'}catch(e){}
  function applyTheme(t){
    themes.forEach(function(item){if(item.id!=='default')document.documentElement.classList.remove(item.id)});
    if(t!=='default')document.documentElement.classList.add(t);
    curTheme=t;
    try{localStorage.setItem('flora_theme',t)}catch(e){}
  }
  applyTheme(curTheme);
  if(themeBtn){
    themeBtn.addEventListener('click',function(){
      var grid=themes.map(function(t){
        return '<button type="button" class="theme-opt'+(curTheme===t.id?' active':'')+'" data-set-theme="'+t.id+'">'+
          '<span class="theme-dot" style="background:'+t.dot+'"></span>'+
          '<div><b>'+esc(t.name)+'</b><small>'+esc(t.sub)+'</small></div></button>';
      }).join('');
      open('<div class="theme-head"><h2 style="margin:0;font-size:24px">Select Theme</h2><button type="button" class="theme-close" data-x aria-label="Close">✕</button></div><div class="theme-grid">'+grid+'</div>',true);
      panel.querySelectorAll('[data-set-theme]').forEach(function(btn){
        btn.addEventListener('click',function(){
          applyTheme(btn.getAttribute('data-set-theme'));
          panel.querySelectorAll('.theme-opt').forEach(function(b){b.classList.toggle('active',b===btn)});
        });
      });
    });
  }

  // কুইক সার্ভিস কার্ড সুইচার
  var services={
    messenger:{
      color:'#0084FF',title:'Messenger Direct',sub:'Facebook Messenger · Fast Chat',tag:'Online',
      desc:'Reach out directly on Messenger for quick inquiries, order updates, and custom project discussions.',
      btn:'Chat on Messenger',url:'https://m.me/',
      icon:'<svg viewBox="0 0 24 24" fill="#0084FF"><path d="M12 2C6.36 2 2 6.13 2 11.7c0 2.91 1.19 5.44 3.14 7.17.16.13.26.35.27.57l.05 1.78c.04.57.61.94 1.13.71l1.98-.87c.17-.08.36-.1.55-.06.91.25 1.87.38 2.88.38 5.64 0 10-4.13 10-9.7C22 6.13 17.64 2 12 2zm5.89 7.46l-2.88 4.57c-.46.73-1.44.91-2.13.39l-2.29-1.72a.6.6 0 0 0-.72 0l-3.09 2.35c-.41.31-.95-.18-.67-.62l2.88-4.57c.46-.73 1.44-.91 2.13-.39l2.29 1.72c.21.16.51.16.72 0l3.09-2.35c.41-.31.95.18.67.62z"/></svg>'
    },
    whatsapp:{
      color:'#25D366',title:'WhatsApp Direct',sub:'Instant Support · 24/7 Active',tag:'Fast Reply',
      desc:'Message directly on WhatsApp for instant top-up orders, website quotes, and priority live support.',
      btn:'Message on WhatsApp',url:'https://wa.me/',
      icon:'<svg viewBox="0 0 24 24" fill="#25D366"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 14.01c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.17-4.94-4.36-.14-.19-1.18-1.57-1.18-3 0-1.43.75-2.13 1.01-2.42.27-.29.58-.36.78-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.83 2.02.9 2.17.07.15.12.32.02.51-.1.19-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.61.17.29.76 1.25 1.63 2.02 1.12 1 2.06 1.31 2.36 1.46.29.15.46.12.63-.07.17-.19.73-.85.92-1.14.19-.29.39-.24.66-.15.27.1 1.7.8 1.99.95.29.15.49.22.56.34.07.12.07.7-.17 1.38z"/></svg>'
    },
    telegram:{
      color:'#229ED9',title:'Telegram Channel & DM',sub:'Official Updates · Direct Chat',tag:'Active',
      desc:'Join our Telegram community for exclusive releases, announcements, and direct private messaging.',
      btn:'Open Telegram',url:'https://t.me/',
      icon:'<svg viewBox="0 0 24 24" fill="#229ED9"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 0 0-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z"/></svg>'
    }
  };
  var srvCard=document.getElementById('serviceCard');
  document.querySelectorAll('.p-pill[data-service]').forEach(function(pill){
    pill.addEventListener('click',function(){
      var s=services[pill.getAttribute('data-service')];
      if(!s||!srvCard)return;
      document.querySelectorAll('.p-pill').forEach(function(p){p.classList.toggle('active',p===pill)});
      var pr=pill.getBoundingClientRect(),cr=srvCard.getBoundingClientRect();
      srvCard.style.setProperty('--ox',((pr.left+pr.width/2)-cr.left)+'px');
      srvCard.style.setProperty('--tx',((pr.left+pr.width/2)-(cr.left+cr.width/2))+'px');
      srvCard.style.setProperty('--ty',((pr.top+pr.height/2)-cr.top)+'px');
      srvCard.style.setProperty('--c',s.color);
      document.getElementById('srvIcon').innerHTML=s.icon;
      document.getElementById('srvTitle').textContent=s.title;
      document.getElementById('srvSub').textContent=s.sub;
      document.getElementById('srvTag').textContent=s.tag;
      document.getElementById('srvDesc').textContent=s.desc;
      document.getElementById('srvBtnText').textContent=s.btn;
      document.getElementById('srvCta').href=s.url;
      srvCard.classList.remove('pop-out');
      void srvCard.offsetWidth;
      srvCard.classList.add('pop-out');
    });
  });

  // অফিসিয়াল ভিডিও পপআপ প্লেয়ার (assets/video ফোল্ডার সাপোর্টসহ)
  var vidBtn=document.querySelector('.video');
  if(vidBtn){
    vidBtn.addEventListener('click',function(e){
      e.preventDefault();
      var html=
        '<div class="vm-head">'+
          '<div class="vm-av"><svg viewBox="0 0 36 36" fill="none"><circle cx="18" cy="18" r="14" stroke="#824fe0" stroke-opacity=".35" stroke-width="1"/><circle cx="18" cy="18" r="13.5" stroke="#bfabe3" stroke-opacity=".55" stroke-width="1.3" stroke-dasharray="1.2 3.2" stroke-linecap="round"/></svg></div>'+
          '<div class="vm-meta"><div class="vm-title-row"><b>FLORA OFFICIAL</b></div><span class="vm-sub">OFFICIAL VIDEO</span></div>'+
          '<button type="button" class="vm-close" data-x aria-label="Close">✕</button>'+
        '</div>'+
        '<div class="vm-stage" id="vmStage">'+
          '<video id="vmVideo" src="assets/video/official.mp4" playsinline preload="metadata" loop></video>'+
          '<div class="vm-poster" id="vmPoster"><div class="vm-poster-glow"></div><div class="vm-poster-badge">-FLORA-<br>SHOWCASE</div><span class="vm-poster-sub">TAP PLAY TO WATCH</span></div>'+
        '</div>'+
        '<div class="vm-prog-area">'+
          '<div class="vm-prog-bar" id="vmProgBar" role="slider" tabindex="0"><div class="vm-prog-fill" id="vmProgFill"></div></div>'+
          '<div class="vm-times"><span id="vmCurTime">0:00</span><span id="vmDurTime">0:13</span></div>'+
        '</div>'+
        '<div class="vm-ctrl-box"><div class="player-row">'+
          '<div class="p-side-left"><div class="p-vol-box">'+
            '<button class="p-btn vol" type="button" id="vmMute"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg></button>'+
            '<div class="p-vol-track" id="vmVolTrack" role="slider" tabindex="0"><div class="p-vol-fill" id="vmVolFill" style="width:100%"></div></div>'+
          '</div><button class="p-btn" type="button" id="vmBack5"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><text x="12" y="15.2" text-anchor="middle" fill="currentColor" stroke="none" font-size="7.5" font-weight="700" font-family="Exo 2,sans-serif">5</text></svg></button></div>'+
          '<button class="p-btn play" type="button" id="vmPlay"><svg id="vmPlayIc" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></button>'+
          '<div class="p-side-right">'+
            '<button class="p-btn" type="button" id="vmFwd5"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><text x="12" y="15.2" text-anchor="middle" fill="currentColor" stroke="none" font-size="7.5" font-weight="700" font-family="Exo 2,sans-serif">5</text></svg></button>'+
            '<button class="p-speed" type="button" id="vmSpeed">1x</button>'+
            '<button class="p-loop" type="button" id="vmLoop"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg></button>'+
          '</div>'+
        '</div></div>';
      open(html,true,'vid-modal');

      var vmVideo=document.getElementById('vmVideo'),vmPoster=document.getElementById('vmPoster');
      var vmPlay=document.getElementById('vmPlay'),vmPlayIc=document.getElementById('vmPlayIc');
      var vmProgBar=document.getElementById('vmProgBar'),vmProgFill=document.getElementById('vmProgFill');
      var vmCurTime=document.getElementById('vmCurTime'),vmDurTime=document.getElementById('vmDurTime');
      var vmMute=document.getElementById('vmMute'),vmVolTrack=document.getElementById('vmVolTrack'),vmVolFill=document.getElementById('vmVolFill');
      var vmBack5=document.getElementById('vmBack5'),vmFwd5=document.getElementById('vmFwd5');
      var vmSpeed=document.getElementById('vmSpeed'),vmLoop=document.getElementById('vmLoop');
      var vPlaying=false,vSimSec=0,vSimDur=13,vMuted=false,vVol=1,vLoopOn=true,vSpIdx=0,vSpList=[1,1.25,1.5,2],hasRealVid=false;

      vmVideo.addEventListener('loadedmetadata',function(){
        if(vmVideo.duration&&!isNaN(vmVideo.duration)){hasRealVid=true;vSimDur=vmVideo.duration;syncVmUI()}
      });
      vmVideo.addEventListener('error',function(){hasRealVid=false});

      function syncVmUI(){
        var cur=hasRealVid?vmVideo.currentTime:vSimSec;
        var dur=hasRealVid?(vmVideo.duration||vSimDur):vSimDur;
        vmCurTime.textContent=fmtTime(cur);
        vmDurTime.textContent=fmtTime(dur);
        vmProgFill.style.width=Math.min(100,Math.max(0,(cur/dur)*100))+'%';
        vmPlay.classList.toggle('is-playing',vPlaying);
        vmPlayIc.innerHTML=vPlaying?'<path d="M6 5h4v14H6zm8 0h4v14h-4z"/>':'<path d="M8 5v14l11-7z"/>';
        if(hasRealVid&&vPlaying)vmPoster.style.opacity='0';
        vmVolFill.style.width=(vMuted?0:vVol*100)+'%';
        vmMute.innerHTML=vMuted
          ?'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>'
          :'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>';
        vmSpeed.textContent=vSpList[vSpIdx]+'x';
        vmLoop.classList.toggle('off',!vLoopOn);
      }
      function startVmLoop(){
        cancelAnimationFrame(window._vmRaf);
        if(!vPlaying)return;
        var lastVmTs=0;
        function stepVm(ts){
          if(!vPlaying)return;
          if(!lastVmTs)lastVmTs=ts;
          var dt=Math.min((ts-lastVmTs)/1000,0.05);
          lastVmTs=ts;
          if(!hasRealVid){
            vSimSec+=dt*vSpList[vSpIdx];
            if(vSimSec>=vSimDur){
              if(vLoopOn)vSimSec=0;
              else{vSimSec=vSimDur;vPlaying=false;syncVmUI();return}
            }
          }
          syncVmUI();
          window._vmRaf=requestAnimationFrame(stepVm);
        }
        window._vmRaf=requestAnimationFrame(stepVm);
      }
      function toggleVmPlay(){
        vPlaying=!vPlaying;
        if(hasRealVid){
          if(vPlaying)vmVideo.play().catch(function(){});
          else vmVideo.pause();
        }
        if(vPlaying)startVmLoop();else cancelAnimationFrame(window._vmRaf);
        syncVmUI();
      }
      bindInstantTap(vmPlay,toggleVmPlay);
      document.getElementById('vmStage').addEventListener('click',toggleVmPlay);
      bindInstantTap(vmBack5,function(){
        if(hasRealVid)vmVideo.currentTime=Math.max(0,vmVideo.currentTime-5);
        else vSimSec=Math.max(0,vSimSec-5);
        syncVmUI();
      });
      bindInstantTap(vmFwd5,function(){
        if(hasRealVid)vmVideo.currentTime=Math.min(vmVideo.duration||vSimDur,vmVideo.currentTime+5);
        else vSimSec=Math.min(vSimDur,vSimSec+5);
        syncVmUI();
      });
      bindInstantTap(vmSpeed,function(){
        vSpIdx=(vSpIdx+1)%vSpList.length;
        if(hasRealVid)vmVideo.playbackRate=vSpList[vSpIdx];
        syncVmUI();
      });
      bindInstantTap(vmLoop,function(){
        vLoopOn=!vLoopOn;
        if(hasRealVid)vmVideo.loop=vLoopOn;
        syncVmUI();
      });
      bindInstantTap(vmMute,function(){
        vMuted=!vMuted;if(!vMuted&&vVol===0)vVol=0.7;
        if(hasRealVid){vmVideo.muted=vMuted;vmVideo.volume=vVol}
        syncVmUI();
      });
      bindSwipeSlider(vmProgBar,function(ratio){
        if(hasRealVid&&vmVideo.duration)vmVideo.currentTime=ratio*vmVideo.duration;
        else vSimSec=ratio*vSimDur;
        syncVmUI();
      });
      bindSwipeSlider(vmVolTrack,function(ratio){
        vVol=ratio;vMuted=vVol<=0.01;
        if(hasRealVid){vmVideo.volume=vVol;vmVideo.muted=vMuted}
        syncVmUI();
      });
      syncVmUI();
    });
  }

  // হোয়াটসঅ্যাপ কুইক মেসেজ সেন্ড
  var waForm=document.getElementById('waQuickForm'),waInput=document.getElementById('waQuickMsg');
  if(waForm&&waInput){
    waForm.addEventListener('submit',function(e){
      e.preventDefault();
      var txt=(waInput.value||'').trim();
      window.open('https://wa.me/?text='+encodeURIComponent(txt||'Assalamu Alaikum FLORA OFFICIAL!'),'_blank','noopener');
      waInput.value='';
    });
  }

  // মিউজিক প্লেয়ার কন্ট্রোল (assets/music ফোল্ডার থেকে আসল MP3 সাপোর্টসহ)
  var tracks=[
    {name:'First Song Name',src:'assets/music/song1.mp3',dur:165},
    {name:'Midnight Synth',src:'assets/music/song2.mp3',dur:192},
    {name:'Violet Horizon',src:'assets/music/song3.mp3',dur:148}
  ];
  var tIdx=0,playing=false,sec=0,muted=false,vol=0.78,loopOn=true,speeds=[1,1.25,1.5,2],spIdx=0;
  var audioEl=new Audio(),hasRealAudio=false;
  audioEl.preload='metadata';
  audioEl.volume=vol;

  function loadAudioTrack(idx){
    tIdx=(idx+tracks.length)%tracks.length;
    hasRealAudio=false;
    sec=0;
    audioEl.src=tracks[tIdx].src;
    audioEl.playbackRate=speeds[spIdx];
    audioEl.muted=muted;
    audioEl.volume=vol;
    if(playing){
      audioEl.play().then(function(){hasRealAudio=true}).catch(function(){hasRealAudio=false});
    }
  }
  audioEl.addEventListener('loadedmetadata',function(){
    if(audioEl.duration&&!isNaN(audioEl.duration)){
      hasRealAudio=true;
      tracks[tIdx].dur=audioEl.duration;
      renderPlayer();
    }
  });
  audioEl.addEventListener('ended',function(){
    if(loopOn){
      audioEl.currentTime=0;
      audioEl.play().catch(function(){});
    }else{
      loadAudioTrack(tIdx+1);
    }
  });
  audioEl.addEventListener('error',function(){hasRealAudio=false});
  loadAudioTrack(0);

  var pFill=document.getElementById('pFill'),pPlay=document.getElementById('pPlay'),pPlayIc=document.getElementById('pPlayIc');
  var pTitle=document.getElementById('pTitle'),pTime=document.getElementById('pTime');
  var pVolTrack=document.getElementById('pVolTrack'),pVolFill=document.getElementById('pVolFill');
  var pBack5=document.getElementById('pBack5'),pFwd5=document.getElementById('pFwd5'),pSpeed=document.getElementById('pSpeed'),pLoop=document.getElementById('pLoop');
  var pMute=document.getElementById('pMute'),pTrack=document.getElementById('pTrack'),pRaf=0,lastAudioTs=0;

  function fmtTime(s){var m=Math.floor(s/60),r=Math.floor(s%60);return m+':'+(r<10?'0':'')+r}
  function renderPlayer(){
    var tr=tracks[tIdx];
    var curSec=hasRealAudio?audioEl.currentTime:sec;
    var durSec=hasRealAudio?(audioEl.duration||tr.dur):tr.dur;
    if(pTitle)pTitle.textContent=tr.name;
    if(pTime)pTime.textContent=fmtTime(curSec)+' / '+fmtTime(durSec);
    if(pFill)pFill.style.width=Math.min(100,Math.max(0,(curSec/durSec)*100))+'%';
    if(pPlay)pPlay.classList.toggle('is-playing',playing);
    if(pPlayIc)pPlayIc.innerHTML=playing?'<path d="M6 5h4v14H6zm8 0h4v14h-4z"/>':'<path d="M8 5v14l11-7z"/>';
    if(pVolFill)pVolFill.style.width=(muted?0:vol*100)+'%';
    if(pSpeed)pSpeed.textContent=speeds[spIdx]+'x';
    if(pLoop)pLoop.classList.toggle('off',!loopOn);
  }
  function startTimer(){
    cancelAnimationFrame(pRaf);
    if(!playing)return;
    lastAudioTs=0;
    function tickAudio(ts){
      if(!playing)return;
      if(!lastAudioTs)lastAudioTs=ts;
      var dt=Math.min((ts-lastAudioTs)/1000,0.05);
      lastAudioTs=ts;
      if(!hasRealAudio){
        sec+=dt*speeds[spIdx];
        if(sec>=tracks[tIdx].dur){sec=0;if(!loopOn)loadAudioTrack(tIdx+1)}
      }
      renderPlayer();
      pRaf=requestAnimationFrame(tickAudio);
    }
    pRaf=requestAnimationFrame(tickAudio);
  }
  function bindInstantTap(el,fn){
    if(!el)return;
    el.addEventListener('pointerdown',function(e){if(e.button!==undefined&&e.button!==0)return;e.preventDefault();fn(e)});
    el.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();fn(e)}});
  }
  function bindSwipeSlider(el,onSlide){
    if(!el)return;
    var dragging=false;
    function applyX(clientX){var r=el.getBoundingClientRect();if(r.width)onSlide(Math.max(0,Math.min(1,(clientX-r.left)/r.width)))}
    el.addEventListener('pointerdown',function(e){dragging=true;el.classList.add('dragging');if(el.setPointerCapture)el.setPointerCapture(e.pointerId);applyX(e.clientX)});
    el.addEventListener('pointermove',function(e){if(dragging)applyX(e.clientX)});
    function endDrag(e){if(!dragging)return;dragging=false;el.classList.remove('dragging');if(el.releasePointerCapture&&e.pointerId!==undefined){try{el.releasePointerCapture(e.pointerId)}catch(err){}}}
    el.addEventListener('pointerup',endDrag);
    el.addEventListener('pointercancel',endDrag);
  }
  bindInstantTap(pPlay,function(){
    playing=!playing;
    if(playing){
      audioEl.play().then(function(){hasRealAudio=true}).catch(function(){hasRealAudio=false});
      startTimer();
    }else{
      audioEl.pause();
      cancelAnimationFrame(pRaf);
    }
    renderPlayer();
  });
  bindInstantTap(pBack5,function(){
    if(hasRealAudio)audioEl.currentTime=Math.max(0,audioEl.currentTime-5);
    else sec=Math.max(0,sec-5);
    renderPlayer();
  });
  bindInstantTap(pFwd5,function(){
    if(hasRealAudio)audioEl.currentTime=Math.min(audioEl.duration||tracks[tIdx].dur,audioEl.currentTime+5);
    else sec=Math.min(tracks[tIdx].dur,sec+5);
    renderPlayer();
  });
  bindInstantTap(pSpeed,function(){
    spIdx=(spIdx+1)%speeds.length;
    audioEl.playbackRate=speeds[spIdx];
    renderPlayer();
  });
  bindInstantTap(pLoop,function(){loopOn=!loopOn;renderPlayer()});
  bindInstantTap(pMute,function(){
    muted=!muted;if(!muted&&vol===0)vol=0.5;
    audioEl.muted=muted;audioEl.volume=vol;
    if(pMute)pMute.innerHTML=muted
      ?'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>'
      :'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>';
    renderPlayer();
  });
  bindSwipeSlider(pTrack,function(ratio){
    if(hasRealAudio&&audioEl.duration)audioEl.currentTime=ratio*audioEl.duration;
    else sec=ratio*tracks[tIdx].dur;
    renderPlayer();
  });
  bindSwipeSlider(pVolTrack,function(ratio){
    vol=ratio;muted=vol<=0.01;
    audioEl.volume=vol;audioEl.muted=muted;
    renderPlayer();
  });
  renderPlayer();

  // ব্যাকগ্রাউন্ড পার্টিকেল অ্যানিমেশন
  var cv=document.getElementById('fx'),cx=cv.getContext&&(cv.getContext('2d',{alpha:true,desynchronized:true})||cv.getContext('2d'));
  if(!cx)return;
  var W,H,D=Math.min(devicePixelRatio||1,2),P=[],rafId=0,TOTAL=8,lastTime=0,SPEED=85;
  function size(){W=innerWidth;H=innerHeight;cv.width=W*D;cv.height=H*D;cx.setTransform(D,0,0,D,0,0)}
  size();addEventListener('resize',size,{passive:true});
  function spawn(p,idx,total,first){
    var pad=Math.max(48,W*0.16),usable=Math.max(20,W-pad*2),x,tries=0,minGap=Math.max(46,usable/(total+1));
    do{x=pad+Math.random()*usable;tries++}while(tries<50&&P.some(function(o){return o!==p&&Math.abs(o.x-x)<minGap}));
    p.x=x;p.len=20+Math.random()*22;
    if(first){var slot=(H+180)/total;p.y=-p.len-(idx*slot)-(Math.random()*slot*0.5)}
    else{var topMost=0;for(var k=0;k<P.length;k++){if(P[k]!==p&&P[k].y<topMost)topMost=P[k].y}p.y=Math.min(-p.len-20,topMost-(70+Math.random()*90))}
    p.r=1.6+Math.random()*.9;p.vanish=Math.random()<0.45;p.vanishY=H*(0.62+Math.random()*0.28);p.tint=Math.random()<.5?'226,218,242':'195,176,229';
  }
  for(var i=0;i<TOTAL;i++){var q={x:-999,y:0};P.push(q);spawn(q,i,TOTAL,true)}
  function tick(now){
    if(!lastTime)lastTime=now;
    var dt=Math.min((now-lastTime)/1000,0.05);lastTime=now;
    cx.clearRect(0,0,W,H);
    for(var i=0;i<P.length;i++){
      var p=P[i];p.y+=SPEED*dt;var a=0.85;
      if(p.vanish){if(p.y>=p.vanishY){spawn(p,i,TOTAL,false);continue}if(p.y>p.vanishY-110)a=0.85*(1-(p.y-(p.vanishY-110))/110)}
      if(p.y-p.len>H+10)spawn(p,i,TOTAL,false);
      var g=cx.createLinearGradient(0,p.y-p.len,0,p.y);
      g.addColorStop(0,'rgba('+p.tint+',0)');g.addColorStop(1,'rgba('+p.tint+','+(a*.55)+')');
      cx.fillStyle=g;cx.fillRect(p.x-.65,p.y-p.len,1.3,p.len);
      cx.fillStyle='rgba('+p.tint+','+a+')';cx.beginPath();cx.arc(p.x,p.y,p.r,0,6.283);cx.fill();
    }
    rafId=requestAnimationFrame(tick);
  }
  document.addEventListener('visibilitychange',function(){
    if(document.hidden){cancelAnimationFrame(rafId);rafId=0}
    else if(!rafId){lastTime=0;rafId=requestAnimationFrame(tick)}
  });
  rafId=requestAnimationFrame(tick);
})();
