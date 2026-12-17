/* ============================================================
   Rice Field Chess — Phần 2: chiến thuật, khai cuộc, tàn cuộc,
   đấu máy, khám phá, thi thử, hồ sơ
   ============================================================ */

/* ---------------- Điều hướng cờ vua ---------------- */
const CHESS_NAV = [
  { id:'learn',    ico:'🏠', label:'Học',        labelTop:'Học' },
  { id:'tactics',  ico:'🧩', label:'Chiến thuật', labelTop:'Puzzle' },
  { id:'openings', ico:'📖', label:'Khai cuộc',  labelTop:'Khai cuộc' },
  { id:'endgames', ico:'♔', label:'Tàn cuộc',    labelTop:'Tàn cuộc' },
  { id:'play',     ico:'🤖', label:'Đấu máy',    labelTop:'Đấu máy' },
  { id:'study',    ico:'🧭', label:'Khám phá',   labelTop:'Khám phá' },
  { id:'test',     ico:'🏆', label:'Kiểm tra',   labelTop:'Kiểm tra' },
  { id:'stats',    ico:'📊', label:'Hồ sơ',      labelTop:'Hồ sơ' },
  { id:'settings', ico:'⚙️', label:'Cài đặt',    labelTop:'Cài đặt' }
];
function chessGo(name, params){
  stopSpeak();
  currentView = name; setActiveNav(name);
  const v = (VIEWS2 && VIEWS2[name]) || VIEWS2.learn;
  $('#view').innerHTML = '';
  v($('#view'), params||{});
  window.scrollTo(0,0);
  updateTopbar();
}
function legalOverlay(html){
  document.body.style.overflow = 'hidden';
  const el = $('#lesson'); el.classList.add('show'); el.innerHTML = html;
  return el;
}
function closeOverlay(){
  stopSpeak();
  document.body.style.overflow = '';
  const el = $('#lesson'); el.classList.remove('show'); el.innerHTML = '';
}

/* ============================================================
   PUZZLE SOLVER
   ============================================================ */
const PM = { p:null, st:null, idx:0, moves:[], done:false, t0:0, hintUsed:false, onDone:null };
function solvePuzzle(id, onDone){
  const p = CHESS_PUZZLES.find(x=>x.id===id);
  if (!p) return;
  PM.p = p; PM.st = CE.parseFen(p.fen); PM.idx = 0; PM.moves = []; PM.done = false; PM.t0 = Date.now(); PM.hintUsed = false; PM.onDone = onDone || null;
  const orient = CE.parseFen(p.fen).turn === 'w' ? 'w' : 'b';
  legalOverlay(`
    <div class="lesson-top">
      <button class="icon-btn" onclick="closePuzzle()">✕</button>
      <div class="progress" style="flex:1"><i style="width:0%"></i></div>
      <div class="pill pill-blue">${p.rating}</div>
    </div>
    <div class="cl-body">
      <div class="cl-kicker">🧩 Puzzle chiến thuật · ${esc(p.motif)}</div>
      <h2 class="cl-q" style="margin-bottom:4px">${esc(p.name)}</h2>
      <div class="cl-sub">Lượt của ${orient==='w'?'Trắng':'Đen'} – tìm nước tốt nhất. <span id="pmTurn">Nước 1</span></div>
      <div class="board-wrap"><div id="pmBoard"></div></div>
      <div class="cl-moves" id="pmMoves"></div>
      <div id="pmFb"></div>
    </div>
    <div class="cl-foot">
      <div class="row" style="gap:8px">
        <button class="btn btn-soft btn-sm" onclick="pmHint()">💡 Gợi ý</button>
        <button class="btn btn-soft btn-sm" onclick="pmSolution()">👀 Xem lời giải</button>
        <button class="btn btn-soft btn-sm" onclick="pmRetry()">↻ Làm lại</button>
      </div>
    </div>`);
  bdMount($('#pmBoard'), PM.st, { orient, onMove:(mv)=>pmMove(mv) });
}
function pmMove(mv){
  const P = PM;
  if (P.done) return;
  const expect = P.p.line[P.idx];
  if (CE.uciOf(mv).toLowerCase() !== expect.toLowerCase()){
    const st = P.st;
    const san = CE.san(st, mv);
    P.st = CE.parseFen(P.p.fen); P.idx = 0; P.moves = [];
    bdMount($('#pmBoard'), P.st, { orient: CE.parseFen(P.p.fen).turn==='w'?'w':'b', onMove:(m)=>pmMove(m) });
    const fb = $('#pmFb');
    if (fb) fb.innerHTML = `<div class="cl-fb bad"><div class="cl-fb-t">❌ Chưa đúng</div><div class="cl-fb-b">${esc(san)} không phải nước tốt nhất. Thử lại!</div></div>`;
    sfxBad();
    return;
  }
  sfxGood();
  const san = CE.san(P.st, mv);
  P.moves.push(san);
  P.st = CE.apply(P.st, mv);
  BD.st = P.st; BD.last = { from:mv.from, to:mv.to }; bdRender();
  P.idx++;
  pmRenderMoves();
  if (P.idx >= P.p.line.length){ pmSolved(); return; }
  setTimeout(()=>{
    const rU = P.p.line[P.idx];
    const r = CE.findMove(P.st, rU.slice(0,2), rU.slice(2,4), rU[4]);
    if (r){
      P.moves.push(CE.san(P.st, r));
      P.st = CE.apply(P.st, r);
      BD.st = P.st; BD.last = { from:r.from, to:r.to }; bdRender();
    }
    P.idx++;
    pmRenderMoves();
  }, 420);
}
function pmRenderMoves(){
  const box = $('#pmMoves');
  if (box) box.innerHTML = PM.moves.map((s,i)=>`<span class="pmv ${i%2?'b':'w'}">${i%2?'':Math.floor(i/2)+1+'. '}${s}</span>`).join(' ');
  const t = $('#pmTurn');
  if (t) t.textContent = 'Nước ' + (Math.floor(PM.moves.length/2)+1);
}
function pmSolved(){
  PM.done = true;
  const secs = Math.round((Date.now()-PM.t0)/1000);
  const xp = 6 + (PM.hintUsed?0:4);
  addXp(xp, 'vocab'); markActive();
  chessMarkPuzzle(PM.p, true);
  const fb = $('#pmFb');
  if (fb) fb.innerHTML = `<div class="cl-fb ok"><div class="cl-fb-t">✅ Chính xác! +${xp} ⚡</div>
    <div class="cl-fb-b"><b>${PM.moves.join(' ')}</b><br>${PM.p.why||''}<br><span class="muted">⏱ ${secs}s · puzzle rating của bạn: ${CH().puzzleRating}</span></div>
    <button class="btn btn-primary btn-block" style="margin-top:10px" onclick="closePuzzle()">Hoàn tất</button></div>`;
  confetti(18); sfxWin();
  if (PM.onDone) PM.onDone(true);
}
function pmHint(){
  const P = PM;
  const mv = CE.findMove(P.st, P.p.line[P.idx].slice(0,2), P.p.line[P.idx].slice(2,4), P.p.line[P.idx][4]);
  if (!mv) return;
  P.hintUsed = true;
  BD.hint = mv.from; bdRender();
  const fb = $('#pmFb');
  if (fb) fb.innerHTML = `<div class="recall-box">💡 Gợi ý: hãy chú ý quân ở ô <b>${CE.sqName(mv.from)}</b>.</div>`;
}
function pmSolution(){
  PM.hintUsed = true;
  const r = CE.lineResult(PM.p.fen, PM.p.line);
  const fb = $('#pmFb');
  if (fb) fb.innerHTML = `<div class="recall-box">👀 Lời giải: <b>${r.sans.join(' ')}</b><br>${PM.p.why||''}</div>`;
  chessMarkPuzzle(PM.p, false);
}
function pmRetry(){ solvePuzzle(PM.p.id, PM.onDone); }
function closePuzzle(){
  closeOverlay();
  if (state.course==='chess') chessGo(currentView || 'tactics', { force:true });
}

