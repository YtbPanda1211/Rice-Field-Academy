/* ============================================================
   Rice Field Chess — Phần 1: state, bàn cờ, bài học, lộ trình
   ============================================================ */

/* ---------------- State cờ vua (dùng chung XP/gem/tim/streak) ---------------- */
function chessDefault(){
  return {
    onboarded:false,
    profile:{ name:'', avatar:'♟️', level:'newbie', goal:'fun', minutesPerDay:20, lessonsPerDay:3, dailyXpTarget:null },
    path:{ done:{} },
    puzzleSrs:{}, puzzlesSolved:{}, puzzleRating:600,
    drillsDone:{}, openingsLearned:{}, openingPos:{}, gamesViewed:{},
    coordBest:0, rushBest:0, tests:{},
    elo:600,
    stats:{ lessons:0, puzzles:0, puzzleOk:0, drills:0, gamesPlayed:0, wins:0, draws:0, losses:0, moves:0, blunders:0 },
    history:{}, placement:{ score:null, ts:null, level:null }
  };
}
function chessState(){
  if (!state.chess) state.chess = chessDefault();
  const d = chessDefault();
  state.chess = Object.assign(d, state.chess);
  state.chess.profile = Object.assign(d.profile, state.chess.profile||{});
  state.chess.stats = Object.assign(d.stats, state.chess.stats||{});
  return state.chess;
}
const CH = () => chessState();
function chessLevelObj(id){ return (CHESS_LEVELS && CHESS_LEVELS[id]) ? CHESS_LEVELS[id] : CHESS_LEVELS.newbie; }
function chessXpGoal(){ const c = CH(); return (c.profile.dailyXpTarget || c.profile.minutesPerDay * 12); }

/* ---------------- Bàn cờ (widget) ---------------- */
const GLYPH = { K:'♔', Q:'♕', R:'♖', B:'♗', N:'♘', P:'♙', k:'♚', q:'♛', r:'♜', b:'♝', n:'♞', p:'♟' };
const BD = { el:null, st:null, orient:'w', sel:-1, targets:[], last:null, onMove:null, interactive:true, hint:null, hidePieces:false, flipOnMove:false };

function boardHtml(size){
  const st = BD.st || CE.parseFen(CE.START);
  const rows = [];
  for (let r=0;r<8;r++){
    for (let f=0;f<8;f++){
      const rr = BD.orient==='w' ? r : 7-r;
      const ff = BD.orient==='w' ? f : 7-f;
      const i = rr*8+ff;
      const dark = (rr+ff) % 2 === 1;
      const p = st.b[i];
      const cls = ['sq', dark?'dark':'light'];
      if (i === BD.sel) cls.push('sel');
      if (BD.targets.includes(i)) cls.push(BD.targets.includes(i) && p ? 'tgt-cap' : 'tgt');
      if (BD.last && (i === BD.last.from || i === BD.last.to)) cls.push('last');
      if (BD.hint === i) cls.push('hint');
      if (BD.checkSq === i) cls.push('chk');
      const label = (f===0 ? '' : '') ;
      rows.push(`<div class="${cls.join(' ')}" data-i="${i}" onclick="bdClick(${i})">
        ${p ? `<span class="pc ${CE.isW(p)?'w':'b'}">${GLYPH[p]}</span>` : ''}
        ${(f===0) ? `<span class="coord rk">${8-rr}</span>` : ''}
        ${(r===7) ? `<span class="coord fl">${'abcdefgh'[ff]}</span>` : ''}
      </div>`);
    }
  }
  return `<div class="board" id="chessBoard" style="--sz:${size||'100%'}">${rows.join('')}</div>`;
}
function bdMount(el, st, opts){
  opts = opts || {};
  BD.el = el; BD.st = st || CE.parseFen(CE.START);
  BD.orient = opts.orient || 'w'; BD.sel = -1; BD.targets = []; BD.last = opts.last || null;
  BD.onMove = opts.onMove || null; BD.interactive = opts.interactive !== false;
  BD.checkSq = CE.inCheck(BD.st, BD.st.turn) ? CE.kingSq(BD.st, BD.st.turn) : -1;
  el.innerHTML = boardHtml(opts.size);
  return BD;
}
function bdRender(){
  if (!BD.el) return;
  BD.checkSq = CE.inCheck(BD.st, BD.st.turn) ? CE.kingSq(BD.st, BD.st.turn) : -1;
  BD.el.innerHTML = boardHtml();
}
function bdClick(i){
  if (!BD.interactive || !BD.st) return;
  const st = BD.st, p = st.b[i];
  if (BD.sel >= 0 && BD.targets.includes(i)){
    bdTryMove(BD.sel, i);
    return;
  }
  if (p && CE.colorOf(p) === st.turn){
    BD.sel = i;
    BD.targets = CE.movesFrom(st, i).map(m=>m.to);
  } else { BD.sel = -1; BD.targets = []; }
  bdRender();
}
function bdTryMove(from, to){
  const st = BD.st;
  const cands = CE.movesFrom(st, from).filter(m=>m.to === to);
  if (!cands.length) return;
  if (cands.length > 1 && cands[0].promo){ // chọn quân phong cấp
    bdPromoPick(cands);
    return;
  }
  bdPlay(cands[0]);
}
function bdPromoPick(cands){
  const el = BD.el;
  const wrap = document.createElement('div');
  wrap.className = 'promo-pick';
  wrap.innerHTML = `<div class="promo-box"><div style="font-weight:900;margin-bottom:8px">Phong cấp thành:</div>
    <div class="promo-row">${cands.map((m,idx)=>`<button class="promo-btn" data-idx="${idx}"><span class="pc ${CE.isW(m.piece)?'w':'b'}">${GLYPH[m.promo]}</span></button>`).join('')}</div></div>`;
  el.style.position = 'relative';
  el.appendChild(wrap);
  wrap.querySelectorAll('.promo-btn').forEach(b=>b.onclick = ()=>{
    const m = cands[+b.dataset.idx];
    wrap.remove();
    bdPlay(m);
  });
}
function bdPlay(mv){
  const st = BD.st;
  BD.sel = -1; BD.targets = [];
  BD.last = { from: mv.from, to: mv.to };
  if (BD.onMove){ BD.onMove(mv); return; }
  BD.st = CE.apply(st, mv); bdRender();
}

/* ---------------- Engine chọn nước (async để không chặn UI) ---------------- */
function engineMoveAsync(st, level, cb){
  const t = setTimeout(()=>{ let mv = null; try { mv = CE.bestMove(st, level); } catch(e){} cb(mv); }, 260);
  return t;
}

