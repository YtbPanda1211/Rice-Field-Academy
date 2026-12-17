/* ============================================================
   Rice Field English — Lesson Engine (RL): 8 question types, hearts, XP,
   lesson builder for path nodes, lesson-complete screen
   ============================================================ */
const RL = {
  cfg:null, queue:[], total:0, answeredCount:0, cur:null, answered:false,
  correct:0, wrong:0, combo:0, maxCombo:0, startTs:0, sel:null,
  wbAns:[], matchSel:null, matchLeft:[], matchRight:[], matchDone:0, matchErr:0,
  speakResult:null, requeued:{}, xpEarned:0, timerId:null,

  start(cfg){
    this.cfg = cfg;
    this.queue = cfg.questions.map((q,i)=>({q, id:i}));
    this.total = this.queue.length;
    this.answeredCount = 0; this.correct = 0; this.wrong = 0; this.combo = 0; this.maxCombo = 0;
    this.startTs = Date.now(); this.xpEarned = 0; this.requeued = {}; this.finished = false;
    stopSpeak();
    const ls = $('#lesson'); ls.classList.add('show');
    ls.innerHTML = `
      <div class="ls-top">
        <button class="ls-close" onclick="RL.confirmQuit()" title="Thoát">✕</button>
        <div class="progress"><i id="rlProg" style="width:0%"></i></div>
        <div class="chip energy" style="border:none;background:none;padding:4px" id="rlHearts"><span id="rlHeartsVal"></span></div>
      </div>
      <div class="ls-body" id="lsBody"></div>
      <div class="fb hidden" id="lsFb"><div class="fb-inner" id="lsFbInner"></div></div>
      <div class="ls-foot" id="lsFoot"><div class="ls-foot-inner">
        <button class="btn btn-soft" id="rlSkip" onclick="RL.skip()">Bỏ qua</button>
        <div style="flex:1"></div>
        <button class="btn btn-primary btn-lg" id="rlMain" onclick="RL.main()" disabled>KIỂM TRA</button>
      </div></div>`;
    document.body.style.overflow = 'hidden';
    this.updateHeartsUI();
    this.next();
    this.timerId = setInterval(()=>{ if (RL.cfg && !RL.finished) {} }, 30000);
    document.onkeydown = (e)=>{
      if (!RL.cfg || RL.finished) return;
      if (e.key === 'Enter'){ e.preventDefault(); RL.main(); }
      else if (['1','2','3','4','5'].includes(e.key) && RL.cur && RL.cur.type==='mcq' && !RL.answered){ RL.choose(parseInt(e.key)-1); }
    };
  },
  updateHeartsUI(){
    const el = $('#rlHeartsVal'); if (!el) return;
    const hi = heartsInfo();
    el.innerHTML = `${hi.hearts>=5?'❤️':'🩶'} ${hi.hearts}`;
  },
  progress(){
    const done = this.answeredCount, remaining = this.queue.length;
    const pct = this.total ? Math.round(done / (done + remaining) * 100) : 0;
    const p = $('#rlProg'); if (p) p.style.width = pct + '%';
  },
  next(){
    stopSpeak();
    if (this.queue.length === 0){ this.finish(); return; }
    const item = this.queue.shift();
    this.cur = item.q; this.curId = item.id;
    this.answered = false; this.sel = null; this.wbAns = []; this.matchSel = null; this.speakResult = null;
    $('#lsFb').classList.add('hidden'); $('#lsFb').className = 'fb hidden';
    $('#lsFoot').style.display = '';
    const main = $('#rlMain'); if (main){ main.disabled = true; main.textContent = 'KIỂM TRA'; main.className = 'btn btn-primary btn-lg'; main.onclick = ()=>RL.main(); }
    const skip = $('#rlSkip'); if (skip) skip.style.display = '';
    this.progress();
    this.render();
  },
  /* ---------- render per type ---------- */
  render(){
    const q = this.cur, body = $('#lsBody');
    const P = q.passage ? `<div class="reading-passage" style="margin-bottom:14px;max-height:36vh;overflow-y:auto">${q.passage.map(p=>`<p>${esc(p)}</p>`).join('')}</div>` : '';
    if (q.type === 'intro'){
      $('#rlSkip').style.display='none';
      const main = $('#rlMain'); main.disabled = false; main.textContent = 'TIẾP TỤC';
      body.innerHTML = `
        ${q.kicker?`<div class="ls-qhead">${q.kicker}</div>`:''}
        <div class="ls-qhead"><span class="pill pill-purple">Từ mới</span></div>
        <div class="img-emoji">${q.emoji || '📘'}</div>
        <div class="word-big">${esc(q.w)}</div>
        ${q.ipa?`<div class="word-ipa">${esc(q.ipa)}</div>`:''}
        <div style="font-size:1.25rem;font-weight:900;margin-top:8px;color:var(--green-d)">${esc(q.vi)}</div>
        <div class="row" style="margin:14px 0">
          <button class="speak-btn" onclick="speak(${this._js(q.w)})">🔊 Nghe</button>
          <button class="speak-btn slow" onclick="speak(${this._js(q.w)}, {rate:0.6})">🐢 Chậm</button>
        </div>
        <div class="reading-passage" style="font-weight:700">“${esc(q.en)}”
          <div><button class="btn btn-ghost btn-sm" onclick="speak(${this._js(q.en)})">🔊 Nghe ví dụ</button></div>
        </div>`;
      return;
    }
    if (q.type === 'mcq'){
      const head = q.title ? `<div class="ls-qhead">${esc(q.title)}</div>` : '';
      const promptHtml = q.promptHtml || `<div class="ls-prompt">${esc(q.q)}</div>`;
      body.innerHTML = `${head}${P}${promptHtml}
        ${q.say ? `<div class="row" style="margin-bottom:12px"><button class="speak-btn" onclick="speak(${this._js(q.say)})">🔊 Nghe</button><button class="speak-btn slow" onclick="speak(${this._js(q.say)}, {rate:0.6})">🐢 Chậm</button></div>` : ''}
        <div class="option-list" id="rlOpts">
          ${q.opts.map((o,i)=>`<button class="option" data-i="${i}" onclick="RL.choose(${i})"><span class="opt-key">${String.fromCharCode(65+i)}</span><span>${esc(o)}</span></button>`).join('')}
        </div>`;
    }
    else if (q.type === 'listen-mcq'){
      body.innerHTML = `${P}<div class="ls-qhead"><span class="pill pill-blue">🎧 Nghe hiểu</span>${q.title?`<span>${esc(q.title)}</span>`:''}</div>
        <div class="ls-prompt">${esc(q.q || 'Nghe và chọn đáp án đúng')}</div>
        <div class="row" style="margin-bottom:14px">
          <button class="speak-btn big" id="rlListenBig" onclick="RL.playAudio()">🔊</button>
          <div><button class="speak-btn slow" onclick="speak(${this._js(q.say)}, {rate:0.6})">🐢 Nghe chậm</button>
          <div class="muted" style="font-size:.8rem;font-weight:700;margin-top:6px">Bấm loa để nghe (có thể nghe lại nhiều lần)</div></div>
        </div>
        <div class="option-list" id="rlOpts">
          ${q.opts.map((o,i)=>`<button class="option" data-i="${i}" onclick="RL.choose(${i})"><span class="opt-key">${String.fromCharCode(65+i)}</span><span>${esc(o)}</span></button>`).join('')}
        </div>`;
      setTimeout(()=>this.playAudio(), 350);
    }
    else if (q.type === 'match'){
      this.matchLeft = shuffle(q.pairs.map((p,i)=>({t:p[0], i})));
      this.matchRight = shuffle(q.pairs.map((p,i)=>({t:p[1], i})));
      this.matchDone = 0; this.matchErr = 0; this.matchSel = null;
      body.innerHTML = `<div class="ls-qhead"><span class="pill pill-purple">Nối cặp</span></div>
        <div class="ls-prompt" style="font-size:1.2rem">Chọn từ tiếng Anh rồi chọn nghĩa tiếng Việt tương ứng</div>
        <div class="match-grid">
          <div class="match-col" id="mLeft">${this.matchLeft.map((x,k)=>`<button class="match-item" data-side="L" data-k="${k}" onclick="RL.matchClick('L',${k})">${esc(x.t)}</button>`).join('')}</div>
          <div class="match-col" id="mRight">${this.matchRight.map((x,k)=>`<button class="match-item" data-side="R" data-k="${k}" onclick="RL.matchClick('R',${k})">${esc(x.t)}</button>`).join('')}</div>
        </div>`;
      this.progress();
    }
    else if (q.type === 'wordbank'){
      // tiles: words of sentence + extra
      const words = q.sentence.split(' ');
      this.wbTiles = shuffle([...words.map((w,i)=>({w, id:'s'+i})), ...(q.extra||[]).map((w,i)=>({w, id:'x'+i}))]);
      this.wbAns = [];
      body.innerHTML = `${P}<div class="ls-qhead"><span class="pill pill-green">Sắp xếp câu</span></div>
        <div class="ls-prompt" style="font-size:1.25rem">${esc(q.hint || 'Dịch sang tiếng Anh')}</div>
        <div class="answer-zone" id="wbZone"><span class="placeholder">Chạm vào các từ bên dưới để xếp câu…</span></div>
        <div class="wordbank" id="wbBank"></div>`;
      this.renderWb();
    }
    else if (q.type === 'fill'){
      body.innerHTML = `${P}<div class="ls-qhead"><span class="pill pill-yellow">Điền từ</span>${q.title?`<span>${esc(q.title)}</span>`:''}</div>
        <div class="ls-prompt" style="font-size:1.15rem">${esc(q.q || 'Điền từ còn thiếu vào chỗ trống')}</div>
        ${q.say ? `<div class="row" style="margin-bottom:8px"><button class="speak-btn" onclick="speak(${this._js(q.say)})">🔊 Nghe câu</button></div>` : ''}
        <div class="reading-passage" style="font-size:1.2rem;font-weight:800;line-height:2.2">
          ${q.before ? esc(q.before)+' ' : ''}<input class="blank-input" id="rlFillIn" autocomplete="off" autocapitalize="off" spellcheck="false" oninput="RL.fillInput()">${q.after ? ' '+esc(q.after) : ''}
        </div>
        ${q.hint ? `<div class="muted" style="font-weight:800;margin-top:10px">💡 Gợi ý: ${esc(q.hint)}</div>` : ''}`;
      setTimeout(()=>{ const inp = $('#rlFillIn'); if (inp) inp.focus(); }, 60);
      const inp = $('#rlFillIn'); if (inp) inp.addEventListener('keydown', e=>{ if (e.key==='Enter'){ e.preventDefault(); RL.main(); } });
    }
    else if (q.type === 'speak'){
      body.innerHTML = `<div class="ls-qhead"><span class="pill pill-blue">🎤 Luyện nói</span></div>
        <div class="ls-prompt" style="font-size:1.05rem">Đọc to câu sau (bấm micro để chấm điểm phát âm):</div>
        <div class="reading-passage center" style="font-size:1.45rem;font-weight:900;line-height:1.6">${esc(q.say)}</div>
        ${q.vi ? `<div class="center muted" style="font-weight:800;margin-top:8px">${esc(q.vi)}</div>` : ''}
        <div class="row" style="justify-content:center;margin:14px 0 4px">
          <button class="speak-btn" onclick="speak(${this._js(q.say)})">🔊 Nghe mẫu</button>
          <button class="speak-btn slow" onclick="speak(${this._js(q.say)}, {rate:0.6})">🐢 Chậm rãi</button>
        </div>
        <div class="mic-center" id="rlSpeakBox">
          <button class="mic-btn" id="rlMic" onclick="RL.mic()">🎤</button>
          <div class="muted" style="font-weight:800;font-size:.9rem" id="rlMicHint">${sttSupported()?'Bấm mic và đọc to câu trên':'Trình duyệt này không hỗ trợ nhận diện giọng nói – hãy tự đọc to rồi tự chấm điểm'}</div>
          <div id="rlSpeakRes" style="width:100%"></div>
        </div>
        ${!sttSupported() ? `<div class="row" style="justify-content:center"><button class="btn btn-primary" onclick="RL.selfOk()">✅ Tôi đã đọc đúng</button></div>` : ''}`;
    }
    else if (q.type === 'writing'){
      $('#rlSkip').style.display='none';
      body.innerHTML = `<div class="ls-qhead"><span class="pill pill-orange">✍️ Luyện viết</span></div>
        <div class="ls-context">${esc(q.prompt).replace(/\n/g,'<br>')}</div>
        <textarea class="chat-input" id="rlWrite" style="width:100%;min-height:150px;font-size:1rem;line-height:1.6" placeholder="Viết bài của bạn bằng tiếng Anh tại đây…" oninput="RL.writeInput()"></textarea>
        <div class="row between" style="margin-top:8px">
          <span class="muted" style="font-weight:800;font-size:.85rem" id="rlWordCount">0 từ${q.minWords?` / tối thiểu ${q.minWords}`:''}</span>
          <button class="btn btn-soft btn-sm" onclick="RL.showModel()">👁️ Xem bài mẫu</button>
        </div>
        <div id="rlModelBox"></div>`;
    }
    else if (q.type === 'speak-exam'){
      $('#rlSkip').style.display='none';
      body.innerHTML = `<div class="ls-qhead"><span class="pill pill-blue">🎤 IELTS Speaking</span></div>
        <div class="ls-context">${esc(q.prompt).replace(/\n/g,'<br>')}</div>
        <div class="mic-center">
          <button class="mic-btn" id="rlMic" onclick="RL.micExam()">🎤</button>
          <div class="muted" style="font-weight:800;font-size:.9rem" id="rlMicHint">${sttSupported()?'Bấm mic và trình bày câu trả lời của bạn (1–2 phút)':'Hãy tự nói to câu trả lời, sau đó xem bài mẫu để so sánh'}</div>
          <div id="rlSpeakRes" style="width:100%"></div>
        </div>
        <div class="row" style="justify-content:center"><button class="btn btn-soft" onclick="RL.showModel()">👁️ Xem bài mẫu tham khảo</button></div>
        <div id="rlModelBox"></div>`;
      $('#rlMain').disabled = false;
    }
  },
  _js(s){ return esc(JSON.stringify(s)).replace(/'/g,'&#39;'); },
  playAudio(){ const q = this.cur; if (q && q.say) speak(q.say); },
  /* ---------- interactions ---------- */
  choose(i){
    if (this.answered || !this.cur || this.cur.type!=='mcq' && this.cur.type!=='listen-mcq') return;
    const q = this.cur;
    if (i < 0 || i >= q.opts.length) return;
    this.sel = i;
    $$('#rlOpts .option').forEach((el,k)=>el.classList.toggle('sel', k===i));
    $('#rlMain').disabled = false;
    beep(520, .05, 'sine', .04);
  },
  matchClick(side, k){
    if (this.answered) return;
    const q = this.cur;
    const el = $(`.match-item[data-side="${side}"][data-k="${k}"]`);
    if (!el || el.classList.contains('matched')) return;
    if (!this.matchSel){ this.matchSel = {side, k, el}; el.classList.add('sel'); return; }
    if (this.matchSel.side === side){ this.matchSel.el.classList.remove('sel'); this.matchSel = {side, k, el}; el.classList.add('sel'); return; }
    // try match
    const left = side==='L' ? {k, el} : {k:this.matchSel.k, el:this.matchSel.el};
    const right = side==='R' ? {k, el} : {k:this.matchSel.k, el:this.matchSel.el};
    const L = this.matchLeft[left.k], R = this.matchRight[right.k];
    this.matchSel.el.classList.remove('sel'); this.matchSel = null;
    if (L.i === R.i){
      left.el.classList.add('matched'); right.el.classList.add('matched');
      left.el.classList.remove('sel'); right.el.classList.remove('sel');
      sfxGood(); this.matchDone++;
      if (this.matchDone >= q.pairs.length){
        this.answered = true; this.countAnswer(true);
        this.showFb(true, '', 'Xuất sắc! Bạn đã nối đúng tất cả!');
        this.mainAfter();
        const sk = $('#rlSkip'); if (sk) sk.style.display = 'none';
      }
    } else {
      this.matchErr++;
      left.el.classList.add('errored'); right.el.classList.add('errored');
      sfxBad();
      setTimeout(()=>{ left.el.classList.remove('errored','sel'); right.el.classList.remove('errored','sel'); }, 420);
    }
  },
  finishThisAnswerSilently(ok){ /* match auto-completes: mark answered so main() = next */ },
  renderWb(){
    const zone = $('#wbZone'), bank = $('#wbBank'); if (!zone || !bank) return;
    if (!this.wbAns.length) zone.innerHTML = '<span class="placeholder">Chạm vào các từ bên dưới để xếp câu…</span>';
    else zone.innerHTML = this.wbAns.map((t, i)=>`<button class="tile" onclick="RL.wbRemove(${i})">${esc(t.w)}</button>`).join('');
    bank.innerHTML = this.wbTiles.map((t, i)=>`<button class="tile ${t.used?'used':''}" onclick="RL.wbAdd(${i})">${esc(t.w)}</button>`).join('');
    const main = $('#rlMain'); if (main) main.disabled = this.wbAns.length === 0;
  },
  wbAdd(i){
    if (this.answered) return;
    const t = this.wbTiles[i]; if (!t || t.used) return;
    t.used = true; this.wbAns.push(t); this.renderWb(); beep(520,.05,'sine',.04);
  },
  wbRemove(i){
    if (this.answered) return;
    const t = this.wbAns[i]; if (!t) return;
    t.used = false; this.wbAns.splice(i,1); this.renderWb();
  },
  fillInput(){ const inp = $('#rlFillIn'); const main = $('#rlMain'); if (main && inp) main.disabled = !inp.value.trim(); },
  writeInput(){ const ta = $('#rlWrite'); const c = $('#rlWordCount'); if (!ta||!c) return; const n = ta.value.trim()? ta.value.trim().split(/\s+/).length : 0; c.textContent = n + ' từ' + (this.cur.minWords?` / tối thiểu ${this.cur.minWords}`:''); const main=$('#rlMain'); if (main) main.disabled = n < 5; },
  showModel(){ const box = $('#rlModelBox'); if (!box || !this.cur.model) return; box.innerHTML = `<div class="recall-box" style="white-space:pre-line;font-weight:700">📝 <b>Bài mẫu tham khảo:</b>\n${esc(this.cur.model)}</div>`; },
  /* ---------- speech ---------- */
  mic(){
    if (this.answered) return;
    if (this._recording){ stopSTT(); return; }
    const mic = $('#rlMic'), hint = $('#rlMicHint'), res = $('#rlSpeakRes');
    if (!sttSupported()){ toast('Trình duyệt không hỗ trợ micro – hãy tự đọc to rồi bấm "Tôi đã đọc đúng"'); return; }
    this._recording = true; mic.classList.add('rec'); hint.textContent = '🎙️ Đang nghe… Hãy đọc to câu trên!';
    const ok = startSTT((alts)=>{
      this._recording = false; mic.classList.remove('rec');
      const q = this.cur;
      let best = {score:-1, text:''};
      alts.forEach(a=>{ const sc = similarity(q.say, a); if (sc > best.score) best = {score:sc, text:a}; });
      this.speakResult = best;
      const pct = Math.round(best.score*100);
      const diff = diffHtml(q.say, best.text);
      const cls = pct>=75?'good':(pct>=50?'mid':'bad');
      res.innerHTML = `<div class="score-bars" style="max-width:100%">
        <div class="score-line"><span class="sl-name">Khớp câu</span><div class="progress"><i class="${cls}" style="width:${pct}%"></i></div><b>${pct}%</b></div>
        <div class="score-line"><span class="sl-name">Bạn đã nói</span><div style="flex:1;font-weight:800;font-size:.9rem">“${esc(best.text)}”</div></div>
        <div class="score-line"><span class="sl-name">So sánh</span><div style="flex:1;font-size:.9rem;line-height:1.6">${diff}</div></div>
      </div>`;
      hint.textContent = pct>=75 ? '🌟 Tuyệt vời! Phát âm rất tốt!' : (pct>=50 ? '👍 Khá tốt! Đọc lại để đạt trên 75% nhé.' : '💪 Chưa khớp lắm – nghe mẫu rồi thử lại nhé!');
      if (pct >= 75){ this.speakPass(); }
      else { const main = $('#rlMain'); if (main) main.disabled = true; }
    }, ()=>{ this._recording = false; mic.classList.remove('rec'); hint.textContent = 'Không nghe được – hãy thử lại hoặc bấm "Tôi đã đọc đúng".'; }, (err)=>{
      this._recording = false; mic.classList.remove('rec');
      hint.textContent = (err==='not-allowed'||err==='service-not-allowed') ? '⚠️ Bạn chưa cho phép micro. Hãy bật quyền micro hoặc tự đọc rồi tự chấm điểm.' : 'Không nghe được ('+err+'). Bạn có thể tự đọc rồi bấm "Tôi đã đọc đúng".';
      // show self-check fallback
      if (!$('#rlSelfOk')){ const d = document.createElement('div'); d.className='row'; d.style.justifyContent='center'; d.innerHTML = `<button class="btn btn-primary btn-sm" id="rlSelfOk" onclick="RL.selfOk()">✅ Tôi đã đọc đúng</button>`; $('#rlSpeakBox').appendChild(d); }
    });
    if (!ok){ this._recording = false; mic.classList.remove('rec'); }
  },
  micExam(){
    if (this._recording){ stopSTT(); return; }
    const mic = $('#rlMic'), hint = $('#rlMicHint'), res = $('#rlSpeakRes');
    if (!sttSupported()){ toast('Trình duyệt không hỗ trợ micro – hãy tự nói và xem bài mẫu'); return; }
    this._recording = true; mic.classList.add('rec'); hint.textContent = '🎙️ Đang ghi âm… Trình bày câu trả lời của bạn!';
    startSTT((alts)=>{
      this._recording = false; mic.classList.remove('rec');
      const txt = alts[0] || '';
      const n = txt.trim() ? txt.trim().split(/\s+/).length : 0;
      hint.textContent = `✅ Đã ghi nhận câu trả lời của bạn (${n} từ). So sánh với bài mẫu bên dưới nhé!`;
      res.innerHTML = `<div class="transcript-box" style="margin-top:8px"><b>🗣️ Câu trả lời của bạn:</b><br>${esc(txt) || '—'}</div>`;
    }, ()=>{}, (err)=>{ this._recording = false; mic.classList.remove('rec'); hint.textContent = 'Không ghi âm được ('+err+'). Bạn vẫn có thể xem bài mẫu và tự luyện nói.'; });
  },
  selfOk(){
    if (this.answered) return;
    this.speakPass();
  },
  speakPass(){
    if (this.answered) return;
    this.answered = true; this.countAnswer(true);
    const q = this.cur;
    this.showFb(true, '', q.vi ? 'Tốt lắm! (+XP)' : 'Tuyệt vời!');
    const main = $('#rlMain'); main.disabled = false; main.textContent = 'TIẾP TỤC'; main.className = 'btn btn-primary btn-lg';
    if (this.cfg.hearts !== false) state.totals.speakOk++; save(); checkAchievements();
  },
  /* ---------- main button ---------- */
  main(){
    if (this.answered){
      if (this._zeroHearts && this.cfg && this.cfg.hearts !== false){ this._zeroHearts = false; this.heartsGate(); return; }
      this.next(); return;
    }
    const q = this.cur; if (!q) return;
    if (q.type === 'intro'){ this.countAnswer(true, 0); this.next(); return; }
    if (q.type === 'match'){ return; } // auto handles
    if (q.type === 'speak'){ return; }
    if (q.type === 'writing'){
      const ta = $('#rlWrite'); const n = ta && ta.value.trim() ? ta.value.trim().split(/\s+/).length : 0;
      if (n < 5){ toast('Hãy viết ít nhất 5 từ nhé!'); return; }
      state.writingLog.push({text: ta.value.trim(), ts: Date.now(), prompt: q.prompt.slice(0,80)});
      save(); checkAchievements();
      addXp(q.xp || 20, 'writing');
      this.answered = true; this.countAnswer(true, 0);
      this.showFb(true, '', `Đã lưu bài viết (${n} từ)! +${q.xp||20} XP`);
      const main = $('#rlMain'); main.disabled = false; main.textContent='TIẾP TỤC'; main.className='btn btn-primary btn-lg';
      return;
    }
    if (q.type === 'speak-exam'){
      this.answered = true; this.countAnswer(true, 0);
      addXp(q.xp || 25, 'speaking');
      this.showFb(true, '', 'Đã hoàn thành phần Speaking! +'+(q.xp||25)+' XP');
      const main = $('#rlMain'); main.disabled = false; main.textContent='TIẾP TỤC'; main.className='btn btn-primary btn-lg';
      return;
    }
    if (q.type === 'mcq' || q.type === 'listen-mcq'){
      if (this.sel == null) return;
      const ok = this.sel === q.a;
      $$('#rlOpts .option').forEach((el,i)=>{ el.disabled = true; if (i===q.a) el.classList.add('correct'); else if (i===this.sel) el.classList.add('wrong'); });
      this.answered = true; this.countAnswer(ok);
      const sol = ok ? '' : `Đáp án đúng: <span class="ok">${esc(q.opts[q.a])}</span>`;
      this.showFb(ok, sol, q.ex || '');
      this.mainAfter();
    }
    else if (q.type === 'wordbank'){
      const joined = this.wbAns.map(t=>t.w).join(' ');
      const ok = normLoose(joined) === normLoose(q.sentence) || normLoose(joined) === normLoose(q.sentence.replace(/[.,]$/,''));
      this.answered = true; this.countAnswer(ok);
      const sol = ok ? '' : `Câu đúng: <span class="ok">${esc(q.sentence)}</span>`;
      this.showFb(ok, sol, q.ex ? esc(q.ex) : '');
      this.mainAfter();
    }
    else if (q.type === 'fill'){
      const inp = $('#rlFillIn'); if (!inp) return;
      const val = inp.value.trim();
      const accepts = [q.a, ...(q.alt||[])].map(x=>normLoose(x));
      const ok = accepts.includes(normLoose(val)) && val.length>0;
      inp.classList.add(ok?'correct':'wrong'); inp.disabled = true;
      this.answered = true; this.countAnswer(ok);
      const sol = ok ? '' : `Đáp án đúng: <span class="ok">${esc(q.a)}</span>`;
      this.showFb(ok, sol, q.ex ? esc(q.ex) : '');
      this.mainAfter();
    }
  },
  mainAfter(){
    const main = $('#rlMain'); main.disabled = false; main.textContent = 'TIẾP TỤC'; main.className = 'btn btn-primary btn-lg';
  },
  skip(){
    if (this.answered) return;
    const q = this.cur;
    if (q.type === 'intro'){ this.next(); return; }
    // Count as wrong but don't lose heart for skip
    this.answered = true; this.countAnswer(false, {noHeart:true, silent:true});
    let sol = '';
    if (q.type==='mcq'||q.type==='listen-mcq') sol = `Đáp án đúng: <span class="ok">${esc(q.opts[q.a])}</span>`;
    if (q.type==='wordbank') sol = `Câu đúng: <span class="ok">${esc(q.sentence)}</span>`;
    if (q.type==='fill') sol = `Đáp án đúng: <span class="ok">${esc(q.a)}</span>`;
    if (q.type==='match'){ this.matchDone = 99; }
    if (q.type==='speak' || q.type==='writing' || q.type==='speak-exam'){ this.next(); return; }
    this.showFb(false, sol, q.ex ? esc(q.ex) : '');
    this.mainAfter();
  },
  countAnswer(ok, opts){
    opts = opts || {};
    if (this.cur && this.cur.type === 'intro'){ this.answeredCount++; this.progress(); return; }
    this.answeredCount++;
    if (ok){
      this.correct++; this.combo++; this.maxCombo = Math.max(this.maxCombo, this.combo);
      if (!opts.silent && this.cur.type !== 'intro'){
        const pts = this.cfg.xpPer || 5;
        this.xpEarned += pts; addXp(pts, this.cfg.skill);
        if (this.combo > 0 && this.combo % 5 === 0){ setTimeout(()=>toast(`🔥 Chuỗi ${this.combo} câu đúng! Tuyệt vời!`), 300); }
      }
    } else {
      this.wrong++; this.combo = 0;
      if (!opts.silent && this.cfg.hearts !== false && !opts.noHeart){
        const h = loseHeart();
        this.updateHeartsUI();
        if (h <= 0) this._zeroHearts = true;
      }
      // requeue once (Duolingo style)
      if (this.curId != null && !this.requeued[this.curId] && this.cfg.requeue !== false && this.cur.type !== 'intro'){
        this.requeued[this.curId] = true;
        const retry = {...this.cur, _retry:true};
        this.queue.push({q: retry, id: this.curId});
      }
    }
    this.progress();
  },
  showFb(ok, sol, ex){
    const fb = $('#lsFb');
    fb.classList.remove('hidden');
    fb.className = 'fb ' + (ok ? 'good' : 'bad');
    $('#lsFbInner').innerHTML = `
      <div class="fb-ico">${ok?'🎉':'💔'}</div>
      <div class="fb-t"><b>${ok ? pick(['Tuyệt vời!','Chính xác!','Giỏi lắm!','Đúng rồi!','Quá chuẩn!']) : 'Chưa đúng!'}</b>
        ${sol?`<div class="fb-sol">${sol}</div>`:''}
        ${ex?`<div class="fb-sol" style="font-weight:600;color:var(--ink-2)">${ex}</div>`:''}</div>
      <button class="btn ${ok?'btn-primary':'btn-red'} btn-lg" id="rlNextBtn" onclick="RL.afterFb()">TIẾP TỤC</button>`;
    if (ok) sfxGood(); else sfxBad();
  },
  afterFb(){
    if (this._zeroHearts && this.cfg.hearts !== false){ this._zeroHearts = false; this.heartsGate(); return; }
    this.next();
  },
  heartsGate(){
    const canBuy = state.gems >= 50;
    openModal(`<h2>💔 Hết tim rồi!</h2>
      <p style="font-weight:700;color:var(--ink-2)">Tim sẽ tự hồi sau ít phút (8 phút/tim). Hoặc nạp đầy tim bằng đá quý để học tiếp ngay:</p>
      <div class="row" style="margin:16px 0">
        <div class="chip gems">💎 ${state.gems}</div>
        ${canBuy?`<button class="btn btn-primary" onclick="RL.buyHearts()">Nạp đầy tim (50 💎)</button>`:'<span class="pill pill-red">Không đủ 50 💎</span>'}
      </div>
      <div class="row">
        <button class="btn btn-blue" onclick="closeModal();RL.quitLesson(true)">Dừng bài học (giữ XP đã nhận)</button>
        <button class="btn btn-soft" onclick="closeModal();RL.quitLesson(true);go('review')">Ôn tập (không mất tim)</button>
      </div>`);
  },
  buyHearts(){ addGems(-50); addHearts(5); closeModal(); this.updateHeartsUI(); toast('❤️ Đã nạp đầy tim!'); this._zeroHearts = false; this.next(); },
  confirmQuit(){
    if (this.answeredCount === 0){ this.quitLesson(); return; }
    openModal(`<h2>Thoát bài học?</h2><p style="font-weight:700;color:var(--ink-2)">Tiến độ bài học hiện tại sẽ không được lưu.</p>
      <div class="row" style="margin-top:14px"><button class="btn btn-red" onclick="closeModal();RL.quitLesson()">Thoát</button>
      <button class="btn btn-primary" onclick="closeModal()">Ở lại học tiếp</button></div>`);
  },
  quitLesson(keep){
    stopSpeak(); this.cfg = null; this.finished = true;
    if (this.timerId) clearInterval(this.timerId);
    document.onkeydown = null; document.body.style.overflow = '';
    $('#lesson').classList.remove('show'); $('#lesson').innerHTML = '';
    closeModal();
    if (keep !== true || true){ if (currentView==='learn') go('learn', {force:true}); else go(currentView, {force:true}); }
  },
  finish(){
    this.finished = true;
    if (this.timerId) clearInterval(this.timerId);
    document.onkeydown = null; document.body.style.overflow = '';
    const secs = Math.round((Date.now()-this.startTs)/1000);
    addSeconds(secs);
    const summary = { correct:this.correct, wrong:this.wrong, total:this.correct+this.wrong, xp:this.xpEarned, secs, maxCombo:this.maxCombo, acc: (this.correct+this.wrong)? Math.round(this.correct/(this.correct+this.wrong)*100) : 100, nodeKey:this.cfg.nodeKey, cfg:this.cfg };
    markActive();
    if (this.cfg.onFinish) this.cfg.onFinish(summary);
    checkAchievements();
  }
};

/* ============================================================
   LESSON BUILDERS
   ============================================================ */
function allWordsPool(){ const pool = []; VOCAB_UNITS.forEach(u=>u.words.forEach(w=>pool.push(w))); return pool; }
const GLOBAL_POOL = allWordsPool();

function makeDistractors(word, sameUnit, n){
  const pool = sameUnit.filter(x=>x.w !== word.w);
  const out = [];
  const cands = shuffle([...pool, ...shuffle(GLOBAL_POOL.filter(x=>x.w!==word.w && !pool.find(p=>p.w===x.w)))]);
  for (const c of cands){ if (out.length>=n) break; if (c.vi !== word.vi && !out.find(o=>o.vi===c.vi)) out.push(c); }
  return out;
}
function srsKey(unitId, w){ return unitId + '|' + w; }
function addWordToSrs(unitId, w){
  const k = srsKey(unitId, w.w);
  if (!state.srs[k]){
    state.srs[k] = { w:w.w, ipa:w.ipa||'', vi:w.vi, en:w.en, ease:2.5, interval:0, due:Date.now()+4*3600*1000, reps:0, lapses:0, level:0, added:todayStr() };
    state.daily.newWords++; save();
  }
}

function buildVocabLesson(unit, part){
  const words = unit.words.slice(part[0], part[1]);
  const qs = [];
  // 1. Intro cards for new words
  words.forEach(w=>{
    const isNew = !state.srs[srsKey(unit.id, w.w)];
    if (isNew){
      qs.push({type:'intro', w:w.w, ipa:w.ipa, vi:w.vi, en:w.en, emoji: unit.icon, kicker:`<span class="pill pill-blue">${unit.level} · ${esc(unit.title)}</span>`});
    }
    addWordToSrs(unit.id, w);
  });
  // 2. Quiz items
  const types = ['w2v','v2w','listen','fill','wordbank','speak','match','w2v','fill','listen'];
  let tIdx = 0;
  const quiz = [];
  // one match per lesson
  const matchWords = shuffle(words).slice(0, Math.min(5, words.length));
  quiz.push({type:'match', pairs: matchWords.map(w=>[w.w, w.vi])});
  words.forEach((w)=>{
    const type = types[tIdx % types.length]; tIdx++;
    if (type==='w2v'){
      const dis = makeDistractors(w, unit.words, 3);
      const opts = shuffle([w.vi, ...dis.map(d=>d.vi)]);
      quiz.push({type:'mcq', q:`“${w.w}” có nghĩa là gì?`, opts, a: opts.indexOf(w.vi), say:w.w, ex: escapeHtml(w.en), skill:'vocab'});
    } else if (type==='v2w'){
      const dis = makeDistractors(w, unit.words, 3);
      const opts = shuffle([w.w, ...dis.map(d=>d.w)]);
      quiz.push({type:'mcq', q:`Từ nào có nghĩa “${w.vi}”?`, opts, a: opts.indexOf(w.w), ex: escapeHtml(w.en), skill:'vocab'});
    } else if (type==='listen'){
      const dis = makeDistractors(w, unit.words, 3);
      const opts = shuffle([w.w, ...dis.map(d=>d.w)]);
      quiz.push({type:'listen-mcq', say:w.w, q:'Nghe và chọn từ bạn vừa nghe', opts, a: opts.indexOf(w.w), ex:`${w.w} – ${w.vi}`});
    } else if (type==='fill'){
      const ex = w.en;
      const re = new RegExp(w.w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'), 'i');
      if (re.test(ex) && w.w.split(' ').length <= 2){
        const idx = ex.search(re);
        const before = ex.slice(0, idx).trim();
        const after = ex.slice(idx + ex.match(re)[0].length).trim();
        quiz.push({type:'fill', q:'Điền từ còn thiếu vào câu:', before, after, a: w.w, hint: w.vi, say: ex, ex: escapeHtml(ex)});
      } else {
        const dis = makeDistractors(w, unit.words, 3);
        const opts = shuffle([w.vi, ...dis.map(d=>d.vi)]);
        quiz.push({type:'mcq', q:`“${w.w}” có nghĩa là gì?`, opts, a: opts.indexOf(w.vi), ex: escapeHtml(w.en)});
      }
    } else if (type==='wordbank'){
      const sent = w.en.replace(/[.!?]+$/,'');
      quiz.push({type:'wordbank', sentence: sent, hint:`Sắp xếp câu: “${w.vi}”`, extra: ['not','very'], ex: escapeHtml(w.en)});
    } else if (type==='speak'){
      quiz.push({type:'speak', say: w.en, vi: w.vi});
    } else {
      const dis = makeDistractors(w, unit.words, 3);
      const opts = shuffle([w.vi, ...dis.map(d=>d.vi)]);
      quiz.push({type:'mcq', q:`“${w.w}” có nghĩa là gì?`, opts, a: opts.indexOf(w.vi), say:w.w, ex: escapeHtml(w.en)});
    }
  });
  return [...qs, ...shuffle(quiz)];
}
function escapeHtml(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }

function buildGrammarLesson(unit){
  const g = unit.grammar;
  const qs = [];
  // mini theory card first
  const theory = g.points.map(pt=>`<div style="margin-bottom:12px"><b style="font-size:1.05rem">📌 ${esc(pt.h)}</b>${pt.p.map(x=>`<p style="margin:6px 0;font-weight:600">• ${x}</p>`).join('')}${pt.ex.map(e=>`<div class="grammar-ex ${e.k}">${e.k==='good'?'✅':'❌'} ${esc(e.t)}</div>`).join('')}</div>`).join('');
  const grammarQuiz = g.quiz.map(q=>{
    if (q.t==='mcq') return {type:'mcq', q:q.q, opts:q.opts, a:q.a, ex:q.ex};
    if (q.t==='fill') return {type:'fill', q:'Điền từ còn thiếu:', before:'', after:'', a:q.a, alt:q.alt||[], hint:'', ex:q.ex};
    if (q.t==='wordbank'){ return {type:'wordbank', sentence:q.a, hint:'Dịch: “'+q.q.replace(/^Dịch[^:]*:\s*/,'').replace(/^'/,'').replace(/'$/,'')+'”', extra:q.extra||[]}; }
    if (q.t==='match') return {type:'match', pairs:q.pairs};
    if (q.t==='speak') return {type:'speak', say:q.say, vi:q.vi};
    return null;
  }).filter(Boolean);
  qs.push({type:'intro', w:'🧩 ' + g.title, ipa:'', vi:'Ngữ pháp trọng tâm của bài – đọc kỹ trước khi làm bài tập nhé!', en:'', emoji:'🧩', kicker:`<span class="pill pill-yellow">Lý thuyết ngữ pháp</span>`, theoryHtml: theory});
  // patch intro render: theory
  qs[0]._theory = theory;
  return {theory, questions: [...qs, ...shuffle(grammarQuiz)]};
}
/* Override intro rendering when theory present */
const _origRender = RL.render.bind(RL);
RL.render = function(){
  const q = this.cur;
  if (q && q.type === 'intro' && q._theory){
    const body = $('#lsBody');
    $('#rlSkip').style.display='none';
    const main = $('#rlMain'); main.disabled = false; main.textContent = 'ĐÃ HIỂU, LÀM BÀI TẬP';
    body.innerHTML = `<div class="ls-qhead"><span class="pill pill-yellow">🧩 ${esc(this.cfg.unitTitle||'Ngữ pháp')}</span></div>
      <div class="reading-passage" style="max-height:none">${q._theory}</div>`;
    return;
  }
  return _origRender();
};

function buildChestLesson(unit){
  const qs = [];
  const words = shuffle(unit.words);
  // 6 vocab questions mixed types
  words.slice(0,6).forEach((w, k)=>{
    const kind = k % 3;
    if (kind===0){
      const dis = makeDistractors(w, unit.words, 3);
      const opts = shuffle([w.w, ...dis.map(d=>d.w)]);
      qs.push({type:'listen-mcq', say:w.w, q:'Nghe và chọn từ đúng', opts, a:opts.indexOf(w.w), ex:`${w.w} – ${w.vi}`});
    } else if (kind===1){
      const dis = makeDistractors(w, unit.words, 3);
      const opts = shuffle([w.vi, ...dis.map(d=>d.vi)]);
      qs.push({type:'mcq', q:`“${w.w}” nghĩa là gì?`, opts, a:opts.indexOf(w.vi), ex: escapeHtml(w.en)});
    } else {
      const sent = w.en.replace(/[.!?]+$/,'');
      qs.push({type:'wordbank', sentence: sent, hint:`Xếp câu: “${w.vi}”`, extra:['never','really'], ex: escapeHtml(w.en)});
    }
  });
  // grammar questions (mcq/fill only)
  const gq = unit.grammar.quiz.filter(q=>q.t==='mcq'||q.t==='fill').map(q=>{
    if (q.t==='mcq') return {type:'mcq', q:q.q, opts:q.opts, a:q.a, ex:q.ex};
    return {type:'fill', q:'Điền từ còn thiếu:', before:'', after:'', a:q.a, alt:q.alt||[], ex:q.ex};
  });
  qs.push(...shuffle(gq).slice(0, Math.min(3, gq.length)));
  // one speak
  const sp = unit.grammar.quiz.find(q=>q.t==='speak');
  if (sp) qs.push({type:'speak', say:sp.say, vi:sp.vi});
  return shuffle(qs);
}

/* ---------- start from path node ---------- */
function startNodeByKey(key){
  const {flat} = getCourse();
  const idx = flat.findIndex(n=>n.key===key);
  if (idx < 0) return;
  const node = flat[idx];
  if (!nodeUnlocked(idx, flat)) { toast('🔒 Hoàn thành bài học trước để mở khóa nhé!'); sfxBad(); return; }
  if (nodeDone(key)){
    // allow replay for practice (no double rewards for daily count)
    openModal(`<h2>${node.icon} ${esc(node.label)}</h2><p style="font-weight:700;color:var(--ink-2)">Bạn đã hoàn thành bài này. Học lại để củng cố (nhận XP nhưng không tính vào mục tiêu bài/ngày)?</p>
      <div class="row" style="margin-top:14px"><button class="btn btn-primary" onclick="closeModal();_startNode('${key}', true)">Ôn lại bài</button><button class="btn btn-soft" onclick="closeModal()">Thôi</button></div>`);
    return;
  }
  _startNode(key, false);
}
function _startNode(key, replay){
  const {flat} = getCourse();
  const node = flat.find(n=>n.key===key);
  const u = node.unit;
  let cfg = { nodeKey:key, unitId:u.id, unitTitle:u.title, title:u.title, icon:node.icon, xpPer:5, skill:'vocab', replay };
  if (node.kind==='vocab'){
    cfg.questions = buildVocabLesson(u, node.part);
    cfg.skill = 'vocab';
  } else if (node.kind==='grammar'){
    const g = buildGrammarLesson(u);
    cfg.questions = g.questions; cfg.skill = 'grammar';
  } else {
    cfg.questions = buildChestLesson(u);
    cfg.xpPer = 8; cfg.skill = 'grammar'; cfg.isChest = true;
  }
  cfg.onFinish = (sum)=>defaultLessonFinish(sum, node, replay);
  RL.start(cfg);
}
function defaultLessonFinish(sum, node, replay){
  // Mark done & rewards
  const first = !nodeDone(node.key);
  if (first){ state.path.done[node.key] = {ts:Date.now(), acc:sum.acc}; 
    if (node.kind !== 'chest'){ state.daily.lessons++; const t=todayStr(); state.history[t]=state.history[t]||{xp:0,lessons:0,sec:0}; state.history[t].lessons++; }
  }
  state.totals.lessons++;
  state.totals.correct += sum.correct; state.totals.wrong += sum.wrong;
  const bonus = sum.wrong===0 ? 20 : 10;
  const bonusXp = (first && !replay) ? bonus : 0;
  if (bonusXp) addXp(bonusXp, node.kind==='grammar'?'grammar':'vocab');
  if (sum.wrong===0 && !state.achievements.perfect){ state.achievements.perfect = Date.now(); setTimeout(()=>toast('💯 Thành tựu: Hoàn hảo – không sai câu nào!'), 800); }
  // Chest rewards
  let chestLoot = null;
  if (first && node.kind==='chest'){ chestLoot = { gems: 10 + Math.floor(Math.random()*11), hearts: state.hearts<5?1:0 }; addGems(chestLoot.gems); if (chestLoot.hearts) addHearts(1); state.daily.lessons++; const t=todayStr(); state.history[t]=state.history[t]||{xp:0,lessons:0,sec:0}; state.history[t].lessons++; }
  save(); checkLevelAchievements(); checkAchievements();
  renderLessonComplete(sum, node, { bonusXp, chestLoot, first, replay });
}
function renderLessonComplete(sum, node, extra){
  extra = extra || {};
  const ls = $('#lesson');
  const acc = sum.acc;
  ls.innerHTML = `<div class="ls-body" style="display:flex;align-items:center;justify-content:center">
    <div class="lc-wrap">
      <div style="font-size:76px">${sum.wrong===0?'🏆':'🎉'}</div>
      <div class="lc-title">${sum.wrong===0?'Hoàn hảo!':'Hoàn thành bài học!'}</div>
      <div class="lc-sub">${escapeHtml(node.unit.title)} · ${node.kind==='chest'?'Kiểm tra chặng':'Bài học'} ${extra.first?'đã hoàn thành':'(ôn lại)'}</div>
      <div class="lc-stats">
        <div class="lc-stat gold"><small>Tổng XP</small>⚡ ${sum.xp + (extra.bonusXp||0)}</div>
        <div class="lc-stat blue"><small>Chính xác</small>🎯 ${acc}%</div>
        <div class="lc-stat green"><small>Thời gian</small>⏱️ ${Math.floor(sum.secs/60)}:${String(sum.secs%60).padStart(2,'0')}</div>
      </div>
      ${extra.chestLoot?`<div class="recall-box" style="margin-bottom:16px">🎁 Mở rương thưởng: <b>+${extra.chestLoot.gems} 💎</b>${extra.chestLoot.hearts?' và <b>+1 ❤️</b>':''}</div>`:''}
      ${state.daily.goalMet?'<div class="recall-box" style="margin-bottom:16px">🎯 Bạn đã đạt mục tiêu hôm nay! Tuyệt vời!</div>':''}
      <div class="row" style="justify-content:center">
        <button class="btn btn-primary btn-lg" onclick="afterLessonContinue()">TIẾP TỤC</button>
      </div>
    </div>
  </div>`;
  sfxWin(); confetti(46);
}
function afterLessonContinue(){
  stopSpeak();
  $('#lesson').classList.remove('show'); $('#lesson').innerHTML = '';
  RL.cfg = null;
  go('learn');
}
