/* ============================================================
   Rice Field English — Skills: Reading, Listening, Dictation, Stories,
   Word books (SRS), Phrasebook, Grammar ref, Writing
   ============================================================ */

/* ---------- shared: highlight vocabulary in passage ---------- */
function renderPassageWithGlossary(paras, glossary, idPrefix){
  let html = paras.map(p=>`<p>${esc(p)}</p>`).join('');
  (glossary||[]).forEach((g, i)=>{
    const re = new RegExp('\\b('+g.w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')\\b', 'i');
    html = html.replace(re, `<span class="hl" data-g="${i}" onclick="showGlossaryPop(event, ${i})">$1</span>`);
  });
  return html;
}
let _curGlossary = [];
function showGlossaryPop(ev, i){
  ev.stopPropagation();
  let pop = $('#dictPop');
  if (!pop){ pop = document.createElement('div'); pop.id='dictPop'; pop.className='dict-pop'; document.body.appendChild(pop);
    document.addEventListener('click', ()=>{ const p = $('#dictPop'); if (p) p.classList.remove('show'); }); }
  const g = _curGlossary[i]; if (!g) return;
  const r = ev.target.getBoundingClientRect();
  pop.innerHTML = `<div class="dp-word">${esc(g.w)}</div><div class="dp-mean">🇻🇳 ${esc(g.vi)}</div>
    <div class="dp-actions"><button class="btn btn-blue btn-sm" onclick="speak(${escapeHtml(JSON.stringify(g.w))})">🔊 Nghe</button></div>`;
  pop.style.left = Math.min(window.innerWidth-330, Math.max(10, r.left-40)) + 'px';
  pop.style.top = (r.bottom + 8 + 150 > window.innerHeight ? r.top - 130 : r.bottom + 8) + 'px';
  pop.classList.add('show');
}

/* ============================================================
   READING VIEW (full-screen reader)
   ============================================================ */
const READER = { item:null, answers:null, opened:false };
function openReader(id){
  const item = READINGS.find(r=>r.id===id); if (!item) return;
  READER.item = item; READER.answers = {}; READER.opened = {q:false}; READER.checked = {};
  _curGlossary = item.glossary || [];
  const ls = $('#lesson'); ls.classList.add('show'); document.body.style.overflow='hidden';
  ls.innerHTML = `
    <div class="ls-top"><button class="ls-close" onclick="closeReader()">✕</button>
      <div class="progress"><i id="rdProg" style="width:0%"></i></div>
      <span class="pill pill-blue">${item.level}</span><span class="muted" style="font-weight:800;font-size:.85rem">⏱ ${item.minutes} phút</span></div>
    <div class="ls-body" id="rdBody"></div>
    <div class="ls-foot"><div class="ls-foot-inner">
      <span class="muted" style="font-weight:800;font-size:.85rem" id="rdStatus">Đọc kỹ đoạn văn rồi trả lời câu hỏi</span>
      <div style="flex:1"></div>
      <button class="btn btn-primary btn-lg" id="rdMain" onclick="readerNext()">LÀM CÂU HỎI →</button>
    </div></div>`;
  readerRender();
}
function closeReader(){ stopSpeak(); document.body.style.overflow=''; $('#lesson').classList.remove('show'); $('#lesson').innerHTML=''; if (currentView==='explore') go('explore',{force:true}); }
const READER_STAGES = ['read','quiz','write','done'];
let _rdStage = 'read';
function readerRender(){
  const item = READER.item; if (!item) return;
  const body = $('#rdBody'); const main = $('#rdMain'); const st = $('#rdStatus');
  const p = $('#rdProg');
  if (_rdStage === 'read'){
    p.style.width = '25%'; st.textContent = 'Bước 1/3 · Đọc & tra từ (chạm từ gạch chân)';
    main.textContent = 'LÀM CÂU HỎI →'; main.disabled = false;
    body.innerHTML = `
      <div class="ls-qhead"><span class="pill pill-blue">📖 Đọc hiểu</span><span class="pill pill-green">${item.level}</span><span style="font-weight:800">${esc(item.title)}</span></div>
      <div class="ls-prompt" style="font-size:1.35rem">${item.icon} ${esc(item.title)}</div>
      <div class="muted" style="font-weight:700;margin-bottom:12px">${esc(item.intro)}</div>
      <div class="reading-passage" id="rdText">${renderPassageWithGlossary(item.paras, item.glossary)}</div>
      <div class="row" style="margin-top:14px">
        <button class="speak-btn" onclick="speak(${escapeHtml(JSON.stringify(item.paras.join(' ')))})">🔊 Nghe đọc toàn bài</button>
        <button class="speak-btn slow" onclick="speak(${escapeHtml(JSON.stringify(item.paras.join(' ')))}, {rate:0.62})">🐢 Đọc chậm</button>
      </div>
      <div class="recall-box" style="margin-top:14px">📌 Từ vựng đáng chú ý: ${(item.glossary||[]).map(g=>`<b>${esc(g.w)}</b> (${esc(g.vi)})`).join(' · ') || '—'}</div>`;
  }
  else if (_rdStage === 'quiz'){
    const qIdx = READER.opened.q || 0;
    const Q = item.questions[qIdx];
    if (!Q){ _rdStage = 'write'; readerRender(); return; }
    p.style.width = (25 + Math.round((qIdx/item.questions.length)*50)) + '%';
    st.textContent = `Bước 2/3 · Câu hỏi ${qIdx+1}/${item.questions.length}`;
    const ans = READER.answers[qIdx];
    const checked = READER.checked[qIdx];
    main.textContent = checked ? 'CÂU TIẾP THEO →' : 'KIỂM TRA'; main.disabled = ans == null;
    body.innerHTML = `
      <div class="ls-qhead"><span class="pill pill-blue">Câu ${qIdx+1}/${item.questions.length}</span></div>
      <div class="ls-prompt" style="font-size:1.25rem">${esc(Q.q)}</div>
      <div class="option-list" id="rdOpts">
        ${Q.opts.map((o,i)=>{
          let cls = '';
          if (checked){ if (i===Q.a) cls='correct'; else if (i===ans) cls='wrong'; }
          else if (i===ans) cls='sel';
          return `<button class="option ${cls}" ${checked?'disabled':''} onclick="readerPick(${i})"><span class="opt-key">${String.fromCharCode(65+i)}</span><span>${esc(o)}</span></button>`;
        }).join('')}
      </div>
      ${checked?`<div class="fb ${ans===Q.a?'good':'bad'}" style="border-radius:16px;border:2px solid;margin-top:14px"><div class="fb-inner" style="padding:0">
        <div class="fb-ico">${ans===Q.a?'🎉':'❌'}</div><div class="fb-t"><b>${ans===Q.a?'Chính xác!':'Chưa đúng'}</b><div class="fb-sol">${esc(Q.ex)}</div></div></div></div>`:''}
      <div class="row" style="margin-top:12px"><button class="btn btn-ghost btn-sm" onclick="readerShowText()">📄 Xem lại đoạn văn</button></div>
      <div id="rdTextBox"></div>`;
  }
  else if (_rdStage === 'write'){
    p.style.width = '80%'; st.textContent = 'Bước 3/3 · Luyện viết';
    main.textContent = 'HOÀN THÀNH BÀI ĐỌC ✓'; main.disabled = false;
    body.innerHTML = `<div class="ls-qhead"><span class="pill pill-orange">✍️ Luyện viết theo bài đọc</span></div>
      <div class="ls-context">${esc(item.writingPrompt)}</div>
      <textarea class="chat-input" id="rdWrite" style="width:100%;min-height:130px;font-size:1rem;line-height:1.6" placeholder="Viết bằng tiếng Anh…"></textarea>`;
  }
  else { readerFinish(); }
}
function readerPick(i){ READER.answers[READER.opened.q||0] = i; readerRender(); }
function readerShowText(){
  const box = $('#rdTextBox'); if (!box) return;
  box.innerHTML = box.innerHTML ? '' : `<div class="reading-passage" style="margin-top:10px;font-size:.98rem">${item_p()}</div>`;
  function item_p(){ return READER.item.paras.map(p=>`<p>${esc(p)}</p>`).join(''); }
}
function readerNext(){
  const item = READER.item; if (!item) return;
  if (_rdStage === 'read'){ _rdStage='quiz'; readerRender(); return; }
  if (_rdStage === 'quiz'){
    const qIdx = READER.opened.q || 0;
    if (!READER.checked[qIdx]){
      if (READER.answers[qIdx] == null) return;
      READER.checked[qIdx] = true;
      const ok = READER.answers[qIdx] === item.questions[qIdx].a;
      if (ok){ sfxGood(); addXp(10, 'reading'); } else sfxBad();
      readerRender(); return;
    }
    if (qIdx+1 < item.questions.length){ READER.opened.q = qIdx+1; readerRender(); }
    else { _rdStage='write'; readerRender(); }
    return;
  }
  if (_rdStage === 'write'){
    const ta = $('#rdWrite'); const txt = ta ? ta.value.trim() : '';
    if (txt && txt.split(/\s+/).length >= 5){
      state.writingLog.push({text:txt, ts:Date.now(), prompt:'Reading: '+item.title});
      addXp(15, 'writing');
    }
    _rdStage = 'done'; readerRender(); return;
  }
}
function readerFinish(){
  const item = READER.item;
  const first = !state.readDone[item.id];
  if (first){ state.readDone[item.id] = Date.now(); addXp(20, 'reading'); }
  markActive(); save(); checkAchievements();
  const ls = $('#lesson');
  const total = item.questions.length;
  const correct = item.questions.reduce((n,q,i)=> n + (READER.answers[i]===q.a?1:0), 0);
  ls.innerHTML = `<div class="ls-body" style="display:flex;align-items:center;justify-content:center"><div class="lc-wrap">
    <div style="font-size:76px">📖</div>
    <div class="lc-title" style="color:var(--blue-d)">Đọc xong bài!</div>
    <div class="lc-sub">${esc(item.title)}</div>
    <div class="lc-stats">
      <div class="lc-stat blue"><small>Trả lời đúng</small>✅ ${correct}/${total}</div>
      <div class="lc-stat gold"><small>XP nhận được</small>⚡ ${correct*10 + (first?20:0) + 15}</div>
      <div class="lc-stat green"><small>Kỹ năng</small>📖 Đọc + Viết</div>
    </div>
    <button class="btn btn-primary btn-lg" onclick="closeReader()">HOÀN THÀNH</button>
  </div></div>`;
  sfxWin(); confetti(30);
}