/* ---------------- Puzzle rush ---------------- */
const RUSH = { t:180, score:0, lives:3, i:0, stop:false, pool:[], timer:null };
function puzzleRush(){
  const pool = shuffle(CHESS_PUZZLES.filter(p=>p.line.length===1));
  RUSH.t = 180; RUSH.score = 0; RUSH.lives = 3; RUSH.i = 0; RUSH.stop = false; RUSH.pool = pool;
  renderRush();
}
function renderRush(){
  if (RUSH.stop) return;
  if (RUSH.t <= 0 || RUSH.lives <= 0 || RUSH.i >= RUSH.pool.length) return rushOver();
  const p = RUSH.pool[RUSH.i];
  const st = CE.parseFen(p.fen);
  const orient = st.turn === 'w' ? 'w' : 'b';
  legalOverlay(`
    <div class="lesson-top">
      <button class="icon-btn" onclick="rushQuit()">✕</button>
      <div class="progress" style="flex:1"><i style="width:${Math.round(RUSH.t/180*100)}%"></i></div>
      <div class="pill pill-yellow" id="rushTimer">⏱ ${RUSH.t}s</div>
    </div>
    <div class="cl-body">
      <div class="row between" style="margin-bottom:8px">
        <div class="cl-kicker">⚡ Puzzle Rush</div>
        <div style="font-weight:900">Điểm: ${RUSH.score} · ${'❤️'.repeat(RUSH.lives)}${'🩶'.repeat(3-RUSH.lives)}</div>
      </div>
      <h2 class="cl-q" style="margin-bottom:6px">${esc(p.name)} <span class="pill pill-blue">${p.rating}</span></h2>
      <div class="board-wrap"><div id="rushBoard"></div></div>
      <div id="rushFb"></div>
    </div>`);
  bdMount($('#rushBoard'), st, { orient, onMove:(mv)=>{
    const ok = CE.uciOf(mv).toLowerCase() === p.line[0].toLowerCase();
    const fb = $('#rushFb');
    if (ok){
      RUSH.score++; addXp(3, 'vocab');
      chessMarkPuzzle(p, true);
      sfxGood(); if (fb) fb.innerHTML = `<div class="cl-fb ok" style="padding:10px"><b>✅ Đúng!</b> ${p.why||''}</div>`;
      RUSH.i++;
      setTimeout(()=>{ if (!RUSH.stop) renderRush(); }, 550);
    } else {
      RUSH.lives--; sfxBad();
      chessMarkPuzzle(p, false);
      if (fb) fb.innerHTML = `<div class="cl-fb bad" style="padding:10px"><b>❌ Sai!</b> Mất 1 tim.</div>`;
      RUSH.i++;
      setTimeout(()=>{ if (!RUSH.stop) renderRush(); }, 800);
    }
  }});
  const timer = setInterval(()=>{
    RUSH.t--;
    const el = $('#rushTimer'); if (el) el.textContent = `⏱ ${RUSH.t}s`;
    const bar = $('.lesson-top .progress i'); if (bar) bar.style.width = Math.round(RUSH.t/180*100)+'%';
    if (RUSH.t <= 0 || RUSH.lives <= 0){ clearInterval(timer); rushOver(); }
  }, 1000);
  RUSH.timer = timer;
}
function rushOver(){
  RUSH.stop = true; clearInterval(RUSH.timer);
  const c = CH();
  if (RUSH.score > c.rushBest) c.rushBest = RUSH.score;
  addXp(RUSH.score * 2, 'vocab'); markActive(); save();
  const el = legalOverlay(`
    <div class="cl-summary">
      <div class="cl-sum-ico">⚡</div>
      <h2>Hết giờ! Điểm: ${RUSH.score}</h2>
      <div class="cl-sum-sub">Kỷ lục của bạn: ${c.rushBest} · Puzzle rating: ${c.puzzleRating}</div>
      <div class="row" style="justify-content:center;margin-top:22px;gap:10px;flex-wrap:wrap">
        <button class="btn btn-primary btn-lg" onclick="puzzleRush()">↻ Chơi lại</button>
        <button class="btn btn-soft" onclick="rushQuit()">Đóng</button>
      </div>
    </div>`);
  confetti(20);
}
function rushQuit(){ RUSH.stop = true; clearInterval(RUSH.timer); closeOverlay(); if (state.course==='chess') chessGo('tactics', {force:true}); }

/* ============================================================
   VIEW: TACTICS
   ============================================================ */
VIEWS2.tactics = function(root){
  const c = CH();
  const motifs = [['mate','Chiếu bí','💀'],['fork','Đòn đôi','🍴'],['tactic','Quân treo','🎯']];
  const due = chessDuePuzzles();
  const solved = Object.keys(c.puzzlesSolved).length;
  root.innerHTML = `
    <div class="view-head">
      <h1>🧩 Chiến thuật</h1>
      <p class="muted">Giải puzzle theo phong cách Chesstempo: lặp lại ngắt quãng, rating tự điều chỉnh, giải thích sau mỗi nước.</p>
    </div>
    <div class="grid g4" style="margin-bottom:16px">
      <div class="stat-tile"><div class="st-val">${c.puzzleRating}</div><div class="st-lbl">Puzzle rating</div></div>
      <div class="stat-tile"><div class="st-val">${solved}/${CHESS_PUZZLES.length}</div><div class="st-lbl">Đã giải</div></div>
      <div class="stat-tile"><div class="st-val">${due.length}</div><div class="st-lbl">Đến hạn ôn</div></div>
      <div class="stat-tile"><div class="st-val">${c.rushBest}</div><div class="st-lbl">Kỷ lục Rush</div></div>
    </div>
    <div class="grid g2" style="margin-bottom:18px">
      <div class="card" style="border-color:var(--orange);background:var(--orange-l)">
        <div class="row between"><b>⚡ Puzzle Rush</b><span class="pill pill-yellow">3 phút · 3 tim</span></div>
        <div class="muted" style="font-weight:700;font-size:.9rem;margin:6px 0 12px">Giải càng nhiều puzzle càng tốt trong 3 phút. Sai mất 1 tim – luyện phản xạ chiến thuật.</div>
        <button class="btn btn-primary" onclick="puzzleRush()">▶ Bắt đầu Rush</button>
      </div>
      <div class="card" style="border-color:var(--blue);background:var(--blue-l)">
        <div class="row between"><b>🔁 Ôn tập ngắt quãng</b><span class="pill pill-blue">${due.length} puzzle</span></div>
        <div class="muted" style="font-weight:700;font-size:.9rem;margin:6px 0 12px">Puzzle bạn từng giải sẽ quay lại đúng lúc bạn sắp quên – cách nhớ mẫu chiến thuật lâu nhất.</div>
        <button class="btn btn-blue" ${due.length?'':'disabled'} onclick="startPuzzleSession('due')">▶ Ôn ${due.length} puzzle</button>
      </div>
    </div>
    ${motifs.map(([m,t,ico])=>{
      const list = CHESS_PUZZLES.filter(p=>p.motif===m);
      return `<div class="card" style="margin-bottom:16px">
        <div class="row between"><b>${ico} ${t}</b><span class="muted" style="font-weight:800;font-size:.85rem">${list.length} puzzle</span></div>
        <div class="pz-grid">${list.map(p=>{
          const s = c.puzzlesSolved[p.id];
          return `<button class="pz-card ${s?(s.ok?'ok':'try'):''}" onclick="solvePuzzle('${p.id}')">
            <div class="pz-name">${esc(p.name)}</div>
            <div class="pz-meta">${s?(s.ok?'✅':'↻')+' ':'⬜ '}${p.rating} · ${CE.parseFen(p.fen).turn==='w'?'Trắng':'Đen'} đi</div>
          </button>`;
        }).join('')}</div>
      </div>`;
    }).join('')}
    <div class="card">
      <b>📊 Tiến độ theo mẫu chiến thuật</b>
      <div style="margin-top:12px">
        ${motifs.map(([m,t,ico])=>{
          const list = CHESS_PUZZLES.filter(p=>p.motif===m);
          const ok = list.filter(p=>c.puzzlesSolved[p.id]?.ok).length;
          return `<div class="skill-row"><span class="sr-ico">${ico}</span><span class="sr-name">${t}</span>
            <div class="progress thin"><i style="width:${list.length?Math.round(ok/list.length*100):0}%;background:var(--green)"></i></div>
            <span class="sr-val">${ok}/${list.length}</span></div>`;
        }).join('')}
      </div>
    </div>`;
};
function startPuzzleSession(mode){
  const list = mode==='due' ? chessDuePuzzles() : shuffle(CHESS_PUZZLES).slice(0,5);
  if (!list.length) return toast('Không có puzzle nào đến hạn 🎉');
  let i = 0;
  const next = ()=>{
    if (i >= list.length){
      toast(`🎉 Hoàn thành ${list.length} puzzle!`);
      chessGo('tactics', {force:true});
      return;
    }
    solvePuzzle(list[i].id, ()=>{ i++; setTimeout(next, 200); });
  };
  next();
}

/* ============================================================
   VIEW: OPENINGS + trainer
   ============================================================ */
