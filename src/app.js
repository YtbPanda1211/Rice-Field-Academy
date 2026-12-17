/* ============================================================
   Rice Field English — Views: Explore, Review, Speak, Test, Stats, Settings + Boot
   ============================================================ */

/* ============================================================
   EXPLORE VIEW (Khám phá)
   ============================================================ */
let EXP_TAB = 'reading';
VIEWS.explore = function(root){
  const tabs = [
    ['reading','📖 Đọc hiểu'], ['listening','🎧 Nghe hiểu'], ['stories','📚 Truyện'], ['dictation','⌨️ Chính tả'],
    ['wordbooks','📕 Sổ từ vựng'], ['writing','✍️ Luyện viết'], ['phrases','💬 Mẫu câu'], ['grammar','🧩 Ngữ pháp']
  ];
  root.innerHTML = `
    <div class="page-title">🧭 Khám phá</div>
    <div class="page-sub">Kho nội dung phong phú theo phong cách BBC Learning English, VOA, Elllo & British Council – đủ cả 5 kỹ năng.</div>
    <div class="tab-row">${tabs.map(([id,l])=>`<button class="tab-btn ${EXP_TAB===id?'active':''}" onclick="EXP_TAB='${id}';go('explore',{force:true})">${l}</button>`).join('')}</div>
    <div id="expBody"></div>`;
  const body = $('#expBody');
  if (EXP_TAB === 'reading'){
    body.innerHTML = `<div class="lib-grid">${READINGS.map(r=>`
      <div class="card lib-card">
        <div class="lib-thumb" style="background:linear-gradient(135deg, ${r.color}, ${shade(r.color,-25)})"><span class="lt-lv">${r.level}</span>${r.icon}${state.readDone[r.id]?' <span style="position:absolute;bottom:6px;right:8px;font-size:1rem">✅</span>':''}</div>
        <div class="lib-body"><h3>${esc(r.title)}</h3><div class="lb-desc">${esc(r.intro)}</div>
        <div class="row between"><span class="muted" style="font-size:.78rem;font-weight:800">⏱ ${r.minutes} phút · ${r.questions.length} câu hỏi</span><button class="btn btn-blue btn-sm" onclick="openReader('${r.id}')">Đọc ngay →</button></div></div>
      </div>`).join('')}</div>
      <div class="ob-note" style="margin-top:16px">📌 Mỗi bài đọc gồm 3 bước: <b>đọc + tra từ</b> → <b>trả lời câu hỏi</b> → <b>luyện viết</b> theo chủ đề. Rèn trọn kỹ năng Đọc – Viết – Từ vựng!</div>`;
  }
  else if (EXP_TAB === 'listening'){
    body.innerHTML = `<div class="lib-grid">${LISTENINGS.map(l=>`
      <div class="card lib-card">
        <div class="lib-thumb" style="background:linear-gradient(135deg, ${l.color}, ${shade(l.color,-25)})"><span class="lt-lv">${l.level}</span>${l.icon}${state.listenDone[l.id]?' <span style="position:absolute;bottom:6px;right:8px;font-size:1rem">✅</span>':''}</div>
        <div class="lib-body"><h3>${esc(l.title)}</h3><div class="lb-desc">${esc(l.intro)}</div>
        <div class="row between"><span class="muted" style="font-size:.78rem;font-weight:800">⏱ ${l.minutes} phút · ${l.questions.length} câu</span><button class="btn btn-blue btn-sm" onclick="openListening('${l.id}')">Nghe ngay →</button></div></div>
      </div>`).join('')}</div>
      <div class="ob-note" style="margin-top:16px">🎧 Mỗi bài nghe gồm: <b>nghe hội thoại</b> (có tốc độ chậm + lời thoại) → <b>trả lời câu hỏi</b> → <b>shadowing</b> (nhắc lại từng câu để luyện phản xạ nói). Nếu giọng đọc bị lỗi, hãy cài giọng tiếng Anh trong hệ điều hành hoặc dùng Chrome/Edge.</div>`;
  }
  else if (EXP_TAB === 'stories'){
    body.innerHTML = `<div class="lib-grid">${STORIES.map(s=>`
      <div class="card lib-card">
        <div class="lib-thumb" style="background:linear-gradient(135deg, ${s.color}, ${shade(s.color,-25)})"><span class="lt-lv">${s.level}</span>${s.icon}${state.storiesDone[s.id]?' <span style="position:absolute;bottom:6px;right:8px;font-size:1rem">✅</span>':''}</div>
        <div class="lib-body"><h3>${esc(s.title)}</h3><div class="lb-desc">${esc(s.desc)}</div>
        <div class="row between"><span class="muted" style="font-size:.78rem;font-weight:800">⏱ ${s.minutes} phút · ${s.lines.length} câu</span><button class="btn btn-blue btn-sm" onclick="openStory('${s.id}')">Đọc truyện →</button></div></div>
      </div>`).join('')}</div>
      <div class="ob-note" style="margin-top:16px">📚 Chạm vào <b>từng câu</b> để nghe – kèm bản dịch từng câu, nghe cả truyện, rồi kiểm tra mức độ hiểu. Tuyệt nhất để luyện <b>Đọc + Nghe</b> song song!</div>`;
  }
  else if (EXP_TAB === 'dictation'){
    body.innerHTML = `<div class="card" style="margin-bottom:14px">
        <b>⌨️ Chép chính tả (Dictation)</b>
        <div class="muted" style="font-weight:700;font-size:.9rem;margin:6px 0 10px">Nghe câu tiếng Anh và gõ lại chính xác. Phương pháp "nặng đô" nhất để luyện tai nghe + chính tả + ngữ pháp cùng lúc (Elllo & VOA rất hay dùng). Có 10 câu từ A1 đến C1.</div>
        <button class="btn btn-primary" onclick="openDictation('d1')">Bắt đầu phiên chính tả →</button>
      </div>
      <div class="card"><b>Danh sách câu:</b><div style="margin-top:10px">${DICTATIONS.map((d,i)=>`<div class="word-row"><span class="wr-word">${d.icon} Câu ${i+1}</span><span class="pill pill-blue">${d.level}</span><span class="wr-mean">${esc(d.vi)}</span></div>`).join('')}</div></div>`;
  }
  else if (EXP_TAB === 'wordbooks'){
    body.innerHTML = `<div class="grid g2" style="margin-bottom:16px">
        <div class="card" style="background:linear-gradient(135deg, var(--purple-l), var(--bg))">
          <b>📕 Sổ tay của tôi</b>
          <div class="muted" style="font-weight:700;font-size:.88rem;margin:6px 0">Mọi từ bạn đã học đều được lưu vào đây và ôn tập theo phương pháp lặp lại ngắt quãng (SRS) – bí quyết của MochiVocab & Anki.</div>
          <div class="grid g3" style="margin:10px 0">
            <div class="stat-mini"><b>${Object.keys(state.srs).length}</b><span>Từ đã thu thập</span></div>
            <div class="stat-mini"><b>${dueCount()}</b><span>Đến hạn ôn</span></div>
            <div class="stat-mini"><b>${Object.values(state.srs).filter(x=>x.level>=3).length}</b><span>Đã nhớ tốt</span></div>
          </div>
          <div class="row"><button class="btn btn-primary btn-sm" onclick="startReviewSession('due')">🗂️ Ôn từ đến hạn</button>
          <button class="btn btn-blue btn-sm" onclick="startReviewSession('quick')">⚡ Ôn nhanh 12 từ</button></div>
        </div>
        <div class="card">
          <b>📚 Sổ từ theo chủ đề</b>
          <div class="muted" style="font-weight:700;font-size:.88rem;margin:6px 0">Mỗi Unit là một "quyển sổ từ vựng" – như những bộ thẻ từ của MochiVocab.</div>
          <div class="row">${VOCAB_UNITS.slice(0,6).map(u=>`<button class="btn btn-soft btn-sm" onclick="openWordBook('${u.id}')">${u.icon} ${esc(u.title)}</button>`).join('')}<span class="muted" style="font-weight:800;font-size:.8rem">+${Math.max(0,VOCAB_UNITS.length-6)} chủ đề khác</span></div>
        </div>
      </div>
      <div class="grid g3">${VOCAB_UNITS.map(u=>{
        const total = u.words.length; const have = u.words.filter(w=>state.srs[srsKey(u.id,w.w)]).length;
        const learned = u.words.filter(w=>state.srs[srsKey(u.id,w.w)] && state.srs[srsKey(u.id,w.w)].level>=3).length;
        return `<div class="book-card card" onclick="openWordBook('${u.id}')">
          <div class="book-cover" style="background:linear-gradient(135deg, ${u.color}, ${shade(u.color,-25)})"><span class="pill" style="position:absolute;top:10px;left:10px;background:rgba(0,0,0,.3);color:#fff">${u.level}</span>${u.icon}</div>
          <div class="bc-body"><h3>${esc(u.title)}</h3><div class="muted" style="font-size:.8rem;font-weight:700;margin-bottom:8px">${total} từ · thu thập ${have}/${total} · nhớ tốt ${learned}</div>
          <div class="progress thin"><i style="width:${Math.round(learned/total*100)}%"></i></div></div>
        </div>`;
      }).join('')}</div>`;
  }
  else if (EXP_TAB === 'writing'){
    body.innerHTML = `<div class="ob-note" style="margin-bottom:14px">✍️ Chọn chủ đề, viết bài trong khung, so sánh với <b>bài mẫu</b> (có cả bài mẫu IELTS). Mỗi bài viết được lưu vào hồ sơ của bạn.</div>
      <div class="grid g2">${WRITING_TOPICS.map((t,i)=>`
        <div class="card test-card" onclick="openWritingCoach(${i})">
          <div class="test-head"><span class="th-ico">${t.icon}</span><div><b>${esc(t.title)}</b><div class="muted" style="font-weight:700;font-size:.82rem"><span class="pill pill-blue">${t.level}</span></div></div></div>
          <div class="muted" style="font-weight:700;font-size:.88rem">${esc(t.prompt.slice(0,110))}…</div>
        </div>`).join('')}</div>`;
  }
  else if (EXP_TAB === 'phrases'){
    body.innerHTML = `<div class="ob-note" style="margin-bottom:14px">💬 Mẫu câu giao tiếp thực chiến (phong cách Parroto) – chạm 🔊 để nghe, bắt chước ngữ điệu và dùng ngay khi nói!</div>
      ${PHRASES.map((c,ci)=>`<details class="acc" ${ci===0?'open':''}><summary>${c.icon} ${esc(c.cat)} <span class="pill pill-green" style="margin-left:6px">${c.items.length} câu</span></summary>
        <div class="acc-body">${c.items.map(it=>`<div class="word-row"><span class="wr-word" style="min-width:unset;flex:1.4">${esc(it.en)}</span><span class="wr-mean">${esc(it.vi)}</span><button class="icon-btn" style="width:34px;height:34px" onclick="speak(${escapeHtml(JSON.stringify(it.en))})">🔊</button></div>`).join('')}</div></details>`).join('')}`;
  }
  else if (EXP_TAB === 'grammar'){
    body.innerHTML = `<div class="ob-note" style="margin-bottom:14px">🧩 Tra cứu ngữ pháp nhanh – công thức, cách dùng, ví dụ đúng/sai theo 5 cấp độ. (Kiểu British Council Grammar Reference)</div>
      ${GRAMMAR_REF.map((c,ci)=>`<details class="acc" ${ci===0?'open':''}><summary>📘 ${esc(c.cat)}</summary><div class="acc-body">
        ${c.items.map(it=>`<div style="padding:10px 0;border-bottom:1px solid var(--line)">
          <div class="row"><b style="font-size:1.02rem">${esc(it.name)}</b><span class="pill pill-blue">${it.level}</span></div>
          <div style="font-weight:700;color:var(--ink-2);font-size:.9rem;margin:4px 0">🎯 ${esc(it.use)}</div>
          <div class="grammar-ex">📐 ${esc(it.form)}</div>
          <div class="grammar-ex good">✏️ ${it.ex.split('|').map(x=>esc(x.trim())).join(' &nbsp;•&nbsp; ')}</div>
        </div>`).join('')}
      </div></details>`).join('')}`;
  }
};