/* ============================================================
   CHESS LESSON (CL) — engine bài học
   ============================================================ */
const CL = { cfg:null, steps:[], i:0, answers:{}, wrong:0, right:0, startedAt:0, finished:false, quizSel:null, coord:{ need:[], got:[], t0:0 }, boardLocked:false, fb:null };

function chessHeartsEnabled(){ return true; }

function startChessNode(key, replay){
  const course = chessCourse();
  const node = course.flat.find(n=>n.key===key);
  if (!node) return toast('Không tìm thấy bài học');
  if (!replay && !chessNodeUnlocked(course, key)) return toast('🔒 Hãy hoàn thành bài trước đó!');
  const steps = buildChessSteps(node);
  const titles = { concept:'Khái niệm', practice:'Luyện tập', tech:'Kỹ thuật', boss:'Kiểm tra chặng' };
  startChessLesson({
    nodeKey: key, unitId: node.unit.id, title: node.unit.title, subtitle: titles[node.kind] || node.label,
    icon: node.icon, steps, xpPer: node.kind==='boss' ? 12 : 8, skill: node.skill, unitNode: node
  });
}

function startChessLesson(cfg){
  stopSpeak();
  CL.cfg = cfg; CL.steps = cfg.steps; CL.i = 0; CL.answers = {}; CL.wrong = 0; CL.right = 0;
  CL.startedAt = Date.now(); CL.finished = false; CL.quizSel = null; CL.fb = null;
  document.body.style.overflow = 'hidden';
  const el = $('#lesson'); el.classList.add('show'); clRender();
}

function clProgress(i){ return clamp((i)/Math.max(1,CL.steps.length), 0, 1); }

function clHeader(){
  const hi = heartsInfo();
  return `<div class="lesson-top">
    <button class="icon-btn" onclick="clQuit()" title="Thoát">✕</button>
    <div class="progress" style="flex:1"><i style="width:${Math.round(clProgress(CL.i)*100)}%"></i></div>
    <div class="cl-hearts" id="clHearts">❤️ ${hi.hearts}</div>
  </div>`;
}