VIEWS2.openings = function(root){
  const c = CH();
  const learned = Object.keys(c.openingsLearned).length;
  root.innerHTML = `
    <div class="view-head">
      <h1>📖 Khai cuộc</h1>
      <p class="muted">Học biến khai cuộc theo phong cách Chessable: lặp lại từng nước, máy đánh nước của đối thủ, bạn chỉ cần đánh đúng nước của mình.</p>
    </div>
    <div class="grid g3" style="margin-bottom:16px">
      <div class="stat-tile"><div class="st-val">${learned}/${CHESS_OPENINGS.length}</div><div class="st-lbl">Khai cuộc đã học</div></div>
      <div class="stat-tile"><div class="st-val">${CHESS_OPENINGS.filter(o=>o.side==='w').length}</div><div class="st-lbl">Cho Trắng</div></div>
      <div class="stat-tile"><div class="st-val">${CHESS_OPENINGS.filter(o=>o.side==='b').length}</div><div class="st-lbl">Cho Đen</div></div>
    </div>
    <div class="grid g2">
      ${CHESS_OPENINGS.map(o=>{
        const prog = c.openingsLearned[o.id];
        return `<div class="card">
          <div class="row between">
            <div class="row" style="gap:10px">
              <span style="font-size:1.8rem">${o.icon}</span>
              <div><b style="font-size:1.05rem">${o.name}</b><div class="muted" style="font-weight:700;font-size:.85rem">${esc(o.vi)} · ${o.side==='w'?'Trắng':'Đen'} · ${chessLevelObj(o.lvl).name}</div></div>
            </div>
            ${prog?'<span class="pill pill-green">✅ Đã thuộc</span>':'<span class="pill pill-blue">Chưa học</span>'}
          </div>
          <div class="muted" style="font-weight:700;font-size:.9rem;margin:10px 0">${esc(o.idea)}</div>
          <div class="cl-moves" style="margin-bottom:10px">${o.notes.map(n=>`<div style="font-size:.82rem;font-weight:700">• ${esc(n)}</div>`).join('')}</div>
          <button class="btn btn-primary btn-sm" onclick="startOpeningTrainer('${o.id}')">${prog?'↻ Ôn lại':'▶ Học biến'} </button>
        </div>`;
      }).join('')}
    </div>`;
};
const OT = { o:null, st:null, idx:0, wrong:0, done:false };
function startOpeningTrainer(id){
  const o = CHESS_OPENINGS.find(x=>x.id===id);
  if (!o) return;
  const moves = o.moves.trim().split(/\s+/);
  OT.o = o; OT.st = CE.parseFen(CE.START); OT.idx = 0; OT.wrong = 0; OT.done = false; OT.moves = moves;
  legalOverlay(`
    <div class="lesson-top">
      <button class="icon-btn" onclick="closeOverlay();chessGo('openings',{force:true})">✕</button>
      <div class="progress" style="flex:1"><i style="width:0%" id="otBar"></i></div>
      <div class="pill pill-blue">${o.side==='w'?'Bạn cầm Trắng':'Bạn cầm Đen'}</div>
    </div>
    <div class="cl-body">
      <div class="cl-kicker">${o.icon} ${esc(o.name)} · ${esc(o.vi)}</div>
      <h2 class="cl-q" style="margin-bottom:4px" id="otPrompt">Chuẩn bị…</h2>
      <div class="cl-sub" id="otSub">${esc(o.idea)}</div>
      <div class="board-wrap"><div id="otBoard"></div></div>
      <div class="cl-moves" id="otMoves"></div>
      <div id="otFb"></div>
      <div class="recall-box" style="margin-top:10px">${o.notes.map(n=>`• ${esc(n)}`).join('<br>')}</div>
    </div>`);
  bdMount($('#otBoard'), OT.st, { orient: o.side==='w'?'w':'b', onMove:(mv)=>otMove(mv) });
  otAdvance();
}
function otAdvance(){
  const o = OT.o;
  if (OT.idx >= OT.moves.length){ return otFinish(); }
  const expect = OT.moves[OT.idx];
  const turn = OT.st.turn;
  const mine = (o.side === turn);
  otRenderMoves();
  const bar = $('#otBar'); if (bar) bar.style.width = Math.round(OT.idx/OT.moves.length*100)+'%';
  if (!mine){
    const r = CE.findMove(OT.st, expect.slice(0,2), expect.slice(2,4), expect[4]);
    if (r){
      const san = CE.san(OT.st, r);
      OT.st = CE.apply(OT.st, r); BD.st = OT.st; BD.last = {from:r.from, to:r.to}; bdRender();
      OT.movesSans = OT.movesSans || []; OT.movesSans.push(san);
      OT.idx++;
      const p = $('#otPrompt'); if (p) p.textContent = 'Đối thủ vừa đi ' + san + ' – đến lượt bạn!';
      setTimeout(()=>otAdvance(), 620);
    } else otFinish();
    return;
  }
  const p = $('#otPrompt'); if (p) p.textContent = 'Đến lượt bạn – hãy đi nước của ' + (o.side==='w'?'Trắng':'Đen');
}
function otMove(mv){
  const expect = OT.moves[OT.idx];
  const ok = CE.uciOf(mv).toLowerCase() === expect.toLowerCase();
  const fb = $('#otFb');
  if (ok){
    const san = CE.san(OT.st, mv);
    OT.movesSans = OT.movesSans || []; OT.movesSans.push(san);
    OT.st = CE.apply(OT.st, mv); BD.st = OT.st; BD.last = {from:mv.from, to:mv.to}; bdRender();
    OT.idx++; sfxGood();
    if (fb) fb.innerHTML = '';
    otAdvance();
  } else {
    OT.wrong++; sfxBad();
    const san = CE.san(OT.st, mv);
    const r = CE.findMove(OT.st, expect.slice(0,2), expect.slice(2,4), expect[4]);
    const wantSan = r ? CE.san(OT.st, r) : '?';
    const board = BD.st; BD.st = OT.st; BD.sel=-1; BD.targets=[]; bdRender();
    if (fb) fb.innerHTML = `<div class="cl-fb bad"><div class="cl-fb-t">❌ ${san} chưa đúng</div><div class="cl-fb-b">Biến này đi <b>${wantSan}</b>. Hãy thử lại.</div></div>`;
  }
}
function otRenderMoves(){
  const box = $('#otMoves');
  if (!box) return;
  const sans = OT.movesSans || [];
  box.innerHTML = sans.map((s,i)=>`<span class="pmv ${i%2?'b':'w'}">${i%2?'':Math.floor(i/2)+1+'. '}${s}</span>`).join(' ');
}
function otFinish(){
  const c = CH();
  c.openingsLearned[OT.o.id] = { ts: Date.now(), wrong: OT.wrong };
  addXp(15, 'vocab'); markActive(); save();
  legalOverlay(`
    <div class="cl-summary">
      <div class="cl-sum-ico">📖</div>
      <h2>Đã học xong ${esc(OT.o.name)}!</h2>
      <div class="cl-sum-sub">${OT.wrong===0?'Bạn đi đúng toàn bộ biến 🎯':'Số lần sai: '+OT.wrong+' – ôn lại sau 3 ngày nhé.'}</div>
      <div class="cl-moves" style="margin-top:14px">${(OT.movesSans||[]).join(' ')}</div>
      <div class="row" style="justify-content:center;margin-top:22px;gap:10px;flex-wrap:wrap">
        <button class="btn btn-soft" onclick="startOpeningTrainer('${OT.o.id}')">↻ Ôn lại</button>
        <button class="btn btn-primary btn-lg" onclick="closeOverlay();chessGo('openings',{force:true})">Tiếp tục →</button>
      </div>
    </div>`);
  confetti(20); sfxWin();
}

/* ============================================================
   VIEW: ENDGAMES + drill
   ============================================================ */