/* ---------- Word book detail ---------- */
function openWordBook(unitId){
  const u = VOCAB_UNITS.find(x=>x.id===unitId); if (!u) return;
  const ls = $('#lesson'); ls.classList.add('show'); document.body.style.overflow='hidden';
  const rows = u.words.map(w=>{
    const k = srsKey(u.id, w.w); const s = state.srs[k];
    const st = !s ? '<span class="wr-badge fresh-b">Chưa học</span>' : (s.level>=3 ? '<span class="wr-badge learned-b">Đã nhớ</span>' : '<span class="wr-badge hot-b">Đang học</span>');
    return `<div class="word-row"><button class="icon-btn" style="width:36px;height:36px" onclick="speak(${escapeHtml(JSON.stringify(w.w))})">🔊</button><span class="wr-word">${esc(w.w)} <span class="word-ipa" style="font-size:.78rem">${esc(w.ipa||'')}</span></span><span class="wr-mean">${esc(w.vi)}<br><i style="font-weight:600;font-size:.8rem">${esc(w.en)}</i></span>${st}</div>`;
  }).join('');
  const allKnown = u.words.every(w=>state.srs[srsKey(u.id,w.w)]);
  ls.innerHTML = `
    <div class="ls-top" style="max-width:900px"><button class="ls-close" onclick="closeWordBook()">✕</button><div style="flex:1"></div><span class="pill pill-blue">${u.level}</span></div>
    <div class="ls-body" style="max-width:900px">
      <div class="ls-prompt" style="font-size:1.4rem">${u.icon} ${esc(u.title)}</div>
      <div class="muted" style="font-weight:700;margin-bottom:14px">${esc(u.desc)} · ${u.words.length} từ vựng</div>
      <div class="card" style="padding:8px 14px">${rows}</div>
      <div class="row" style="margin-top:16px">
        ${!allKnown ? `<button class="btn btn-primary" onclick="closeWordBook();startNodeByKey('${u.id}:v1')">📖 Học từ mới (bài 1)</button>` : ''}
        <button class="btn btn-blue" onclick="closeWordBook();startNodeByKey('${u.id}:v2')">📚 Học từ mới (bài 2)</button>
        <button class="btn btn-soft" onclick="closeWordBook();startSpeedQuiz('${u.id}')">⚡ Tốc độ</button>
        <button class="btn btn-soft" onclick="closeWordBook();_startNode('${u.id}:g', false)">🧩 Ngữ pháp unit</button>
      </div>
    </div>`;
}
function closeWordBook(){ document.body.style.overflow=''; $('#lesson').classList.remove('show'); $('#lesson').innerHTML=''; if (currentView==='explore') go('explore',{force:true}); }

/* ---------- Writing coach ---------- */
function openWritingCoach(i){
  const t = WRITING_TOPICS[i]; if (!t) return;
  const ls = $('#lesson'); ls.classList.add('show'); document.body.style.overflow='hidden';
  ls.innerHTML = `
    <div class="ls-top" style="max-width:900px"><button class="ls-close" onclick="closeWritingCoach()">✕</button><div style="flex:1"></div><span class="pill pill-blue">${t.level}</span></div>
    <div class="ls-body" style="max-width:900px">
      <div class="ls-qhead"><span class="pill pill-orange">✍️ Luyện viết</span><b>${esc(t.title)}</b></div>
      <div class="ls-context">${esc(t.prompt)}</div>
      <textarea class="chat-input" id="wcText" style="width:100%;min-height:170px;font-size:1.02rem;line-height:1.65" placeholder="Viết bài của bạn bằng tiếng Anh tại đây…" oninput="wcCount()"></textarea>
      <div class="row between" style="margin-top:8px">
        <span class="muted" style="font-weight:800;font-size:.85rem" id="wcCount">0 từ</span>
        <div class="row">
          <button class="btn btn-soft btn-sm" onclick="wcShowModel(${i})">👁️ Xem bài mẫu</button>
          <button class="btn btn-primary btn-sm" onclick="wcSave(${i})">💾 Lưu bài viết (+15 XP)</button>
        </div>
      </div>
      <div id="wcModel"></div>
    </div>`;
}
function wcCount(){ const ta=$('#wcText'); const c=$('#wcCount'); if (!ta||!c) return; const n = ta.value.trim()? ta.value.trim().split(/\s+/).length:0; c.textContent = n+' từ'; }
function wcShowModel(i){ const t = WRITING_TOPICS[i]; const box=$('#wcModel'); if (!box) return; box.innerHTML = `<div class="recall-box" style="white-space:pre-line;font-weight:700;margin-top:12px">📝 <b>Bài mẫu tham khảo:</b>\n${esc(t.model)}\n\n<button class="btn btn-blue btn-sm" style="margin-top:8px" onclick="speak(${escapeHtml(JSON.stringify(t.model))})">🔊 Nghe bài mẫu</button></div>`; }
function wcSave(i){
  const ta=$('#wcText'); const txt = ta? ta.value.trim():'';
  if (txt.split(/\s+/).filter(Boolean).length < 5){ toast('Hãy viết ít nhất 5 từ nhé!'); return; }
  state.writingLog.push({text:txt, ts:Date.now(), prompt:WRITING_TOPICS[i].title});
  addXp(15,'writing'); save(); checkAchievements();
  toast('💾 Đã lưu bài viết! +15 XP');
}
function closeWritingCoach(){ document.body.style.overflow=''; $('#lesson').classList.remove('show'); $('#lesson').innerHTML=''; if (currentView==='explore') go('explore',{force:true}); }

/* ============================================================
   REVIEW VIEW (Ôn tập)
   ============================================================ */