function clRender(){
  const step = CL.steps[CL.i];
  const el = $('#lesson');
  if (!step){ return clSummary(); }
  let body = '';
  const cfg = CL.cfg;
  if (step.type === 'concept'){
    body = `
      <div class="cl-body">
        <div class="cl-kicker">${cfg.icon} ${esc(cfg.title)}</div>
        <h2 class="cl-q">${step.ico||'💡'} ${esc(step.t)}</h2>
        <div class="cl-concept">${step.body}</div>
      </div>
      <div class="cl-foot"><button class="btn btn-primary btn-block btn-lg" onclick="clNext()">Đã hiểu, tiếp tục →</button></div>`;
  } else if (step.type === 'quiz'){
    body = `
      <div class="cl-body">
        <div class="cl-kicker">Câu hỏi ${CL.i+1}/${CL.steps.length}</div>
        <h2 class="cl-q">${esc(step.q)}</h2>
        <div class="option-list">
          ${step.opts.map((o,i)=>`<button class="option ${CL.quizSel===i?'sel':''}" onclick="clPick(${i})"><span class="opt-key">${String.fromCharCode(65+i)}</span><span>${esc(o)}</span></button>`).join('')}
        </div>
      </div>
      <div class="cl-foot">${clFootBtn()}</div>`;
  } else if (step.type === 'move'){
    body = `
      <div class="cl-body">
        <div class="cl-kicker">${esc(cfg.title)} · nước đi</div>
        <h2 class="cl-q" style="margin-bottom:6px">♟️ ${esc(step.prompt)}</h2>
        <div class="cl-sub">Lượt của ${step.turnWhite ? 'Trắng' : 'Đen'} – chạm quân rồi chạm ô đích.</div>
        <div class="board-wrap"><div id="clBoard"></div></div>
        ${step.hint ? `<button class="btn btn-soft btn-sm" onclick="clShowHint()">💡 Gợi ý</button>` : ''}
        <div id="clHintBox"></div>
      </div>
      <div class="cl-foot"><div class="muted" style="font-weight:800;font-size:.85rem">Hãy đi nước bạn cho là tốt nhất</div></div>`;
  } else if (step.type === 'puzzle'){
    const p = step.puzzle;
    body = `
      <div class="cl-body">
        <div class="cl-kicker">${esc(cfg.title)} · puzzle ${p.rating}</div>
        <h2 class="cl-q" style="margin-bottom:6px">🧩 ${esc(p.name)}</h2>
        <div class="cl-sub">Tìm nước tốt nhất cho ${step.orient==='b'?'Đen':'Trắng'} – bạn phải đi đúng cả chuỗi nước.</div>
        <div class="board-wrap"><div id="clBoard"></div></div>
        <div id="clPuzzleMoves" class="cl-moves"></div>
      </div>
      <div class="cl-foot"><div class="muted" style="font-weight:800;font-size:.85rem">Lượt của bạn</div></div>`;
  } else if (step.type === 'coord'){
    body = `
      <div class="cl-body">
        <div class="cl-kicker">${esc(cfg.title)} · nhìn bàn cờ</div>
        <h2 class="cl-q" style="margin-bottom:6px">🎯 Chạm đúng ô: <span class="coord-target" id="coordTarget">${step.squares[0]}</span></h2>
        <div class="cl-sub">Còn ${step.squares.length} ô – luyện phản xạ nhìn bàn cờ như cao thủ.</div>
        <div class="board-wrap"><div id="clBoard"></div></div>
      </div>
      <div class="cl-foot"><div class="muted" style="font-weight:800;font-size:.85rem">Chạm vào ô trên bàn cờ</div></div>`;
  } else if (step.type === 'free'){
    body = `
      <div class="cl-body">
        <div class="cl-kicker">${esc(cfg.title)}</div>
        <h2 class="cl-q">${esc(step.t)}</h2>
        <div class="cl-concept">${step.body}</div>
      </div>
      <div class="cl-foot"><button class="btn btn-primary btn-block btn-lg" onclick="clNext()">Tiếp tục →</button></div>`;
  }
  el.innerHTML = clHeader() + body + (CL.fb ? clFeedbackHtml() : '');
  clMountBoard(step);
}
function clFootBtn(){
  const step = CL.steps[CL.i];
  const show = CL.quizSel != null && !CL.fb;
  return `<button class="btn btn-primary btn-block btn-lg" ${show?'':'disabled'} onclick="clCheckQuiz()">Kiểm tra</button>`;
}
function clFeedbackHtml(){
  const f = CL.fb;
  return `<div class="cl-fb ${f.ok?'ok':'bad'}">
    <div class="cl-fb-t">${f.ok?'✅ Chính xác!':'❌ Chưa đúng'}</div>
    <div class="cl-fb-b">${f.why||''}</div>
    <button class="btn ${f.ok?'btn-primary':'btn-red'} btn-block" style="margin-top:10px" onclick="clAfterFeedback()">${f.ok?'Tiếp tục':'Thử lại'}</button>
  </div>`;
}
function clMountBoard(step){
  const holder = $('#clBoard');
  if (!holder) return;
  if (step.type === 'move'){
    const st = CE.parseFen(step.fen);
    bdMount(holder, st, { orient: step.orient || (st.turn==='w'?'w':'b'),
      onMove: (mv)=>clOnMove(mv, step) });
  } else if (step.type === 'puzzle'){
    clPuzzle = { p: step.puzzle, st: CE.parseFen(step.puzzle.fen), idx: 0, moves: [] };
    bdMount(holder, clPuzzle.st, { orient: step.orient || 'w', onMove: (mv)=>clOnPuzzleMove(mv, step) });
  } else if (step.type === 'coord'){
    CL.coordIndex = 0;
    bdMount(holder, CE.parseFen(CE.START), { orient:'w', interactive:false });
    holder.querySelectorAll('.sq').forEach(sq=>{
      sq.onclick = ()=>clCoordClick(+sq.dataset.i, step);
    });
  }
}
function clPick(i){ CL.quizSel = i; clRender(); }
function clCheckQuiz(){
  const step = CL.steps[CL.i];
  const ok = CL.quizSel === step.a;
  if (ok) CL.right++; else { CL.wrong++; loseHeart(); }
  CL.fb = { ok, why: step.why || '' };
  ok ? sfxGood() : sfxBad();
  clRender();
}
function clAfterFeedback(){
  const ok = CL.fb && CL.fb.ok;
  CL.fb = null; CL.quizSel = null;
  if (ok) { CL.i++; clRender(); }
  else clRender();
}
/* --- nước đi trên bàn --- */
function clOnMove(mv, step){
  const st = BD.st;
  const accepts = step.accept.map(a=>({
    from: CE.sqIndex(a[0]), to: CE.sqIndex(a[1]), promo: (a[2]||'').toUpperCase()
  }));
  const ok = accepts.some(a=>a.from===mv.from && a.to===mv.to && (!a.promo || a.promo === (mv.promo||'').toUpperCase()));
  if (ok){
    CL.right++;
    BD.last = {from:mv.from, to:mv.to};
    const nx = CE.apply(st, mv);
    BD.st = nx; bdRender(); sfxGood();
    const san = CE.san(st, mv);
    CL.fb = { ok:true, why:`<b>${san}</b> – ${step.why}` };
    if (step.reply){ setTimeout(()=>{ const r = CE.findMove(BD.st, step.reply[0], step.reply[1]); if (r){ BD.st = CE.apply(BD.st, r); BD.last={from:r.from,to:r.to}; bdRender(); } }, 420); }
    clRenderFbOnly();
  } else {
    CL.wrong++; loseHeart(); sfxBad();
    const san = CE.san(st, mv);
    BD.st = st; BD.sel = -1; BD.targets = []; bdRender();
    CL.fb = { ok:false, why:`Nước <b>${san}</b> chưa phải nước tốt nhất. ${step.hint?('💡 '+step.hint):''}` };
    clRenderFbOnly();
  }
}
function clRenderFbOnly(){
  const el = $('#lesson');
  const old = el.querySelector('.cl-fb'); if (old) old.remove();
  el.insertAdjacentHTML('beforeend', clFeedbackHtml());
}
let clPuzzle = { p:null, st:null, idx:0, moves:[] };
function clOnPuzzleMove(mv, step){
  const P = clPuzzle;
  const expect = P.p.line[P.idx];
  const got = CE.uciOf(mv);
  const box = $('#clPuzzleMoves');
  if (got.toLowerCase() !== expect.toLowerCase()){
    CL.wrong++; loseHeart(); sfxBad();
    P.st = CE.parseFen(P.p.fen); P.idx = 0; P.moves = [];
    bdMount($('#clBoard'), P.st, { orient: step.orient||'w', onMove:(m)=>clOnPuzzleMove(m, step) });
    bdRender();
    CL.fb = { ok:false, why:`Chưa đúng. ${P.p.why||''}` };
    clRenderFbOnly();
    return;
  }
  CL.right++;
  const san = CE.san(P.st, mv);
  P.moves.push(san);
  P.st = CE.apply(P.st, mv);
  BD.st = P.st; BD.last = {from:mv.from, to:mv.to}; bdRender();
  if (box) box.innerHTML = P.moves.map((s,i)=>`<span class="pmv ${i%2?'b':'w'}">${i%2? '': Math.floor(i/2)+1+'. '}${s}</span>`).join(' ');
  P.idx++;
  if (P.idx >= P.p.line.length){
    sfxGood();
    CL.fb = { ok:true, why:`<b>${P.moves.join(' ')}</b> – ${P.p.why||''}` };
    chessMarkPuzzle(P.p, true);
    clRenderFbOnly();
    return;
  }
  // đối thủ trả lời theo line
  setTimeout(()=>{
    const rU = P.p.line[P.idx];
    const r = CE.findMove(P.st, rU.slice(0,2), rU.slice(2,4), rU[4]);
    if (r){
      const rsan = CE.san(P.st, r);
      P.moves.push(rsan);
      P.st = CE.apply(P.st, r); BD.st = P.st; BD.last = {from:r.from, to:r.to}; bdRender();
      if (box) box.innerHTML = P.moves.map((s,i)=>`<span class="pmv ${i%2?'b':'w'}">${i%2? '': Math.floor(i/2)+1+'. '}${s}</span>`).join(' ');
    }
    P.idx++;
  }, 420);
}
function clShowHint(){
  const step = CL.steps[CL.i];
  if (!step.hint) return;
  const box = $('#clHintBox');
  if (box) box.innerHTML = `<div class="recall-box" style="margin-top:10px">💡 ${esc(step.hint)}</div>`;
  const a = step.accept[0];
  BD.hint = CE.sqIndex(a[0]); bdRender();
}
function clCoordClick(i, step){
  const target = CE.sqIndex(step.squares[CL.coordIndex]);
  if (i === target){
    sfxGood(); CL.right++;
    CL.coordIndex++;
    if (CL.coordIndex >= step.squares.length){ CL.fb = { ok:true, why:'Bạn đã nhận diện đúng toàn bộ ô cờ!' }; clRender(); return; }
    const t = $('#coordTarget'); if (t) t.textContent = step.squares[CL.coordIndex];
    const sub = $('.cl-sub'); if (sub) sub.textContent = `Còn ${step.squares.length - CL.coordIndex} ô – luyện phản xạ nhìn bàn cờ như cao thủ.`;
    const sq = BD.el.querySelector(`.sq[data-i="${i}"]`); if (sq) sq.classList.add('coord-ok');
  } else {
    sfxBad(); CL.wrong++; loseHeart();
    const sq = BD.el.querySelector(`.sq[data-i="${i}"]`); if (sq){ sq.classList.add('coord-bad'); setTimeout(()=>sq.classList.remove('coord-bad'), 500); }
  }
}
function clNext(){ CL.i++; CL.fb = null; CL.quizSel = null; clRender(); }
function clQuit(){
  if (CL.startedAt && Date.now() - CL.startedAt > 2000 && !CL.finished && CL.i < CL.steps.length){
    if (!confirm('Thoát bài học? Tiến độ bài này sẽ không được lưu.')) return;
  }
  document.body.style.overflow = '';
  $('#lesson').classList.remove('show'); $('#lesson').innerHTML = '';
  CL.cfg = null; CL.steps = [];
  if (state.course === 'chess') chessGo('learn', { force:true });
}
function clSummary(){
  CL.finished = true;
  const cfg = CL.cfg;
  const secs = Math.round((Date.now() - CL.startedAt)/1000);
  const acc = CL.right + CL.wrong ? Math.round(CL.right/(CL.right+CL.wrong)*100) : 100;
  const bonus = CL.wrong === 0 ? 10 : 0;
  const xp = (cfg.xpPer || 8) * Math.max(1, Math.round(CL.steps.length/4)) + bonus;
  addXp(xp, 'vocab');
  addSeconds(secs);
  markActive();
  const c = CH();
  c.stats.lessons++;
  state.daily.lessons++;
  state.totals.lessons++;
  if (cfg.nodeKey){
    c.path.done[cfg.nodeKey] = { ts: Date.now(), acc };
    c.history[todayStr()] = c.history[todayStr()] || { xp:0, lessons:0 };
    c.history[todayStr()].xp += xp; c.history[todayStr()].lessons++;
  }
  let gems = 0;
  if (CL.wrong === 0 && CL.steps.length >= 5){ gems = 5; addGems(gems); }
  save(); checkAchievements(); updateTopbar();
  const el = $('#lesson');
  el.innerHTML = `
    <div class="lesson-top"><button class="icon-btn" onclick="clQuit()">✕</button><div class="progress" style="flex:1"><i style="width:100%"></i></div><div></div></div>
    <div class="cl-summary">
      <div class="cl-sum-ico">${CL.wrong===0?'🏆':'🎉'}</div>
      <h2>${CL.wrong===0?'Hoàn hảo! Chiếu bí!':'Bài học hoàn thành!'}</h2>
      <div class="cl-sum-sub">${esc(cfg.title)} · ${esc(cfg.subtitle||'')}</div>
      <div class="grid g3" style="margin-top:18px;max-width:520px;margin-left:auto;margin-right:auto">
        <div class="stat-mini"><b>+${xp} ⚡</b><span>XP</span></div>
        <div class="stat-mini"><b>${acc}%</b><span>chính xác</span></div>
        <div class="stat-mini"><b>${secs}s</b><span>thời gian</span></div>
      </div>
      ${gems?`<div class="pill pill-yellow" style="margin-top:14px">+${gems} 💎 thưởng hoàn hảo</div>`:''}
      <div class="row" style="justify-content:center;margin-top:22px;gap:10px;flex-wrap:wrap">
        <button class="btn btn-soft" onclick="clReplay()">↻ Làm lại</button>
        <button class="btn btn-primary btn-lg" onclick="clQuit()">Tiếp tục học →</button>
      </div>
    </div>`;
  confetti(CL.wrong===0?40:18);
  if (CL.wrong===0) sfxWin();
  if (cfg.onFinish) cfg.onFinish(acc);
}
function clReplay(){
  const cfg = CL.cfg; const key = cfg && cfg.nodeKey;
  if (!key) return clQuit();
  startChessNode(key, true);
}