VIEWS2.endgames = function(root){
  const c = CH();
  root.innerHTML = `
    <div class="view-head">
      <h1>♔ Tàn cuộc</h1>
      <p class="muted">Luyện kỹ thuật tàn cuộc cơ bản: chơi trực tiếp với máy cho tới khi chiếu bí hoặc phong cấp thành công.</p>
    </div>
    <div class="grid g2">
      ${CHESS_ENDGAMES.map(e=>{
        const d = c.drillsDone[e.id];
        return `<div class="card">
          <div class="row between">
            <div class="row" style="gap:10px"><span style="font-size:1.8rem">${e.icon}</span>
              <div><b style="font-size:1.05rem">${esc(e.name)}</b><div class="muted" style="font-weight:700;font-size:.85rem">${chessLevelObj(e.lvl).name} · độ khó ${e.rating}</div></div></div>
            ${d?'<span class="pill pill-green">✅ Đã xong</span>':'<span class="pill pill-blue">Chưa luyện</span>'}
          </div>
          <div class="muted" style="font-weight:700;font-size:.9rem;margin:10px 0">🎯 ${esc(e.goal)}</div>
          <div class="recall-box" style="font-size:.85rem">${esc(e.how)}</div>
          <button class="btn btn-primary btn-sm" style="margin-top:10px" onclick="startDrill('${e.id}')">▶ Luyện tập</button>
        </div>`;
      }).join('')}
    </div>`;
};
const DR = { d:null, st:null, moves:[], done:false };
function startDrill(id){
  const d = CHESS_ENDGAMES.find(x=>x.id===id);
  if (!d) return;
  DR.d = d; DR.st = CE.parseFen(d.fen); DR.moves = []; DR.done = false;
  legalOverlay(`
    <div class="lesson-top">
      <button class="icon-btn" onclick="closeOverlay();chessGo('endgames',{force:true})">✕</button>
      <div class="progress" style="flex:1"><i style="width:100%"></i></div>
      <div class="pill pill-blue">🤖 Level ${d.engine}</div>
    </div>
    <div class="cl-body">
      <div class="cl-kicker">${d.icon} ${esc(d.name)}</div>
      <h2 class="cl-q" style="margin-bottom:4px">${esc(d.goal)}</h2>
      <div class="cl-sub">${esc(d.how)}</div>
      <div class="board-wrap"><div id="drBoard"></div></div>
      <div class="cl-moves" id="drMoves"></div>
      <div class="row" style="gap:8px;margin-top:10px">
        <button class="btn btn-soft btn-sm" onclick="drHint()">💡 Gợi ý (máy)</button>
        <button class="btn btn-soft btn-sm" onclick="startDrill('${d.id}')">↻ Làm lại</button>
      </div>
      <div id="drFb"></div>
    </div>`);
  bdMount($('#drBoard'), DR.st, { orient: d.side==='w'?'w':'b', onMove:(mv)=>drMove(mv) });
}
function drMove(mv){
  const d = DR.d;
  const san = CE.san(DR.st, mv);
  DR.moves.push(san);
  DR.st = CE.apply(DR.st, mv);
  BD.st = DR.st; BD.last = {from:mv.from, to:mv.to}; bdRender();
  drRenderMoves();
  if (drCheckEnd()) return;
  setTimeout(()=>{
    engineMoveAsync(DR.st, d.engine, (emv)=>{
      if (!emv) return drCheckEnd();
      const esan = CE.san(DR.st, emv);
      DR.moves.push(esan);
      DR.st = CE.apply(DR.st, emv);
      BD.st = DR.st; BD.last = {from:emv.from, to:emv.to}; bdRender();
      drRenderMoves();
      drCheckEnd();
    });
  }, 300);
}
function drRenderMoves(){
  const box = $('#drMoves'); if (box) box.innerHTML = DR.moves.map((s,i)=>`<span class="pmv ${i%2?'b':'w'}">${i%2?'':Math.floor(i/2)+1+'. '}${s}</span>`).join(' ');
}
function drCheckEnd(){
  const st = DR.st, d = DR.d;
  const status = CE.status(st);
  const side = d.side;
  const promoted = st.b.some(p=> (side==='w'? p==='Q':'q') ) && !CE.parseFen(d.fen).b.some(p=>(side==='w'? p==='Q':'q'));
  let win = false, msg = '';
  if (status === 'checkmate'){
    if (st.turn !== side) { win = true; msg = 'Chiếu bí! Bạn đã hoàn thành kỹ thuật tàn cuộc này 🏆'; }
    else { msg = 'Bạn bị chiếu bí – thử lại nhé!'; }
  } else if (status === 'stalemate'){ msg = 'Hết nước → hòa. Trong tàn cuộc Vua+Hậu, đây là sai lầm kinh điển! Thử lại.'; }
  else if (status === 'draw50' || status === 'draw-material'){ msg = 'Hòa cờ – thử lại nhé!'; }
  else if (promoted && d.goal.includes('phong cấp')){ win = true; msg = 'Tốt đã phong cấp – kỹ thuật chính xác! 🏆'; }
  if (!win && !msg) return;
  DR.done = true;
  const c = CH();
  if (win){ c.drillsDone[d.id] = { ts: Date.now() }; addXp(20, 'vocab'); markActive(); save(); sfxWin(); confetti(24); }
  else sfxBad();
  const fb = $('#drFb');
  if (fb) fb.innerHTML = `<div class="cl-fb ${win?'ok':'bad'}"><div class="cl-fb-t">${win?'✅ Thành công!':'❌ Chưa xong'}</div>
    <div class="cl-fb-b">${esc(msg)}</div>
    <div class="row" style="gap:8px;margin-top:10px"><button class="btn btn-soft btn-sm" onclick="startDrill('${d.id}')">↻ Làm lại</button>
    <button class="btn btn-primary btn-sm" onclick="closeOverlay();chessGo('endgames',{force:true})">Xong</button></div></div>`;
}
function drHint(){
  const mv = CE.bestMove(DR.st, 5);
  if (!mv) return;
  const fb = $('#drFb');
  if (fb) fb.innerHTML = `<div class="recall-box">💡 Máy gợi ý: <b>${CE.san(DR.st, mv)}</b></div>`;
  BD.hint = mv.from; bdRender();
}

/* ============================================================
   VIEW: PLAY (đấu máy)
   ============================================================ */
const GM = { st:null, side:'w', level:3, moves:[], over:false, thinking:false };
VIEWS2.play = function(root){
  const c = CH();
  root.innerHTML = `
    <div class="view-head">
      <h1>🤖 Đấu với máy</h1>
      <p class="muted">Máy chơi theo 8 cấp độ (Level 1 yếu nhất – Level 8 mạnh nhất). Có gợi ý nước đi, hoàn tác và danh sách nước đi.</p>
    </div>
    <div class="grid g2" style="margin-bottom:16px">
      <div class="card">
        <b>⚙️ Thiết lập ván mới</b>
        <div style="margin-top:12px">
          <div class="muted" style="font-weight:800;margin-bottom:6px">Độ mạnh của máy</div>
          <div class="seg" style="flex-wrap:wrap">${[1,2,3,4,5,6,7,8].map(n=>`<button class="${GM.level===n?'active':''}" onclick="GM.level=${n};chessGo('play',{force:true})">Lv ${n}</button>`).join('')}</div>
          <div class="muted" style="font-weight:800;margin:12px 0 6px">Bạn cầm quân</div>
          <div class="seg"><button class="${GM.side==='w'?'active':''}" onclick="GM.side='w';chessGo('play',{force:true})">♔ Trắng</button>
            <button class="${GM.side==='b'?'active':''}" onclick="GM.side='b';chessGo('play',{force:true})">♚ Đen</button>
            <button onclick="GM.side = Math.random()<0.5?'w':'b';chessGo('play',{force:true})">🎲 Ngẫu nhiên</button></div>
        </div>
        <button class="btn btn-primary btn-block" style="margin-top:14px" onclick="startGame()">▶ Bắt đầu ván mới</button>
      </div>
      <div class="card">
        <b>📊 Thành tích đấu máy</b>
        <div class="grid g3" style="margin-top:12px">
          <div class="stat-mini"><b>${c.stats.gamesPlayed}</b><span>ván đã chơi</span></div>
          <div class="stat-mini"><b>${c.stats.wins}</b><span>thắng</span></div>
          <div class="stat-mini"><b>${c.stats.losses}</b><span>thua</span></div>
        </div>
        <div class="recall-box" style="margin-top:12px;font-size:.86rem">💡 Mẹo: mỗi nước đi hãy tự hỏi "đối thủ vừa đe dọa gì?" – 90% blunder bị chặn bởi câu hỏi này.</div>
      </div>
    </div>`;
  if (!GM.st) GM.st = CE.parseFen(CE.START);
};
function startGame(){
  GM.st = CE.parseFen(CE.START); GM.moves = []; GM.over = false; GM.thinking = false;
  legalOverlay(`
    <div class="lesson-top">
      <button class="icon-btn" onclick="endGameOverlay()">✕</button>
      <div class="progress" style="flex:1"><i style="width:100%"></i></div>
      <div class="pill pill-blue">🤖 Lv ${GM.level} · bạn cầm ${GM.side==='w'?'Trắng':'Đen'}</div>
    </div>
    <div class="cl-body">
      <div class="row between"><div class="cl-kicker" id="gmStatus">Lượt của bạn</div><div id="gmTurn" style="font-weight:900"></div></div>
      <div class="board-wrap"><div id="gmBoard"></div></div>
      <div class="cl-moves" id="gmMoves"></div>
      <div class="row" style="gap:8px;margin-top:10px;flex-wrap:wrap">
        <button class="btn btn-soft btn-sm" onclick="gmHint()">💡 Gợi ý</button>
        <button class="btn btn-soft btn-sm" onclick="gmUndo()">↩ Hoàn tác</button>
        <button class="btn btn-soft btn-sm" onclick="gmFlip()">🔄 Lật bàn</button>
        <button class="btn btn-red btn-sm" onclick="gmResign()">🏳️ Đầu hàng</button>
      </div>
      <div id="gmFb"></div>
    </div>`);
  bdMount($('#gmBoard'), GM.st, { orient: GM.side, onMove:(mv)=>gmMove(mv) });
  if (GM.side === 'b') setTimeout(()=>gmEngine(), 400);
}
function gmRenderMoves(){
  const box = $('#gmMoves');
  if (box) box.innerHTML = GM.moves.map((s,i)=>`<span class="pmv ${i%2?'b':'w'}">${i%2?'':Math.floor(i/2)+1+'. '}${s}</span>`).join(' ');
  const t = $('#gmTurn'); if (t) t.textContent = 'Nước ' + (Math.floor(GM.moves.length/2)+1);
}
function gmMove(mv){
  if (GM.over || GM.thinking) return;
  const san = CE.san(GM.st, mv);
  GM.moves.push(san);
  GM.st = CE.apply(GM.st, mv);
  BD.st = GM.st; BD.last = {from:mv.from, to:mv.to}; bdRender(); gmRenderMoves();
  if (gmCheckEnd()) return;
  GM.thinking = true;
  const st1 = $('#gmStatus'); if (st1) st1.textContent = '🤖 Máy đang tính…';
  setTimeout(()=>{
    engineMoveAsync(GM.st, GM.level, (emv)=>{
      GM.thinking = false;
      if (!emv){ gmCheckEnd(); return; }
      const esan = CE.san(GM.st, emv);
      GM.moves.push(esan);
      GM.st = CE.apply(GM.st, emv);
      BD.st = GM.st; BD.last = {from:emv.from, to:emv.to}; bdRender(); gmRenderMoves();
      const s2 = $('#gmStatus'); if (s2) s2.textContent = 'Lượt của bạn';
      gmCheckEnd();
    });
  }, 320);
}
function gmCheckEnd(){
  const st = GM.st, status = CE.status(st);
  if (status === 'checkmate'){
    const loserSide = st.turn;
    const win = loserSide !== GM.side;
    GM.over = true;
    const c = CH();
    c.stats.gamesPlayed++;
    if (win) c.stats.wins++; else c.stats.losses++;
    const delta = win ? 20 : -12;
    c.elo = clamp(c.elo + delta, 300, 2800);
    addXp(win?30:10, 'vocab'); markActive(); save();
    gmShowResult(win ? '🏆 Bạn thắng bằng chiếu bí!' : '😢 Bạn bị chiếu bí');
    return true;
  }
  if (status === 'stalemate' || status === 'draw50' || status === 'draw-material'){
    GM.over = true;
    const c = CH();
    c.stats.gamesPlayed++; c.stats.draws++;
    c.elo = clamp(c.elo + 3, 300, 2800);
    addXp(12, 'vocab'); markActive(); save();
    gmShowResult('🤝 Hòa cờ ('+(status==='stalemate'?'hết nước':status==='draw50'?'50 nước':'không đủ quân')+')');
    return true;
  }
  return false;
}
function gmShowResult(msg){
  const c = CH();
  const fb = $('#gmFb');
  const lv = chessLevelFromElo(c.elo);
  if (fb) fb.innerHTML = `<div class="cl-fb ok"><div class="cl-fb-t">${esc(msg)}</div>
    <div class="cl-fb-b">Chỉ số ước tính: <b>${c.elo}</b> · ${CHESS_LEVELS[lv].icon} ${chessLevelObj(lv).name}</div>
    <div class="row" style="gap:8px;margin-top:10px">
      <button class="btn btn-primary btn-sm" onclick="startGame()">▶ Ván mới</button>
      <button class="btn btn-soft btn-sm" onclick="endGameOverlay()">Đóng</button>
    </div></div>`;
  confetti(20);
}
function gmHint(){
  const mv = CE.bestMove(GM.st, 6);
  if (!mv) return;
  BD.hint = mv.from; bdRender();
  const fb = $('#gmFb'); if (fb) fb.innerHTML = `<div class="recall-box">💡 Gợi ý của máy: <b>${CE.san(GM.st, mv)}</b></div>`;
}
function gmUndo(){
  if (GM.over || GM.thinking || GM.moves.length < 2) return;
  // lùi 2 nước (bạn + máy)
  const rebuild = (n)=>{
    let st = CE.parseFen(CE.START); GM.moves = GM.moves.slice(0, n);
    let real = [];
    // cần lưu uci để dựng lại chính xác → dựng lại bằng san không được, dùng lại lịch sử uci
  };
  gmRebuildFromUci(Math.max(0, GM.uci.length - 2));
}
function endGameOverlay(){ closeOverlay(); chessGo('play', {force:true}); }
function gmFlip(){ BD.orient = BD.orient==='w'?'b':'w'; bdRender(); }
function gmResign(){
  if (GM.over) return;
  GM.over = true;
  const c = CH(); c.stats.gamesPlayed++; c.stats.losses++; c.elo = clamp(c.elo-10, 300, 2800); save();
  gmShowResult('🏳️ Bạn đã đầu hàng');
}

