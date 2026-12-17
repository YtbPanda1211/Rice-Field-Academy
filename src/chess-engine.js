/* ============================================================
   Rice Field Chess — Engine cờ vua thuần JS
   Board 64 ô: index 0 = a8 ... 63 = h1. Quân trắng IN HOA, đen thường.
   ============================================================ */
const CE = (function(){
  const FILES = 'abcdefgh';
  const START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
  const N_OFF = [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]];
  const K_OFF = [[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]];
  const B_DIR = [[-1,-1],[-1,1],[1,-1],[1,1]];
  const R_DIR = [[-1,0],[1,0],[0,-1],[0,1]];

  const isW = p => !!p && p === p.toUpperCase();
  const colorOf = p => !p ? null : (isW(p) ? 'w' : 'b');
  const sqName = i => (i==null||i<0) ? '-' : FILES[i%8] + (8 - Math.floor(i/8));
  const sqIndex = n => { if (!n || n.length < 2) return -1; const f = FILES.indexOf(n[0].toLowerCase()); const r = 8 - parseInt(n[1],10); if (f<0 || !(r>=0&&r<8)) return -1; return r*8+f; };
  const rankOf = i => Math.floor(i/8), fileOf = i => i%8;
  const onBoard = (r,f) => r>=0 && r<8 && f>=0 && f<8;
  const idx = (r,f) => r*8+f;

  function parseFen(fen){
    const parts = String(fen||START).trim().split(/\s+/);
    const b = new Array(64).fill('');
    let i = 0;
    for (const ch of (parts[0]||'')){
      if (ch === '/') continue;
      if (/\d/.test(ch)) { i += parseInt(ch,10); continue; }
      if (i < 64) b[i++] = ch;
    }
    const turn = (parts[1] === 'b') ? 'b' : 'w';
    const cr = parts[2] || '-';
    const castling = { K: cr.includes('K'), Q: cr.includes('Q'), k: cr.includes('k'), q: cr.includes('q') };
    const ep = (parts[3] && parts[3] !== '-') ? sqIndex(parts[3]) : -1;
    return { b, turn, castling, ep, half: parseInt(parts[4]||'0',10)||0, full: parseInt(parts[5]||'1',10)||1 };
  }
  function toFen(st){
    let out = '';
    for (let r=0;r<8;r++){
      let empty = 0;
      for (let f=0;f<8;f++){
        const p = st.b[idx(r,f)];
        if (!p) empty++;
        else { if (empty){ out += empty; empty = 0; } out += p; }
      }
      if (empty) out += empty;
      if (r<7) out += '/';
    }
    let cr = '';
    if (st.castling.K) cr += 'K'; if (st.castling.Q) cr += 'Q';
    if (st.castling.k) cr += 'k'; if (st.castling.q) cr += 'q';
    return `${out} ${st.turn} ${cr||'-'} ${st.ep>=0?sqName(st.ep):'-'} ${st.half||0} ${st.full||1}`;
  }
  const clone = st => ({ b: st.b.slice(), turn: st.turn, castling: {...st.castling}, ep: st.ep, half: st.half, full: st.full });

  function attacked(st, target, by){
    if (target < 0) return false;
    const b = st.b, tr = rankOf(target), tf = fileOf(target);
    // pawns
    const pdir = by === 'w' ? 1 : -1; // pawn sits one rank "behind" the attacked square
    for (const df of [-1,1]){
      const r = tr + pdir, f = tf + df;
      if (onBoard(r,f)){ const p = b[idx(r,f)]; if (p && colorOf(p)===by && (by==='w' ? p==='P' : p==='p')) return true; }
    }
    // knights
    for (const [dr,df] of N_OFF){
      const r = tr+dr, f = tf+df;
      if (onBoard(r,f)){ const p = b[idx(r,f)]; if (p && colorOf(p)===by && (by==='w' ? p==='N' : p==='n')) return true; }
    }
    // king
    for (const [dr,df] of K_OFF){
      const r = tr+dr, f = tf+df;
      if (onBoard(r,f)){ const p = b[idx(r,f)]; if (p && colorOf(p)===by && (by==='w' ? p==='K' : p==='k')) return true; }
    }
    // sliders
    const rays = [
      { dirs: B_DIR, set: by==='w' ? ['B','Q'] : ['b','q'] },
      { dirs: R_DIR, set: by==='w' ? ['R','Q'] : ['r','q'] }
    ];
    for (const {dirs,set} of rays){
      for (const [dr,df] of dirs){
        let r = tr+dr, f = tf+df;
        while (onBoard(r,f)){
          const p = b[idx(r,f)];
          if (p){ if (set.includes(p)) return true; break; }
          r += dr; f += df;
        }
      }
    }
    return false;
  }
  function kingSq(st, color){
    const k = color === 'w' ? 'K' : 'k';
    for (let i=0;i<64;i++) if (st.b[i] === k) return i;
    return -1;
  }
  function inCheck(st, color){ color = color || st.turn; return attacked(st, kingSq(st,color), color==='w'?'b':'w'); }

  function pseudo(st){
    const out = [], b = st.b, turn = st.turn, me = turn;
    const dir = turn === 'w' ? -1 : 1;
    for (let i=0;i<64;i++){
      const p = b[i]; if (!p || colorOf(p) !== me) continue;
      const r = rankOf(i), f = fileOf(i);
      const up = p.toUpperCase();
      if (up === 'P'){
        const one = idx(r+dir, f);
        if (onBoard(r+dir,f) && !b[one]){
          addPawn(out, i, one, turn, '', false);
          const startRank = turn==='w' ? 6 : 1;
          const two = idx(r+2*dir, f);
          if (r === startRank && !b[two]) out.push({ from:i, to:two, piece:p, capture:'', promo:'', dbl:true });
        }
        for (const df of [-1,1]){
          const rr = r+dir, ff = f+df;
          if (!onBoard(rr,ff)) continue;
          const t = idx(rr,ff), tp = b[t];
          if (tp && colorOf(tp) !== me) addPawn(out, i, t, turn, tp, false);
          else if (!tp && t === st.ep) out.push({ from:i, to:t, piece:p, capture: turn==='w'?'p':'P', promo:'', ep:true });
        }
      } else if (up === 'N'){
        for (const [dr,df] of N_OFF){
          const rr=r+dr, ff=f+df; if (!onBoard(rr,ff)) continue;
          const t = idx(rr,ff), tp = b[t];
          if (tp && colorOf(tp) === me) continue;
          out.push({ from:i, to:t, piece:p, capture:tp||'', promo:'' });
        }
      } else if (up === 'K'){
        for (const [dr,df] of K_OFF){
          const rr=r+dr, ff=f+df; if (!onBoard(rr,ff)) continue;
          const t = idx(rr,ff), tp = b[t];
          if (tp && colorOf(tp) === me) continue;
          out.push({ from:i, to:t, piece:p, capture:tp||'', promo:'' });
        }
        // castling
        const backRank = turn==='w' ? 7 : 0;
        if (r === backRank && f === 4 && !attacked(st, i, turn==='w'?'b':'w')){
          const kRight = turn==='w' ? st.castling.K : st.castling.k;
          const qRight = turn === 'w' ? st.castling.Q : st.castling.q;
          const rook = turn==='w' ? 'R' : 'r';
          const other = turn==='w' ? 'b' : 'w';
          if (kRight && b[idx(backRank,5)]==='' && b[idx(backRank,6)]==='' && b[idx(backRank,7)]===rook
              && !attacked(st, idx(backRank,5), other) && !attacked(st, idx(backRank,6), other))
            out.push({ from:i, to:idx(backRank,6), piece:p, capture:'', promo:'', castle:'K' });
          if (qRight && b[idx(backRank,3)]==='' && b[idx(backRank,2)]==='' && b[idx(backRank,1)]==='' && b[idx(backRank,0)]===rook
              && !attacked(st, idx(backRank,3), other) && !attacked(st, idx(backRank,2), other))
            out.push({ from:i, to:idx(backRank,2), piece:p, capture:'', promo:'', castle:'Q' });
        }
      } else {
        const dirs = up === 'B' ? B_DIR : up === 'R' ? R_DIR : B_DIR.concat(R_DIR);
        for (const [dr,df] of dirs){
          let rr=r+dr, ff=f+df;
          while (onBoard(rr,ff)){
            const t = idx(rr,ff), tp = b[t];
            if (tp && colorOf(tp) === me) break;
            out.push({ from:i, to:t, piece:p, capture:tp||'', promo:'' });
            if (tp) break;
            rr += dr; ff += df;
          }
        }
      }
    }
    return out;
  }
  function addPawn(out, from, to, turn, cap, ep){
    const promoRank = turn === 'w' ? 0 : 7;
    if (rankOf(to) === promoRank){
      for (const q of ['Q','R','B','N']) out.push({ from, to, piece: turn==='w'?'P':'p', capture: cap, promo: q });
    } else out.push({ from, to, piece: turn==='w'?'P':'p', capture: cap, promo: '' });
  }

  function apply(st0, mv){
    const st = clone(st0);
    const b = st.b, p = b[mv.from];
    const isPawn = p.toUpperCase() === 'P', isKing = p.toUpperCase() === 'K';
    const dir = colorOf(p) === 'w' ? -1 : 1;
    b[mv.from] = '';
    b[mv.to] = mv.promo ? (colorOf(p)==='w' ? mv.promo : mv.promo.toLowerCase()) : p;
    if (mv.ep) b[idx(rankOf(mv.to) - dir, fileOf(mv.to))] = '';
    // castling rook move
    const backRank = colorOf(p)==='w' ? 7 : 0;
    if (isKing && Math.abs(fileOf(mv.to) - fileOf(mv.from)) === 2){
      if (fileOf(mv.to) === 6){ b[idx(backRank,5)] = b[idx(backRank,7)]; b[idx(backRank,7)] = ''; }
      else { b[idx(backRank,3)] = b[idx(backRank,0)]; b[idx(backRank,0)] = ''; }
    }
    // rights
    if (isKing){ if (colorOf(p)==='w'){ st.castling.K=false; st.castling.Q=false; } else { st.castling.k=false; st.castling.q=false; } }
    if (p === 'R'){ if (mv.from === 63) st.castling.K = false; if (mv.from === 56) st.castling.Q = false; }
    if (p === 'r'){ if (mv.from === 7) st.castling.k = false; if (mv.from === 0) st.castling.q = false; }
    if (mv.to === 63) st.castling.K = false;
    if (mv.to === 56) st.castling.Q = false;
    if (mv.to === 7) st.castling.k = false;
    if (mv.to === 0) st.castling.q = false;
    // en passant square
    st.ep = -1;
    if (isPawn && Math.abs(rankOf(mv.to) - rankOf(mv.from)) === 2) st.ep = idx(rankOf(mv.from) + dir, fileOf(mv.from));
    st.half = (isPawn || mv.capture) ? 0 : (st.half||0) + 1;
    if (st.turn === 'b') st.full = (st.full||1) + 1;
    st.turn = st.turn === 'w' ? 'b' : 'w';
    return st;
  }

  function legalMoves(st){
    const me = st.turn, out = [];
    for (const mv of pseudo(st)){
      const nx = apply(st, mv);
      if (!attacked(nx, kingSq(nx, me), me==='w'?'b':'w')) out.push(mv);
    }
    return out;
  }
  function movesFrom(st, from){ return legalMoves(st).filter(m => m.from === from); }
  function findMove(st, from, to, promo){
    return legalMoves(st).find(m => m.from === (typeof from==='string'?sqIndex(from):from)
      && m.to === (typeof to==='string'?sqIndex(to):to)
      && (!promo || (m.promo||'Q').toUpperCase() === promo.toUpperCase()));
  }
  function status(st){
    const moves = legalMoves(st);
    const chk = inCheck(st, st.turn);
    if (!moves.length) return chk ? 'checkmate' : 'stalemate';
    if (st.half >= 100) return 'draw50';
    // insufficient material
    const ps = st.b.filter(Boolean);
    const heavy = ps.filter(p => /[RQPrqkp]/.test(p));
    if (heavy.length === 0 && ps.length <= 4) return 'draw-material';
    return chk ? 'check' : 'ok';
  }
  const isMate = st => status(st) === 'checkmate';
  const isOver = st => ['checkmate','stalemate','draw50','draw-material'].includes(status(st));

  /* ---------------- SAN ---------------- */
  function san(st, mv){
    const p = st.b[mv.from];
    const up = p.toUpperCase();
    if (mv.castle) { const base = mv.castle === 'K' ? 'O-O' : 'O-O-O'; return base + suffix(st, mv); }
    let s = '';
    if (up === 'P'){
      if (mv.capture) s += FILES[fileOf(mv.from)] + 'x';
      s += sqName(mv.to);
      if (mv.promo) s += '=' + mv.promo;
    } else {
      s += up;
      const others = legalMoves(st).filter(m => m.to === mv.to && m.from !== mv.from && st.b[m.from] && st.b[m.from].toUpperCase() === up);
      if (others.length){
        const sameFile = others.some(m => fileOf(m.from) === fileOf(mv.from));
        const sameRank = others.some(m => rankOf(m.from) === rankOf(mv.from));
        if (!sameFile) s += FILES[fileOf(mv.from)];
        else if (!sameRank) s += String(8 - rankOf(mv.from));
        else s += sqName(mv.from);
      }
      if (mv.capture) s += 'x';
      s += sqName(mv.to);
    }
    return s + suffix(st, mv);
  }
  function suffix(st, mv){
    const nx = apply(st, mv);
    if (!inCheck(nx, nx.turn)) return '';
    return legalMoves(nx).length ? '+' : '#';
  }

  /* ---------------- Eval & search ---------------- */
  const VAL = { P:100, N:320, B:330, R:500, Q:900, K:0 };
  const PST = {
    P: [0,0,0,0,0,0,0,0, 50,50,50,50,50,50,50,50, 10,10,20,30,30,20,10,10, 5,5,10,25,25,10,5,5, 0,0,0,20,20,0,0,0, 5,-5,-10,0,0,-10,-5,5, 5,10,10,-20,-20,10,10,5, 0,0,0,0,0,0,0,0],
    N: [-50,-40,-30,-30,-30,-30,-40,-50, -40,-20,0,0,0,0,-20,-40, -30,0,10,15,15,10,0,-30, -30,5,15,20,20,15,5,-30, -30,0,15,20,20,15,0,-30, -30,5,10,15,15,10,5,-30, -40,-20,0,5,5,0,-20,-40, -50,-40,-30,-30,-30,-30,-40,-50],
    B: [-20,-10,-10,-10,-10,-10,-10,-20, -10,0,0,0,0,0,0,-10, -10,0,5,10,10,5,0,-10, -10,5,5,10,10,5,5,-10, -10,0,10,10,10,10,0,-10, -10,10,10,10,10,10,10,-10, -10,5,0,0,0,0,5,-10, -20,-10,-10,-10,-10,-10,-10,-20],
    R: [0,0,0,0,0,0,0,0, 5,10,10,10,10,10,10,5, -5,0,0,0,0,0,0,-5, -5,0,0,0,0,0,0,-5, -5,0,0,0,0,0,0,-5, -5,0,0,0,0,0,0,-5, -5,0,0,0,0,0,0,-5, 0,0,0,5,5,0,0,0],
    Q: [-20,-10,-10,-5,-5,-10,-10,-20, -10,0,0,0,0,0,0,-10, -10,0,5,5,5,5,0,-10, -5,0,5,5,5,5,0,-5, 0,0,5,5,5,5,0,-5, -10,5,5,5,5,5,0,-10, -10,0,5,0,0,0,0,-10, -20,-10,-10,-5,-5,-10,-10,-20],
    K: [-30,-40,-40,-50,-50,-40,-40,-30, -30,-40,-40,-50,-50,-40,-40,-30, -30,-40,-40,-50,-50,-40,-40,-30, -30,-40,-40,-50,-50,-40,-40,-30, -20,-30,-30,-40,-40,-30,-30,-20, -10,-20,-20,-20,-20,-20,-20,-10, 20,20,0,0,0,0,20,20, 20,30,10,0,0,10,30,20]
  };
  function evaluate(st){
    let score = 0;
    for (let i=0;i<64;i++){
      const p = st.b[i]; if (!p) continue;
      const up = p.toUpperCase(), w = isW(p);
      const pst = PST[up] ? PST[up][w ? i : 63 - i] : 0;
      score += (w ? 1 : -1) * (VAL[up] + pst * 0.28);
    }
    return st.turn === 'w' ? score : -score;
  }
  let nodes = 0;
  function order(st, moves){
    return moves.map(m => ({ m, s: (m.capture ? 100 + (VAL[m.capture.toUpperCase()]||0) : 0) + (m.promo ? 800 : 0) }))
      .sort((a,b)=>b.s-a.s).map(x=>x.m);
  }
  function negamax(st, depth, alpha, beta, deadline){
    nodes++;
    if (nodes % 900 === 0 && Date.now() > deadline) throw { timeout:true };
    const stt = status(st);
    if (stt === 'checkmate') return -100000 - depth * 100;
    if (stt === 'stalemate' || stt === 'draw50' || stt === 'draw-material') return 0;
    if (depth === 0) return evaluate(st);
    let best = -Infinity;
    for (const mv of order(st, legalMoves(st))){
      const sc = -negamax(apply(st, mv), depth-1, -beta, -alpha, deadline);
      if (sc > best) best = sc;
      if (best > alpha) alpha = best;
      if (alpha >= beta) break;
    }
    return best;
  }
  function search(st, depth, msLimit){
    nodes = 0;
    const deadline = Date.now() + (msLimit || 1200);
    const moves = order(st, legalMoves(st));
    let best = moves[0], bestScore = -Infinity, alpha = -Infinity;
    try {
      for (const mv of moves){
        const sc = -negamax(apply(st, mv), depth-1, -Infinity, -alpha, deadline);
        if (sc > bestScore){ bestScore = sc; best = mv; }
        if (sc > alpha) alpha = sc;
      }
    } catch(e){
      if (!best) best = moves[0];
    }
    return { mv: best, score: bestScore === -Infinity ? 0 : bestScore, nodes };
  }
  function bestMove(st, level){
    const lv = clampInt(level || 3, 1, 8);
    const settings = { 1:{d:1,r:.75}, 2:{d:1,r:.45}, 3:{d:2,r:.3}, 4:{d:2,r:.15}, 5:{d:3,r:.1}, 6:{d:3,r:.05}, 7:{d:4,r:0}, 8:{d:4,r:0} }[lv];
    const moves = legalMoves(st);
    if (!moves.length) return null;
    if (Math.random() < settings.r) return moves[Math.floor(Math.random()*moves.length)];
    const res = search(st, settings.d, lv >= 6 ? 2200 : 900);
    return res.mv || moves[0];
  }
  function clampInt(v,a,b){ return Math.max(a, Math.min(b, v|0)); }

  /* ---------------- Line / PGN helpers ---------------- */
  function applyUci(st, uci){
    if (!uci) return null;
    const mv = findMove(st, uci.slice(0,2), uci.slice(2,4), uci[4]);
    return mv ? apply(st, mv) : null;
  }
  function lineResult(fen, ucis){
    let st = parseFen(fen);
    const sans = [];
    for (const u of ucis){
      const mv = findMove(st, u.slice(0,2), u.slice(2,4), u[4]);
      if (!mv) return { ok:false, fen: toFen(st), sans, bad: u, error:`Nước ${u} không hợp lệ ở ${toFen(st)}` };
      sans.push(san(st, mv));
      st = apply(st, mv);
    }
    return { ok:true, fen: toFen(st), sans, status: status(st) };
  }
  function uciOf(mv){ return sqName(mv.from) + sqName(mv.to) + (mv.promo||''); }

  return { START, parseFen, toFen, clone, sqName, sqIndex, rankOf, fileOf, attacked, inCheck, kingSq,
           legalMoves, movesFrom, findMove, apply, applyUci, san, uciOf, status, isMate, isOver,
           evaluate, search, bestMove, lineResult, colorOf, isW, VAL };
})();
if (typeof module !== 'undefined' && module.exports) module.exports = CE;