/* ============================================================
   LISTENING VIEW (full-screen player)
   ============================================================ */
const LST = { item:null, idx:0, playing:false, answers:{}, checked:{}, showScript:false, stage:'listen' };
function openListening(id){
  const item = LISTENINGS.find(l=>l.id===id); if (!item) return;
  LST.item = item; LST.idx = 0; LST.answers = {}; LST.checked = {}; LST.showScript = false; LST.stage = 'listen'; LST.playing = false;
  const ls = $('#lesson'); ls.classList.add('show'); document.body.style.overflow='hidden';
  ls.innerHTML = `
    <div class="ls-top"><button class="ls-close" onclick="closeListening()">✕</button>
      <div class="progress"><i id="lsProg" style="width:0%"></i></div>
      <span class="pill pill-blue">${item.level}</span></div>
    <div class="ls-body" id="ltBody"></div>
    <div class="ls-foot"><div class="ls-foot-inner">
      <span class="muted" style="font-weight:800;font-size:.85rem" id="ltStatus"></span>
      <div style="flex:1"></div>
      <button class="btn btn-primary btn-lg" id="ltMain" onclick="listenNext()">KIỂM TRA</button>
    </div></div>`;
  listenRender();
}
function closeListening(){ stopSpeak(); LST.playing=false; document.body.style.overflow=''; $('#lesson').classList.remove('show'); $('#lesson').innerHTML=''; if (currentView==='explore') go('explore',{force:true}); }
function listenRender(){
  const item = LST.item; if (!item) return;
  const body = $('#ltBody'); const main = $('#ltMain'); const st = $('#ltStatus'); const pr = $('#lsProg');
  if (LST.stage === 'listen'){
    pr.style.width = '12%'; st.textContent = `Bước 1/3 · Nghe hội thoại (${item.segs.length} lượt lời)`;
    main.textContent = 'TÔI ĐÃ NGHE XONG →'; main.disabled = false;
    body.innerHTML = `
      <div class="ls-qhead"><span class="pill pill-blue">🎧 Nghe hiểu</span><span class="pill pill-green">${item.level}</span><span style="font-weight:800">${esc(item.title)}</span></div>
      <div class="ls-prompt" style="font-size:1.35rem">${item.icon} ${esc(item.title)}</div>
      <div class="muted" style="font-weight:700;margin-bottom:12px">${esc(item.intro)}</div>
      <div class="center" style="margin:18px 0">
        <button class="speak-btn big" id="ltPlayBig" onclick="listenToggle()">${LST.playing?'⏸':'▶'}</button>
        <div class="row" style="justify-content:center;margin-top:14px">
          <button class="speak-btn slow" onclick="listenPlayAll(0.62)">🐢 Nghe chậm</button>
          <button class="speak-btn slow" onclick="listenToggleScript()">📜 ${LST.showScript?'Ẩn lời thoại':'Xem lời thoại'}</button>
        </div>
        <div class="muted" style="font-weight:700;font-size:.85rem;margin-top:10px">Nghe 2 lần trước khi xem lời thoại sẽ hiệu quả hơn nhé!</div>
      </div>
      <div class="transcript-box ${LST.showScript?'':'hidden'}" id="ltScript">
        ${item.segs.map((s,i)=>`<div class="t-line" onclick="speak(${escapeHtml(JSON.stringify(s.t))})"><span class="t-spk">${esc(s.spk)}:</span><span>${esc(s.t)}</span></div>`).join('')}
      </div>
      <div class="ls-qhead" style="margin-top:16px"><span class="pill pill-purple">🎤 Luyện nói theo (Shadowing)</span></div>
      <div class="muted" style="font-weight:700;font-size:.9rem;margin-bottom:8px">Nghe từng câu rồi nhắc lại to – kỹ thuật shadowing giúp tăng phản xạ nói!</div>
      ${item.shadow.map((s,i)=>`<div class="card" style="margin-bottom:10px;display:flex;align-items:center;gap:12px;flex-wrap:wrap"><span style="font-weight:800;flex:1;min-width:200px">“${esc(s)}”</span>
        <button class="btn btn-blue btn-sm" onclick="speak(${escapeHtml(JSON.stringify(s))}, {rate:0.85})">🔊 Nghe</button>
        <button class="btn btn-soft btn-sm" onclick="shadowSpeak(${i})">🎤 Nhắc lại</button></div>`).join('')}`;
  }
  else if (LST.stage === 'quiz'){
    const Q = item.questions[LST.idx];
    if (!Q){ LST.stage='done'; listenRender(); return; }
    pr.style.width = (15 + Math.round((LST.idx/item.questions.length)*70)) + '%';
    st.textContent = `Bước 2/3 · Câu hỏi ${LST.idx+1}/${item.questions.length}`;
    const ans = LST.answers[LST.idx]; const checked = LST.checked[LST.idx];
    main.textContent = checked ? 'CÂU TIẾP THEO →' : 'KIỂM TRA'; main.disabled = ans==null;
    body.innerHTML = `
      <div class="row" style="margin-bottom:10px">
        <button class="speak-btn" onclick="listenPlayAll()">🔊 Nghe lại toàn bộ</button>
        <button class="speak-btn slow" onclick="listenToggleScript()">📜 ${LST.showScript?'Ẩn lời thoại':'Lời thoại'}</button>
      </div>
      <div class="transcript-box ${LST.showScript?'':'hidden'}" style="margin-bottom:12px">${item.segs.map(s=>`<div class="t-line"><span class="t-spk">${esc(s.spk)}:</span><span>${esc(s.t)}</span></div>`).join('')}</div>
      <div class="ls-qhead"><span class="pill pill-blue">Câu ${LST.idx+1}/${item.questions.length}</span></div>
      <div class="ls-prompt" style="font-size:1.2rem">${esc(Q.q)}</div>
      <div class="option-list">
        ${Q.opts.map((o,i)=>{ let cls=''; if (checked){ if (i===Q.a) cls='correct'; else if (i===ans) cls='wrong'; } else if (i===ans) cls='sel';
          return `<button class="option ${cls}" ${checked?'disabled':''} onclick="listenPick(${i})"><span class="opt-key">${String.fromCharCode(65+i)}</span><span>${esc(o)}</span></button>`; }).join('')}
      </div>
      ${checked?`<div class="fb ${ans===Q.a?'good':'bad'}" style="border-radius:16px;border:2px solid;margin-top:14px"><div class="fb-inner" style="padding:0"><div class="fb-ico">${ans===Q.a?'🎉':'❌'}</div><div class="fb-t"><b>${ans===Q.a?'Chính xác!':'Chưa đúng'}</b><div class="fb-sol">${esc(Q.ex)}</div></div></div></div>`:''}`;
  }
  else { listenFinish(); }
}
function listenPlayAll(rate){
  const item = LST.item; if (!item) return;
  LST.playing = true; const big = $('#ltPlayBig'); if (big) big.textContent = '⏸';
  speakLines(item.segs.map(s=>({t:s.t, rate})), { onDone: ()=>{ LST.playing=false; const b=$('#ltPlayBig'); if (b) b.textContent='▶'; } });
}
function listenToggle(){
  if (LST.playing){ stopSpeak(); LST.playing=false; const b=$('#ltPlayBig'); if (b) b.textContent='▶'; }
  else { listenPlayAll(); }
}
function listenToggleScript(){ LST.showScript = !LST.showScript; listenRender(); }
function listenPick(i){ LST.answers[LST.idx] = i; listenRender(); }
function listenNext(){
  if (LST.stage === 'listen'){ LST.stage='quiz'; LST.idx=0; listenRender(); return; }
  if (LST.stage === 'quiz'){
    const Q = LST.item.questions[LST.idx];
    if (!LST.checked[LST.idx]){
      if (LST.answers[LST.idx] == null) return;
      LST.checked[LST.idx] = true;
      if (LST.answers[LST.idx]===Q.a){ sfxGood(); addXp(10,'listening'); } else sfxBad();
      listenRender(); return;
    }
    if (LST.idx+1 < LST.item.questions.length){ LST.idx++; listenRender(); }
    else { LST.stage='done'; listenRender(); }
  }
}
function listenFinish(){
  const item = LST.item;
  const first = !state.listenDone[item.id];
  if (first){ state.listenDone[item.id] = Date.now(); addXp(20, 'listening'); }
  markActive(); save(); checkAchievements();
  const correct = item.questions.reduce((n,q,i)=> n + (LST.answers[i]===q.a?1:0), 0);
  const ls = $('#lesson');
  ls.innerHTML = `<div class="ls-body" style="display:flex;align-items:center;justify-content:center"><div class="lc-wrap">
    <div style="font-size:76px">🎧</div>
    <div class="lc-title" style="color:var(--blue-d)">Nghe xong bài!</div>
    <div class="lc-sub">${esc(item.title)}</div>
    <div class="lc-stats">
      <div class="lc-stat blue"><small>Trả lời đúng</small>✅ ${correct}/${item.questions.length}</div>
      <div class="lc-stat gold"><small>XP nhận được</small>⚡ ${correct*10 + (first?20:0)}</div>
      <div class="lc-stat green"><small>Kỹ năng</small>🎧 Nghe + Nói</div>
    </div>
    <button class="btn btn-primary btn-lg" onclick="closeListening()">HOÀN THÀNH</button>
  </div></div>`;
  sfxWin(); confetti(30);
}
/* Shadowing quick record (uses STT) */
function shadowSpeak(i){
  const s = LST.item.shadow[i]; if (!s) return;
  if (!sttSupported()){ toast('Micro không khả dụng – hãy nghe và tự nhắc lại nhé!'); return; }
  toast('🎙️ Đang nghe bạn nhắc lại…');
  startSTT((alts)=>{
    let best = {score:-1, text:''};
    alts.forEach(a=>{ const sc = similarity(s, a); if (sc>best.score) best={score:sc, text:a}; });
    const pct = Math.round(best.score*100);
    if (pct >= 70){ sfxGood(); addXp(8, 'speaking'); toast(`🌟 Shadowing tốt (${pct}%)! +8 XP`); }
    else toast(`Bạn nói: “${esc(best.text)}” – khớp ${pct}%. Thử lại nhé!`);
  }, ()=>{}, (err)=>{ toast('Không ghi âm được ('+err+'). Hãy kiểm tra quyền micro.'); });
}