/* ============================================================
   VIEW: STUDY (khám phá)
   ============================================================ */
let STY_TAB = 'games';
VIEWS2.study = function(root){
  const c = CH();
  const tabs = [['games','🎬 Ván mẫu'],['concepts','💡 Khái niệm'],['glossary','📚 Thuật ngữ'],['coord','👁️ Nhìn bàn cờ'],['patterns','🏵️ Mẫu chiếu bí']];
  let body = '';
  if (STY_TAB === 'games'){
    body = `<div class="grid g2">${CHESS_GAMES.map(g=>{
      const v = c.gamesViewed[g.id];
      return `<div class="card">
        <div class="row between"><b>${g.icon} ${esc(g.name)}</b>${v?'<span class="pill pill-green">Đã xem</span>':''}</div>
        <div class="muted" style="font-weight:700;font-size:.88rem;margin:6px 0">${esc(g.players)}</div>
        <div class="muted" style="font-weight:700;font-size:.85rem">${chessLevelObj(g.lvl).name} · ${g.rating}</div>
        <button class="btn btn-primary btn-sm" style="margin-top:10px" onclick="openGame('${g.id}')">▶ Xem ván cờ</button>
      </div>`;
    }).join('')}</div>`;
  } else if (STY_TAB === 'concepts'){
    body = CHESS_LEVEL_ORDER.map(lv=>{
      const list = CHESS_CONCEPTS.filter(x=>x.lvl===lv);
      if (!list.length) return '';
      const L = CHESS_LEVELS[lv];
      return `<div class="card" style="margin-bottom:14px">
        <div class="row between"><b>${L.icon} ${L.name} · ${esc(L.alias)}</b><span class="pill pill-blue">${list.length} khái niệm</span></div>
        ${list.map(x=>`<div class="concept-row"><div class="cr-ico">${x.ico}</div><div><b>${esc(x.t)}</b><div class="muted" style="font-weight:700;font-size:.88rem;margin-top:2px">${x.body}</div></div></div>`).join('')}
      </div>`;
    }).join('');
  } else if (STY_TAB === 'glossary'){
    body = `<div class="card"><div class="glos-grid">${CHESS_GLOSSARY.map(g=>`<div class="glos-item"><b>${esc(g.t)}</b><span>${esc(g.vi)}</span></div>`).join('')}</div></div>`;
  } else if (STY_TAB === 'coord'){
    body = `<div class="card center" style="padding:30px">
      <div style="font-size:3rem">👁️</div>
      <h3>Luyện nhìn bàn cờ (Coordinate trainer)</h3>
      <p class="muted" style="font-weight:700;max-width:520px;margin:8px auto">Bấm đúng ô được gọi tên trong 30 giây. Cao thủ nhìn ô cờ không cần đếm – đây là bài tập của Lichess.</p>
      <div class="grid g3" style="max-width:420px;margin:0 auto 16px">
        <div class="stat-mini"><b>${c.coordBest}</b><span>kỷ lục (ô)</span></div>
        <div class="stat-mini"><b>30s</b><span>mỗi lượt</span></div>
        <div class="stat-mini"><b>♟️</b><span>phản xạ</span></div>
      </div>
      <button class="btn btn-primary btn-lg" onclick="startCoordTrainer()">▶ Bắt đầu</button>
    </div>`;
  } else {
    const mates = CHESS_PUZZLES.filter(p=>p.motif==='mate');
    body = `<div class="card"><b>🏵️ Thư viện mẫu chiếu bí</b>
      <p class="muted" style="font-weight:700;font-size:.9rem">Nhận diện mẫu chiếu bí trong 3 giây: hàng cuối, Smothered, Arabian, Anastasia, Boden.</p>
      <div class="pz-grid">${mates.map(p=>`<button class="pz-card" onclick="solvePuzzle('${p.id}')"><div class="pz-name">${esc(p.name)}</div><div class="pz-meta">⬜ ${p.rating}</div></button>`).join('')}</div>
    </div>`;
  }
  root.innerHTML = `
    <div class="view-head"><h1>🧭 Khám phá</h1><p class="muted">Ván cờ mẫu có bình luận, thư viện khái niệm, thuật ngữ và luyện nhìn bàn cờ.</p></div>
    <div class="tab-row">${tabs.map(([id,t])=>`<button class="tab-btn ${STY_TAB===id?'active':''}" onclick="STY_TAB='${id}';chessGo('study',{force:true})">${t}</button>`).join('')}</div>
    ${body}`;
};
/* --- xem ván cờ mẫu --- */
const GV = { g:null, st:null, ply:0, list:[], guess:false };
function openGame(id){
  const g = CHESS_GAMES.find(x=>x.id===id);
  if (!g) return;
  const ucis = g.moves.trim().split(/\s+/);
  let st = CE.parseFen(CE.START); GV.list = [];
  for (const u of ucis){
    const mv = CE.findMove(st, u.slice(0,2), u.slice(2,4), u[4]);
    if (!mv) break;
    GV.list.push({ u, san: CE.san(st, mv) });
    st = CE.apply(st, mv);
  }
  GV.g = g; GV.ply = 0; GV.st = CE.parseFen(CE.START); GV.guess = false;
  legalOverlay(`
    <div class="lesson-top">
      <button class="icon-btn" onclick="closeOverlay();chessGo('study',{force:true})">✕</button>
      <div class="progress" style="flex:1"><i style="width:0%" id="gvBar"></i></div>
      <div class="pill pill-blue">${esc(g.lvl.toUpperCase())}</div>
    </div>
    <div class="cl-body">
      <div class="cl-kicker">${g.icon} ${esc(g.name)}</div>
      <div class="cl-sub">${esc(g.players)}</div>
      <div class="board-wrap"><div id="gvBoard"></div></div>
      <div class="cl-moves" id="gvMoves"></div>
      <div id="gvNote" class="recall-box" style="margin-top:10px">Bấm ▶ để xem từng nước kèm bình luận.</div>
      <div class="row" style="gap:8px;margin-top:10px;flex-wrap:wrap">
        <button class="btn btn-soft btn-sm" onclick="gvStep(-1)">← Lùi</button>
        <button class="btn btn-primary btn-sm" onclick="gvStep(1)">Tiến →</button>
        <button class="btn btn-soft btn-sm" onclick="gvAuto()">▶ Tự động</button>
        <button class="btn btn-soft btn-sm" onclick="gvGuess()">🎯 Đoán nước</button>
        <button class="btn btn-soft btn-sm" onclick="gvReset()">↻ Đầu ván</button>
      </div>
    </div>`);
  bdMount($('#gvBoard'), GV.st, { orient:'w', interactive:false });
  gvRender();
}
function gvRender(){
  const box = $('#gvMoves');
  if (box) box.innerHTML = GV.list.map((m,i)=>`<span class="pmv ${i%2?'b':'w'} ${i<GV.ply?'':'dim'}" style="cursor:pointer" onclick="gvGoto(${i+1})">${i%2?'':Math.floor(i/2)+1+'. '}${m.san}</span>`).join(' ');
  const bar = $('#gvBar'); if (bar) bar.style.width = Math.round(GV.ply/GV.list.length*100)+'%';
  const note = $('#gvNote');
  if (note){
    const n = GV.g.notes[GV.ply];
    note.style.display = (n || GV.ply===0) ? '' : 'none';
    note.innerHTML = n ? `💬 <b>Nước ${GV.ply}:</b> ${esc(n)}` : (GV.ply===0?'Bấm ▶ để xem từng nước kèm bình luận.':'');
  }
}
function gvGoto(ply){
  let st = CE.parseFen(CE.START);
  for (let i=0;i<ply;i++){
    const mv = CE.findMove(st, GV.list[i].u.slice(0,2), GV.list[i].u.slice(2,4), GV.list[i].u[4]);
    if (!mv) break;
    st = CE.apply(st, mv);
  }
  GV.ply = ply; GV.st = st;
  BD.st = st; BD.last = null; bdRender(); gvRender();
  const c = CH(); c.gamesViewed[GV.g.id] = { ply, ts: Date.now() }; save();
}
function gvStep(d){ gvGoto(clamp(GV.ply + d, 0, GV.list.length)); }
function gvReset(){ gvGoto(0); }
function gvAuto(){
  clearInterval(GV.timer);
  GV.timer = setInterval(()=>{
    if (GV.ply >= GV.list.length){ clearInterval(GV.timer); return; }
    gvStep(1);
  }, 1200);
}
function gvGuess(){
  GV.guess = true;
  const nex = GV.list[GV.ply];
  if (!nex) return;
  const p = $('#gvNote');
  if (p) p.innerHTML = `🎯 <b>Đoán nước ${GV.ply+1}:</b> hãy đi nước mà bạn nghĩ kỳ thủ đã chơi.`;
  BD.interactive = true;
  BD.onMove = (mv)=>{
    const u = CE.uciOf(mv);
    if (u.toLowerCase() === nex.u.toLowerCase()){
      sfxGood(); toast('✅ Chính xác! +5 ⚡'); addXp(5, 'vocab');
      gvStep(1);
    } else {
      sfxBad(); toast('❌ Chưa đúng – máy đã chơi ' + nex.san);
      BD.st = GV.st; BD.sel = -1; BD.targets = []; bdRender();
    }
  };
}
/* --- coordinate trainer --- */
const CT = { sq:'', score:0, t:30, timer:null, stop:false };
function startCoordTrainer(){
  CT.score = 0; CT.t = 30; CT.stop = false;
  legalOverlay(`
    <div class="lesson-top"><button class="icon-btn" onclick="ctQuit()">✕</button>
      <div class="progress" style="flex:1"><i style="width:100%" id="ctBar"></i></div>
      <div class="pill pill-yellow" id="ctTimer">⏱ 30s</div></div>
    <div class="cl-body">
      <div class="row between"><div class="cl-kicker">👁️ Coordinate trainer</div><div style="font-weight:900">Điểm: <span id="ctScore">0</span></div></div>
      <h2 class="cl-q">Chạm ô: <span class="coord-target" id="ctTarget">a1</span></h2>
      <div class="board-wrap"><div id="ctBoard"></div></div>
      <div id="ctFb"></div>
    </div>`);
  bdMount($('#ctBoard'), CE.parseFen(CE.START), { orient:'w', interactive:false });
  $('#ctBoard').querySelectorAll('.sq').forEach(sq=>{ sq.onclick = ()=>ctClick(+sq.dataset.i); });
  ctNext();
  CT.timer = setInterval(()=>{
    CT.t -= 1; if (CT.t < 0) CT.t = 0;
    const el = $('#ctTimer'); if (el) el.textContent = `⏱ ${CT.t}s`;
    const bar = $('#ctBar'); if (bar) bar.style.width = Math.round(CT.t/30*100)+'%';
    if (CT.t <= 0){ clearInterval(CT.timer); ctOver(); }
  }, 1000);
}
function ctNext(){
  const files='abcdefgh'; CT.sq = files[Math.floor(Math.random()*8)] + (1+Math.floor(Math.random()*8));
  const t = $('#ctTarget'); if (t) t.textContent = CT.sq;
}
function ctClick(i){
  if (CT.stop) return;
  if (CE.sqName(i) === CT.sq){
    CT.score++; sfxGood();
    const s = $('#ctScore'); if (s) s.textContent = CT.score;
    const sq = BD.el.querySelector(`.sq[data-i="${i}"]`); if (sq) sq.classList.add('coord-ok');
    ctNext();
  } else { sfxBad(); const sq = BD.el.querySelector(`.sq[data-i="${i}"]`); if (sq){ sq.classList.add('coord-bad'); setTimeout(()=>sq.classList.remove('coord-bad'), 400); } }
}
function ctOver(){
  CT.stop = true; clearInterval(CT.timer);
  const c = CH();
  if (CT.score > c.coordBest) c.coordBest = CT.score;
  addXp(CT.score, 'vocab'); markActive(); save();
  const fb = $('#ctFb');
  if (fb) fb.innerHTML = `<div class="cl-fb ok"><div class="cl-fb-t">⏱ Hết giờ – ${CT.score} ô đúng!</div>
    <div class="cl-fb-b">Kỷ lục: ${c.coordBest} ô / 30 giây.</div>
    <div class="row" style="gap:8px;margin-top:10px"><button class="btn btn-primary btn-sm" onclick="startCoordTrainer()">↻ Chơi lại</button>
    <button class="btn btn-soft btn-sm" onclick="ctQuit()">Đóng</button></div></div>`;
}
function ctQuit(){ CT.stop = true; clearInterval(CT.timer); closeOverlay(); chessGo('study', {force:true}); }