/* ---------------- Lộ trình cờ vua ---------------- */
function buildChessSteps(node){
  const u = node.unit, lvl = u.level;
  const concepts = CHESS_CONCEPTS.filter(c=>c.tag===u.tag);
  const quiz = shuffle(CHESS_QUIZ.filter(c=>c.tag===u.tag));
  const moves = shuffle(CHESS_MOVES.filter(m=>m.tag===u.tag));
  const lvlMoves = shuffle(CHESS_MOVES.filter(m=>m.lvl===lvl && m.tag!==u.tag));
  const puzzles = shuffle(CHESS_PUZZLES.filter(p=>p.lvl===lvl));
  const allPuzzles = shuffle(CHESS_PUZZLES.slice());
  const steps = [];
  const q = (n)=> quiz.splice(0, n);
  const mv = (n)=>{
    let out = moves.splice(0, n);
    while (out.length < n && lvlMoves.length) out.push(lvlMoves.pop());
    if (out.length < n) out = out.concat(moves);
    return out;
  };
  const pz = (n)=>{
    const out = puzzles.splice(0, n);
    while (out.length < n && allPuzzles.length) out.push(allPuzzles.pop());
    return out;
  };
  const conceptSteps = (n)=> (concepts.length ? shuffle(concepts).slice(0, n) : []).map(c=>({ type:'concept', ico:c.ico, t:c.t, body:c.body }));
  const quizSteps = (items)=> items.map(x=>({ type:'quiz', q:x.q, opts:x.opts, a:x.a, why:x.why }));
  const moveSteps = (items)=> items.map(x=>({ type:'move', fen:x.fen, prompt:x.prompt, accept:x.accept, why:x.why, hint:x.hint,
      orient: CE.parseFen(x.fen).turn==='w'?'w':'b', turnWhite: CE.parseFen(x.fen).turn==='w' }));
  const puzzleSteps = (items)=> items.map(x=>({ type:'puzzle', puzzle:x, orient: CE.parseFen(x.fen).turn==='w'?'w':'b' }));
  const coordStep = ()=>{
    const all = []; for (let f=0; f<8; f++) for (let r=1; r<=8; r++) all.push('abcdefgh'[f]+r);
    return { type:'coord', squares: shuffle(all).slice(0, 5) };
  };
  if (node.kind === 'concept'){
    steps.push(...conceptSteps(2));
    steps.push(...moveSteps(mv(2)));
    steps.push(...quizSteps(q(3)));
  } else if (node.kind === 'practice'){
    steps.push(...conceptSteps(1));
    steps.push(...puzzleSteps(pz(1)));
    steps.push(...moveSteps(mv(2)));
    steps.push(...quizSteps(q(2)));
  } else if (node.kind === 'tech'){
    steps.push(...conceptSteps(2));
    steps.push(...moveSteps(mv(2)));
    steps.push(...quizSteps(q(2)));
    if (node.unit.level !== 'newbie') steps.push(coordStep());
  } else { // boss
    steps.push(...quizSteps(q(3)));
    steps.push(...moveSteps(mv(2)));
    steps.push(...puzzleSteps(pz(2)));
    steps.push(...quizSteps(q(1)));
    steps.push(coordStep());
  }
  // bỏ step rỗng + giới hạn 12
  return steps.filter(s=>{
    if (s.type==='quiz') return s.q;
    if (s.type==='move') return s.fen;
    return true;
  }).slice(0, 12);
}
function chessCourse(){
  const groups = [], flat = [];
  const kinds = [
    { kind:'concept',  icon:'📖', label:'Khái niệm', skill:'knowledge' },
    { kind:'practice', icon:'🧩', label:'Luyện tập', skill:'tactics' },
    { kind:'tech',     icon:'⚔️', label:'Kỹ thuật', skill:'technique' },
    { kind:'boss',     icon:'🏆', label:'Kiểm tra chặng', skill:'mixed' }
  ];
  for (const u of CHESS_UNITS){
    const nodes = kinds.map(k=>({ key: u.id+':'+k.kind, kind:k.kind, label:k.label, icon:k.icon, skill:k.skill, unit:u }));
    groups.push({ unit:u, nodes });
    nodes.forEach(n=>flat.push(n));
  }
  return { groups, flat };
}
function chessNodeDone(key){ return !!CH().path.done[key]; }
function chessNodeUnlocked(course, key){
  const idx = course.flat.findIndex(n=>n.key===key);
  if (idx <= 0) return true;
  return chessNodeDone(course.flat[idx-1].key);
}
function chessCurrentFlat(){
  const { flat } = chessCourse();
  for (let i=0;i<flat.length;i++) if (!chessNodeDone(flat[i].key)) return { flat, idx:i, node: flat[i] };
  return { flat, idx: flat.length, node: flat[flat.length-1] };
}
function chessLevelProgress(level){
  const { flat } = chessCourse();
  const inLv = flat.filter(n=>n.unit.level===level);
  const done = inLv.filter(n=>chessNodeDone(n.key)).length;
  return { done, total: inLv.length, pct: inLv.length?Math.round(done/inLv.length*100):0 };
}
function chessOverall(){
  const { flat } = chessCourse();
  const done = flat.filter(n=>chessNodeDone(n.key)).length;
  return { done, total: flat.length, pct: Math.round(done/flat.length*100) };
}
function chessLevelFromElo(elo){
  if (elo < 400) return 'newbie';
  if (elo < 700) return 'noob';
  if (elo < 1000) return 'pro';
  if (elo < 1300) return 'veteran';
  if (elo < 1600) return 'master';
  if (elo < 1900) return 'legend';
  if (elo < 2200) return 'god';
  return 'hacker';
}