VIEWS.review = function(root){
  ensureToday();
  const keys = Object.keys(state.srs);
  const now = Date.now();
  const due = keys.filter(k=>state.srs[k].due<=now).length;
  const learning = keys.filter(k=>state.srs[k].level<3 && state.srs[k].due>now).length;
  const learned = keys.filter(k=>state.srs[k].level>=3).length;
  const upcoming = keys.map(k=>({k, ...state.srs[k]})).filter(x=>x.due>now).sort((a,b)=>a.due-b.due).slice(0,8);
  root.innerHTML = `
    <div class="page-title">🗂️ Ôn tập thông minh (SRS)</div>
    <div class="page-sub">Phương pháp lặp lại ngắt quãng: từ nào sắp quên sẽ được hỏi đúng lúc – nhớ lâu gấp 3 lần!</div>
    <div class="grid g4" style="margin-bottom:16px">
      <div class="stat-tile" style="border-color:var(--orange)"><div class="st-val" style="color:var(--orange)">${due}</div><div class="st-lbl">Đến hạn ôn</div></div>
      <div class="stat-tile"><div class="st-val">${learning}</div><div class="st-lbl">Đang học</div></div>
      <div class="stat-tile" style="border-color:var(--green)"><div class="st-val" style="color:var(--green)">${learned}</div><div class="st-lbl">Đã nhớ tốt</div></div>
      <div class="stat-tile"><div class="st-val">${keys.length}</div><div class="st-lbl">Tổng số từ</div></div>
    </div>
    <div class="card" style="background:linear-gradient(135deg, var(--orange-l), var(--bg));margin-bottom:14px">
      <b>🃏 Phiên ôn hôm nay</b>
      <div class="muted" style="font-weight:700;font-size:.9rem;margin:6px 0 12px">${due>0?`Có <b>${due} từ</b> đến hạn ôn. Mỗi thẻ: lật xem nghĩa → tự chấm mức độ nhớ (Lại / Khó / Được / Dễ) → hệ thống tính ngày ôn kế tiếp.`:'Không có từ nào đến hạn – tuyệt vời! Bạn có thể ôn nhanh để củng cố.'}</div>
      <div class="row">
        <button class="btn btn-primary btn-lg" onclick="startReviewSession('due')" ${due===0?'disabled':''}>▶ Ôn ${due} từ đến hạn</button>
        <button class="btn btn-blue" onclick="startReviewSession('quick')" ${keys.length===0?'disabled':''}>⚡ Ôn nhanh 12 từ</button>
        <button class="btn btn-soft" onclick="go('learn')">📖 Học thêm từ mới</button>
      </div>
    </div>
    <div class="grid g2">
      <div class="card"><b>⏳ Sắp đến hạn ôn</b>
        ${upcoming.length?`<div style="margin-top:8px">${upcoming.map(x=>{
          const mins = Math.max(1, Math.round((x.due-now)/60000));
          const when = mins<60? mins+' phút': (mins<1440? Math.round(mins/60)+' giờ' : Math.round(mins/1440)+' ngày');
          return `<div class="word-row"><span class="wr-word">${esc(x.w)}</span><span class="wr-mean">${esc(x.vi)}</span><span class="pill pill-blue">${when}</span></div>`;
        }).join('')}</div>`:'<div class="empty">Chưa có từ nào. Học bài đầu tiên để thu thập từ nhé!</div>'}
      </div>
      <div class="card"><b>🧠 Bảng cấp độ ghi nhớ</b>
        <div class="muted" style="font-weight:700;font-size:.88rem;margin:8px 0">Mỗi lần ôn đúng, cấp độ ghi nhớ tăng và khoảng cách ôn giãn ra: 1 ngày → 3 ngày → ~1 tuần → ~2 tuần → 1 tháng…</div>
        ${[0,1,2,3].map(lv=>{
          const n = keys.filter(k=> (lv<3? (lv===0? state.srs[k].level===0 : lv===2? state.srs[k].level===2 : state.srs[k].level===1) : state.srs[k].level>=3)).length;
          const names = ['Cấp 0 · Mới / quên (ôn sau 5 phút)','Cấp 1–2 · Đang hình thành (1–3 ngày)','Cấp 3–4 · Gần nhớ (3–7 ngày)','Cấp 5+ · Đã nhớ tốt (2 tuần – 1 tháng+)'];
          return `<div class="skill-row"><span class="sr-name" style="width:auto;flex:1">${names[lv]}</span><b>${n} từ</b></div>`;
        }).join('')}
      </div>
    </div>`;
};

/* ============================================================
   SPEAK VIEW (Phòng luyện nói)
   ============================================================ */
let SPEAK_TAB = 'roleplay';
VIEWS.speak = function(root){
  root.innerHTML = `
    <div class="page-title">🎤 Phòng luyện nói</div>
    <div class="page-sub">Luyện nói thật sự: hội thoại theo tình huống (có micro chấm điểm), kho mẫu câu và phòng đọc to.</div>
    <div class="tab-row">
      <button class="tab-btn ${SPEAK_TAB==='roleplay'?'active':''}" onclick="SPEAK_TAB='roleplay';go('speak',{force:true})">💬 Hội thoại tình huống</button>
      <button class="tab-btn ${SPEAK_TAB==='lab'?'active':''}" onclick="SPEAK_TAB='lab';go('speak',{force:true})">🎙️ Luyện đọc & phát âm</button>
      <button class="tab-btn ${SPEAK_TAB==='tips'?'active':''}" onclick="SPEAK_TAB='tips';go('speak',{force:true})">💡 Mẹo nói lưu loát</button>
    </div>
    <div id="spkBody"></div>`;
  const body = $('#spkBody');
  if (SPEAK_TAB === 'roleplay'){
    body.innerHTML = `<div class="grid g2">${SPEAK_SCENARIOS.map(s=>`
      <div class="card scenario-card" onclick="startScenario('${s.id}')">
        <div class="test-head"><span class="th-ico">${s.icon}</span><div><b>${esc(s.title)}</b><div class="muted" style="font-weight:700;font-size:.82rem"><span class="pill pill-blue">${s.level}</span> · ${s.turns.length} lượt hội thoại</div></div>${state.scenariosDone[s.id]?'<span style="margin-left:auto;font-size:1.3rem">✅</span>':''}</div>
        <div class="muted" style="font-weight:700;font-size:.9rem">${esc(s.desc)}</div>
        <button class="btn btn-blue btn-sm" style="margin-top:12px">🎤 Vào hội thoại →</button>
      </div>`).join('')}</div>
      <div class="ob-note" style="margin-top:16px">💡 Cách hoạt động: "nhân vật ảo" nói câu hỏi bằng tiếng Anh (có phát âm) → bạn <b>gõ hoặc bấm micro nói câu trả lời</b> → hệ thống so sánh với câu mẫu và gợi ý cách diễn đạt tốt hơn. ${sttSupported()?'✅ Trình duyệt của bạn hỗ trợ micro!':'⚠️ Trình duyệt của bạn chưa hỗ trợ micro – bạn vẫn có thể gõ câu trả lời.'}</div>`;
  }
  else if (SPEAK_TAB === 'lab'){
    const pool = [];
    PHRASES.forEach(c=>c.items.forEach(it=>pool.push({en:it.en, vi:it.vi, cat:c.cat})));
    LISTENINGS.forEach(l=>l.shadow.forEach(s=>pool.push({en:s, vi:'', cat:'Shadowing '+l.level})));
    STORIES.forEach(s=>{ s.lines.slice(0,2).forEach(L=>pool.push({en:L.t, vi:L.vi, cat:'Truyện '+s.level})); });
    body.innerHTML = `<div class="ob-note" style="margin-bottom:14px">🎙️ Chọn một câu → nghe mẫu → bấm micro đọc to → hệ thống chấm % khớp (phải đạt ≥75% mới tính điểm). Hoạt động tốt nhất trên Chrome/Edge với micro.</div>
      <div class="grid g2">${pool.map((p,i)=>`<div class="card" style="padding:14px">
        <div class="row between"><span class="pill pill-purple">${esc(p.cat)}</span></div>
        <div style="font-weight:900;font-size:1.08rem;margin:8px 0 2px">“${esc(p.en)}”</div>
        ${p.vi?`<div class="muted" style="font-weight:700;font-size:.85rem">${esc(p.vi)}</div>`:''}
        <div class="row" style="margin-top:10px">
          <button class="btn btn-blue btn-sm" onclick="speak(${escapeHtml(JSON.stringify(p.en))})">🔊 Nghe mẫu</button>
          <button class="btn btn-primary btn-sm" onclick="startLab({say:${escapeHtml(JSON.stringify(p.en))},vi:${escapeHtml(JSON.stringify(p.vi||''))}})">🎤 Đọc to</button>
        </div></div>`).join('')}</div>`;
  }
  else {
    body.innerHTML = `<div class="grid g2">
      ${[
        ['🗣️ Nói to, đừng ngại sai','Sai là một phần của học. Hãy nói to lên – cơ miệng cần được luyện tập như cơ bắp. Mỗi ngày 5 phút nói to còn hơn 1 giờ chỉ đọc thầm.'],
        ['🎧 Nghe rồi nhắc lại (Shadowing)','Nghe một câu → nhại lại ngay với đúng ngữ điệu, trọng âm. Kỹ thuật này được dùng trong bài Nghe hiểu và Truyện.'],
        ['🧱 Học theo cụm từ (Chunks)','Đừng học từ đơn lẻ. Học cả cụm: "make a decision", "take a look", "I was wondering if…". Nói tự nhiên hơn hẳn.'],
        ['🎤 Ghi âm chính mình','Dùng nút micro trong Phòng nói để hệ thống so sánh câu bạn nói với câu mẫu. Nghe lại để sửa âm cuối, âm gió.'],
        ['🔁 Lặp lại ngắt quãng','Ôn từ vựng trong mục Ôn tập mỗi ngày. Vốn từ chắc = nói trôi chảy.'],
        ['🤖 Nghĩ bằng tiếng Anh','Tập độc thoại nội tâm: "I am going to cook dinner now." Đừng dịch từ tiếng Việt từng chữ.'],
        ['💬 Hội thoại tình huống','Luyện trong tab Hội thoại: gọi món, phỏng vấn, đàm phán… Mỗi tình huống lặp lại 2–3 lần đến khi không cần nhìn gợi ý.']
      ].map(([t,d])=>`<div class="card"><b style="font-size:1.05rem">${t}</b><div class="muted" style="font-weight:700;font-size:.92rem;margin-top:6px">${d}</div></div>`).join('')}
    </div>`;
  }
};
function startLab(item){
  RL.start({ nodeKey:null, unitTitle:'Luyện phát âm', xpPer:8, skill:'speaking', requeue:false,
    questions:[{type:'speak', say:item.say, vi:item.vi}],
    onFinish:()=>{ RL.quitLesson(true); } });
}