/* ============================================================
   VIEW: TEST (kiểm tra trình độ)
   ============================================================ */
const CHT = { items:[], i:0, ok:0, mode:'placement', done:false };
VIEWS2.test = function(root){
  const c = CH();
  const last = c.placement;
  root.innerHTML = `
    <div class="view-head"><h1>🏆 Kiểm tra trình độ</h1>
      <p class="muted">Bài kiểm tra gồm trắc nghiệm lý thuyết + thế cờ thực tế. Kết quả cho bạn một <b>Elo ước tính</b> và cấp độ tương ứng.</p></div>
    <div class="grid g2" style="margin-bottom:16px">
      <div class="card" style="border-color:var(--green);background:var(--green-l)">
        <b>📝 Kiểm tra xếp lớp (12 câu)</b>
        <div class="muted" style="font-weight:700;font-size:.9rem;margin:6px 0 12px">Trắc nghiệm + thế cờ, khoảng 3 phút. Dùng để chọn lộ trình phù hợp.</div>
        <button class="btn btn-primary" onclick="startChessPlacement()">▶ Bắt đầu</button>
      </div>
      <div class="card" style="border-color:var(--purple);background:var(--purple-l)">
        <b>🎯 Thử thách 10 puzzle</b>
        <div class="muted" style="font-weight:700;font-size:.9rem;margin:6px 0 12px">10 puzzle ngẫu nhiên trong 10 phút – đo độ chính xác chiến thuật.</div>
        <button class="btn btn-blue" onclick="startChessTest()">▶ Bắt đầu</button>
      </div>
    </div>
    <div class="grid g3" style="margin-bottom:16px">
      <div class="stat-tile"><div class="st-val">${c.elo}</div><div class="st-lbl">Elo ước tính</div></div>
      <div class="stat-tile"><div class="st-val">${c.puzzleRating}</div><div class="st-lbl">Puzzle rating</div></div>
      <div class="stat-tile"><div class="st-val">${chessLevelObj(c.profile.level).name}</div><div class="st-lbl">Cấp hiện tại</div></div>
    </div>
    ${(last && last.level)?`<div class="card"><b>📄 Lần kiểm tra gần nhất</b>
      <div class="muted" style="font-weight:700;margin-top:8px">${new Date(last.ts).toLocaleString('vi-VN')} · ${last.score}/${last.max} câu · Elo ~${last.elo} · ${chessLevelObj(last.level).icon} ${chessLevelObj(last.level).name}</div>
      <button class="btn btn-soft btn-sm" style="margin-top:10px" onclick="CH().profile.level='${last.level}';save();chessGo('learn',{force:true})">Áp dụng cấp ${chessLevelObj(last.level).name} cho lộ trình</button></div>`:''}
    <div class="card" style="margin-top:16px">
      <b>📈 Cách đọc kết quả</b>
      <div class="glos-grid" style="margin-top:10px">
        ${CHESS_LEVEL_ORDER.map(id=>{ const L = CHESS_LEVELS[id]; return `<div class="glos-item"><b>${L.icon} ${L.name}</b><span>Elo ${L.elo} · ${esc(L.alias)}</span></div>`; }).join('')}
      </div>
    </div>`;
};
function startChessTest(){
  const qs = shuffle(CHESS_QUIZ).slice(0,5);
  const ps = shuffle(CHESS_PUZZLES).slice(0,5);
  CHT.items = [...qs.map(q=>({kind:'quiz', data:q})), ...ps.map(p=>({kind:'puzzle', data:p}))];
  CHT.i = 0; CHT.ok = 0; CHT.done = false;
  chtRender();
}
function chtRender(){
  if (CHT.i >= CHT.items.length) return chtFinish();
  const it = CHT.items[CHT.i];
  if (it.kind === 'quiz'){
    const q = it.data;
    legalOverlay(`<div class="lesson-top"><button class="icon-btn" onclick="closeOverlay();chessGo('test',{force:true})">✕</button>
        <div class="progress" style="flex:1"><i style="width:${Math.round(CHT.i/CHT.items.length*100)}%"></i></div>
        <div class="pill pill-blue">${CHT.i+1}/${CHT.items.length}</div></div>
      <div class="cl-body"><div class="cl-kicker">🎯 Thử thách · trắc nghiệm</div>
        <h2 class="cl-q">${esc(q.q)}</h2>
        <div class="option-list">${q.opts.map((o,i)=>`<button class="option" onclick="chtAnswerQuiz(${i})"><span class="opt-key">${String.fromCharCode(65+i)}</span>${esc(o)}</button>`).join('')}</div></div>`);
  } else {
    const p = it.data;
    const st = CE.parseFen(p.fen);
    legalOverlay(`<div class="lesson-top"><button class="icon-btn" onclick="closeOverlay();chessGo('test',{force:true})">✕</button>
        <div class="progress" style="flex:1"><i style="width:${Math.round(CHT.i/CHT.items.length*100)}%"></i></div>
        <div class="pill pill-yellow">⏱ puzzle ${p.rating}</div></div>
      <div class="cl-body"><div class="cl-kicker">🎯 Thử thách · ${esc(p.name)}</div>
        <div class="cl-sub">Tìm nước tốt nhất cho ${st.turn==='w'?'Trắng':'Đen'}.</div>
        <div class="board-wrap"><div id="chtBoard"></div></div>
        <div id="chtFb"></div></div>`);
    bdMount($('#chtBoard'), st, { orient: st.turn==='w'?'w':'b', onMove:(mv)=>{
      const ok = CE.uciOf(mv).toLowerCase() === p.line[0].toLowerCase();
      if (ok) CHT.ok++;
      const fb = $('#chtFb');
      if (fb) fb.innerHTML = `<div class="cl-fb ${ok?'ok':'bad'}"><div class="cl-fb-t">${ok?'✅ Đúng!':'❌ Sai'}</div>
        <div class="cl-fb-b">${esc(p.why||'')}</div>
        <button class="btn btn-primary btn-block btn-sm" style="margin-top:8px" onclick="chtNext()">Tiếp →</button></div>`;
      sfxGood();
    }});
  }
}
function chtAnswerQuiz(i){
  const q = CHT.items[CHT.i].data;
  if (i === q.a) CHT.ok++;
  chtNext();
}
function chtNext(){ CHT.i++; chtRender(); }
function chtFinish(){
  const pct = CHT.ok / CHT.items.length;
  const elo = Math.round(300 + pct * 2200);
  const lv = chessLevelFromElo(elo);
  const c = CH();
  c.tests['thu-thach'] = { ts: Date.now(), score: CHT.ok, max: CHT.items.length, elo, level: lv };
  c.placement = { score: CHT.ok, max: CHT.items.length, ts: Date.now(), elo, level: lv };
  addXp(20, 'vocab'); markActive(); save();
  legalOverlay(`
    <div class="cl-summary">
      <div class="cl-sum-ico">🏆</div>
      <h2>${CHT.ok}/${CHT.items.length} câu đúng</h2>
      <div class="cl-sum-sub">Elo ước tính: <b>${elo}</b> · ${CHESS_LEVELS[lv].icon} ${chessLevelObj(lv).name} (${CHESS_LEVELS[lv].alias})</div>
      <div class="recall-box" style="margin-top:16px;max-width:520px;margin-left:auto;margin-right:auto">💡 ${elo<700?'Hãy bắt đầu từ Newbie/Noob: học luật, chiếu bí cơ bản và puzzle 600–800.':elo<1300?'Bạn đã có nền tảng: tập trung chiến thuật (đòn đôi, ghim) và khai cuộc an toàn.':elo<1900?'Trình khá: luyện tàn cuộc + kế hoạch trung cuộc, giảm blunder.':'Trình cao: tập trung độ chính xác, tính toán sâu và khai cuộc có hệ thống.'}</div>
      <div class="row" style="justify-content:center;margin-top:20px;gap:10px;flex-wrap:wrap">
        <button class="btn btn-primary btn-lg" onclick="CH().profile.level='${lv}';save();closeOverlay();chessGo('learn',{force:true})">Áp dụng ${chessLevelObj(lv).name} và học tiếp</button>
        <button class="btn btn-soft" onclick="closeOverlay();chessGo('test',{force:true})">Đóng</button>
      </div>
    </div>`);
  confetti(30); sfxWin();
}