/* ---------------- Puzzle helpers ---------------- */
function chessMarkPuzzle(p, ok){
  const c = CH();
  const e = c.puzzleSrs[p.id] || { ease:2.3, interval:0, reps:0, lapses:0, due:Date.now() };
  e.reps++;
  if (ok){
    e.interval = e.interval ? Math.round(e.interval * e.ease) : 1;
    e.ease = Math.min(2.8, e.ease + 0.08);
    e.due = Date.now() + e.interval * 86400000;
    c.puzzleRating = Math.min(2600, c.puzzleRating + Math.max(2, Math.round((p.rating - c.puzzleRating) * 0.12)));
    c.stats.puzzleOk++;
  } else {
    e.lapses++;
    e.interval = 1;
    e.ease = Math.max(1.6, e.ease - 0.2);
    e.due = Date.now() + 8 * 60000;
    c.puzzleRating = Math.max(300, c.puzzleRating - Math.max(2, Math.round((c.puzzleRating - p.rating) * 0.08)));
  }
  c.puzzleSrs[p.id] = e;
  c.puzzlesSolved[p.id] = { ts: Date.now(), ok, count: (c.puzzlesSolved[p.id]?.count||0)+1 };
  c.stats.puzzles++;
  save();
}
function chessDuePuzzles(){
  const c = CH(), now = Date.now();
  return Object.entries(c.puzzleSrs).filter(([id,e])=>e.due<=now).map(([id])=>CHESS_PUZZLES.find(p=>p.id===id)).filter(Boolean);
}

/* ============================================================
   VIEW: LEARN (nhà cờ vua)
   ============================================================ */