/* ---------- Roleplay chat ---------- */
const CHAT = { sc:null, step:0, log:[] };
function startScenario(id){
  const sc = SPEAK_SCENARIOS.find(s=>s.id===id); if (!sc) return;
  CHAT.sc = sc; CHAT.step = 0; CHAT.log = [];
  const ls = $('#lesson'); ls.classList.add('show'); document.body.style.overflow='hidden';
  ls.innerHTML = `
    <div class="ls-top" style="max-width:860px"><button class="ls-close" onclick="closeScenario()">✕</button><div class="progress"><i id="chProg" style="width:0%"></i></div><span class="pill pill-blue">${sc.level}</span></div>
    <div class="ls-body" style="max-width:860px;display:flex;flex-direction:column">
      <div class="ls-prompt" style="font-size:1.25rem">${sc.icon} ${esc(sc.title)} <span class="muted" style="font-size:.85rem;font-weight:700">· ${esc(sc.desc)}</span></div>
      <div class="chat-log" id="chLog"></div>
      <div class="chips-suggest" id="chChips"></div>
      <div class="chat-input-row">
        <textarea class="chat-input" id="chInput" rows="1" placeholder="Gõ câu trả lời bằng tiếng Anh…" onkeydown="if(event.key==='Enter'&&!event.shiftKey){event.preventDefault();chatSend();}"></textarea>
        <button class="icon-btn" style="width:48px;height:48px;font-size:1.25rem" title="Nói bằng micro" onclick="chatMic()">🎤</button>
        <button class="btn btn-primary" onclick="chatSend()">GỬI</button>
      </div>
    </div>`;
  chatBotSay(sc.opener.t, sc.opener.vi, true);
  chatRefreshChips();
}
function closeScenario(){ stopSpeak(); document.body.style.overflow=''; $('#lesson').classList.remove('show'); $('#lesson').innerHTML=''; if (currentView==='speak') go('speak',{force:true}); }
function chatBubble(who, html){
  const log = $('#chLog'); if (!log) return;
  const d = document.createElement('div'); d.className = 'chat-bubble ' + who; d.innerHTML = html;
  log.appendChild(d); log.scrollTop = log.scrollHeight;
}
function chatBotSay(t, vi, autoSpeak){
  CHAT.log.push({who:'bot', t});
  chatBubble('bot', `${esc(t)}${vi?`<span class="cb-hint">🇻🇳 ${esc(vi)}</span>`:''}
    <span class="cb-actions"><button onclick="speak(${escapeHtml(JSON.stringify(t))})">🔊 Nghe</button>${vi?`<button onclick="speak(${escapeHtml(JSON.stringify(vi))})" disabled style="display:none"></button>`:''}</span>`);
  if (autoSpeak !== false) speak(t);
  updateChatProg();
}
function updateChatProg(){
  const sc = CHAT.sc; if (!sc) return;
  const p = $('#chProg'); if (p) p.style.width = Math.round(Math.min(1, CHAT.step/(sc.turns.length+1))*100) + '%';
}
function chatRefreshChips(){
  const sc = CHAT.sc; const box = $('#chChips'); if (!sc || !box) return;
  const turn = sc.turns[CHAT.step];
  if (!turn) return;
  box.innerHTML = `<button class="suggest-chip" onclick="chatHint()">💡 Xem gợi ý câu trả lời</button>
    <button class="suggest-chip" onclick="speak(${escapeHtml(JSON.stringify(turn.a))})">🔊 Nghe câu mẫu</button>`;
}
function chatHint(){
  const turn = CHAT.sc.turns[CHAT.step]; if (!turn) return;
  const inp = $('#chInput'); if (inp){ inp.value = turn.a; inp.focus(); }
  toast('💡 Đã điền câu gợi ý – bạn có thể sửa lại theo ý mình!');
}
function chatMic(){
  if (!sttSupported()){ toast('Trình duyệt không hỗ trợ micro – hãy gõ câu trả lời nhé!'); return; }
  toast('🎙️ Đang nghe… hãy nói câu trả lời của bạn');
  startSTT((alts)=>{
    const inp = $('#chInput'); if (inp){ inp.value = alts[0] || ''; }
    chatSend();
  }, ()=>{}, (err)=>{ toast('Không ghi âm được ('+err+'). Kiểm tra quyền micro nhé.'); });
}
function chatSend(){
  const inp = $('#chInput'); const text = inp ? inp.value.trim() : '';
  if (!text) return;
  inp.value = '';
  CHAT.log.push({who:'me', t:text});
  chatBubble('me', esc(text));
  const sc = CHAT.sc;
  const turn = sc.turns[CHAT.step];
  if (turn){
    const sim = similarity(turn.a, text);
    if (sim >= 0.55){ sfxGood(); toast('🌟 Tuyệt vời! Câu trả lời rất tự nhiên!'); }
    else {
      chatBubble('bot', `💡 <b>Gợi ý cách nói tự nhiên hơn:</b> “${esc(turn.a)}” <span class="cb-hint">Bạn có thể luyện lại câu này nhé.</span>`);
    }
    addXp(6, 'speaking');
    CHAT.step++;
    updateChatProg();
    const nextTurn = sc.turns[CHAT.step];
    setTimeout(()=>{
      if (nextTurn){ chatBotSay(pick(nextTurn.q.map(q=> q.endsWith('?')? q : (q.charAt(0).toUpperCase()+q.slice(1)+'?') )).replace(/^(\w)/, c=>c.toUpperCase()), '', true); }
      else {
        chatBotSay(sc.closer.t, sc.closer.vi, true);
        scenarioComplete();
      }
      chatRefreshChips();
    }, 900);
  }
  save();
}
function scenarioComplete(){
  const sc = CHAT.sc;
  const first = !state.scenariosDone[sc.id];
  if (first){ state.scenariosDone[sc.id] = Date.now(); addXp(25, 'speaking'); }
  markActive(); save(); checkAchievements();
  sfxWin(); confetti(26);
  const box = $('#chChips'); if (box) box.innerHTML = `<button class="btn btn-primary btn-sm" onclick="closeScenario()">🎉 Hoàn thành hội thoại (${first?'+25 XP':'ôn lại'})</button>
    <button class="btn btn-soft btn-sm" onclick="closeScenario();startScenario('${sc.id}')">🔁 Luyện lại lần nữa</button>`;
}

/* ============================================================
   TEST VIEW (Thi thử TOEIC / IELTS)
   ============================================================ */
VIEWS.test = function(root){
  root.innerHTML = `
    <div class="page-title">🏆 Thi thử TOEIC & IELTS</div>
    <div class="page-sub">Làm quen áp lực phòng thi: Nghe – Đọc – Viết – Nói, có chấm điểm và ước lượng điểm số.</div>
    <div class="grid g2">
      ${TESTS.map(t=>{
        const done = state.testsDone[t.id];
        return `<div class="card test-card" onclick="openTest('${t.id}')">
          <div class="test-head"><span class="th-ico">${t.icon}</span><div><b>${esc(t.title)}</b>
            <div class="muted" style="font-weight:700;font-size:.82rem"><span class="pill ${t.exam==='TOEIC'?'pill-blue':'pill-red'}">${t.exam}</span> · ⏱ ~${t.minutes} phút</div></div>
            ${done?`<span style="margin-left:auto;text-align:right"><span class="pill pill-green">✅ ${done.scoreLabel}</span></span>`:''}</div>
          <div class="muted" style="font-weight:700;font-size:.9rem;margin:6px 0 12px">${esc(t.desc)}</div>
          <button class="btn ${t.exam==='TOEIC'?'btn-blue':'btn-primary'} btn-sm">${done?'Làm lại →':'Vào thi →'}</button>
        </div>`;
      }).join('')}
    </div>
    <div class="grid g2" style="margin-top:16px">
      <div class="card"><b>📌 Cấu trúc đề TOEIC (thật)</b><div class="muted" style="font-weight:700;font-size:.88rem;margin-top:6px">Listening 100 câu (45 phút) + Reading 100 câu (75 phút) → điểm 10–990. Bài thi thử của chúng tôi mô phỏng dạng câu hỏi đặc trưng: Question-Response, hoàn thành câu, đọc hiểu thông báo/email.</div></div>
      <div class="card"><b>📌 Cấu trúc đề IELTS (thật)</b><div class="muted" style="font-weight:700;font-size:.88rem;margin-top:6px">Listening 40 câu (30 phút) · Reading 40 câu (60 phút) · Writing 2 tasks (60 phút) · Speaking 3 parts (11–14 phút). Điểm band 0–9. Bài thi thử mô phỏng: True/False/Not Given, gap fill, Task 1/2, cue card.</div></div>
    </div>
    ${state.totals.tests>0?`<div class="card" style="margin-top:14px"><b>📈 Lịch sử thi thử</b><div style="margin-top:8px">${Object.entries(state.testsDone).map(([id,v])=>{ const t = TESTS.find(x=>x.id===id); return `<div class="word-row"><span class="wr-word">${t?esc(t.title):id}</span><span class="wr-mean">${new Date(v.ts).toLocaleDateString('vi-VN')}</span><span class="pill pill-green">${v.scoreLabel}</span></div>`; }).join('')}</div></div>`:''}`;
};

