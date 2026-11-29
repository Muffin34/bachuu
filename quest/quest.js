/* ===== The Golden Quest: shared helpers ===== */
(function(){
  const Q = window.QUEST || {};

  /* Gold dust: soft floating sparkles. burst() makes a shower. */
  function dust(){
    let cv = document.getElementById('dust');
    if (!cv){ cv = document.createElement('canvas'); cv.id = 'dust'; document.body.appendChild(cv); }
    const x = cv.getContext('2d'); let W, H, D, ps = [], boom = 0;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    function size(){ D = Math.min(devicePixelRatio || 1, 2); W = cv.width = innerWidth * D; H = cv.height = innerHeight * D; }
    function spawn(burst){
      return { x: burst ? W/2 + (Math.random()-.5)*W*.3 : Math.random()*W, y: burst ? H*.55 : H + 10,
        vx: (Math.random()-.5) * (burst ? 9 : .5) * D, vy: -(burst ? 4 + Math.random()*9 : .3 + Math.random()*.9) * D,
        r: (Math.random()*1.8 + .5) * D, life: 1, decay: burst ? .008 : .0025 + Math.random()*.003, tw: Math.random()*6 };
    }
    function frame(){
      x.clearRect(0,0,W,H);
      if (!reduce && ps.length < 70) ps.push(spawn(false));
      if (boom > 0){ for (let i = 0; i < 8; i++) ps.push(spawn(true)); boom--; }
      for (const p of ps){
        p.x += p.vx; p.y += p.vy; p.vy += p.decay > .005 ? .12 * D : 0; p.life -= p.decay; p.tw += .15;
        const a = Math.max(0, p.life) * (.55 + Math.sin(p.tw) * .45);
        x.globalAlpha = a; x.fillStyle = '#ffe2a0'; x.shadowColor = '#f3c768'; x.shadowBlur = 8 * D;
        x.beginPath(); x.arc(p.x, p.y, p.r, 0, 7); x.fill();
      }
      ps = ps.filter(p => p.life > 0 && p.y > -20);
      requestAnimationFrame(frame);
    }
    addEventListener('resize', size); size(); frame();
    return { burst(n = 14){ boom = n; } };
  }

  /* Lock: a golden padlock with three slots. state: array of 'got' | 'next' | '' ; digits optional */
  function lockHTML(state, digits){
    const svg = `<svg viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="lg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe7a8"/><stop offset="1" stop-color="#c8952f"/></linearGradient></defs>
      <path d="M20 28v-8a12 12 0 0 1 24 0v8" fill="none" stroke="url(#lg)" stroke-width="5" stroke-linecap="round"/>
      <path d="M32 58 C10 44 8 30 18 25 C24 22 30 25 32 30 C34 25 40 22 46 25 C56 30 54 44 32 58Z" fill="url(#lg)"/>
      <circle cx="32" cy="38" r="3.5" fill="#6b4a12"/><rect x="30.6" y="39" width="2.8" height="7" rx="1.4" fill="#6b4a12"/></svg>`;
    const slots = state.map((s, i) => `<div class="slot ${s}">${digits && digits[i] ? digits[i] : (s === 'got' ? '✓' : '')}</div>`).join('');
    return `<div class="lock">${svg}<div class="slots">${slots}</div></div>`;
  }

  /* Music via YouTube, started from a tap */
  function music(){
    let player, ready = false, want = false;
    if (!Q.songId) return { start(){} };
    const holder = document.createElement('div'); holder.id = 'yt';
    holder.style.cssText = 'position:fixed;left:-9999px;top:0;width:200px;height:200px';
    document.body.appendChild(holder);
    const t = document.createElement('script'); t.src = 'https://www.youtube.com/iframe_api'; document.head.appendChild(t);
    window.onYouTubeIframeAPIReady = () => {
      player = new YT.Player('yt', { videoId: Q.songId,
        playerVars: { autoplay: 0, controls: 0, loop: 1, playlist: Q.songId, playsinline: 1 },
        events: { onReady: () => { ready = true; if (want) go(); } } });
    };
    function go(){ player.unMute(); player.setVolume(0); player.playVideo();
      let v = 0; const f = setInterval(() => { v += 4; player.setVolume(Math.min(v, 75)); if (v >= 75) clearInterval(f); }, 150); }
    return { start(){ want = true; if (ready) go(); } };
  }

  window.QuestKit = { dust, lockHTML, music };
})();