VIEWS2 = {};
VIEWS2.learn = function(root){
  const c = CH();
  const { flat } = chessCourse();
  const cur = chessCurrentFlat();
  const goal = chessXpGoal();
  const xpPct = clamp(state.daily.xp/goal, 0, 1);
  const lessonPct = clamp(state.daily.lessons/c.profile.lessonsPerDay, 0, 1);
  const ov = chessOverall();
  const lv = chessLevelObj(c.profile.level);
  const due = chessDuePuzzles();
  const dailyPuzzle = CHESS_PUZZLES[Math.floor((new Date(todayStr()+'T12:00:00'))/86400000) % CHESS_PUZZLES.length];
  const solved = Object.keys(c.puzzlesSolved).length;
  const curIndex = cur.idx;
  root.innerHTML = `
  <div class="path-hero">
    <div class="daily-card">
      <div class="row between">
        <div class="dc-title">🎯 Mục tiêu hôm nay <span class="pill pill-green" style="margin-left:4px">${c.profile.lessonsPerDay} bài · ${c.profile.minutesPerDay} phút</span></div>
        ${state.daily.goalMet?'<span class="pill pill-yellow">✅ Hoàn thành!</span>':''}
      </div>
      <div class="dc-rings">
        <div class="ring">${ringSvg(xpPct,86,'var(--green)')}<div class="ring-val">${state.daily.xp}<small>/${goal} XP</small></div></div>
        <div class="ring">${ringSvg(lessonPct,86,'var(--blue)')}<div class="ring-val">${state.daily.lessons}<small>/${c.profile.lessonsPerDay} bài</small></div></div>
        <div class="ring">${ringSvg(clamp(state.streak/7,0,1),86,'var(--orange)')}<div class="ring-val">${state.streak}<small>ngày 🔥</small></div></div>
      </div>
      <div class="row" style="margin-top:16px">
        ${cur.idx>=flat.length
          ? `<button class="btn btn-primary btn-lg" style="flex:1" onclick="chessGo('test')">🏆 Hoàn thành lộ trình! Kiểm tra trình độ</button>`
          : `<button class="btn btn-primary btn-lg" style="flex:1" onclick="startChessNode('${cur.node.key}')">▶ Học tiếp: ${esc(cur.node.unit.title)}</button>`}
        ${due.length?`<button class="btn btn-blue" onclick="chessGo('tactics')">🧩 Ôn ${due.length} puzzle</button>`:''}
      </div>
    </div>
    <div style="display:flex;flex-direction:column;gap:14px">
      <div class="word-of-day" style="background:linear-gradient(135deg,#4c1d95,#7c3aed)">
        <div style="font-size:.72rem;font-weight:900;letter-spacing:1px;opacity:.85">🧩 PUZZLE HÔM NAY · ${dailyPuzzle.rating}</div>
        <div class="wod-word" style="font-size:1.2rem">${esc(dailyPuzzle.name)}</div>
        <div class="wod-mean">Tìm nước tốt nhất cho ${CE.parseFen(dailyPuzzle.fen).turn==='w'?'Trắng':'Đen'}</div>
        <div class="row" style="gap:8px;margin-top:10px">
          <button onclick="solvePuzzle('${dailyPuzzle.id}')">▶ Giải ngay</button>
        </div>
      </div>
      <div class="card" style="border-color:var(--blue);background:var(--blue-l)">
        <div class="row between"><b>🤖 Đấu với máy</b><span class="pill pill-blue">Level 1–8</span></div>
        <div class="muted" style="font-weight:700;font-size:.88rem;margin:4px 0 10px">Luyện tập thực chiến – máy chơi theo trình độ bạn chọn.</div>
        <button class="btn btn-blue btn-sm" onclick="chessGo('play')">Vào phòng đấu →</button>
      </div>
    </div>
  </div>

  <div class="grid g4" style="margin-bottom:18px">
    <div class="stat-tile"><div class="st-val">${c.puzzleRating}</div><div class="st-lbl">Puzzle rating</div></div>
    <div class="stat-tile"><div class="st-val">${solved}/${CHESS_PUZZLES.length}</div><div class="st-lbl">Puzzle đã giải</div></div>
    <div class="stat-tile"><div class="st-val">${ov.done}/${ov.total}</div><div class="st-lbl">Bài học lộ trình</div></div>
    <div class="stat-tile"><div class="st-val">${state.bestStreak}</div><div class="st-lbl">Chuỗi dài nhất</div></div>
  </div>

  <div class="grid g2" style="margin-bottom:22px">
    <div class="card">
      <div class="row between"><b>🏅 Tiến độ theo kỹ năng</b><span class="pill pill-blue">${lv.icon} ${lv.name}</span></div>
      <div style="margin-top:14px">${chessSkillBars()}</div>
    </div>
    <div class="card">
      <b>🗺️ Thang trình độ của bạn</b>
      <div class="cefr-road" style="grid-template-columns:repeat(4,1fr)">
        ${CHESS_LEVEL_ORDER.map(id=>{ const p = chessLevelProgress(id); const cur2 = id===c.profile.level; const done = p.done>=p.total && p.total>0;
          return `<div class="cefr-node ${done?'done':''} ${cur2&&!done?'cur':''}" title="${CHESS_LEVELS[id].alias}"><b>${CHESS_LEVELS[id].icon} ${CHESS_LEVELS[id].name}</b><small>${done?'Xong ✓':(p.done+'/'+p.total)}</small></div>`; }).join('')}
      </div>
      <div class="muted" style="font-size:.82rem;font-weight:700;margin-top:10px">
        ${lv.alias} · Elo ${lv.elo}<br>🎯 Mục tiêu: ${lv.goal}
      </div>
    </div>
  </div>

  <div class="row between" style="margin-bottom:10px">
    <h2 style="font-size:1.35rem">♟️ Lộ trình cờ vua</h2>
    <span class="muted" style="font-weight:800;font-size:.85rem">Hoàn thành ${ov.pct}%</span>
  </div>
  <div class="progress" style="margin-bottom:22px"><i style="width:${ov.pct}%"></i></div>
  ${chessCourse().groups.map(g=>{
    const u = g.unit, L = CHESS_LEVELS[u.level];
    const firstIdx = flat.findIndex(n=>n.key===g.nodes[0].key);
    const doneAll = g.nodes.every(n=>chessNodeDone(n.key));
    return `<div class="unit-block">
      <div class="unit-head" style="background:linear-gradient(135deg,${u.color},${shade(u.color,-22)})">
        <div><div class="uh-t">${esc(u.title)} ${doneAll?'✅':''}</div><div class="uh-s">${L.name} · ${esc(u.desc)}</div></div>
        <div class="uh-ico">${u.icon}</div>
      </div>
      <div class="path-track">
        ${g.nodes.map((n,i)=>{
          const gi = firstIdx + i;
          const done = chessNodeDone(n.key), unlocked = chessNodeUnlocked({flat}, n.key), isCur = gi===curIndex;
          const offset = (gi%2===0)?0:56;
          return `<div class="path-row" style="margin-left:${offset}px">
            <div class="node-bubbles">
              ${n.kind==='practice' ? `<button class="bub" title="Puzzle nhanh" ${unlocked?'':'disabled'} onclick="event.stopPropagation();puzzleRush()">⚡</button>` : ''}
              ${n.kind==='boss' ? `<button class="bub" title="Đấu máy" ${unlocked?'':'disabled'} onclick="event.stopPropagation();chessGo('play')">🤖</button>` : ''}
            </div>
            <div class="node-wrap">
              <button class="node ${done?'done':(unlocked?'unlocked':'locked')} ${isCur?'pulse current':''}" onclick="startChessNode('${n.key}')" title="${esc(n.unit.title)} · ${esc(n.label)}">
                <span class="node-num">${gi+1}</span>
                ${done?'✓':n.icon}
              </button>
            </div>
          </div>`;
        }).join('')}
      </div>
    </div>`;
  }).join('')}
  `;
};
function chessSkillBars(){
  const c = CH(), s = c.stats;
  const rows = [
    ['🧩','Chiến thuật', Math.min(1000, c.puzzleRating - 400)],
    ['📖','Khai cuộc', Object.keys(c.openingsLearned).length * 120],
    ['♔','Tàn cuộc', Object.keys(c.drillsDone).length * 140],
    ['🧠','Tính toán', Math.round(c.stats.puzzleOk * 8)],
    ['👁️','Nhìn bàn cờ', c.coordBest * 12],
    ['⚔️','Thực chiến', c.stats.wins * 60 + c.stats.draws * 25]
  ];
  const max = Math.max(200, ...rows.map(r=>r[2]));
  return rows.map(([ico,name,v])=>`<div class="skill-row"><span class="sr-ico">${ico}</span><span class="sr-name">${name}</span>
    <div class="progress thin"><i style="width:${Math.round(Math.min(1,v/max)*100)}%;background:${v>0?'var(--green)':'var(--line)'}"></i></div><span class="sr-val">${v}</span></div>`).join('');
}

