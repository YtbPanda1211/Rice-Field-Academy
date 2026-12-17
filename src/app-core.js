/* ============================================================
   Rice Field English — Core: state, utils, TTS/STT, router, onboarding, path
   ============================================================ */
const $  = (s, r) => (r||document).querySelector(s);
const $$ = (s, r) => [...(r||document).querySelectorAll(s)];
const uid = () => Math.random().toString(36).slice(2, 9);
const esc = s => String(s ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const shuffle = a => { const x = [...a]; for (let i = x.length-1; i > 0; i--) { const j = Math.floor(Math.random()*(i+1)); [x[i],x[j]] = [x[j],x[i]]; } return x; };
const pick = a => a[Math.floor(Math.random()*a.length)];
const clamp = (v,a,b) => Math.max(a, Math.min(b, v));
const todayStr = () => { const d = new Date(); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); };
const dateAdd = (ds, n) => { const d = new Date(ds+'T12:00:00'); d.setDate(d.getDate()+n); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); };
const fmtNum = n => n >= 1000 ? (n/1000).toFixed(1).replace('.0','')+'k' : String(n);
const norm = s => String(s||'').toLowerCase().replace(/[’']/g,"'").replace(/[^a-z0-9'\s]/g,' ').replace(/\s+/g,' ').trim();
const normLoose = s => norm(s).replace(/[']/g,'');

/* ---------------- State ---------------- */
const LS_KEY = 'lunalingo_v1';
function defaultState(){
  return {
    v:1, onboarded:false, course:null,
    profile:{ name:'', avatar:'🦉', level:'A1', goal:'communication', minutesPerDay:20, lessonsPerDay:3, dailyXpTarget:null },
    xp:0, gems:60, hearts:5, heartTs:Date.now(), streak:0, bestStreak:0, lastActiveDate:null,
    daily:{ date:todayStr(), xp:0, lessons:0, seconds:0, newWords:0, reviews:0, goalMet:false },
    path:{ done:{} },
    srs:{}, storiesDone:{}, testsDone:{}, dictDone:{}, listenDone:{}, readDone:{}, scenariosDone:{},
    achievements:{}, skillXp:{listening:0,speaking:0,reading:0,writing:0,grammar:0,vocab:0},
    totals:{lessons:0, correct:0, wrong:0, seconds:0, speakOk:0, tests:0, dictSentences:0},
    dailyReviewsTotal:0,
    history:{}, writingLog:[],
    settings:{ theme:'light', ttsRate:0.92, voiceURI:'', sound:true, timedMode:false, showVi:true }
  };
}
let state = defaultState();
function loadState(){
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (raw) { const s = JSON.parse(raw); state = Object.assign(defaultState(), s); state.settings = Object.assign(defaultState().settings, s.settings||{}); state.profile = Object.assign(defaultState().profile, s.profile||{}); }
  } catch(e){ console.warn('load fail', e); }
  ensureToday();
}
let saveTimer = null;
function save(){ clearTimeout(saveTimer); saveTimer = setTimeout(()=>{ try { localStorage.setItem(LS_KEY, JSON.stringify(state)); } catch(e){} }, 120); }
function ensureToday(){
  const t = todayStr();
  if (state.daily.date !== t){
    // carry streak miss check
    const gap = state.lastActiveDate ? (new Date(t+'T12:00:00') - new Date(state.lastActiveDate+'T12:00:00'))/86400000 : 999;
    if (gap > 1 && state.streak > 0) { state.streak = 0; }
    state.daily = { date:t, xp:0, lessons:0, seconds:0, newWords:0, reviews:0, goalMet:false };
    save();
  }
  regenHearts();
}
function regenHearts(){
  const max = 5;
  if (state.hearts >= max) { state.heartTs = Date.now(); return; }
  const per = 8*60*1000; // 8 phút 1 tim
  const n = Math.floor((Date.now() - (state.heartTs||Date.now())) / per);
  if (n > 0) { state.hearts = Math.min(max, state.hearts + n); state.heartTs = Date.now(); save(); }
}
function heartsInfo(){ regenHearts(); const max = 5; if (state.hearts>=max) return {hearts:state.hearts, next:null}; const per = 8*60*1000; const elapsed = Date.now()-(state.heartTs||Date.now()); return {hearts:state.hearts, next: Math.max(0, per-elapsed)}; }
function loseHeart(){ state.hearts = Math.max(0, state.hearts-1); state.heartTs = Date.now(); save(); updateTopbar(); return state.hearts; }
function addHearts(n){ state.hearts = clamp(state.hearts+n, 0, 5); save(); updateTopbar(); }
function addGems(n){ state.gems = Math.max(0, state.gems+n); save(); updateTopbar(); }
function goalXp(){ return (state.profile.dailyXpTarget || state.profile.minutesPerDay * 10); }
function addXp(n, skill){
  if (!n) return;
  ensureToday();
  state.xp += n; state.daily.xp += n;
  const t = todayStr();
  state.history[t] = state.history[t] || {xp:0, lessons:0, sec:0};
  state.history[t].xp += n;
  if (skill && state.skillXp[skill] != null) state.skillXp[skill] += n;
  if (!state.daily.goalMet && state.daily.xp >= goalXp()){
    state.daily.goalMet = true; addGems(10);
    setTimeout(()=>{ toast('🎯 Đạt mục tiêu hôm nay! +10 💎'); confetti(24); }, 400);
  }
  save(); updateTopbar();
}
function addSeconds(n){ state.daily.seconds += n; state.totals.seconds += n; const t=todayStr(); state.history[t]=state.history[t]||{xp:0,lessons:0,sec:0}; state.history[t].sec += n; save(); }
function markActive(){
  const t = todayStr();
  if (state.lastActiveDate === t) return;
  const y = dateAdd(t, -1);
  if (state.lastActiveDate === y) state.streak += 1; else state.streak = 1;
  state.lastActiveDate = t;
  state.bestStreak = Math.max(state.bestStreak, state.streak);
  save();
}

/* ---------------- Achievements ---------------- */
const ACH = [
  {id:'first', ico:'🐣', name:'Bước đầu tiên', desc:'Hoàn thành bài học đầu tiên', chk:s=>s.totals.lessons>=1},
  {id:'l10', ico:'📚', name:'Chăm chỉ', desc:'Hoàn thành 10 bài học', chk:s=>s.totals.lessons>=10},
  {id:'l30', ico:'🎓', name:'Người học bền bỉ', desc:'Hoàn thành 30 bài học', chk:s=>s.totals.lessons>=30},
  {id:'s3', ico:'🔥', name:'Chuỗi 3 ngày', desc:'Học 3 ngày liên tiếp', chk:s=>s.streak>=3},
  {id:'s7', ico:'🔥', name:'Chuỗi 7 ngày', desc:'Học 7 ngày liên tiếp', chk:s=>s.streak>=7},
  {id:'s30', ico:'🏆', name:'Chuỗi 30 ngày', desc:'Học 30 ngày liên tiếp', chk:s=>s.streak>=30},
  {id:'w50', ico:'📖', name:'50 từ vựng', desc:'Thu thập 50 từ trong sổ tay', chk:s=>Object.keys(s.srs).length>=50},
  {id:'w150', ico:'🧠', name:'150 từ vựng', desc:'Thu thập 150 từ trong sổ tay', chk:s=>Object.keys(s.srs).length>=150},
  {id:'xp1k', ico:'⚡', name:'1000 XP', desc:'Tích lũy 1000 XP', chk:s=>s.xp>=1000},
  {id:'xp5k', ico:'🚀', name:'5000 XP', desc:'Tích lũy 5000 XP', chk:s=>s.xp>=5000},
  {id:'perfect', ico:'💯', name:'Hoàn hảo', desc:'Một bài học không sai câu nào', chk:s=>!!s.achievements.perfect},
  {id:'unit1', ico:'🗺️', name:'Chinh phục chặng đầu', desc:'Hoàn thành trọn một Unit', chk:s=>!!s.achievements.unit1},
  {id:'a1', ico:'🌱', name:'Vững gốc A1', desc:'Hoàn thành toàn bộ lộ trình A1', chk:s=>!!s.achievements.a1},
  {id:'test', ico:'🎯', name:'Thử sức', desc:'Hoàn thành 1 bài thi thử', chk:s=>s.totals.tests>=1},
  {id:'story', ico:'📚', name:'Mọt truyện', desc:'Đọc xong 3 câu chuyện', chk:s=>Object.keys(s.storiesDone).length>=3},
  {id:'speak', ico:'🎤', name:'Dám nói', desc:'Nói chuẩn 10 câu', chk:s=>s.totals.speakOk>=10},
  {id:'listen', ico:'🎧', name:'Tai thính', desc:'Hoàn thành 2 bài nghe', chk:s=>Object.keys(s.listenDone).length>=2},
  {id:'write', ico:'✍️', name:'Cây bút', desc:'Viết 3 bài', chk:s=>s.writingLog.length>=3},
  {id:'dict', ico:'⌨️', name:'Chính tả siêu đẳng', desc:'Chép đúng 10 câu', chk:s=>s.totals.dictSentences>=10},
  {id:'review', ico:'🗂️', name:'Ôn tập đều đặn', desc:'Ôn 50 lượt từ', chk:s=>s.dailyReviewsTotal>=50}
];
function checkAchievements(){
  for (const a of ACH){
    if (state.achievements[a.id]) continue;
    let ok = false; try { ok = a.chk(state); } catch(e){}
    if (ok && a.id !== 'perfect' && a.id !== 'unit1' && a.id !== 'a1'){ state.achievements[a.id] = Date.now(); setTimeout(()=>{ toast(`🏅 Thành tựu: ${a.name}!`); confetti(16); }, 600); }
  }
  save();
}

/* ---------------- Sound FX (tiny WebAudio) ---------------- */
let _ac = null;
function beep(freq, dur, type, vol){
  if (!state.settings.sound) return;
  try {
    _ac = _ac || new (window.AudioContext || window.webkitAudioContext)();
    const o = _ac.createOscillator(), g = _ac.createGain();
    o.type = type || 'sine'; o.frequency.value = freq;
    g.gain.setValueAtTime(vol || 0.06, _ac.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001, _ac.currentTime + (dur||0.15));
    o.connect(g); g.connect(_ac.destination); o.start(); o.stop(_ac.currentTime + (dur||0.15) + 0.02);
  } catch(e){}
}
const sfxGood = () => { beep(660, .12, 'sine', .07); setTimeout(()=>beep(880, .16, 'sine', .07), 90); };
const sfxBad  = () => { beep(200, .22, 'sawtooth', .05); };
const sfxWin  = () => { [523,659,784,1046].forEach((f,i)=>setTimeout(()=>beep(f,.16,'triangle',.07), i*110)); };

/* ---------------- Toast / Modal / Confetti ---------------- */
function toast(msg, ms){
  let wrap = $('#toastWrap'); if (!wrap){ wrap = document.createElement('div'); wrap.id='toastWrap'; wrap.className='toast-wrap'; document.body.appendChild(wrap); }
  const el = document.createElement('div'); el.className='toast'; el.innerHTML = msg; wrap.appendChild(el);
  setTimeout(()=>{ el.style.opacity='0'; el.style.transition='opacity .3s'; setTimeout(()=>el.remove(), 320); }, ms || 2600);
}
function confetti(n){
  const colors = ['#58cc02','#1cb0f6','#ffc800','#ff4b4b','#ce82ff','#00cd9c'];
  for (let i=0;i<(n||30);i++){
    const c = document.createElement('div'); c.className='confetti';
    c.style.left = Math.random()*100 + 'vw'; c.style.background = pick(colors);
    c.style.animationDuration = (1.6 + Math.random()*1.6) + 's'; c.style.animationDelay = (Math.random()*0.5)+'s';
    c.style.width = (6+Math.random()*8)+'px'; c.style.height = (10+Math.random()*10)+'px';
    document.body.appendChild(c); setTimeout(()=>c.remove(), 3800);
  }
}
function openModal(html){
  let back = $('#modalBack');
  if (!back){ back = document.createElement('div'); back.id='modalBack'; back.className='modal-back'; back.innerHTML = '<div class="modal" id="modalBox"></div>'; document.body.appendChild(back);
    back.addEventListener('click', e=>{ if (e.target===back) closeModal(); }); }
  const box = $('#modalBox'); box.innerHTML = `<button class="icon-btn modal-x" onclick="closeModal()">✕</button>` + html;
  back.classList.add('show'); return box;
}
function closeModal(){ const b = $('#modalBack'); if (b) b.classList.remove('show'); }

/* ---------------- Text-to-speech ---------------- */
let voices = [];
function loadVoices(){ try { voices = speechSynthesis.getVoices().filter(v => /^en/i.test(v.lang)); } catch(e){ voices = []; } }
if ('speechSynthesis' in window){ loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
function enVoices(){ if (!voices.length) loadVoices(); return voices; }
function currentVoice(){
  const vs = enVoices(); if (!vs.length) return null;
  if (state.settings.voiceURI){ const v = vs.find(x=>x.voiceURI===state.settings.voiceURI); if (v) return v; }
  return vs.find(v=>/en-US/i.test(v.lang)) || vs.find(v=>/en-GB/i.test(v.lang)) || vs[0];
}
function ttsSupported(){ return 'speechSynthesis' in window; }
function speak(text, opts){
  opts = opts || {};
  if (!ttsSupported() || !text) { if (opts.onend) setTimeout(opts.onend, 50); return; }
  try { speechSynthesis.cancel(); } catch(e){}
  const u = new SpeechSynthesisUtterance(String(text).replace(/\s+/g,' ').trim());
  const v = currentVoice(); if (v) u.voice = v;
  u.lang = v ? v.lang : 'en-US';
  u.rate = opts.rate || state.settings.ttsRate || 0.92;
  u.pitch = opts.pitch || 1;
  if (opts.onend) u.onend = opts.onend;
  if (opts.onstart) u.onstart = opts.onstart;
  try { speechSynthesis.speak(u); } catch(e){ if (opts.onend) opts.onend(); }
}
function stopSpeak(){ try { speechSynthesis.cancel(); } catch(e){} }
/* Speak sequence of lines; highlights via callbacks */
function speakLines(lines, opts){
  opts = opts || {};
  stopSpeak(); let i = 0;
  const next = () => {
    if (i >= lines.length) { if (opts.onDone) opts.onDone(); return; }
    const L = lines[i];
    if (opts.onLine) opts.onLine(i);
    speak(L.t, { rate: L.rate || opts.rate, pitch: L.pitch || 1, onend: ()=>{ i++; setTimeout(next, opts.gap!=null?opts.gap:350); } });
  };
  next();
  return { stop(){ stopSpeak(); } };
}

/* ---------------- Speech recognition (STT) ---------------- */
const SRClass = window.SpeechRecognition || window.webkitSpeechRecognition;
let _rec = null, _recActive = false;
function sttSupported(){ return !!SRClass; }
function startSTT(onResult, onEnd, onErr){
  if (!SRClass){ if (onErr) onErr('unsupported'); return false; }
  try {
    _rec = new SRClass();
    _rec.lang = 'en-US'; _rec.interimResults = false; _rec.maxAlternatives = 3; _rec.continuous = false;
    let got = false;
    _rec.onresult = (ev) => { got = true; const alts = [...ev.results[0]].map(r=>r.transcript); onResult(alts); };
    _rec.onerror = (ev) => { if (onErr) onErr(ev.error); };
    _rec.onend = () => { _recActive = false; if (!got && onEnd) onEnd(); };
    _recActive = true; _rec.start(); return true;
  } catch(e){ if (onErr) onErr('start'); return false; }
}
function stopSTT(){ try { if (_rec) _rec.stop(); } catch(e){} }

/* Similarity: token-based LCS */
function tokenize(s){ return normLoose(s).split(' ').filter(Boolean); }
function lcsMatched(target, said){
  const a = tokenize(target), b = tokenize(said);
  const dp = Array.from({length:a.length+1}, ()=>new Array(b.length+1).fill(0));
  for (let i=a.length-1;i>=0;i--) for (let j=b.length-1;j>=0;j--)
    dp[i][j] = a[i]===b[j] ? dp[i+1][j+1]+1 : Math.max(dp[i+1][j], dp[i][j+1]);
  // reconstruct matched flags for a
  const matched = new Array(a.length).fill(false);
  let i=0,j=0;
  while (i<a.length && j<b.length){
    if (a[i]===b[j]){ matched[i]=true; i++; j++; }
    else if (dp[i+1][j] >= dp[i][j+1]) i++; else j++;
  }
  return { a, matched, score: a.length ? dp[0][0]/a.length : 0 };
}
function similarity(target, said){ const r = lcsMatched(target, said); return r.score; }
function diffHtml(target, said){
  const r = lcsMatched(target, said);
  return r.a.map((w,i)=> r.matched[i] ? `<span style="color:var(--green-d);font-weight:900">${esc(w)}</span>` : `<span style="color:var(--red-d);font-weight:900;text-decoration:underline">${esc(w)}</span>`).join(' ') || '—';
}

/* ---------------- Topbar & shell ---------------- */
function updateTopbar(){
  const el = $('#topbar'); if (!el) return;
  const hi = heartsInfo();
  const goal = goalXp();
  el.innerHTML = `
    <div class="chip streak" title="Chuỗi ngày học">🔥 ${state.streak}</div>
    <div class="chip gems" title="Đá quý">💎 ${state.gems}</div>
    <div class="chip energy" title="Tim (trả lời sai sẽ mất 1 tim)">${hi.hearts>=5?'❤️':'🩶'} ${hi.hearts}/5</div>
    <div class="chip xp" title="XP hôm nay / mục tiêu">⚡ ${state.daily.xp}/${goal}</div>
    <div class="tb-spacer"></div>
    <button class="icon-btn" title="Đổi sáng/tối" onclick="toggleTheme()">${state.settings.theme==='dark'?'☀️':'🌙'}</button>
  `;
}
function toggleTheme(){ state.settings.theme = state.settings.theme==='dark'?'light':'dark'; applyTheme(); save(); updateTopbar(); }
function applyTheme(){ document.documentElement.setAttribute('data-theme', state.settings.theme==='dark'?'dark':'light'); }

const NAV = [
  {id:'learn',   ico:'🏠', label:'Học',       labelTop:'Học'},
  {id:'review',  ico:'🗂️', label:'Ôn tập',    labelTop:'Ôn tập'},
  {id:'explore', ico:'🧭', label:'Khám phá',  labelTop:'Khám phá'},
  {id:'speak',   ico:'🎤', label:'Phòng nói', labelTop:'Phòng nói'},
  {id:'test',    ico:'🏆', label:'Thi thử',   labelTop:'Thi thử'},
  {id:'stats',   ico:'📊', label:'Hồ sơ',     labelTop:'Hồ sơ'},
  {id:'settings',ico:'⚙️', label:'Cài đặt',   labelTop:'Cài đặt'}
];
let currentView = 'learn';
function navItems(){
  if (state.course === 'chess' && typeof CHESS_NAV !== 'undefined') return CHESS_NAV;
  return NAV;
}
function buildShell(){
  const isChess = state.course === 'chess';
  const nav = navItems();
  const prof = isChess ? (typeof CH !== 'undefined' ? CH().profile : state.profile) : state.profile;
  const lvLabel = isChess ? (typeof CHESS_LEVELS !== 'undefined' && CHESS_LEVELS[prof.level] ? CHESS_LEVELS[prof.level].name : prof.level)
                          : prof.level;
  const sb = $('#sidebar');
  sb.innerHTML = `
    <div class="logo"><span class="logo-ico">${isChess?'♟️':'🌾'}</span><span>Rice Field<br>${isChess?'Chess':'English'}</span></div>
    <button class="switch-course" onclick="showLauncher()">⇄ Đổi môn học</button>
    ${nav.map(n=>`<button class="nav-item" data-nav="${n.id}" onclick="go('${n.id}')"><span class="ni">${n.ico}</span><span>${n.labelTop}</span></button>`).join('')}
    <div class="side-user">
      <div class="row" style="gap:8px"><span style="font-size:1.5rem" id="sideAvatar">${prof.avatar||'🦉'}</span>
      <div><div class="su-name" id="sideName">${esc(prof.name||'Học viên')}</div><div class="su-sub" id="sideLevel">${ist(lvLabel)} · ${state.streak>0?('🔥 '+state.streak+' ngày'):'Bắt đầu ngay'}</div></div></div>
    </div>`;
  const mn = $('#mobileNav');
  const mob = isChess ? ['learn','tactics','openings','play','stats'] : ['learn','review','explore','test','stats'];
  mn.innerHTML = mob.map(id=>{ const n = nav.find(x=>x.id===id); return n ? `<button class="nav-item" data-nav="${id}" onclick="go('${id}')"><span class="ni">${n.ico}</span><span>${n.labelTop}</span></button>` : ''; }).join('');
}
function ist(x){ return String(x==null?'':x); }
function setActiveNav(name){
  const map = {learn:'learn', review:'review', explore:'explore', speak:'speak', test:'test', stats:'stats', settings:'settings'};
  $$('.nav-item').forEach(b=>b.classList.toggle('active', b.dataset.nav === (map[name]||name)));
}
let VIEWS = {};
function go(name, params){
  if (state.course === 'chess' && typeof chessGo === 'function') return chessGo(name, params);
  stopSpeak();
  currentView = name; setActiveNav(name);
  const v = VIEWS[name] || VIEWS.learn;
  $('#view').innerHTML = '';
  v($('#view'), params||{});
  window.scrollTo(0,0);
  updateTopbar();
}

/* ============================================================
   ONBOARDING
   ============================================================ */
const ONB = { step:0, total:6, data:{ name:'', avatar:'🦉', level:'A1', goal:'communication', minutes:20, lessons:3 } };
const GOALS = [
  {id:'communication', ico:'💬', t:'Giao tiếp thành thạo', d:'Nghe – nói tự tin trong đời sống, du lịch, kết bạn'},
  {id:'foundation',    ico:'🌱', t:'Lấy lại gốc tiếng Anh', d:'Bắt đầu từ con số 0, bù mất gốc ngữ pháp & từ vựng'},
  {id:'work',          ico:'💼', t:'Tiếng Anh đi làm',       d:'Email, họp, thuyết trình, phỏng vấn, đàm phán'},
  {id:'ielts',         ico:'🎓', t:'Luyện thi IELTS',        d:'4 kỹ năng + làm quen dạng đề học thuật'},
  {id:'toeic',         ico:'🎯', t:'Luyện thi TOEIC',        d:'Listening – Reading công sở, từ vựng thương mại'}
];
const AVATARS = ['🦉','🐱','🦊','🐼','🐸','🦄','🐯','🐨'];
const PLACEMENT = [
  {q:"___ you a student?", opts:["Am","Is","Are","Be"], a:2},
  {q:"She ___ coffee every morning.", opts:["drink","drinks","drinking","is drink"], a:1},
  {q:"We ___ Ha Long Bay last summer.", opts:["visit","visits","visited","visiting"], a:2},
  {q:"I have worked here ___ 2020.", opts:["for","since","from","at"], a:1},
  {q:"If it rains, we ___ at home.", opts:["stay","stayed","will stay","would stay"], a:2},
  {q:"The report ___ by the team yesterday.", opts:["finish","finished","was finished","is finishing"], a:2},
  {q:"If I ___ the manager, I would change the strategy.", opts:["am","was","were","be"], a:2},
  {q:"Never ___ such a brilliant idea.", opts:["I have seen","have I seen","did I saw","I saw"], a:1},
  {q:"Only after years of practice ___ master the accent.", opts:["she did","did she","she","was she"], a:1},
  {q:"___ the draft, she sent it to the editor.", opts:["Having finished","Finished","Being finish","To finish"], a:0}
];
function renderOnboarding(){
  const ob = $('#onboard'); ob.classList.add('show');
  const s = ONB.step, d = ONB.data;
  let body = '';
  const pct = Math.round((s/ONB.total)*100);
  if (s===0){
    body = `
      <div class="ob-title">👋 Chào mừng đến Rice Field English!</div>
      <div class="ob-sub">Học tiếng Anh theo cách thú vị nhất: <b>Duolingo + MochiVocab + BBC Learning English + British Council + VOA + Elllo + Parroto</b> – gói gọn trong một ứng dụng. Nghe, nói, đọc, viết, ngữ pháp – tất cả đều có!</div>
      <div class="ob-title" style="font-size:1.15rem">Bạn tên là gì?</div>
      <input class="ob-input" id="obName" placeholder="Tên của bạn (Ví Dụ : Rice Field)" value="${esc(d.name)}" maxlength="20" oninput="ONB.data.name=this.value">
      <div style="margin-top:16px;font-weight:800;color:var(--ink-2)">Chọn con vật đồng hành:</div>
      <div class="ob-emoji-pick">${AVATARS.map(a=>`<button class="${d.avatar===a?'sel':''}" onclick="ONB.data.avatar='${a}';renderOnboarding()">${a}</button>`).join('')}</div>
      <div class="ob-note">⏱️ Mất chưa đầy 1 phút để cá nhân hóa lộ trình của bạn. Bạn có thể thay đổi mọi thứ trong phần <b>Cài đặt</b> bất cứ lúc nào.</div>`;
  } else if (s===1){
    body = `
      <div class="ob-title">Trình độ hiện tại của bạn?</div>
      <div class="ob-sub">Chọn trình độ gần nhất với bạn. Chưa chắc? Hãy làm bài kiểm tra xếp lớp 10 câu!</div>
      ${LEVEL_ORDER.map(lv=>{ const L=LEVELS[lv]; return `<button class="ob-opt ${d.level===lv?'sel':''}" onclick="ONB.data.level='${lv}';renderOnboarding()"><span class="ob-ico">${L.icon}</span><span class="ob-t">${L.name}<small>${L.vi} · IELTS ${L.ielts} · TOEIC ${L.toeic}</small></span></button>`; }).join('')}
      <button class="btn btn-blue btn-block" style="margin-top:6px" onclick="startPlacement()">📝 Kiểm tra xếp lớp (2 phút)</button>`;
  } else if (s===2){
    body = `
      <div class="ob-title">Mục tiêu chính của bạn?</div>
      <div class="ob-sub">Rice Field English sẽ ưu tiên nội dung phù hợp với mục tiêu này.</div>
      ${GOALS.map(g=>`<button class="ob-opt ${d.goal===g.id?'sel':''}" onclick="ONB.data.goal='${g.id}';renderOnboarding()"><span class="ob-ico">${g.ico}</span><span class="ob-t">${g.t}<small>${g.d}</small></span></button>`).join('')}`;
  } else if (s===3){
    body = `
      <div class="ob-title">Mỗi ngày bạn có thể học bao lâu?</div>
      <div class="ob-sub">Chọn thời gian thực tế nhất – đều đặn quan trọng hơn nhiều hay ít.</div>
      ${[[10,'☕ 10 phút','Siêu nhẹ nhàng – 1 bài ngắn + ôn từ'],[20,'📖 20 phút','Phổ biến nhất – đủ 1 bài học + ôn tập'],[30,'💪 30 phút','Nghiêm túc – 2 bài + luyện nghe/nói'],[45,'🧠 45 phút','Tăng tốc – học + thực hành cả 5 kỹ năng'],[60,'🔥 60 phút','Cày ngày cày đêm – tiến bộ nhanh nhất']].map(([m,t,sub])=>`<button class="ob-opt ${d.minutes===m?'sel':''}" onclick="ONB.data.minutes=${m};renderOnboarding()"><span class="ob-ico">${m}</span><span class="ob-t">${t}<small>${sub}</small></span></button>`).join('')}`;
  } else if (s===4){
    body = `
      <div class="ob-title">Số bài học mỗi ngày?</div>
      <div class="ob-sub">Đây là số "nút bài học" trên lộ trình bạn muốn hoàn thành mỗi ngày.</div>
      ${[[1,'1 bài / ngày','Khởi động nhẹ'],[2,'2 bài / ngày','Nhịp độ ổn định'],[3,'3 bài / ngày','Rất phổ biến 🔥'],[4,'4 bài / ngày','Quyết tâm cao'],[5,'5 bài / ngày','Thử thách bản thân']].map(([n,t,sub])=>`<button class="ob-opt ${d.lessons===n?'sel':''}" onclick="ONB.data.lessons=${n};renderOnboarding()"><span class="ob-ico">${n}</span><span class="ob-t">${t}<small>${sub}</small></span></button>`).join('')}`;
  } else {
    const L = LEVELS[d.level];
    const g = GOALS.find(x=>x.id===d.goal) || GOALS[0];
    body = `
      <div class="ob-title">Mọi thứ đã sẵn sàng! 🎉</div>
      <div class="ob-sub">Đây là lộ trình riêng của bạn:</div>
      <div class="card">
        <div class="row"><span style="font-size:2rem">${d.avatar}</span><div><b style="font-size:1.15rem">${esc(d.name||'Học viên')}</b><div class="muted" style="font-weight:700">${L.icon} ${L.name} · ${g.ico} ${g.t}</div></div></div>
        <hr style="border:none;border-top:2px solid var(--line);margin:14px 0">
        <div class="grid g3">
          <div class="stat-mini"><b>${d.minutes} phút</b><span>mỗi ngày</span></div>
          <div class="stat-mini"><b>${d.lessons} bài</b><span>mỗi ngày</span></div>
          <div class="stat-mini"><b>${d.minutes*10} XP</b><span>mục tiêu ngày</span></div>
        </div>
        <div class="ob-note" style="margin-top:14px">💡 Lộ trình gồm 16 Unit (A1 → C2, 64 bài học) + kho nội dung Nghe – Nói – Đọc – Viết – Chính tả – Thi thử. Học đều mỗi ngày, sau khi hoàn thành khóa bạn sẽ tự tin giao tiếp cả 5 kỹ năng!</div>
      </div>`;
  }
  ob.innerHTML = `<div class="ob-wrap">
    <div class="ob-top"><div class="progress"><i style="width:${pct}%"></i></div><span class="muted" style="font-weight:900;font-size:.85rem">${s+1}/${ONB.total}</span></div>
    ${body}
    <div class="ob-foot">
      ${s>0?`<button class="btn btn-soft" onclick="ONB.step--;renderOnboarding()">← Quay lại</button>`:`<button class="btn btn-soft" onclick="backToLauncher()">← Đổi môn học</button>`}
      ${s<ONB.total-1
        ? `<button class="btn btn-primary" style="flex:1" onclick="ONB.step++;renderOnboarding()">Tiếp tục</button>`
        : `<button class="btn btn-primary btn-lg" style="flex:1" onclick="finishOnboarding()">🚀 Bắt đầu học ngay!</button>`}
    </div>
  </div>`;
}
function startPlacement(){
  let qi = 0, score = 0, done = 0;
  const renderQ = () => {
    if (qi >= PLACEMENT.length){
      let lv = 'A1';
      if (score >= 10) lv='C2'; else if (score >= 8) lv='C1'; else if (score >= 6) lv='B2'; else if (score >= 4) lv='B1'; else if (score >= 2) lv='A2';
      openModal(`<h2>📝 Kết quả xếp lớp</h2><div class="center" style="margin:14px 0"><div class="big-score" style="font-size:2.6rem">${score}/${PLACEMENT.length}</div><div style="font-weight:800;font-size:1.1rem">Trình độ đề xuất: <span style="color:var(--green)">${LEVELS[lv].name}</span></div><div class="muted" style="font-weight:700">${LEVELS[lv].vi}</div></div>
      <button class="btn btn-primary btn-block" onclick="closeModal();ONB.data.level='${lv}';renderOnboarding()">Áp dụng trình độ ${lv}</button>`);
      return;
    }
    const Q = PLACEMENT[qi];
    openModal(`<div class="muted" style="font-weight:800;font-size:.8rem;margin-bottom:6px">Câu ${qi+1}/${PLACEMENT.length}</div><h2 style="font-size:1.25rem">${Q.q}</h2>
      <div class="option-list">${Q.opts.map((o,i)=>`<button class="option" onclick="window._plAns(${i})"><span class="opt-key">${String.fromCharCode(65+i)}</span>${o}</button>`).join('')}</div>`);
  };
  window._plAns = (i) => {
    const Q = PLACEMENT[qi];
    if (i === Q.a) score++;
    qi++; renderQ();
  };
  renderQ();
}
function finishOnboarding(){
  state.onboarded = true;
  state.course = 'english';
  state.profile.name = (ONB.data.name||'').trim() || 'Học viên';
  state.profile.avatar = ONB.data.avatar;
  state.profile.level = ONB.data.level;
  state.profile.goal = ONB.data.goal;
  state.profile.minutesPerDay = ONB.data.minutes;
  state.profile.lessonsPerDay = ONB.data.lessons;
  save();
  $('#onboard').classList.remove('show');
  buildShell(); applyTheme(); go('learn');
  toast(`Chào ${esc(state.profile.name)}! Chúc bạn học vui 🎉`);
}

/* ============================================================
   COURSE PATH
   ============================================================ */
function getCourse(){
  const groups = [], flat = [];
  for (const u of VOCAB_UNITS){
    const nw = u.words.length, half = Math.ceil(nw/2);
    const nodes = [
      {key:u.id+':v1', kind:'vocab', part:[0, half], label:'Từ vựng', icon:'📖', unit:u},
      {key:u.id+':v2', kind:'vocab', part:[half, nw], label:'Từ vựng', icon:'📚', unit:u},
      {key:u.id+':g',  kind:'grammar', label:u.grammar.title, icon:'🧩', unit:u},
      {key:u.id+':c',  kind:'chest', label:'Kiểm tra chặng', icon:'🎁', unit:u}
    ];
    groups.push({unit:u, nodes});
    nodes.forEach(n=>flat.push(n));
  }
  return {groups, flat};
}
function nodeDone(key){ return !!state.path.done[key]; }
function nodeUnlocked(idx, flat){ return idx===0 || nodeDone(flat[idx-1].key); }
function currentFlatIndex(flat){ for (let i=0;i<flat.length;i++) if (!nodeDone(flat[i].key)) return i; return flat.length; }
function levelProgress(level){
  const {flat} = getCourse();
  const inLv = flat.filter(n=>n.unit.level===level);
  const done = inLv.filter(n=>nodeDone(n.key)).length;
  return {done, total:inLv.length, pct: inLv.length? Math.round(done/inLv.length*100):0};
}
function overallProgress(){
  const {flat} = getCourse();
  const done = flat.filter(n=>nodeDone(n.key)).length;
  return {done, total:flat.length, pct: Math.round(done/flat.length*100)};
}
function checkLevelAchievements(){
  const p = levelProgress('A1');
  if (p.done>=p.total && !state.achievements.a1){ state.achievements.a1 = Date.now(); setTimeout(()=>{ toast('🌱 Tuyệt vời! Bạn đã hoàn thành toàn bộ lộ trình A1!'); confetti(40); }, 700); }
  // unit achievement
  for (const u of VOCAB_UNITS){
    const keys = [u.id+':v1', u.id+':v2', u.id+':g', u.id+':c'];
    if (keys.every(k=>nodeDone(k)) && !state.achievements['unit_'+u.id]){ state.achievements['unit_'+u.id] = Date.now(); if (!state.achievements.unit1){ state.achievements.unit1 = Date.now(); } }
  }
  save();
}

/* ============================================================
   HOME (Learn view)
   ============================================================ */
function pickWordOfDay(){
  const all = []; VOCAB_UNITS.forEach(u=>u.words.forEach((w,i)=>all.push({...w, unit:u.id, idx:i})));
  const dayN = Math.floor((new Date(todayStr()+'T12:00:00'))/86400000);
  return all[dayN % all.length];
}
function dueCount(){ const now = Date.now(); return Object.values(state.srs).filter(x=>x.due<=now).length; }
function ringSvg(pct, size, color, cls){
  const r = (size/2)-7, c = 2*Math.PI*r, off = c*(1-clamp(pct,0,1));
  return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
    <circle class="ring-bg" cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke-width="7"/>
    <circle class="ring-fg" cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke-width="7" style="stroke:${color}" stroke-dasharray="${c}" stroke-dashoffset="${off}"/></svg>`;
}
VIEWS.learn = function(root){
  const {groups, flat} = getCourse();
  const curIdx = currentFlatIndex(flat);
  const cur = flat[Math.min(curIdx, flat.length-1)];
  const goal = goalXp();
  const xpPct = clamp(state.daily.xp/goal, 0, 1);
  const lessonPct = clamp(state.daily.lessons/state.profile.lessonsPerDay, 0, 1);
  const due = dueCount();
  const wod = pickWordOfDay();
  const ov = overallProgress();
  const lvP = levelProgress(state.profile.level);
  const srsN = Object.keys(state.srs).length;

  root.innerHTML = `
  <div class="path-hero">
    <div class="daily-card">
      <div class="row between">
        <div class="dc-title">🎯 Mục tiêu hôm nay <span class="pill pill-green" style="margin-left:4px">${state.profile.lessonsPerDay} bài · ${state.profile.minutesPerDay} phút</span></div>
        ${state.daily.goalMet?'<span class="pill pill-yellow">✅ Hoàn thành!</span>':''}
      </div>
      <div class="dc-rings">
        <div class="ring">${ringSvg(xpPct,86,'var(--green)')}<div class="ring-val">${state.daily.xp}<small>/${goal} XP</small></div></div>
        <div class="ring">${ringSvg(lessonPct,86,'var(--blue)')}<div class="ring-val">${state.daily.lessons}<small>/${state.profile.lessonsPerDay} bài</small></div></div>
        <div class="ring">${ringSvg(clamp(state.streak/7,0,1),86,'var(--orange)')}<div class="ring-val">${state.streak}<small>ngày 🔥</small></div></div>
      </div>
      <div class="row" style="margin-top:16px">
        ${curIdx>=flat.length
          ? (Object.keys(state.srs).length
              ? `<button class="btn btn-primary btn-lg" style="flex:1" onclick="startReviewSession('quick')">🏆 Khóa học hoàn thành! Ôn nhanh 12 từ</button>`
              : `<button class="btn btn-primary btn-lg" style="flex:1" onclick="go('explore')">🏆 Khóa học hoàn thành! Khám phá thêm</button>`)
          : `<button class="btn btn-primary btn-lg" style="flex:1" onclick="startNodeByKey('${cur.key}')">▶ Học tiếp: ${esc(cur.unit.title)}</button>`}
        ${due>0?`<button class="btn btn-blue" onclick="go('review')">🗂️ Ôn ${due} từ</button>`:''}
      </div>
    </div>
    <div style="display:flex;flex-direction:column;gap:14px">
      <div class="word-of-day">
        <div style="font-size:.72rem;font-weight:900;letter-spacing:1px;opacity:.8">✨ TỪ VẪN HAY HÔM NAY</div>
        <div class="wod-word">${esc(wod.w)} ${wod.ipa?`<span class="wod-ipa">${esc(wod.ipa)}</span>`:''}</div>
        <div class="wod-mean">${esc(wod.vi)}</div>
        <div class="wod-ex">“${esc(wod.en)}”</div>
        <div class="row" style="gap:8px">
          <button onclick="speak(${JSON.stringify(wod.w).replace(/"/g,'&quot;')})">🔊 Nghe</button>
          <button onclick="speak(${JSON.stringify(wod.en).replace(/"/g,'&quot;')})">🔊 Nghe ví dụ</button>
        </div>
      </div>
      ${due>0?`<div class="card" style="border-color:var(--orange);background:var(--orange-l)"><b>⏰ ${due} từ đến hạn ôn tập!</b><div class="muted" style="font-weight:700;font-size:.88rem;margin:4px 0 10px">Ôn tập theo phương pháp lặp lại ngắt quãng giúp nhớ từ lâu gấp 3 lần.</div><button class="btn btn-primary btn-sm" onclick="go('review')">Ôn ngay</button></div>`:''}
    </div>
  </div>

  <div class="grid g4" style="margin-bottom:18px">
    <div class="stat-tile"><div class="st-val">${fmtNum(state.xp)}</div><div class="st-lbl">Tổng XP</div></div>
    <div class="stat-tile"><div class="st-val">${srsN}</div><div class="st-lbl">Từ trong sổ tay</div></div>
    <div class="stat-tile"><div class="st-val">${ov.done}/${ov.total}</div><div class="st-lbl">Bài học lộ trình</div></div>
    <div class="stat-tile"><div class="st-val">${state.bestStreak}</div><div class="st-lbl">Chuỗi dài nhất</div></div>
  </div>

  <div class="grid g2" style="margin-bottom:22px">
    <div class="card">
      <div class="row between"><b>🏅 Tiến độ theo kỹ năng</b><span class="pill pill-blue">${state.profile.level}</span></div>
      <div style="margin-top:14px">${skillBars()}</div>
    </div>
    <div class="card">
      <b>🗺️ Lộ trình CEFR của bạn</b>
      <div class="cefr-road">
        ${LEVEL_ORDER.map(lv=>{ const p = levelProgress(lv); const cur = lv===state.profile.level; const done = p.done>=p.total;
          return `<div class="cefr-node ${done?'done':''} ${cur&&!done?'cur':''}"><b>${LEVELS[lv].icon} ${lv}</b><small>${done?'Hoàn thành ✓':(p.done+'/'+p.total+' bài')}</small></div>`; }).join('')}
      </div>
      <div class="muted" style="font-size:.82rem;font-weight:700;margin-top:10px">${LEVELS[state.profile.level].vi}<br>🎯 Chuẩn đầu ra ${state.profile.level}: IELTS ${LEVELS[state.profile.level].ielts} · TOEIC ${LEVELS[state.profile.level].toeic}</div>
    </div>
  </div>

  <div class="row between" style="margin-bottom:10px">
    <h2 style="font-size:1.35rem">📚 Lộ trình học</h2>
    <span class="muted" style="font-weight:800;font-size:.85rem">Hoàn thành ${ov.pct}% khóa học</span>
  </div>
  <div class="progress" style="margin-bottom:22px"><i style="width:${ov.pct}%"></i></div>
  ${groups.map(g=>{
    const u = g.unit;
    const lvColor = LEVELS[u.level].color;
    return `<div class="unit-block">
      <div class="unit-head" style="background:linear-gradient(135deg, ${u.color}, ${shade(u.color,-22)})">
        <div><div class="uh-t">${esc(u.title)}</div><div class="uh-s">${u.level} · ${esc(u.desc)}</div></div>
        <div class="uh-ico">${u.icon}</div>
      </div>
      <div class="path-track">
        ${g.nodes.map((n, i)=>{
          const gi = flat.findIndex(f=>f.key===n.key);
          const done = nodeDone(n.key), unlocked = nodeUnlocked(gi, flat), curNode = gi===curIdx;
          const offset = (gi%2===0)?0:56;
          return `<div class="path-row" style="margin-left:${offset}px">
            ${n.kind!=='chest' ? `
            <div class="node-bubbles">
              <button class="bub" title="Luyện nói nhanh (ví dụ trong bài)" ${unlocked?'':'disabled'} onclick="event.stopPropagation();startQuickSpeak('${u.id}')">🗣️</button>
              <button class="bub ${done?'done-b':''}" title="Từ vựng nhanh (tính giờ)" ${unlocked?'':'disabled'} onclick="event.stopPropagation();startSpeedQuiz('${u.id}')">⚡</button>
            </div>` : ''}
            <div class="node-wrap">
              <button class="node ${done?'done':(unlocked?'unlocked':'locked')} ${curNode?'pulse current':''}" onclick="startNodeByKey('${n.key}')" title="${esc(n.label)}">
                <span class="node-num">${gi+1}</span>
                ${done ? '✓' : (n.kind==='chest' ? '🎁' : esc(n.icon))}
              </button>
              ${n.kind==='chest' && nodeDone(n.key) ? '<div class="node-bubbles"><span style="font-size:.9rem">👑</span></div>' : ''}
            </div>
          </div>`;
        }).join('')}
      </div>
    </div>`;
  }).join('')}
  `;
};
function shade(hex, pct){
  try {
    const n = parseInt(hex.slice(1),16); let r=(n>>16)&255, g=(n>>8)&255, b=n&255;
    r = clamp(Math.round(r + 255*(pct/100)),0,255); g = clamp(Math.round(g + 255*(pct/100)),0,255); b = clamp(Math.round(b + 255*(pct/100)),0,255);
    return '#'+((1<<24)+(r<<16)+(g<<8)+b).toString(16).slice(1);
  } catch(e){ return hex; }
}
function skillBars(){
  const S = state.skillXp;
  const rows = [
    ['🎧','Nghe', S.listening], ['🎤','Nói', S.speaking], ['📖','Đọc', S.reading], ['✍️','Viết', S.writing], ['🧩','Ngữ pháp', S.grammar], ['📚','Từ vựng', S.vocab]
  ];
  const max = Math.max(300, ...rows.map(r=>r[2]));
  return rows.map(([ico, name, v])=>`<div class="skill-row"><span class="sr-ico">${ico}</span><span class="sr-name">${name}</span><div class="progress thin"><i style="width:${Math.round(Math.min(1, v/max)*100)}%;background:${v>0?'var(--green)':'var(--line)'}"></i></div><span class="sr-val">${v}</span></div>`).join('');
}

/* ============================================================
   LAUNCHER — chọn môn học khi vào trang
   ============================================================ */
function courseCards(){
  const enDone = (function(){ const ov = overallProgress(); return { pct: ov.pct, done: ov.done, total: ov.total, sub: state.profile.level + ' · ' + ov.done + '/' + ov.total + ' bài' }; })();
  let chDone = { pct:0, done:0, total:64, sub:'Newbie · 0/64 bài' };
  try {
    const c = CH(), ov = chessOverall();
    chDone = { pct: ov.pct, done: ov.done, total: ov.total, sub: (CHESS_LEVELS[c.profile.level]||{}).name + ' · ' + ov.done + '/' + ov.total + ' bài' };
  } catch(e){}
  return [
    { id:'english', name:'Rice Field English', vi:'Tiếng Anh', icon:'🌾', kicker:'Nghe · Nói · Đọc · Viết · Ngữ pháp',
      grad:'linear-gradient(135deg,#58cc02,#7bd60a)', ring:'#58cc02',
      desc:'Lộ trình A1 → C2 (64 bài), từ vựng SRS, nghe – nói – đọc – viết, TOEIC & IELTS, phòng luyện nói với nhân vật ảo.',
      feats:['Duolingo-style lộ trình','Sổ từ SRS (MochiVocab)','BBC · VOA · Elllo · British Council','TOEIC + IELTS + Parroto roleplay'],
      meta: enDone },
    { id:'chess', name:'Rice Field Chess', vi:'Cờ vua', icon:'♟️', kicker:'Chiến thuật · Khai cuộc · Tàn cuộc',
      grad:'linear-gradient(135deg,#312e81,#7c3aed)', ring:'#7c3aed',
      desc:'Lộ trình Newbie → Hacker (8 cấp, 64 bài), puzzle chiến thuật, khai cuộc kiểu Chessable, tàn cuộc, đấu máy 8 cấp.',
      feats:['Lichess · Chess.com · Chesstempo','Puzzle rating & Puzzle Rush','Khai cuộc lặp lại ngắt quãng','Đấu máy 8 cấp + ván cờ mẫu'],
      meta: chDone }
  ];
}
function showLauncher(){
  stopSpeak();
  let el = $('#launcher');
  if (!el){ el = document.createElement('div'); el.id = 'launcher'; document.body.appendChild(el); }
  const last = state.course;
  el.innerHTML = `
    <div class="launch-wrap">
      <div class="launch-top">
        <div class="launch-brand"><span class="lb-ico">🌾</span><span>Rice Field <b>Academy</b></span></div>
        <button class="icon-btn" title="Đổi sáng/tối" onclick="toggleTheme();showLauncher()">${state.settings.theme==='dark'?'☀️':'🌙'}</button>
      </div>
      <h1 class="launch-title">Hôm nay bạn muốn học gì?</h1>
      <p class="launch-sub">Chọn một khóa học để bắt đầu. Tiến độ, XP, chuỗi ngày và đá quý được dùng chung cho cả hai môn – bạn có thể đổi môn bất cứ lúc nào.</p>
      <div class="launch-grid">
        ${courseCards().map(c=>`
          <button class="course-card" onclick="pickCourse('${c.id}')" style="--grad:${c.grad};--ring:${c.ring}">
            <div class="cc-top">
              <span class="cc-ico">${c.icon}</span>
              <div class="cc-name-wrap"><div class="cc-name">${c.name}</div><div class="cc-kicker">${c.kicker}</div></div>
              ${last===c.id?'<span class="cc-now">Đang học</span>':''}
            </div>
            <div class="cc-desc">${c.desc}</div>
            <div class="cc-feats">${c.feats.map(f=>`<span>✓ ${f}</span>`).join('')}</div>
            <div class="cc-prog">
              <div class="progress thin"><i style="width:${c.meta.pct}%;background:${c.ring}"></i></div>
              <div class="cc-meta"><span>${esc(c.meta.sub)}</span><b>${c.meta.pct}%</b></div>
            </div>
            <div class="cc-cta">${c.meta.done>0?'▶ Học tiếp':'🚀 Bắt đầu học'} ${c.vi} →</div>
          </button>`).join('')}
      </div>
      <div class="launch-note">
        <b>💡 Cách hoạt động:</b> mỗi môn có <b>kiểm tra xếp lớp</b> riêng, bạn tự chọn <b>trình độ hiện tại</b>, <b>thời gian học mỗi ngày</b> và <b>số bài mỗi ngày</b> – tất cả đều chỉnh được trong <b>Cài đặt</b>. Học đều mỗi ngày để giữ chuỗi 🔥 và đạt mục tiêu XP.
      </div>
    </div>`;
  el.classList.add('show');
  document.body.style.overflow = 'hidden';
}
function hideLauncher(){
  const el = $('#launcher');
  if (el){ el.classList.remove('show'); el.innerHTML = ''; }
  document.body.style.overflow = '';
}
function pickCourse(id){
  state.course = id;
  save();
  hideLauncher();
  const onboard = $('#onboard');
  if (id === 'english'){
    buildShell(); applyTheme(); updateTopbar();
    if (!state.onboarded){ ONB.step = 0; ONB.data.name = state.profile.name || ''; renderOnboarding(); }
    else { go('learn', { force:true }); }
  } else {
    buildShell(); applyTheme(); updateTopbar();
    if (!CH().onboarded){ COB.step = 0; COB.data.name = state.profile.name || ''; renderChessOnboarding(); }
    else { chessGo('learn'); }
  }
}
function backToLauncher(){
  const ob = $('#onboard'); if (ob) ob.classList.remove('show');
  showLauncher();
}