const EXAM = { t:null, items:[], idx:0, ans:{}, checked:{}, cur:null, startTs:0 };
function openTest(id){
  const t = TESTS.find(x=>x.id===id); if (!t) return;
  EXAM.t = t; EXAM.items = []; EXAM.idx = 0; EXAM.ans = {}; EXAM.checked = {}; EXAM.startTs = Date.now();
  // flatten sections into exam items
  t.sections.forEach((sec, si)=>{
    if (sec.kind === 'passage'){
      EXAM.items.push({kind:'front', title:sec.title, paras:sec.paras});
      sec.questions.forEach((q,qi)=> EXAM.items.push({kind:'mcq', sec:sec.title, q:q.q, opts:q.opts, a:q.a, ex:q.ex, pts:1}));
    } else if (sec.kind === 'tfng'){
      EXAM.items.push({kind:'tfng', title:sec.title, paras:sec.paras, statements:sec.statements, pts:sec.statements.length});
    } else if (sec.kind === 'fill-passage'){
      EXAM.items.push({kind:'fill-passage', title:sec.title, paras:sec.paras, gaps:sec.gaps, pts:sec.gaps.length});
    } else if (sec.kind === 'audio-fill'){
      EXAM.items.push({kind:'audio-fill', title:sec.title, audio:sec.audio, gaps:sec.gaps, pts:sec.gaps.length});
    } else if (sec.kind === 'audio-mcq'){
      EXAM.items.push({kind:'audio-mcq', title:sec.title, audio:sec.audio, q:sec.q, opts:sec.opts, a:sec.a, ex:sec.ex, pts:1});
    } else if (sec.kind === 'mcq'){
      EXAM.items.push({kind:'mcq', title:sec.title, q:sec.q, opts:sec.opts, a:sec.a, ex:sec.ex, pts:1});
    } else if (sec.kind === 'writing'){
      EXAM.items.push({kind:'writing', title:sec.title, prompt:sec.prompt, model:sec.model, minWords:sec.minWords||80, pts:1});
    } else if (sec.kind === 'speaking'){
      EXAM.items.push({kind:'speaking', title:sec.title, prompt:sec.prompt, model:sec.model, pts:1});
    }
  });
  const ls = $('#lesson'); ls.classList.add('show'); document.body.style.overflow='hidden';
  examRender();
}
function closeTest(){ stopSpeak(); document.body.style.overflow=''; $('#lesson').classList.remove('show'); $('#lesson').innerHTML=''; go('test',{force:true}); }
function examRender(){
  const it = EXAM.items[EXAM.idx];
  if (!it){ examFinish(); return; }
  const ls = $('#lesson');
  const pct = Math.round(EXAM.idx/EXAM.items.length*100);
  let bodyHtml = '', mainLabel = 'KIỂM TRA', mainDisabled = true;
  if (it.kind === 'front'){
    mainLabel = 'BẮT ĐẦU PHẦN NÀY →'; mainDisabled = false;
    bodyHtml = `<div class="ls-qhead"><span class="pill pill-blue">📄 Đoạn văn</span><b>${esc(it.title)}</b></div>
      <div class="reading-passage" style="max-height:48vh;overflow-y:auto">${it.paras.map(p=>`<p>${esc(p)}</p>`).join('')}</div>`;
  }
  else if (it.kind === 'mcq'){
    const ans = EXAM.ans[EXAM.idx]; const checked = EXAM.checked[EXAM.idx];
    mainLabel = checked ? 'CÂU TIẾP THEO →' : 'KIỂM TRA'; mainDisabled = ans == null;
    bodyHtml = `${it.title?`<div class="ls-qhead"><span class="pill pill-blue">📝 ${esc(it.title)}</span></div>`:''}
      <div class="ls-prompt" style="font-size:1.25rem">${esc(it.q)}</div>
      <div class="option-list">${it.opts.map((o,i)=>{ let cls=''; if (checked){ if (i===it.a) cls='correct'; else if (i===ans) cls='wrong'; } else if (i===ans) cls='sel';
        return `<button class="option ${cls}" ${checked?'disabled':''} onclick="examPick(${i})"><span class="opt-key">${String.fromCharCode(65+i)}</span><span>${esc(o)}</span></button>`; }).join('')}</div>
      ${checked?`<div class="fb ${ans===it.a?'good':'bad'}" style="border-radius:16px;border:2px solid;margin-top:14px"><div class="fb-inner" style="padding:0"><div class="fb-ico">${ans===it.a?'🎉':'❌'}</div><div class="fb-t"><b>${ans===it.a?'Chính xác!':'Chưa đúng'}</b><div class="fb-sol">${esc(it.ex||'')}</div></div></div></div>`:''}`;
  }
  else if (it.kind === 'audio-mcq'){
    const ans = EXAM.ans[EXAM.idx]; const checked = EXAM.checked[EXAM.idx];
    mainLabel = checked ? 'CÂU TIẾP THEO →' : 'KIỂM TRA'; mainDisabled = ans == null;
    bodyHtml = `<div class="ls-qhead"><span class="pill pill-blue">🎧 ${esc(it.title||'Nghe hiểu')}</span></div>
      <div class="row" style="margin-bottom:10px"><button class="speak-btn big" onclick="speak(${escapeHtml(JSON.stringify(it.audio))})">🔊</button>
      <button class="speak-btn slow" onclick="speak(${escapeHtml(JSON.stringify(it.audio))}, {rate:0.65})">🐢 Nghe chậm</button></div>
      <div class="ls-prompt" style="font-size:1.2rem">${esc(it.q||'Chọn đáp án đúng')}</div>
      <div class="option-list">${it.opts.map((o,i)=>{ let cls=''; if (checked){ if (i===it.a) cls='correct'; else if (i===ans) cls='wrong'; } else if (i===ans) cls='sel';
        return `<button class="option ${cls}" ${checked?'disabled':''} onclick="examPick(${i})"><span class="opt-key">${String.fromCharCode(65+i)}</span><span>${esc(o)}</span></button>`; }).join('')}</div>
      ${checked?`<div class="fb ${ans===it.a?'good':'bad'}" style="border-radius:16px;border:2px solid;margin-top:14px"><div class="fb-inner" style="padding:0"><div class="fb-ico">${ans===it.a?'🎉':'❌'}</div><div class="fb-t"><b>${ans===it.a?'Chính xác!':'Chưa đúng'}</b><div class="fb-sol">${esc(it.ex||'')}</div></div></div></div>`:''}`;
  }
  else if (it.kind === 'tfng'){
    const checked = EXAM.checked[EXAM.idx];
    const ansArr = EXAM.ans[EXAM.idx] || {};
    mainLabel = checked ? 'PHẦN TIẾP THEO →' : 'KIỂM TRA'; mainDisabled = checked ? false : Object.keys(ansArr).length < it.statements.length;
    bodyHtml = `<div class="ls-qhead"><span class="pill pill-red">🔎 True / False / Not Given</span><b>${esc(it.title)}</b></div>
      <div class="reading-passage" style="max-height:30vh;overflow-y:auto;margin-bottom:12px">${it.paras.map(p=>`<p>${esc(p)}</p>`).join('')}</div>
      ${it.statements.map((s,si)=>{
        const a = ansArr[si];
        return `<div class="card" style="margin-bottom:8px;padding:12px 14px">
          <div style="font-weight:800;font-size:.95rem;margin-bottom:8px">${si+1}. ${esc(s.s)}</div>
          <div class="row" style="gap:8px">
            ${['T','F','NG'].map(v=>`<button class="btn btn-sm ${a===v?'btn-blue':'btn-soft'}" ${checked?'disabled':''} onclick="examTF(${si},'${v}')">${v==='T'?'True':(v==='F'?'False':'Not Given')}</button>`).join('')}
            ${checked?`<span class="pill ${a===s.a?'pill-green':'pill-red'}">${a===s.a?'✓ Đúng':'✗ Sai – đáp án: '+(s.a==='T'?'True':s.a==='F'?'False':'Not Given')}</span>`:''}
          </div>
          ${checked?`<div class="muted" style="font-weight:700;font-size:.82rem;margin-top:6px">${esc(s.ex)}</div>`:''}
        </div>`;
      }).join('')}`;
  }
  else if (it.kind === 'fill-passage' || it.kind === 'audio-fill'){
    const checked = EXAM.checked[EXAM.idx];
    const ansArr = EXAM.ans[EXAM.idx] || {};
    mainLabel = checked ? 'PHẦN TIẾP THEO →' : 'KIỂM TRA';
    mainDisabled = checked ? false : it.gaps.some((g,gi)=>!(ansArr[gi]||'').trim());
    bodyHtml = `<div class="ls-qhead"><span class="pill pill-red">${it.kind==='audio-fill'?'🎧 Listening – Note Completion':'🔎 Reading – Gap Fill'}</span><b>${esc(it.title)}</b></div>
      ${it.kind==='audio-fill'?`<div class="row" style="margin-bottom:10px"><button class="speak-btn big" onclick="examPlayAudio()">🔊</button><button class="speak-btn slow" onclick="examPlayAudio(0.62)">🐢 Nghe chậm</button></div>`:`<div class="reading-passage" style="max-height:30vh;overflow-y:auto;margin-bottom:12px">${it.paras.map(p=>`<p>${esc(p)}</p>`).join('')}</div>`}
      ${it.gaps.map((g,gi)=>{
        const val = ansArr[gi] || '';
        const ok = checked && [g.a,...(g.alt||[])].map(normLoose).includes(normLoose(val));
        return `<div class="card" style="margin-bottom:8px;padding:12px 14px">
          <div style="font-weight:800;font-size:.95rem;margin-bottom:6px">${gi+1}. ${esc(g.q)}</div>
          <input class="type-input ${checked?(ok?'correct':'wrong'):''}" style="margin-top:0" placeholder="Điền từ còn thiếu…" value="${esc(val)}" ${checked?'disabled':''} oninput="examGap(${gi}, this.value)">
          ${checked?`<div class="muted" style="font-weight:700;font-size:.84rem;margin-top:6px">${ok?'✅ Chính xác':'❌ Đáp án: <b>'+esc(g.a)+'</b>'} — ${esc(g.ex)}</div>`:''}
        </div>`;
      }).join('')}`;
  }
  else if (it.kind === 'writing'){
    const text = EXAM.ans[EXAM.idx] || '';
    const shown = EXAM.checked[EXAM.idx];
    mainLabel = 'HOÀN THÀNH PHẦN VIẾT →'; mainDisabled = false;
    bodyHtml = `<div class="ls-qhead"><span class="pill pill-orange">✍️ Writing</span><b>${esc(it.title||'')}</b></div>
      <div class="ls-context" style="white-space:pre-line">${esc(it.prompt)}</div>
      <textarea class="chat-input" id="exWrite" style="width:100%;min-height:150px;font-size:1rem;line-height:1.6" placeholder="Viết bài của bạn…" oninput="examWrite(this.value)">${esc(text)}</textarea>
      <div class="row between" style="margin-top:8px"><span class="muted" style="font-weight:800;font-size:.85rem" id="exWc">${(text.trim()?text.trim().split(/\s+/).length:0)} từ (tối thiểu ${it.minWords})</span>
      <button class="btn btn-soft btn-sm" onclick="examRevealModel()">👁️ Xem bài mẫu & dàn ý</button></div>
      <div id="exModel"></div>`;
  }
  else if (it.kind === 'speaking'){
    mainLabel = 'HOÀN THÀNH PHẦN NÓI →'; mainDisabled = false;
    bodyHtml = `<div class="ls-qhead"><span class="pill pill-blue">🎤 Speaking</span><b>${esc(it.title||'')}</b></div>
      <div class="ls-context" style="white-space:pre-line">${esc(it.prompt)}</div>
      <div class="mic-center"><button class="mic-btn" onclick="examMic()">🎤</button>
      <div class="muted" style="font-weight:800;font-size:.88rem" id="exMicHint">Bấm mic và trình bày (như thi thật)! Hoặc tự nói to rồi xem bài mẫu.</div>
      <div id="exMicRes" style="width:100%"></div></div>
      <div class="row" style="justify-content:center"><button class="btn btn-soft btn-sm" onclick="examRevealModel()">👁️ Bài mẫu tham khảo</button></div>
      <div id="exModel"></div>`;
  }
  ls.innerHTML = `
    <div class="ls-top" style="max-width:900px"><button class="ls-close" onclick="examQuit()">✕</button>
      <div class="progress"><i style="width:${pct}%"></i></div><span class="pill ${EXAM.t.exam==='TOEIC'?'pill-blue':'pill-red'}">${EXAM.t.exam}</span>
      <span class="muted" style="font-weight:800;font-size:.82rem">${EXAM.idx+1}/${EXAM.items.length}</span></div>
    <div class="ls-body" style="max-width:900px">${bodyHtml}</div>
    <div class="ls-foot"><div class="ls-foot-inner" style="max-width:900px">
      <span class="muted" style="font-weight:800;font-size:.85rem">${esc(EXAM.t.title)}</span><div style="flex:1"></div>
      <button class="btn btn-primary btn-lg" ${mainDisabled?'disabled':''} onclick="examNext()">${mainLabel}</button>
    </div></div>`;
  if (it.kind === 'audio-mcq') setTimeout(()=>speak(it.audio), 400);
  if (it.kind === 'audio-fill') setTimeout(()=>examPlayAudio(), 400);
}
function examPlayAudio(rate){ const it = EXAM.items[EXAM.idx]; if (it && it.audio) speak(it.audio, {rate}); }
function examPick(i){ EXAM.ans[EXAM.idx] = i; examRender(); }
function examTF(si, v){ const arr = EXAM.ans[EXAM.idx] || {}; arr[si] = v; EXAM.ans[EXAM.idx] = arr; examRender(); }
function examGap(gi, val){ const arr = EXAM.ans[EXAM.idx] || {}; arr[gi] = val; EXAM.ans[EXAM.idx] = arr; const main = $('.ls-foot .btn-primary'); if (main){ const it = EXAM.items[EXAM.idx]; main.disabled = it.gaps.some((g,i)=>!(arr[i]||'').trim()); } }
function examWrite(v){ EXAM.ans[EXAM.idx] = v; const n = v.trim()? v.trim().split(/\s+/).length:0; const wc = $('#exWc'); if (wc){ const it = EXAM.items[EXAM.idx]; wc.textContent = n+' từ (tối thiểu '+it.minWords+')'; } }
function examRevealModel(){ const it = EXAM.items[EXAM.idx]; const box = $('#exModel'); if (!box) return; box.innerHTML = `<div class="recall-box" style="white-space:pre-line;font-weight:700;margin-top:12px">📝 <b>Bài mẫu:</b>\n${esc(it.model)}\n<button class="btn btn-blue btn-sm" style="margin-top:8px" onclick="speak(${escapeHtml(JSON.stringify(it.model))})">🔊 Nghe bài mẫu</button></div>`; }
function examMic(){
  if (!sttSupported()){ toast('Micro không khả dụng – hãy tự nói to nhé!'); return; }
  toast('🎙️ Đang ghi âm… hãy trình bày câu trả lời!');
  startSTT((alts)=>{
    const txt = alts[0] || ''; const n = txt.trim()? txt.trim().split(/\s+/).length:0;
    const hint = $('#exMicHint'); if (hint) hint.textContent = `✅ Đã ghi nhận (${n} từ). So sánh với bài mẫu nhé!`;
    const res = $('#exMicRes'); if (res) res.innerHTML = `<div class="transcript-box" style="margin-top:8px"><b>🗣️ Bạn đã nói:</b><br>${esc(txt)||'—'}</div>`;
  }, ()=>{}, (err)=>{ toast('Không ghi âm được ('+err+')'); });
}
function examNext(){
  const it = EXAM.items[EXAM.idx];
  if (EXAM.checked[EXAM.idx] === undefined && it.kind !== 'front' && it.kind !== 'writing' && it.kind !== 'speaking'){
    EXAM.checked[EXAM.idx] = true; examRender(); return;
  }
  if (it.kind === 'writing'){ const v = EXAM.ans[EXAM.idx]; if (v && v.trim().split(/\s+/).length >= 8){ state.writingLog.push({text:v.trim(), ts:Date.now(), prompt:'Exam: '+EXAM.t.title}); } }
  EXAM.idx++; examRender();
}
function examQuit(){
  openModal(`<h2>Thoát bài thi?</h2><p style="font-weight:700;color:var(--ink-2)">Bài thi đang làm sẽ không được chấm.</p><div class="row" style="margin-top:14px"><button class="btn btn-red" onclick="closeModal();closeTest()">Thoát</button><button class="btn btn-primary" onclick="closeModal()">Làm tiếp</button></div>`);
}
function examFinish(){
  stopSpeak();
  const t = EXAM.t;
  let got = 0, max = 0; const review = [];
  EXAM.items.forEach((it, idx)=>{
    if (it.kind === 'front') return;
    if (it.kind === 'mcq' || it.kind === 'audio-mcq'){
      max += 1; const ok = EXAM.ans[idx] === it.a; if (ok) got++;
      review.push({ok, q: it.kind==='audio-mcq' ? '[Nghe] '+it.q : it.q, right: it.opts[it.a], yours: EXAM.ans[idx]!=null? it.opts[EXAM.ans[idx]] : '—', ex: it.ex||''});
    } else if (it.kind === 'tfng'){
      it.statements.forEach((s,si)=>{ max += 1; const v = (EXAM.ans[idx]||{})[si]; const ok = v===s.a; if (ok) got++;
        review.push({ok, q:s.s, right: s.a==='T'?'True':s.a==='F'?'False':'Not Given', yours: v||'—', ex:s.ex}); });
    } else if (it.kind === 'fill-passage' || it.kind === 'audio-fill'){
      it.gaps.forEach((g,gi)=>{ max += 1; const v = (EXAM.ans[idx]||{})[gi]||''; const ok = [g.a,...(g.alt||[])].map(normLoose).includes(normLoose(v)); if (ok) got++;
        review.push({ok, q:g.q, right:g.a, yours:v||'—', ex:g.ex}); });
    } else if (it.kind === 'writing'){
      max += 1; const v = (EXAM.ans[idx]||''); if (v.trim().split(/\s+/).filter(Boolean).length >= (it.minWords||60)) got++;
      review.push({ok: v.trim().length>0, q:'Writing task', right:'Đã viết '+(v.trim()?v.trim().split(/\s+/).length:0)+' từ', yours:'—', ex:'So sánh với bài mẫu để tự đánh giá theo 4 tiêu chí: Task response, Coherence, Lexical resource, Grammar.'});
    } else if (it.kind === 'speaking'){
      max += 1; got++;
      review.push({ok:true, q:'Speaking task', right:'Đã hoàn thành', yours:'—', ex:'Luyện nói lại 2–3 lần, ghi âm và nghe lại để cải thiện độ trôi chảy.'});
    }
  });
  const pct = max? got/max : 0;
  let scoreLabel, band;
  if (t.exam === 'TOEIC'){ const sc = Math.round((200 + 790*pct)/5)*5; band = sc; scoreLabel = '~'+sc+'/990'; }
  else { band = clamp(Math.round((4 + 4.5*pct)*2)/2, 4, 8.5); scoreLabel = 'Band ~'+band; }
  const xp = 40 + got*6;
  addXp(xp, t.exam==='TOEIC'?'listening':'reading'); addXp(Math.round(xp/2), 'grammar');
  state.totals.tests++; state.testsDone[t.id] = {ts: Date.now(), pct: Math.round(pct*100), scoreLabel};
  const secs = Math.round((Date.now()-EXAM.startTs)/1000); addSeconds(secs);
  markActive(); save(); checkAchievements();
  const wrongN = review.filter(r=>!r.ok).length;
  const ls = $('#lesson');
  ls.innerHTML = `<div class="ls-body" style="max-width:860px">
    <div class="center" style="padding:10px 0 4px">
      <div style="font-size:70px">${pct>=0.8?'🏆':(pct>=0.5?'🎉':'💪')}</div>
      <div class="lc-title" style="color:var(--blue-d)">Kết quả bài thi!</div>
      <div class="lc-sub">${esc(t.title)}</div>
      <div class="big-score ${pct>=0.8?'':(pct>=0.5?'mid':'bad')}">${scoreLabel}</div>
      <div class="muted" style="font-weight:800;margin-top:4px">Đúng ${got}/${max} câu (${Math.round(pct*100)}%) · ⚡ +${xp} XP · ⏱ ${Math.floor(secs/60)} phút</div>
      ${t.exam==='IELTS'?`<div class="ob-note" style="text-align:left;margin-top:12px">🎓 Ghi chú: điểm band ở đây là <b>ước lượng</b> từ phần Reading/Listening/Vocab của bài mini test, chưa tính Writing & Speaking chính thức. Hãy dùng bài viết/nói ở trên để tự đánh giá thêm theo tiêu chí IELTS.</div>`:`<div class="ob-note" style="text-align:left;margin-top:12px">🎯 Ghi chú: điểm TOEIC ở đây là <b>ước lượng</b> quy đổi từ bài mini test (chưa gồm đủ 200 câu như đề thật).</div>`}
    </div>
    <h3 style="margin:14px 0 8px">📋 Xem lại bài làm</h3>
    ${review.map((r,i)=>`<div class="q-review">
      <div><span class="${r.ok?'qr-ok':'qr-no'}">${r.ok?'✓':'✗'}</span> <b>Câu ${i+1}:</b> ${esc(r.q)}</div>
      ${!r.ok?`<div style="margin-top:4px">Bạn chọn: <span class="qr-no">${esc(r.yours)}</span> · Đáp án: <span class="qr-ok">${esc(r.right)}</span></div>`:''}
      ${r.ex?`<div class="muted" style="font-weight:700;font-size:.85rem;margin-top:4px">${esc(r.ex)}</div>`:''}
    </div>`).join('')}
    <div class="row" style="justify-content:center;margin:18px 0 6px">
      <button class="btn btn-primary btn-lg" onclick="closeTest()">HOÀN THÀNH</button>
      <button class="btn btn-blue" onclick="closeTest();setTimeout(()=>openTest('${t.id}'),200)">🔁 Thi lại</button>
    </div>
  </div>`;
  sfxWin(); confetti(40);
}