/* ============================================================
   Onboarding cờ vua + kiểm tra xếp lớp
   ============================================================ */
const COB = { step:0, total:5, data:{ name:'', avatar:'♟️', level:'newbie', goal:'fun', minutes:20, lessons:3 } };
const CHESS_AVATARS = ['♟️','♞','♝','♜','♛','♚','🐴','👑'];
function renderChessOnboarding(){
  const el = $('#onboard'); el.classList.add('show');
  const s = COB.step, d = COB.data;
  let body = '';
  const pct = Math.round((s/COB.total)*100);
  if (s===0){
    body = `
      <div class="ob-title">♟️ Chào mừng đến Rice Field Chess!</div>
      <div class="ob-sub">Học cờ vua theo phong cách <b>Lichess + Chess.com + LearningChess.net + Coddy Tech + Chesstempo + Chessable</b> – lộ trình 8 cấp từ <b>Newbie → Hacker</b>, puzzle chiến thuật, khai cuộc, tàn cuộc và đấu với máy.</div>
      <div class="ob-title" style="font-size:1.15rem">Bạn tên là gì?</div>
      <input class="ob-input" id="obName" placeholder="Tên của bạn (Ví Dụ : Rice Field)" value="${esc(d.name)}" maxlength="20" oninput="COB.data.name=this.value">
      <div style="margin-top:16px;font-weight:800;color:var(--ink-2)">Chọn quân đồng hành:</div>
      <div class="ob-emoji-pick">${CHESS_AVATARS.map(a=>`<button class="${d.avatar===a?'sel':''}" onclick="COB.data.avatar='${a}';renderChessOnboarding()">${a}</button>`).join('')}</div>`;
  } else if (s===1){
    body = `
      <div class="ob-title">Trình độ cờ vua của bạn?</div>
      <div class="ob-sub">Chọn cấp gần nhất. Chưa chắc? Làm <b>bài kiểm tra xếp lớp 12 câu</b> (trắc nghiệm + thế cờ).</div>
      <div class="ob-grid2">
      ${CHESS_LEVEL_ORDER.map(id=>{ const L = CHESS_LEVELS[id]; return `<button class="ob-opt ${d.level===id?'sel':''}" onclick="COB.data.level='${id}';renderChessOnboarding()">
        <span class="ob-ico">${L.icon}</span><span class="ob-t">${L.name}<small>${L.alias} · Elo ${L.elo}<br>${L.desc}</small></span></button>`; }).join('')}
      </div>
      <button class="btn btn-blue btn-block" style="margin-top:6px" onclick="startChessPlacement()">📝 Kiểm tra xếp lớp (3 phút)</button>`;
  } else if (s===2){
    body = `
      <div class="ob-title">Mục tiêu của bạn với cờ vua?</div>
      <div class="ob-sub">Rice Field Chess sẽ ưu tiên nội dung theo mục tiêu này.</div>
      ${CHESS_GOALS.map(g=>`<button class="ob-opt ${d.goal===g.id?'sel':''}" onclick="COB.data.goal='${g.id}';renderChessOnboarding()">
        <span class="ob-ico">${g.ico}</span><span class="ob-t">${g.t}<small>${g.d}</small></span></button>`).join('')}`;
  } else if (s===3){
    body = `
      <div class="ob-title">Mỗi ngày bạn học cờ bao lâu?</div>
      <div class="ob-sub">Học đều đặn mỗi ngày tốt hơn cày cuối tuần.</div>
      ${[[10,'☕ 10 phút','1 bài + 3 puzzle nhanh'],[20,'📖 20 phút','1 bài + puzzle + 1 ván đấu máy'],[30,'💪 30 phút','2 bài + puzzle rush + tàn cuộc'],[45,'🧠 45 phút','Học sâu: khai cuộc + chiến thuật'],[60,'🔥 60 phút','Cày puzzle + đấu máy nghiêm túc']].map(([m,t,sub])=>`
        <button class="ob-opt ${d.minutes===m?'sel':''}" onclick="COB.data.minutes=${m};renderChessOnboarding()"><span class="ob-ico">${m}</span><span class="ob-t">${t}<small>${sub}</small></span></button>`).join('')}`;
  } else if (s===4){
    body = `
      <div class="ob-title">Số bài học mỗi ngày?</div>
      <div class="ob-sub">Số "nút bài học" trên lộ trình bạn muốn hoàn thành mỗi ngày.</div>
      ${[[1,'1 bài / ngày','Khởi động nhẹ'],[2,'2 bài / ngày','Nhịp độ ổn định'],[3,'3 bài / ngày','Rất phổ biến 🔥'],[4,'4 bài / ngày','Quyết tâm cao'],[5,'5 bài / ngày','Thử thách bản thân']].map(([n,t,sub])=>`
        <button class="ob-opt ${d.lessons===n?'sel':''}" onclick="COB.data.lessons=${n};renderChessOnboarding()"><span class="ob-ico">${n}</span><span class="ob-t">${t}<small>${sub}</small></span></button>`).join('')}`;
  } else {
    const L = chessLevelObj(d.level), g = CHESS_GOALS.find(x=>x.id===d.goal) || CHESS_GOALS[0];
    body = `
      <div class="ob-title">Sẵn sàng ra bàn cờ! ♟️</div>
      <div class="card">
        <div class="row"><span style="font-size:2rem">${d.avatar}</span><div><b style="font-size:1.15rem">${esc(d.name||'Kỳ thủ')}</b>
          <div class="muted" style="font-weight:700">${L.icon} ${L.name} (${L.alias}) · ${g.ico} ${g.t}</div></div></div>
        <hr style="border:none;border-top:2px solid var(--line);margin:14px 0">
        <div class="grid g3">
          <div class="stat-mini"><b>${d.minutes} phút</b><span>mỗi ngày</span></div>
          <div class="stat-mini"><b>${d.lessons} bài</b><span>mỗi ngày</span></div>
          <div class="stat-mini"><b>${d.minutes*12} XP</b><span>mục tiêu ngày</span></div>
        </div>
        <div class="ob-note" style="margin-top:14px">💡 Lộ trình: <b>16 Unit × 4 = 64 bài học</b> (Newbie → Hacker) + kho <b>puzzle chiến thuật</b>, <b>khai cuộc</b>, <b>tàn cuộc</b>, <b>ván cờ mẫu có bình luận</b>, <b>đấu với máy 8 cấp</b> và <b>bài kiểm tra trình độ</b>. Học đều mỗi ngày, sau khi hoàn thành bạn sẽ chơi cờ thành thạo!</div>
      </div>`;
  }
  el.innerHTML = `<div class="ob-wrap">
    <div class="ob-top"><div class="progress"><i style="width:${pct}%"></i></div><span class="muted" style="font-weight:900;font-size:.85rem">${s+1}/${COB.total}</span></div>
    ${body}
    <div class="ob-foot">
      ${s>0?`<button class="btn btn-soft" onclick="COB.step--;renderChessOnboarding()">← Quay lại</button>`:`<button class="btn btn-soft" onclick="backToLauncher()">← Đổi môn học</button>`}
      ${s<COB.total-1
        ? `<button class="btn btn-primary" style="flex:1" onclick="COB.step++;renderChessOnboarding()">Tiếp tục</button>`
        : `<button class="btn btn-primary btn-lg" style="flex:1" onclick="finishChessOnboarding()">🚀 Vào bàn cờ!</button>`}
    </div>
  </div>`;
}
function finishChessOnboarding(){
  const c = CH();
  c.onboarded = true;
  c.profile.name = (COB.data.name||state.profile.name||'').trim() || 'Kỳ thủ';
  c.profile.avatar = COB.data.avatar;
  c.profile.level = COB.data.level;
  c.profile.goal = COB.data.goal;
  c.profile.minutesPerDay = COB.data.minutes;
  c.profile.lessonsPerDay = COB.data.lessons;
  save();
  $('#onboard').classList.remove('show');
  buildShell(); applyTheme(); chessGo('learn');
  toast(`Chào ${esc(c.profile.name)}! Chúc bạn chơi hay ♟️`);
}
function startChessPlacement(){
  let qi = 0, score = 0;
  const items = CHESS_PLACEMENT;
  const boardEl = () => $('#plBoard');
  const renderQ = ()=>{
    if (qi >= items.length){ finishPlacement(); return; }
    const it = items[qi];
    if (it.type === 'quiz'){
      openModal(`<div class="muted" style="font-weight:800;font-size:.8rem;margin-bottom:6px">Câu ${qi+1}/${items.length} · trắc nghiệm</div>
        <h2 style="font-size:1.2rem">${esc(it.q)}</h2>
        <div class="option-list">${it.opts.map((o,i)=>`<button class="option" onclick="window._cpAns(${i})"><span class="opt-key">${String.fromCharCode(65+i)}</span>${esc(o)}</button>`).join('')}</div>`);
    } else {
      openModal(`<div class="muted" style="font-weight:800;font-size:.8rem;margin-bottom:6px">Câu ${qi+1}/${items.length} · thế cờ</div>
        <h2 style="font-size:1.2rem">♟️ ${esc(it.prompt)}</h2>
        <div class="board-wrap" style="margin-top:12px"><div id="plBoard"></div></div>
        <div id="plFb" style="margin-top:10px;font-weight:800"></div>`);
      bdMount(boardEl(), CE.parseFen(it.fen), { orient: CE.parseFen(it.fen).turn==='w'?'w':'b', onMove:(mv)=>{
        const ok = it.accept.some(a=>CE.sqIndex(a[0])===mv.from && CE.sqIndex(a[1])===mv.to);
        const fb = $('#plFb');
        if (ok){ score++; if (fb) fb.innerHTML = '<span style="color:var(--green-d)">✅ Chính xác!</span>'; }
        else { const st = CE.parseFen(it.fen); if (fb) fb.innerHTML = `<span style="color:var(--red-d)">❌ Chưa đúng (${CE.san(st, mv)}).</span>`; }
        setTimeout(()=>{ qi++; renderQ(); }, 700);
      }});
    }
  };
  window._cpAns = (i)=>{
    if (items[qi] && i === items[qi].a) score++;
    qi++; renderQ();
  };
  const finishPlacement = ()=>{
    const max = items.length;
    const pct = score/max;
    const elo = Math.round(300 + pct * 2400);
    const lv = chessLevelFromElo(elo);
    CH().placement = { score, max, ts: Date.now(), level: lv, elo };
    save();
    openModal(`<h2>📝 Kết quả xếp lớp cờ vua</h2>
      <div class="center" style="margin:14px 0">
        <div class="big-score" style="font-size:2.6rem">${score}/${max}</div>
        <div style="font-weight:800;font-size:1.1rem">Trình độ đề xuất: <span style="color:var(--green)">${chessLevelObj(lv).icon} ${chessLevelObj(lv).name}</span></div>
        <div class="muted" style="font-weight:700">${chessLevelObj(lv).alias} · Elo ước tính ~${elo}</div>
      </div>
      <div class="recall-box" style="margin-bottom:12px">💡 Bạn có thể chọn bất kỳ cấp nào – lộ trình và nội dung luyện tập sẽ điều chỉnh theo cấp bạn chọn.</div>
      <div class="row" style="gap:8px;flex-wrap:wrap">
        <button class="btn btn-primary" style="flex:1" onclick="closeModal();COB.data.level='${lv}';COB.step=2;renderChessOnboarding()">Áp dụng ${chessLevelObj(lv).name}</button>
        <button class="btn btn-soft" onclick="closeModal();COB.step=1;renderChessOnboarding()">Tự chọn cấp</button>
      </div>`);
  };
  renderQ();
}