/* ============================================================
   DICTATION (Chép chính tả)
   ============================================================ */
const DIC = { item:null, results:[], idx:0, attempts:0 };
function openDictation(id){
  const item = DICTATIONS.find(d=>d.id===id); if (!item) return;
  DIC.item = item; DIC.results = []; DIC.attempts = 0;
  const ls = $('#lesson'); ls.classList.add('show'); document.body.style.overflow='hidden';
  ls.innerHTML = `
    <div class="ls-top"><button class="ls-close" onclick="closeDictation()">✕</button><div class="progress"><i id="dcProg" style="width:0%"></i></div><span class="pill pill-purple">${item.level}</span></div>
    <div class="ls-body">
      <div class="ls-qhead"><span class="pill pill-purple">⌨️ Chép chính tả</span><span class="muted" style="font-weight:800">${item.icon}</span></div>
      <div class="row" style="margin:10px 0">
        <button class="speak-btn big" onclick="speak(${escapeHtml(JSON.stringify(item.t))})">🔊</button>
        <div>
          <button class="speak-btn slow" onclick="speak(${escapeHtml(JSON.stringify(item.t))}, {rate:0.6})">🐢 Nghe chậm</button>
          <div class="muted" style="font-weight:700;font-size:.82rem;margin-top:6px">Nghe và gõ lại chính xác câu bạn nghe được</div>
        </div>
      </div>
      <textarea class="chat-input" id="dcInput" style="width:100%;min-height:84px;font-size:1.08rem;font-weight:700" placeholder="Gõ câu bạn nghe được…" oninput="dictInput()"></textarea>
      <div id="dcFb"></div>
      <div class="dict-progress" id="dcProgDots"></div>
    </div>
    <div class="ls-foot"><div class="ls-foot-inner">
      <span class="muted" style="font-weight:800;font-size:.85rem" id="dcStatus">Gõ câu trả lời rồi bấm Kiểm tra</span>
      <div style="flex:1"></div>
      <button class="btn btn-primary btn-lg" id="dcMain" onclick="dictCheck()" disabled>KIỂM TRA</button>
    </div></div>`;
  dictRenderDots();
  setTimeout(()=>speak(item.t), 350);
}
function closeDictation(){ stopSpeak(); document.body.style.overflow=''; $('#lesson').classList.remove('show'); $('#lesson').innerHTML=''; if (currentView==='explore') go('explore',{force:true}); }
function dictRenderDots(){
  const dots = $('#dcProgDots'); if (!dots || !DIC.item) return;
  const cur = DIC.idx;
  const list = [cur-1, cur, cur+1].filter(i=>i>=0);
  dots.innerHTML = list.map(i=>{
    if (i < cur){
      const r = DIC.results[i];
      return `<div class="dp-i ${r&&r.ok?'ok':'no'}" title="Câu ${i+1}"></div>`;
    }
    if (i===cur) return `<div class="dp-i cur"></div>`;
    return `<div class="dp-i"></div>`;
  }).join('') + `<span style="font-size:.78rem;font-weight:800;color:var(--ink-3);align-self:center">Câu ${cur+1}/${DICTATIONS.length}</span>`;
}
function dictInput(){ const v = $('#dcInput').value.trim(); const b = $('#dcMain'); if (b) b.disabled = !v; }
function dictCheck(){
  const item = DIC.item; if (!item) return;
  const main = $('#dcMain');
  if (main.textContent === 'CÂU TIẾP THEO →'){ dictNext(); return; }
  const val = $('#dcInput').value.trim(); if (!val) return;
  const target = item.t.replace(/[.,!?]/g,'');
  const sim = similarity(target, val);
  const ok = sim >= 0.92;
  const fb = $('#dcFb');
  DIC.results[DIC.idx] = {ok, sim};
  const diff = diffHtml(target, val);
  fb.innerHTML = `<div class="fb ${ok?'good':'bad'}" style="border-radius:16px;border:2px solid;margin-top:12px"><div class="fb-inner" style="padding:0">
    <div class="fb-ico">${ok?'🎉':'❌'}</div>
    <div class="fb-t"><b>${ok?'Chính xác!':'Chưa đúng hết ('+Math.round(sim*100)+'%)'}</b>
      <div class="fb-sol">${diff}</div>
      <div class="fb-sol" style="font-weight:600;color:var(--ink-2)">${esc(item.t)} — ${esc(item.vi)}</div></div></div></div>`;
  $('#dcInput').disabled = true;
  main.textContent = 'CÂU TIẾP THEO →';
  main.onclick = ()=>dictNext();
  if (ok){ sfxGood(); addXp(12, 'listening'); state.totals.dictSentences++; } else sfxBad();
  save(); checkAchievements();
  dictRenderDots();
}
function dictNext(){
  if (DIC.idx + 1 >= DICTATIONS.length){ dictFinish(); return; }
  DIC.idx++; DIC.item = DICTATIONS[DIC.idx];
  const ls = $('#lesson');
  ls.innerHTML = ls.innerHTML; // keep shell
  const body = $('.ls-body');
  // rebuild content for next item
  ls.querySelector('.ls-body').innerHTML = `
      <div class="ls-qhead"><span class="pill pill-purple">⌨️ Chép chính tả</span><span class="muted" style="font-weight:800">${DIC.item.icon}</span></div>
      <div class="row" style="margin:10px 0">
        <button class="speak-btn big" onclick="speak(${escapeHtml(JSON.stringify(DIC.item.t))})">🔊</button>
        <div>
          <button class="speak-btn slow" onclick="speak(${escapeHtml(JSON.stringify(DIC.item.t))}, {rate:0.6})">🐢 Nghe chậm</button>
          <div class="muted" style="font-weight:700;font-size:.82rem;margin-top:6px">Nghe và gõ lại chính xác câu bạn nghe được</div>
        </div>
      </div>
      <textarea class="chat-input" id="dcInput" style="width:100%;min-height:84px;font-size:1.08rem;font-weight:700" placeholder="Gõ câu bạn nghe được…" oninput="dictInput()"></textarea>
      <div id="dcFb"></div>
      <div class="dict-progress" id="dcProgDots"></div>`;
  const main = $('#dcMain'); main.textContent = 'KIỂM TRA'; main.disabled = true; main.onclick = ()=>dictCheck();
  const p = $('#dcProg'); if (p) p.style.width = Math.round(DIC.idx/DICTATIONS.length*100)+'%';
  dictRenderDots();
  setTimeout(()=>speak(DIC.item.t), 350);
}
function dictFinish(){
  stopSpeak();
  const okN = DIC.results.filter(r=>r&&r.ok).length;
  state.dictDone[todayStr()] = (state.dictDone[todayStr()]||0) + okN;
  addXp(15, 'listening');
  markActive(); save(); checkAchievements();
  const ls = $('#lesson');
  ls.innerHTML = `<div class="ls-body" style="display:flex;align-items:center;justify-content:center"><div class="lc-wrap">
    <div style="font-size:76px">⌨️</div>
    <div class="lc-title" style="color:var(--purple-d)">Phiên chính tả kết thúc!</div>
    <div class="lc-sub">Nghe – chép chính tả rèn luyện cả tai nghe lẫn chính tả</div>
    <div class="lc-stats">
      <div class="lc-stat blue"><small>Chính xác</small>✅ ${okN}/${DICTATIONS.length}</div>
      <div class="lc-stat gold"><small>XP</small>⚡ ${okN*12+15}</div>
      <div class="lc-stat green"><small>Chuỗi</small>🔥 ${state.streak} ngày</div>
    </div>
    <button class="btn btn-primary btn-lg" onclick="closeDictation()">HOÀN THÀNH</button>
  </div></div>`;
  sfxWin(); confetti(30);
}