/* ============================================================
   STATS VIEW (Hồ sơ)
   ============================================================ */
VIEWS.stats = function(root){
  ensureToday();
  const acc = (state.totals.correct+state.totals.wrong) ? Math.round(state.totals.correct/(state.totals.correct+state.totals.wrong)*100) : 0;
  const mins = Math.round(state.totals.seconds/60);
  const ov = overallProgress();
  // heatmap: last 12 weeks (84 days)
  const today = todayStr(); const cells = [];
  for (let i=83;i>=0;i--){ const d = dateAdd(today, -i); const h = state.history[d]; const xp = h? h.xp : 0;
    let lv = 0; if (xp>=5) lv = 1; if (xp>=30) lv=2; if (xp>=60) lv=3; if (xp>=100) lv=4;
    cells.push(`<div class="hm-cell l${lv}" title="${d}: ${xp} XP"></div>`); }
  const unlockedN = ACH.filter(a=>state.achievements[a.id]).length;
  root.innerHTML = `
    <div class="card" style="display:flex;gap:16px;align-items:center;flex-wrap:wrap;background:linear-gradient(135deg, var(--green-l), var(--bg))">
      <div style="font-size:3.4rem">${state.profile.avatar||'🦉'}</div>
      <div style="flex:1;min-width:200px">
        <div style="font-size:1.4rem;font-weight:900">${esc(state.profile.name||'Học viên')}</div>
        <div class="muted" style="font-weight:800">${LEVELS[state.profile.level].icon} ${LEVELS[state.profile.level].name} · 🔥 Chuỗi ${state.streak} ngày</div>
      </div>
      <div class="row"><span class="chip xp">⚡ ${fmtNum(state.xp)} XP</span><span class="chip gems">💎 ${state.gems}</span></div>
    </div>
    <div class="grid g3" style="margin-top:14px">
      <div class="stat-tile"><div class="st-val">🎯 ${acc}%</div><div class="st-lbl">Độ chính xác</div></div>
      <div class="stat-tile"><div class="st-val">📚 ${state.totals.lessons}</div><div class="st-lbl">Bài học đã xong</div></div>
      <div class="stat-tile"><div class="st-val">🗂️ ${Object.keys(state.srs).length}</div><div class="st-lbl">Từ đã thu thập</div></div>
      <div class="stat-tile"><div class="st-val">⏱ ${mins} phút</div><div class="st-lbl">Tổng thời gian học</div></div>
      <div class="stat-tile"><div class="st-val">🗺️ ${ov.pct}%</div><div class="st-lbl">Khóa học hoàn thành</div></div>
      <div class="stat-tile"><div class="st-val">🏆 ${state.totals.tests}</div><div class="st-lbl">Bài thi đã làm</div></div>
    </div>
    <div class="grid g2" style="margin-top:14px">
      <div class="card"><b>📊 Năng lực 6 kỹ năng (theo XP)</b><div style="margin-top:12px">${skillBars()}</div>
        <div class="muted" style="font-size:.8rem;font-weight:700;margin-top:8px">Mỗi kỹ năng tăng khi bạn luyện tập tương ứng: Nghe (bài nghe, chính tả), Nói (phòng nói, shadowing), Đọc (bài đọc, truyện), Viết (luyện viết, bài thi), Ngữ pháp (bài ngữ pháp), Từ vựng (flashcard, bài từ vựng).</div></div>
      <div class="card"><b>📅 Hoạt động 12 tuần qua</b>
        <div class="heatmap" style="margin-top:12px">${cells.join('')}</div>
        <div class="row" style="margin-top:10px;font-size:.75rem;font-weight:800;color:var(--ink-3)"><span>Ít</span><span class="hm-cell l0" style="width:12px;height:12px;aspect-ratio:auto"></span><span class="hm-cell l1" style="width:12px;height:12px;aspect-ratio:auto"></span><span class="hm-cell l2" style="width:12px;height:12px;aspect-ratio:auto"></span><span class="hm-cell l3" style="width:12px;height:12px;aspect-ratio:auto"></span><span class="hm-cell l4" style="width:12px;height:12px;aspect-ratio:auto"></span><span>Nhiều</span></div>
      </div>
    </div>
    <div class="card" style="margin-top:14px"><div class="row between"><b>🏅 Thành tựu (${unlockedN}/${ACH.length})</b></div>
      <div class="ach-grid" style="margin-top:12px">${ACH.map(a=>`<div class="ach ${state.achievements[a.id]?'unlocked':''}"><div class="ach-ico">${a.ico}</div><div class="ach-name">${esc(a.name)}</div><div class="ach-desc">${esc(a.desc)}</div></div>`).join('')}</div>
    </div>
    <div class="card" style="margin-top:14px"><b>✍️ Bài viết đã lưu (${state.writingLog.length})</b>
      ${state.writingLog.length?`<div style="margin-top:8px">${state.writingLog.slice(-5).reverse().map(w=>`<div class="word-row" style="align-items:flex-start"><span class="wr-word" style="min-width:90px">${new Date(w.ts).toLocaleDateString('vi-VN')}</span><span class="wr-mean" style="white-space:pre-line">${esc(w.text.slice(0,200))}${w.text.length>200?'…':''}<br><i style="font-size:.78rem">📌 ${esc(w.prompt)}</i></span></div>`).join('')}</div>`:`<div class="empty">Chưa có bài viết nào. Hãy thử mục "Luyện viết" trong Khám phá!</div>`}
    </div>`;
};