/* ============================================================
   VIEW: STATS (hồ sơ cờ vua)
   ============================================================ */
VIEWS2.stats = function(root){
  const c = CH();
  const lv = chessLevelFromElo(c.elo);
  const ov = chessOverall();
  const days = [];
  for (let i=27;i>=0;i--){ const d = dateAdd(todayStr(), -i); days.push({ d, v: c.history[d]?.lessons || 0 }); }
  const max = Math.max(1, ...days.map(x=>x.v));
  const solved = Object.keys(c.puzzlesSolved).length;
  root.innerHTML = `
    <div class="view-head"><h1>📊 Hồ sơ cờ vua</h1><p class="muted">Chỉ số ước tính dựa trên puzzle và kết quả đấu máy – dùng để chọn lộ trình phù hợp.</p></div>
    <div class="grid g4" style="margin-bottom:16px">
      <div class="stat-tile"><div class="st-val">${c.elo}</div><div class="st-lbl">Elo ước tính</div></div>
      <div class="stat-tile"><div class="st-val">${chessLevelObj(c.profile.level).icon}</div><div class="st-lbl">${chessLevelObj(c.profile.level).name}</div></div>
      <div class="stat-tile"><div class="st-val">${ov.pct}%</div><div class="st-lbl">Lộ trình</div></div>
      <div class="stat-tile"><div class="st-val">${c.stats.lessons}</div><div class="st-lbl">Bài đã học</div></div>
    </div>
    <div class="grid g2" style="margin-bottom:16px">
      <div class="card"><b>📈 Hoạt động 28 ngày</b>
        <div class="heatmap" style="margin-top:12px">${days.map(x=>`<div class="hm-cell" title="${x.d}: ${x.v} bài" style="background:${x.v?`rgba(88,204,2,${0.3+0.7*(x.v/max)})`:'var(--line)'}"></div>`).join('')}</div>
      </div>
      <div class="card"><b>🧩 Chiến thuật</b>
        <div class="grid g3" style="margin-top:12px">
          <div class="stat-mini"><b>${c.puzzleRating}</b><span>rating</span></div>
          <div class="stat-mini"><b>${solved}</b><span>puzzle đã giải</span></div>
          <div class="stat-mini"><b>${c.rushBest}</b><span>kỷ lục rush</span></div>
        </div>
        <div class="muted" style="font-weight:700;font-size:.86rem;margin-top:10px">Độ chính xác: ${c.stats.puzzles? Math.round(c.stats.puzzleOk/c.stats.puzzles*100):0}% · $\{c.stats.puzzles\} lượt giải</div>
      </div>
    </div>
    <div class="grid g2">
      <div class="card"><b>⚔️ Thực chiến</b>
        <div class="grid g3" style="margin-top:12px">
          <div class="stat-mini"><b>${c.stats.gamesPlayed}</b><span>ván</span></div>
          <div class="stat-mini"><b>${c.stats.wins}</b><span>thắng</span></div>
          <div class="stat-mini"><b>${c.stats.draws}</b><span>hòa</span></div>
        </div>
        <div class="grid g3" style="margin-top:10px">
          <div class="stat-mini"><b>${c.stats.losses}</b><span>thua</span></div>
          <div class="stat-mini"><b>${Object.keys(c.openingsLearned).length}</b><span>khai cuộc</span></div>
          <div class="stat-mini"><b>${Object.keys(c.drillsDone).length}</b><span>tàn cuộc</span></div>
        </div>
      </div>
      <div class="card"><b>🎓 Nội dung đã chinh phục</b>
        <div style="margin-top:12px">${CHESS_LEVEL_ORDER.map(id=>{ const p = chessLevelProgress(id); const L = CHESS_LEVELS[id];
          return `<div class="skill-row"><span class="sr-ico">${L.icon}</span><span class="sr-name">${L.name}</span>
            <div class="progress thin"><i style="width:${p.pct}%;background:${L.color}"></i></div><span class="sr-val">${p.done}/${p.total}</span></div>`; }).join('')}</div>
      </div>
    </div>`;
};