/* ============================================================
   STORY READER (truyện tương tác – nghe từng câu, dịch từng câu)
   ============================================================ */
const STY = { item:null, lineIdx:-1, showVi:true, stage:'read', answers:{}, checked:{}, qIdx:0 };
function openStory(id){
  const item = STORIES.find(s=>s.id===id); if (!item) return;
  STY.item = item; STY.lineIdx = -1; STY.stage = 'read'; STY.answers = {}; STY.checked = {}; STY.qIdx = 0;
  const ls = $('#lesson'); ls.classList.add('show'); document.body.style.overflow='hidden';
  ls.innerHTML = `
    <div class="ls-top"><button class="ls-close" onclick="closeStory()">✕</button><div class="progress"><i id="stProg" style="width:5%"></i></div><span class="pill pill-purple">${item.level}</span></div>
    <div class="ls-body" id="stBody"></div>
    <div class="ls-foot"><div class="ls-foot-inner">
      <span class="muted" style="font-weight:800;font-size:.85rem" id="stStatus"></span>
      <div style="flex:1"></div>
      <button class="btn btn-primary btn-lg" id="stMain" onclick="storyNext()">ĐỌC TRUYỆN →</button>
    </div></div>`;
  storyRender();
}
function closeStory(){ stopSpeak(); document.body.style.overflow=''; $('#lesson').classList.remove('show'); $('#lesson').innerHTML=''; if (currentView==='explore') go('explore',{force:true}); }
function storyRender(){
  const item = STY.item; if (!item) return;
  if (STY.stage === 'done'){ storyFinish(); return; }
  const body = $('#stBody'), main = $('#stMain'), st = $('#stStatus'), pr = $('#stProg');
  if (STY.stage === 'read'){
    pr.style.width = '8%'; st.textContent = `Truyện tương tác · chạm câu để nghe · ${item.lines.length} câu`;
    main.textContent = 'TÔI ĐÃ ĐỌC XONG →'; main.disabled = false;
    body.innerHTML = `
      <div class="ls-qhead"><span class="pill pill-purple">📚 Truyện tương tác</span><span class="pill pill-green">${item.level}</span><span style="font-weight:800">${esc(item.title)}</span></div>
      <div class="ls-prompt" style="font-size:1.35rem">${item.icon} ${esc(item.title)}</div>
      <div class="muted" style="font-weight:700;margin-bottom:10px">${esc(item.desc)}</div>
      <div class="row" style="margin-bottom:12px">
        <button class="speak-btn" onclick="storyPlayAll()">🔊 Nghe cả truyện</button>
        <button class="speak-btn slow" onclick="STY.showVi=!STY.showVi;storyRender()">🇻🇳 ${STY.showVi?'Ẩn bản dịch':'Hiện bản dịch'}</button>
        <button class="speak-btn slow" onclick="stopSpeak()">⏹ Dừng</button>
      </div>
      <div id="stLines">${item.lines.map((L,i)=>`
        <div class="reading-passage" id="stL${i}" style="margin-bottom:8px;cursor:pointer;${STY.lineIdx===i?'border-color:var(--green);background:var(--green-l)':''}" onclick="storyPlayLine(${i})">
          <span style="font-weight:800;font-size:1.05rem">${esc(L.t)}</span>
          ${STY.showVi?`<div class="muted" style="font-weight:700;font-size:.88rem;margin-top:4px">${esc(L.vi)}</div>`:''}
        </div>`).join('')}</div>`;
  }
  else if (STY.stage === 'quiz'){
    const Q = item.questions[STY.qIdx];
    if (!Q){ STY.stage='done'; storyRender(); return; }
    pr.style.width = (70 + Math.round(STY.qIdx/item.questions.length*25))+'%';
    st.textContent = `Kiểm tra hiểu truyện ${STY.qIdx+1}/${item.questions.length}`;
    const ans = STY.answers[STY.qIdx]; const checked = STY.checked[STY.qIdx];
    main.textContent = checked ? 'CÂU TIẾP THEO →' : 'KIỂM TRA'; main.disabled = ans==null;
    body.innerHTML = `
      <div class="ls-qhead"><span class="pill pill-purple">Câu ${STY.qIdx+1}/${item.questions.length}</span></div>
      <div class="ls-prompt" style="font-size:1.2rem">${esc(Q.q)}</div>
      <div class="option-list">${Q.opts.map((o,i)=>{ let cls=''; if (checked){ if (i===Q.a) cls='correct'; else if (i===ans) cls='wrong'; } else if (i===ans) cls='sel';
        return `<button class="option ${cls}" ${checked?'disabled':''} onclick="storyPick(${i})"><span class="opt-key">${String.fromCharCode(65+i)}</span><span>${esc(o)}</span></button>`; }).join('')}</div>
      ${checked?`<div class="fb ${ans===Q.a?'good':'bad'}" style="border-radius:16px;border:2px solid;margin-top:14px"><div class="fb-inner" style="padding:0"><div class="fb-ico">${ans===Q.a?'🎉':'❌'}</div><div class="fb-t"><b>${ans===Q.a?'Chính xác!':'Chưa đúng'}</b><div class="fb-sol">${esc(Q.ex)}</div></div></div></div>`:''}`;
  }
}
function storyPlayLine(i){
  STY.lineIdx = i;
  const item = STY.item; if (!item) return;
  $$('#stLines .reading-passage').forEach((el,k)=>{ el.style.borderColor = k===i?'var(--green)':''; el.style.background = k===i?'var(--green-l)':''; });
  speak(item.lines[i].t, { rate: 0.88 });
}
function storyPlayAll(){
  const item = STY.item; if (!item) return;
  speakLines(item.lines.map(l=>({t:l.t, rate:0.88})), { gap: 300, onLine:(i)=>{ STY.lineIdx=i; $$('#stLines .reading-passage').forEach((el,k)=>{ el.style.borderColor = k===i?'var(--green)':''; el.style.background = k===i?'var(--green-l)':''; }); const el = $('#stL'+i); if (el) el.scrollIntoView({block:'center', behavior:'smooth'}); } });
}
function storyPick(i){ STY.answers[STY.qIdx] = i; storyRender(); }
function storyNext(){
  if (STY.stage === 'read'){ STY.stage='quiz'; STY.qIdx = 0; storyRender(); return; }
  if (STY.stage === 'quiz'){
    const Q = STY.item.questions[STY.qIdx];
    if (!STY.checked[STY.qIdx]){
      if (STY.answers[STY.qIdx]==null) return;
      STY.checked[STY.qIdx] = true;
      if (STY.answers[STY.qIdx]===Q.a){ sfxGood(); addXp(8,'reading'); } else sfxBad();
      storyRender(); return;
    }
    if (STY.qIdx+1 < STY.item.questions.length){ STY.qIdx++; storyRender(); }
    else { STY.stage='done'; storyRender(); }
  }
}
function storyFinish(){
  const item = STY.item;
  const first = !state.storiesDone[item.id];
  if (first){ state.storiesDone[item.id] = Date.now(); addXp(25, 'reading'); addXp(10, 'listening'); }
  markActive(); save(); checkAchievements();
  const correct = item.questions.reduce((n,q,i)=> n + (STY.answers[i]===q.a?1:0), 0);
  const ls = $('#lesson');
  ls.innerHTML = `<div class="ls-body" style="display:flex;align-items:center;justify-content:center"><div class="lc-wrap">
    <div style="font-size:76px">${item.icon}</div>
    <div class="lc-title" style="color:var(--purple-d)">Hết truyện rồi!</div>
    <div class="lc-sub">${esc(item.title)}</div>
    <div class="lc-stats">
      <div class="lc-stat blue"><small>Hiểu truyện</small>✅ ${correct}/${item.questions.length}</div>
      <div class="lc-stat gold"><small>XP</small>⚡ ${correct*8 + (first?35:0)}</div>
      <div class="lc-stat green"><small>Kỹ năng</small>📖 Đọc + 🎧 Nghe</div>
    </div>
    <button class="btn btn-primary btn-lg" onclick="closeStory()">HOÀN THÀNH</button>
  </div></div>`;
  sfxWin(); confetti(30);
}