/* ============================================================
   SETTINGS VIEW (Cài đặt)
   ============================================================ */
VIEWS.settings = function(root){
  loadVoices();
  const vs = enVoices();
  root.innerHTML = `
    <div class="page-title">⚙️ Cài đặt</div>
    <div class="page-sub">Điều chỉnh lộ trình, trình độ, thời gian học mỗi ngày – mọi thay đổi được lưu tự động.</div>
    <div class="card">
      <div class="set-row"><div class="set-label"><b>Tên hiển thị</b><span>Dùng cho lời chào và hồ sơ</span></div>
        <input class="ob-input" style="max-width:220px;padding:10px 14px;font-size:1rem" value="${esc(state.profile.name)}" maxlength="20" onchange="state.profile.name=this.value.trim()||'Học viên';save();buildShell()"></div>
      <div class="set-row"><div class="set-label"><b>Con vật đồng hành</b><span>Chọn linh vật của bạn</span></div>
        <div class="row">${AVATARS.map(a=>`<button style="font-size:1.4rem;width:44px;height:44px;border-radius:12px;border:2px solid ${state.profile.avatar===a?'var(--green)':'var(--line)'};background:${state.profile.avatar===a?'var(--green-l)':'var(--bg)'}" onclick="state.profile.avatar='${a}';save();buildShell();go('settings',{force:true})">${a}</button>`).join('')}</div></div>
      <div class="set-row"><div class="set-label"><b>Trình độ hiện tại</b><span>Thay đổi sẽ đổi chuẩn đầu ra & lộ trình gợi ý</span></div>
        <div class="seg">${LEVEL_ORDER.map(lv=>`<button class="${state.profile.level===lv?'active':''}" onclick="state.profile.level='${lv}';save();go('settings',{force:true})">${lv}</button>`).join('')}</div></div>
      <div class="set-row"><div class="set-label"><b>Mục tiêu chính</b><span>Ưu tiên nội dung theo mục tiêu</span></div>
        <div class="seg" style="flex-wrap:wrap">${GOALS.map(g=>`<button class="${state.profile.goal===g.id?'active':''}" onclick="state.profile.goal='${g.id}';save();go('settings',{force:true})">${g.ico} ${g.t.split(' ').slice(0,2).join(' ')}</button>`).join('')}</div></div>
      <div class="set-row"><div class="set-label"><b>Thời gian học mỗi ngày</b><span>Hiện tại: ${state.profile.minutesPerDay} phút → mục tiêu ${goalXp()} XP/ngày</span></div>
        <div class="seg">${[10,20,30,45,60].map(m=>`<button class="${state.profile.minutesPerDay===m?'active':''}" onclick="state.profile.minutesPerDay=${m};state.profile.dailyXpTarget=null;save();go('settings',{force:true})">${m}p</button>`).join('')}</div></div>
      <div class="set-row"><div class="set-label"><b>Số bài học mỗi ngày</b><span>Hiện tại: ${state.profile.lessonsPerDay} bài/ngày (đếm trên vòng tiến độ)</span></div>
        <div class="seg">${[1,2,3,4,5].map(n=>`<button class="${state.profile.lessonsPerDay===n?'active':''}" onclick="state.profile.lessonsPerDay=${n};save();go('settings',{force:true})">${n}</button>`).join('')}</div></div>
      <div class="set-row"><div class="set-label"><b>Mục tiêu XP mỗi ngày (tùy chỉnh)</b><span>Để trống = mặc định ${state.profile.minutesPerDay*10} XP</span></div>
        <input class="input-num" type="number" min="10" max="500" step="10" value="${state.profile.dailyXpTarget||''}" placeholder="${state.profile.minutesPerDay*10}" onchange="state.profile.dailyXpTarget = this.value? clamp(parseInt(this.value)||0,10,500) : null; save(); toast('Đã lưu mục tiêu XP!'); go('settings',{force:true})"></div>
    </div>
    <div class="card">
      <div class="set-row"><div class="set-label"><b>Giao diện</b><span>Sáng / Tối</span></div>
        <div class="seg"><button class="${state.settings.theme!=='dark'?'active':''}" onclick="state.settings.theme='light';applyTheme();save();go('settings',{force:true})">☀️ Sáng</button><button class="${state.settings.theme==='dark'?'active':''}" onclick="state.settings.theme='dark';applyTheme();save();go('settings',{force:true})">🌙 Tối</button></div></div>
      <div class="set-row"><div class="set-label"><b>Hiệu ứng âm thanh</b><span>Tiếng "ding" khi trả lời đúng</span></div>
        <button class="switch ${state.settings.sound?'on':''}" onclick="state.settings.sound=!state.settings.sound;save();go('settings',{force:true})"></button></div>
      <div class="set-row"><div class="set-label"><b>Giọng đọc tiếng Anh</b><span>${vs.length? vs.length+' giọng khả dụng trên thiết bị này':'Không tìm thấy giọng tiếng Anh – hãy cài thêm trong cài đặt hệ điều hành'}</span></div>
        <select class="ob-input" style="max-width:280px;padding:8px 12px;font-size:.9rem" onchange="state.settings.voiceURI=this.value;save();speak('Hello! This is my new voice.')">
          <option value="">Giọng mặc định</option>
          ${vs.map(v=>`<option value="${esc(v.voiceURI)}" ${state.settings.voiceURI===v.voiceURI?'selected':''}>${esc(v.name)} (${v.lang})</option>`).join('')}
        </select></div>
      <div class="set-row"><div class="set-label"><b>Tốc độ đọc</b><span>Dùng cho các nút 🔊 Nghe</span></div>
        <div class="seg">${[[0.8,'Chậm'],[0.92,'Vừa'],[1.05,'Nhanh'],[1.2,'Rất nhanh']].map(([r,l])=>`<button class="${Math.abs(state.settings.ttsRate-r)<0.03?'active':''}" onclick="state.settings.ttsRate=${r};save();speak('Hello! How are you today?');go('settings',{force:true})">${l}</button>`).join('')}</div></div>
      <div class="set-row"><div class="set-label"><b>Nghe thử giọng đọc</b><span>Kiểm tra loa và giọng tiếng Anh</span></div><button class="btn btn-blue btn-sm" onclick="speak('Welcome to Rice Field English! Let us learn English together.')">🔊 Nghe thử</button></div>
    </div>
    <div class="card">
      <div class="set-row"><div class="set-label"><b>Nạp tim bằng đá quý</b><span>Đổi 50 💎 lấy 5 ❤️ (bạn đang có ${state.gems} 💎)</span></div><button class="btn btn-primary btn-sm" ${state.gems<50||state.hearts>=5?'disabled':''} onclick="addGems(-50);addHearts(5);toast('❤️ Đã nạp đầy tim!');go('settings',{force:true})">Đổi 50 💎 → ❤️×5</button></div>
      <div class="set-row"><div class="set-label"><b>Ôn lại hướng dẫn ban đầu</b><span>Xem lại màn hình giới thiệu & xếp lớp</span></div><button class="btn btn-soft btn-sm" onclick="ONB.step=0;renderOnboarding()">Mở lại</button></div>
      <div class="set-row"><div class="set-label"><b>Xóa toàn bộ tiến độ</b><span>Không thể hoàn tác – dữ liệu lưu trong trình duyệt của bạn</span></div><button class="btn btn-red btn-sm" onclick="resetAll()">🗑 Xóa hết</button></div>
    </div>
    <div class="ob-note" style="margin-top:14px">💾 Toàn bộ tiến độ được lưu ngay trong trình duyệt (localStorage) – không cần tài khoản, không cần mạng. Đừng xóa dữ liệu trình duyệt nếu muốn giữ tiến độ nhé!</div>`;
};
function resetAll(){
  openModal(`<h2>🗑 Xóa toàn bộ tiến độ?</h2><p style="font-weight:700;color:var(--ink-2)">Tất cả XP, chuỗi ngày, từ vựng, bài học sẽ bị xóa vĩnh viễn.</p>
    <div class="row" style="margin-top:14px"><button class="btn btn-red" onclick="try{localStorage.removeItem(LS_KEY)}catch(e){};location.reload()">Xóa tất cả</button><button class="btn btn-soft" onclick="closeModal()">Hủy</button></div>`);
}