/* ============================================================
   VIEW: SETTINGS (cờ vua) + đổi môn
   ============================================================ */
VIEWS2.settings = function(root){
  const c = CH();
  const vs = enVoices();
  root.innerHTML = `
    <div class="view-head"><h1>⚙️ Cài đặt</h1><p class="muted">Tùy chỉnh lộ trình cờ vua, giao diện và âm thanh.</p></div>
    <div class="card" style="border-color:var(--purple);background:var(--purple-l)">
      <div class="row between"><b>🎓 Khóa học đang học</b><span class="pill pill-blue">♟️ Rice Field Chess</span></div>
      <div class="muted" style="font-weight:700;font-size:.9rem;margin:6px 0 10px">Bạn có thể chuyển sang khóa tiếng Anh bất cứ lúc nào – tiến độ mỗi môn được lưu riêng.</div>
      <button class="btn btn-primary btn-sm" onclick="showLauncher()">⇄ Đổi khóa học</button>
    </div>
    <div class="card"><b>👤 Tên & quân đồng hành</b>
      <div class="row" style="margin-top:10px;gap:10px;flex-wrap:wrap">
        <input class="ob-input" style="max-width:260px;padding:8px 12px" value="${esc(c.profile.name||'')}" onchange="CH().profile.name=this.value;save();buildShell();toast('Đã lưu tên!')">
        <div class="row" style="gap:6px">${CHESS_AVATARS.map(a=>`<button style="font-size:1.4rem;width:44px;height:44px;border-radius:12px;border:2px solid ${c.profile.avatar===a?'var(--green)':'var(--line)'};background:${c.profile.avatar===a?'var(--green-l)':'var(--bg)'}" onclick="CH().profile.avatar='${a}';save();buildShell();chessGo('settings',{force:true})">${a}</button>`).join('')}</div>
      </div>
    </div>
    <div class="card"><b>🎯 Trình độ hiện tại (lộ trình)</b>
      <div class="muted" style="font-weight:700;font-size:.88rem;margin:6px 0 10px">Chọn cấp bạn muốn học. Nội dung puzzle & bài học sẽ ưu tiên theo cấp này.</div>
      <div class="seg" style="flex-wrap:wrap">${CHESS_LEVEL_ORDER.map(id=>{ const L = CHESS_LEVELS[id];
        return `<button class="${c.profile.level===id?'active':''}" onclick="CH().profile.level='${id}';save();buildShell();chessGo('settings',{force:true})">${L.icon} ${L.name}</button>`; }).join('')}</div>
      <div class="muted" style="font-weight:700;font-size:.84rem;margin-top:8px">${chessLevelObj(c.profile.level).alias} · Elo ${chessLevelObj(c.profile.level).elo} · Mục tiêu: ${chessLevelObj(c.profile.level).goal}</div>
      <button class="btn btn-blue btn-sm" style="margin-top:10px" onclick="startChessPlacement()">📝 Kiểm tra xếp lớp lại</button>
    </div>
    <div class="card"><b>⏱ Thời gian học mỗi ngày</b>
      <div class="seg" style="margin-top:10px">${[10,20,30,45,60].map(m=>`<button class="${c.profile.minutesPerDay===m?'active':''}" onclick="CH().profile.minutesPerDay=${m};CH().profile.dailyXpTarget=null;state.profile.minutesPerDay=${m};save();chessGo('settings',{force:true})">${m} phút</button>`).join('')}</div>
    </div>
    <div class="card"><b>📚 Số bài học mỗi ngày</b>
      <div class="seg" style="margin-top:10px">${[1,2,3,4,5].map(n=>`<button class="${c.profile.lessonsPerDay===n?'active':''}" onclick="CH().profile.lessonsPerDay=${n};state.profile.lessonsPerDay=${n};save();chessGo('settings',{force:true})">${n}</button>`).join('')}</div>
    </div>
    <div class="card"><b>🎯 Mục tiêu XP mỗi ngày</b>
      <div class="row" style="margin-top:10px;gap:10px;align-items:center">
        <input class="input-num" type="number" min="10" max="600" step="10" value="${c.profile.dailyXpTarget||''}" placeholder="${c.profile.minutesPerDay*12}" onchange="CH().profile.dailyXpTarget = this.value? clamp(parseInt(this.value)||0,10,600) : null; save(); toast('Đã lưu mục tiêu XP!'); chessGo('settings',{force:true})">
        <span class="muted" style="font-weight:700">XP (mặc định = phút/ngày × 12)</span>
      </div>
    </div>
    <div class="card"><b>🎨 Giao diện</b>
      <div class="seg" style="margin-top:10px"><button class="${state.settings.theme!=='dark'?'active':''}" onclick="state.settings.theme='light';applyTheme();save();chessGo('settings',{force:true})">☀️ Sáng</button>
        <button class="${state.settings.theme==='dark'?'active':''}" onclick="state.settings.theme='dark';applyTheme();save();chessGo('settings',{force:true})">🌙 Tối</button></div>
      <div class="set-row" style="margin-top:12px"><div class="set-label"><b>Hiệu ứng âm thanh</b><span>Tiếng khi đúng/sai, chiến thắng</span></div>
        <button class="switch ${state.settings.sound?'on':''}" onclick="state.settings.sound=!state.settings.sound;save();chessGo('settings',{force:true})"></button></div>
    </div>
    <div class="card"><b>🎮 Độ mạnh mặc định của máy</b>
      <div class="seg" style="flex-wrap:wrap;margin-top:10px">${[1,2,3,4,5,6,7,8].map(n=>`<button class="${GM.level===n?'active':''}" onclick="GM.level=${n};chessGo('settings',{force:true})">Lv ${n}</button>`).join('')}</div>
      <div class="muted" style="font-weight:700;font-size:.85rem;margin-top:8px">Level 1–2: rất nhẹ · 3–4: cơ bản · 5–6: khá · 7–8: mạnh (tính sâu 4 nước)</div>
    </div>
    <div class="card"><b>♻️ Đặt lại tiến độ cờ vua</b>
      <div class="muted" style="font-weight:700;font-size:.9rem;margin:6px 0 10px">Xóa toàn bộ bài học, puzzle, drill và chỉ số của môn cờ vua (không ảnh hưởng khóa tiếng Anh).</div>
      <button class="btn btn-red btn-sm" onclick="resetChess()">Xóa tiến độ cờ vua</button>
    </div>`;
};
function resetChess(){
  if (!confirm('Xóa toàn bộ tiến độ cờ vua? Thao tác không thể hoàn tác.')) return;
  state.chess = chessDefault();
  save(); buildShell(); chessGo('learn');
  toast('Đã đặt lại tiến độ cờ vua.');
}