/* ============================================================
   SRS REVIEW & FLASHCARDS (Mochi-style spaced repetition)
   ============================================================ */
const SRS = { queue:[], idx:0, flipped:false, doneN:0, correctN:0, mode:'due' };
function srsGrade(k, g){
  // g: 0 again, 1 hard, 2 good, 3 easy
  const now = Date.now();
  const DAY = 24*3600*1000;
  if (g === 0){ k.lapses++; k.level = 0; k.interval = 0; k.ease = Math.max(1.3, k.ease-0.2); k.due = now + 5*60*1000; }
  else {
    k.level = Math.min(9, k.level+1);
    if (g===1){ k.ease = Math.max(1.3, k.ease-0.15); k.interval = k.level===1 ? DAY : Math.max(1, k.interval*1.2); }
    else if (g===2){ k.interval = k.level<=1 ? DAY : k.level===2 ? 3*DAY : Math.round(k.interval*k.ease); }
    else { k.ease = Math.min(3.0, k.ease+0.15); k.interval = k.level===1 ? 2*DAY : Math.round(Math.max(2*DAY, k.interval*k.ease*1.3)); }
    k.due = now + k.interval;
  }
  k.reps++; k.last = now;
}
function startReviewSession(mode){
  ensureToday();
  const now = Date.now();
  let keys = Object.keys(state.srs);
  if (mode === 'due') keys = keys.filter(k=>state.srs[k].due <= now);
  if (mode === 'due' && keys.length === 0){ toast('🎉 Không có từ nào đến hạn ôn! Học bài mới để thêm từ nhé.'); return; }
  keys.sort((a,b)=> state.srs[a].due - state.srs[b].due);
  if (mode !== 'due') keys = shuffle(keys).slice(0, 12);
  const items = keys.map(k=>({k, ...state.srs[k]}));
  SRS.queue = items.map(it=>({ ...it, qtype: pick(['flip','flip','choice']) }));
  SRS.idx = 0; SRS.doneN = 0; SRS.correctN = 0; SRS.mode = mode; SRS.flipped = false;
  const ls = $('#lesson'); ls.classList.add('show'); document.body.style.overflow='hidden';
  ls.innerHTML = `
    <div class="ls-top"><button class="ls-close" onclick="closeReview()">✕</button><div class="progress"><i id="srProg" style="width:0%"></i></div><span class="pill pill-orange">🗂️ Ôn tập SRS</span></div>
    <div class="ls-body" id="srBody"></div>
    <div class="ls-foot"><div class="ls-foot-inner"><span class="muted" style="font-weight:800;font-size:.85rem" id="srStatus"></span><div style="flex:1"></div><button class="btn btn-primary btn-lg" id="srNext" onclick="srsNextCard()" disabled>TIẾP →</button></div></div>`;
  srsRenderCard();
}
function closeReview(){ stopSpeak(); document.body.style.overflow=''; $('#lesson').classList.remove('show'); $('#lesson').innerHTML=''; if (currentView==='review') go('review',{force:true}); }
function srsRenderCard(){
  const it = SRS.queue[SRS.idx];
  const body = $('#srBody'), st = $('#srStatus'), pr = $('#srProg'), next = $('#srNext');
  if (!it){ srsFinish(); return; }
  SRS.flipped = false; next.disabled = true; next.textContent = 'TIẾP →'; next.onclick = ()=>srsNextCard();
  pr.style.width = Math.round(SRS.idx/SRS.queue.length*100)+'%';
  st.textContent = `Thẻ ${SRS.idx+1}/${SRS.queue.length} · ${SRS.mode==='due'?'Đến hạn ôn':'Ôn nhanh'}`;
  if (it.qtype === 'choice'){
    // quick multiple choice
    const pool = Object.values(state.srs).filter(x=>x.w!==it.w && x.vi!==it.vi);
    const dis = shuffle(pool).slice(0,3).map(x=>x.vi);
    while (dis.length < 3) dis.push(pick(['khác','mới','chưa rõ']));
    const opts = shuffle([it.vi, ...dis]);
    body.innerHTML = `<div class="ls-qhead"><span class="pill pill-purple">Chọn nghĩa đúng</span></div>
      <div class="flash-wrap"><div style="min-height:auto" class="flash-face front" style="position:relative;min-height:180px">
        <div class="ff-word">${esc(it.w)}</div>${it.ipa?`<div class="word-ipa">${esc(it.ipa)}</div>`:''}
        <button class="speak-btn" style="margin-top:10px" onclick="event.stopPropagation();speak(${escapeHtml(JSON.stringify(it.w))})">🔊 Nghe</button>
      </div></div>
      <div class="option-list" id="srOpts">${opts.map((o,i)=>`<button class="option" onclick="srsChoice(${i}, ${escapeHtml(JSON.stringify(o))}, ${escapeHtml(JSON.stringify(it.vi))})"><span class="opt-key">${String.fromCharCode(65+i)}</span><span>${esc(o)}</span></button>`).join('')}</div>`;
  } else {
    body.innerHTML = `<div class="ls-qhead"><span class="pill pill-purple">Lật thẻ ghi nhớ</span></div>
      <div class="flash-wrap"><div class="flash-card" id="srCard" onclick="srsFlip()">
        <div class="flash-face front">
          <span class="pill pill-blue" style="margin-bottom:8px">Nhớ lại nghĩa của từ này</span>
          <div class="ff-word">${esc(it.w)}</div>
          ${it.ipa?`<div class="word-ipa">${esc(it.ipa)}</div>`:''}
          <button class="speak-btn" style="margin-top:12px" onclick="event.stopPropagation();speak(${escapeHtml(JSON.stringify(it.w))})">🔊 Nghe phát âm</button>
          <div class="muted" style="font-size:.8rem;font-weight:700;margin-top:10px">Chạm thẻ để xem đáp án</div>
        </div>
        <div class="flash-face back">
          <div class="ff-mean">${esc(it.vi)}</div>
          ${it.en?`<div class="ff-ex">“${esc(it.en)}” <button class="btn btn-ghost btn-sm" onclick="event.stopPropagation();speak(${escapeHtml(JSON.stringify(it.en))})">🔊</button></div>`:''}
          <div class="ff-def">Bạn nhớ từ này tốt đến đâu? → chọn mức độ bên dưới</div>
        </div>
      </div></div>
      <div class="grade-row hidden" id="srGrades">
        <button class="grade-btn g0" onclick="srsGradeCard(0)">Lại<small>quên mất</small></button>
        <button class="grade-btn g1" onclick="srsGradeCard(1)">Khó<small>nhớ mơ hồ</small></button>
        <button class="grade-btn g2" onclick="srsGradeCard(2)">Được<small>nhớ ra</small></button>
        <button class="grade-btn g3" onclick="srsGradeCard(3)">Dễ<small>quá dễ</small></button>
      </div>`;
  }
}
function srsFlip(){
  const card = $('#srCard'); if (!card || SRS.flipped) return;
  SRS.flipped = true; card.classList.add('flipped');
  $('#srGrades').classList.remove('hidden');
  const next = $('#srNext'); next.disabled = false; next.textContent = 'BỎ QUA →';
}
function srsChoice(i, chosen, correctVi){
  const it = SRS.queue[SRS.idx];
  const opts = $$('#srOpts .option'); const ok = chosen === correctVi;
  opts.forEach((el,k)=>{ el.disabled = true; const txt = el.children[1].textContent; if (txt===correctVi) el.classList.add('correct'); else if (k===i) el.classList.add('wrong'); });
  const live = state.srs[it.k];
  if (ok){ sfxGood(); if (live) srsGrade(live, 2); SRS.correctN++; SRS.doneN++; addXp(6,'vocab'); }
  else { sfxBad(); if (live) srsGrade(live, 0); }
  state.dailyReviewsTotal = (state.dailyReviewsTotal||0)+1;
  markActive(); save();
  const next = $('#srNext'); next.disabled = false; next.textContent = 'TIẾP →';
  next.onclick = ()=>{ SRS.idx++; srsRenderCard(); };
}
function srsGradeCard(g){
  const it = SRS.queue[SRS.idx]; if (!it) return;
  // write back to live srs entry
  const live = state.srs[it.k]; if (live) srsGrade(live, g);
  if (g >= 2){ SRS.correctN++; addXp(g===3?7:5, 'vocab'); sfxGood(); } else { sfxBad(); }
  SRS.doneN++;
  state.daily.reviews = (state.daily.reviews||0)+1;
  state.dailyReviewsTotal = (state.dailyReviewsTotal||0)+1;
  markActive(); save(); checkAchievements();
  SRS.idx++; srsRenderCard();
  updateTopbar();
}
function srsNextCard(){
  // skip without grading
  SRS.idx++; srsRenderCard(); updateTopbar();
}
function srsFinish(){
  stopSpeak();
  const total = SRS.queue.length;
  const ls = $('#lesson');
  ls.innerHTML = `<div class="ls-body" style="display:flex;align-items:center;justify-content:center"><div class="lc-wrap">
    <div style="font-size:76px">🗂️</div>
    <div class="lc-title" style="color:var(--orange)">Ôn tập hoàn tất!</div>
    <div class="lc-sub">Trí nhớ của bạn được củng cố thêm một lớp!</div>
    <div class="lc-stats">
      <div class="lc-stat blue"><small>Đã ôn</small>🃏 ${total} thẻ</div>
      <div class="lc-stat gold"><small>Nhớ tốt</small>✅ ${SRS.correctN}</div>
      <div class="lc-stat green"><small>XP</small>⚡ +${SRS.correctN*5}</div>
    </div>
    <button class="btn btn-primary btn-lg" onclick="closeReview()">HOÀN THÀNH</button>
  </div></div>`;
  sfxWin(); confetti(24);
  updateTopbar();
}
/* Speed quiz (⏱ tính giờ) for a unit */
const SQ = { unit:null, qs:[], idx:0, score:0, timer:null, timeLeft:0, locked:false };
function startSpeedQuiz(unitId){
  const unit = VOCAB_UNITS.find(u=>u.id===unitId); if (!unit) return;
  SQ.unit = unit; SQ.idx = 0; SQ.score = 0; SQ.qs = shuffle(unit.words).map(w=>{
    const dis = makeDistractors(w, unit.words, 3);
    const opts = shuffle([w.vi, ...dis.map(d=>d.vi)]);
    return {q:`“${w.w}” nghĩa là gì?`, opts, a: opts.indexOf(w.vi), w};
  }).slice(0, 8);
  const ls = $('#lesson'); ls.classList.add('show'); document.body.style.overflow='hidden';
  sqRender();
}
function sqRender(){
  const q = SQ.qs[SQ.idx];
  if (!q){ sqFinish(); return; }
  SQ.locked = false; SQ.timeLeft = 12;
  const ls = $('#lesson');
  ls.innerHTML = `
    <div class="ls-top"><button class="ls-close" onclick="closeSpeedQuiz()">✕</button><div class="progress"><i id="sqProg" style="width:${Math.round(SQ.idx/SQ.qs.length*100)}%"></i></div><span class="pill pill-yellow">⚡ Tốc độ</span><span class="chip xp" style="border:none;background:none">Điểm: ${SQ.score}</span></div>
    <div class="ls-body">
      <div class="timer-bar"><span>⏱</span><div class="progress"><i id="sqTime" style="width:100%"></i></div><b id="sqTimeVal">${SQ.timeLeft}s</b></div>
      <div class="ls-qhead"><span class="pill pill-purple">Câu ${SQ.idx+1}/${SQ.qs.length}</span></div>
      <div class="ls-prompt" style="font-size:1.5rem">${esc(q.q)}</div>
      <div class="row" style="margin-bottom:12px"><button class="speak-btn" onclick="speak(${escapeHtml(JSON.stringify(q.w.w))})">🔊 Nghe</button></div>
      <div class="option-list" id="sqOpts">${q.opts.map((o,i)=>`<button class="option" onclick="sqPick(${i})"><span class="opt-key">${String.fromCharCode(65+i)}</span><span>${esc(o)}</span></button>`).join('')}</div>
    </div>`;
  clearInterval(SQ.timer);
  const t0 = Date.now();
  SQ.timer = setInterval(()=>{
    const elapsed = (Date.now()-t0)/1000;
    const left = Math.max(0, 12 - elapsed);
    const bar = $('#sqTime'), val = $('#sqTimeVal');
    if (bar) bar.style.width = Math.round(left/12*100)+'%';
    if (val) val.textContent = Math.ceil(left)+'s';
    if (left <= 0){ clearInterval(SQ.timer); if (!SQ.locked) sqPick(-1); }
  }, 100);
}
function sqPick(i){
  if (SQ.locked) return; SQ.locked = true;
  clearInterval(SQ.timer);
  const q = SQ.qs[SQ.idx];
  $$('#sqOpts .option').forEach((el,k)=>{ el.disabled = true; if (k===q.a) el.classList.add('correct'); else if (k===i) el.classList.add('wrong'); });
  if (i === q.a){ SQ.score++; sfxGood(); addXp(6,'vocab'); } else sfxBad();
  setTimeout(()=>{ SQ.idx++; sqRender(); }, 850);
}
function sqFinish(){
  stopSpeak();
  const total = SQ.qs.length;
  const bonusMode = SQ.score >= Math.ceil(total*0.8);
  if (bonusMode) addXp(20, 'vocab');
  markActive(); save(); checkAchievements();
  const ls = $('#lesson');
  ls.innerHTML = `<div class="ls-body" style="display:flex;align-items:center;justify-content:center"><div class="lc-wrap">
    <div style="font-size:76px">⚡</div>
    <div class="lc-title" style="color:var(--yellow-d)">Hết giờ – Tổng kết!</div>
    <div class="lc-sub">${esc(SQ.unit.title)}</div>
    <div class="lc-stats">
      <div class="lc-stat blue"><small>Điểm</small>🎯 ${SQ.score}/${total}</div>
      <div class="lc-stat gold"><small>Thưởng</small>⚡ ${SQ.score*6 + (bonusMode?20:0)}</div>
      <div class="lc-stat green"><small>Đánh giá</small>${SQ.score>=Math.ceil(total*0.8)?'🏆 Xuất sắc':'💪 Cố lên'}</div>
    </div>
    <button class="btn btn-primary btn-lg" onclick="closeSpeedQuiz()">HOÀN THÀNH</button>
  </div></div>`;
  sfxWin(); confetti(20);
}
function closeSpeedQuiz(){ clearInterval(SQ.timer); document.body.style.overflow=''; $('#lesson').classList.remove('show'); $('#lesson').innerHTML=''; if (currentView==='learn') go('learn',{force:true}); else go(currentView,{force:true}); }

/* Quick speak: pick a random example sentence from a unit */
function startQuickSpeak(unitId){
  const unit = VOCAB_UNITS.find(u=>u.id===unitId); if (!unit) return;
  const w = pick(unit.words);
  RL.start({
    nodeKey:null, unitId: unit.id, unitTitle: unit.title, xpPer: 6, skill:'speaking', requeue:false, quiet:true,
    questions: [
      {type:'speak', say: w.en, vi: w.vi}
    ],
    onFinish: (sum)=>{ RL.quitLesson(true); }
  });
}

/* ============================================================
   WATCHING A STORY / books listing etc. handled in explore view
   ============================================================ */