/* ============================================================
   BOOT
   ============================================================ */
function boot(){
  loadState(); applyTheme(); buildShell(); updateTopbar();
  // hearts regen tick
  setInterval(()=>{ regenHearts(); const el = $('#rlHeartsVal'); if (el && RL.cfg){ el.innerHTML = `${heartsInfo().hearts>=5?'❤️':'🩶'} ${heartsInfo().hearts}`; } updateTopbarHeartsOnly(); }, 20000);
  ONB.total = 6;
  // 1) Chưa chọn môn học → màn hình chọn khóa học
  if (!state.course){ showLauncher(); return; }
  // 2) Đã chọn → vào đúng môn
  if (state.course === 'english'){
    if (!state.onboarded) renderOnboarding();
    else { ONB.data = { name: state.profile.name, avatar: state.profile.avatar, level: state.profile.level, goal: state.profile.goal, minutes: state.profile.minutesPerDay, lessons: state.profile.lessonsPerDay }; go('learn'); }
  } else {
    if (typeof CH === 'function' && !CH().onboarded){
      COB.data.name = state.profile.name || '';
      renderChessOnboarding();
    } else { buildShell(); chessGo('learn'); }
  }
}
function updateTopbarHeartsOnly(){
  const el = $('#topbar .chip.energy'); if (!el) return;
  const hi = heartsInfo();
  el.innerHTML = `${hi.hearts>=5?'❤️':'🩶'} ${hi.hearts}/5`;
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
