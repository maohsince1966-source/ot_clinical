(function () {
  const CFG = window.APP_CONFIG;
  if (!CFG) return;

  const STORAGE_WEAK_KEY = CFG.storagePrefix + "_weak_v1";
  const STORAGE_BEST_KEY = CFG.storagePrefix + "_best_v1";
  const STORAGE_QUIZ_KEY = CFG.storagePrefix + "_quiz_v1";
  const ITEMS = CFG.items || [];
  const COLLECT_THEMES = CFG.collectThemes || [];
  const SORT_ITEMS = CFG.sortItems || [];
  const QUIZ_DATA = CFG.quizData || [];
  const SORT_CFG = CFG.sortConfig;

  // テーマカラーの適用
  if (CFG.theme) {
    const r = document.documentElement.style;
    Object.entries(CFG.theme).forEach(([k, v]) => r.setProperty("--" + k, v));
  }

  // 単元一覧をデータから自動集計
  const unitNames = [...new Set(ITEMS.map(x => x.unit))];
  const unitOptions = [
    ...unitNames.map(u => ({ id: u, label: u, sub: `${ITEMS.filter(x => x.unit === u).length}項目` })),
    { id: "ALL", label: "全単元ランダム", sub: `${Math.min(10, ITEMS.length)}項目出題` }
  ];

  // HTML骨格を自動描画
  const baseBtnHtml = CFG.baseLink
    ? `<a class="nav-pill base-link" href="${CFG.baseLink.url}" target="_blank" rel="noopener">${CFG.baseLink.label}</a>`
    : `<span></span>`;

  const collectChipsHtml = (CFG.collectChips || []).map(c => `<span class="chip-pill">${c}</span>`).join("");
  const sortCoursesHtml = SORT_CFG.courses.map((c, idx) => `
    <button class="select-btn sort-course-btn ${idx === 0 ? "selected" : ""}" type="button" data-course="${c.count}">
      ${c.label}<span class="sub">${c.sub}</span>
    </button>`).join("");

  document.getElementById("app").innerHTML = `
  <div class="container">
    <div class="top-nav">
      <a class="nav-pill" href="index.html">◀ ポータルへ</a>
      ${baseBtnHtml}
    </div>
    <header>
      <div class="header-title-wrap">
        <h1>${CFG.title}</h1>
        <span class="header-sub">${CFG.subTitle}</span>
      </div>
      <button id="soundToggle" class="sound-btn" type="button">🔊 音 ON</button>
    </header>

    <section id="startScreen" class="screen active">
      <div class="game-tabs">
        <button id="tabMatchBtn" class="game-tab-btn active" type="button"><span>⚡ マッチング</span><span class="game-tab-sub">2枚ペア作り</span></button>
        <button id="tabCollectBtn" class="game-tab-btn" type="button"><span>🎯 3つ集め</span><span class="game-tab-sub">ミス即リトライ</span></button>
        <button id="tabSortBtn" class="game-tab-btn" type="button"><span>${SORT_CFG.tabLabel}</span><span class="game-tab-sub">${SORT_CFG.tabSub}</span></button>
        <button id="tabQuizBtn" class="game-tab-btn" type="button"><span>📝 国試過去問</span><span class="game-tab-sub">図版なし厳選</span></button>
      </div>

      <div id="panelMatch" class="tab-panel active">
        <div class="section-card">
          <p class="section-title">1. 単元を選ぶ（全${ITEMS.length}項目）</p>
          <div id="unitGrid" class="unit-grid"></div>
        </div>
        <div class="section-card">
          <p class="section-title">2. 難易度を選ぶ</p>
          <div class="mode-list">
            <button class="select-btn mode-btn selected" type="button" data-mode="basic"><span><strong>初級</strong>：疾患・用語 ↔ 基本定義・症状</span><span class="sub">2年・基礎確認</span></button>
            <button class="select-btn mode-btn" type="button" data-mode="exam"><span><strong>中級</strong>：疾患・用語 ↔ 検査所見・病態</span><span class="sub">3年・臨床接続</span></button>
            <button class="select-btn mode-btn" type="button" data-mode="clinical"><span><strong>上級</strong>：疾患・用語 ↔ 国試・OT臨床ポイント</span><span class="sub">4年・国試対策</span></button>
          </div>
        </div>
        <button id="startMatchBtn" class="primary-btn" type="button">スタート！</button>
        <button id="weakBtn" class="weak-btn" type="button" style="display:none;">🔥 弱点だけ復習（<span id="weakCount">0</span>項目）</button>
        <div id="matchBestRecord" class="best-record"></div>
      </div>

      <div id="panelCollect" class="tab-panel">
        <div class="section-card">
          <p class="section-title">🎯 ルール説明</p>
          <div class="collect-intro-box">
            お題に当てはまる選択肢を、6枚のカードの中から<strong>3つ</strong>タップします。<br>
            3枚目をタップした瞬間に自動判定！<strong>1回でも間違えると第1問からやり直し</strong>になる実力試しチャレンジです。
            <div class="collect-chips">${collectChipsHtml}</div>
          </div>
        </div>
        <button id="startCollectBtn" class="primary-btn" type="button">3つ集めチャレンジ開始！（全${COLLECT_THEMES.length}問）</button>
        <div id="collectBestRecord" class="best-record"></div>
      </div>

      <div id="panelSort" class="tab-panel">
        <div class="section-card">
          <p class="section-title">${SORT_CFG.ruleTitle}</p>
          <div class="rule-stack">
            <div class="rule-card opt1"><div class="rule-head">${SORT_CFG.opt1.head}</div>${SORT_CFG.opt1.desc}</div>
            <div class="rule-card opt2"><div class="rule-head">${SORT_CFG.opt2.head}</div>${SORT_CFG.opt2.desc}</div>
          </div>
        </div>
        <div class="section-card">
          <p class="section-title">コースを選ぶ</p>
          <div class="unit-grid">${sortCoursesHtml}</div>
        </div>
        <button id="startSortBtn" class="primary-btn" type="button">高速2択仕分けスタート！</button>
        <div id="sortBestRecord" class="best-record"></div>
      </div>

      <div id="panelQuiz" class="tab-panel">
        <div class="section-card">
          <p class="section-title">出題フィルタ（図版問題除外済み）</p>
          <div class="filter-chips" id="quizFilterChips">
            <button class="filter-chip active" type="button" data-filter="all">すべて（${QUIZ_DATA.length}問）</button>
            <button class="filter-chip" type="button" data-filter="1">★☆☆ 基礎</button>
            <button class="filter-chip" type="button" data-filter="2">★★☆ 標準</button>
            <button class="filter-chip" type="button" data-filter="wrong">ミスした問題</button>
          </div>
        </div>
        <button id="startQuizBtn" class="primary-btn" type="button">国試過去問を解く！</button>
        <div id="quizProgressInfo" class="best-record"></div>
      </div>
    </section>

    <section id="matchPlayScreen" class="screen">
      <div class="status-bar">
        <span>⏱ <span id="matchTimer">0.0</span>秒</span>
        <span>残り <span id="matchRemaining">0</span>ペア</span>
        <span class="combo-badge">🔥 <span id="matchCombo">0</span>連続</span>
      </div>
      <div class="board">
        <div class="column"><div class="col-header">疾患・用語</div><div id="leftCol" class="column"></div></div>
        <div class="column"><div id="rightColHeader" class="col-header">基本定義・症状</div><div id="rightCol" class="column"></div></div>
      </div>
      <div id="hintToast" class="hint-toast"></div>
      <button id="quitMatchBtn" class="secondary-btn" type="button">タイトルに戻る</button>
    </section>

    <section id="collectPlayScreen" class="screen">
      <div class="status-bar">
        <span>⏱ <span id="collectTimer">0.0</span>秒</span>
        <span id="collectProgress">第1問</span>
        <span class="miss-badge">ミス <span id="collectMiss">0</span>回</span>
      </div>
      <div class="organ-banner">
        <div class="organ-target-prompt"><span id="collectTargetTitle" class="organ-target-name">お題</span><br>に当てはまるものを3つ選ぼう！</div>
        <span id="collectSelectCount" class="select-counter-pill">選択中: 0 / 3</span>
      </div>
      <div id="collectGrid" class="collect-grid"></div>
      <div id="collectFeedback" class="collect-feedback"></div>
      <button id="quitCollectBtn" class="secondary-btn" type="button">タイトルに戻る</button>
    </section>

    <section id="sortPlayScreen" class="screen">
      <div class="status-bar">
        <span>⏱ <span id="sortTimer">0.0</span>秒</span>
        <span id="sortProgress">第1問</span>
        <span class="combo-badge">🔥 <span id="sortCombo">0</span>連続</span>
      </div>
      <div class="sort-stage">
        <div id="sortQuestionCard" class="sort-question-card">
          <div id="sortMainText" class="sort-main-text"></div>
          <span id="sortSubBadge" class="sort-sub-badge"></span>
        </div>
        <div class="sort-choice-row">
          <button id="sortOpt1Btn" class="sort-choice-btn btn-opt1" type="button">
            <span class="sort-choice-main">${SORT_CFG.opt1.btnLabel}</span>
            <span class="sort-choice-sub">${SORT_CFG.opt1.btnSub}</span>
          </button>
          <button id="sortOpt2Btn" class="sort-choice-btn btn-opt2" type="button">
            <span class="sort-choice-main">${SORT_CFG.opt2.btnLabel}</span>
            <span class="sort-choice-sub">${SORT_CFG.opt2.btnSub}</span>
          </button>
        </div>
      </div>
      <div id="sortFeedback" class="collect-feedback"></div>
      <button id="quitSortBtn" class="secondary-btn" type="button">タイトルに戻る</button>
    </section>

    <section id="quizPlayScreen" class="screen">
      <div class="section-card">
        <div class="q-meta"><span id="qNumber"></span><span id="qBadge" class="q-badge"></span></div>
        <div id="qText" class="q-text"></div>
        <div id="qChoices" class="quiz-choices"></div>
        <button id="qSubmitBtn" class="primary-btn" type="button">解答する</button>
        <div id="qExp" class="quiz-exp"></div>
        <button id="qNextBtn" class="primary-btn" type="button" style="display:none; margin-top:10px;">次の問題へ ▶</button>
      </div>
      <button id="quitQuizBtn" class="secondary-btn" type="button">タイトルに戻る</button>
    </section>

    <section id="resultScreen" class="screen">
      <div class="result-hero">
        <div id="newRecordBadge" class="new-record-badge" style="display:none;">🎉 ベストタイム更新！</div>
        <div style="font-size:0.82rem; font-weight:700; color:var(--muted);">クリアランク</div>
        <div id="rankBadge" class="rank-badge S">S</div>
        <div id="resultSub" style="font-size:0.85rem; font-weight:800;"></div>
        <div class="stats-row">
          <div>クリアタイム<strong id="finalTime">0.0秒</strong></div>
          <div>ミス回数<strong id="finalMiss">0回</strong></div>
          <div><span id="finalThirdLabel">最大連続</span><strong id="finalThirdValue">0回</strong></div>
        </div>
      </div>
      <div class="topic-box">
        <div class="topic-label">👥 グループ学習「ひとこと解説お題」</div>
        <div id="topicTarget" class="topic-target"></div>
        <div style="font-size:0.81rem;">この疾患・用語の<strong>病態・検査所見・OTの臨床ポイント</strong>を、1分で説明してみよう！</div>
        <button id="toggleTopicAnswer" class="toggle-answer-btn" type="button">解答・ヒントを見る</button>
        <div id="topicAnswer" class="topic-answer"></div>
      </div>
      <div id="missSection" class="section-card" style="display:none;">
        <p class="section-title">今回ミスした項目一覧</p>
        <div id="missList"></div>
      </div>
      <button id="retryBtn" class="primary-btn" type="button">もう一度チャレンジ</button>
      <button id="backHomeBtn" class="secondary-btn" type="button">タイトルに戻る</button>
    </section>
  </div>`;

  // サウンド・ストレージ
  let soundOn = true, audioCtx = null;
  function playSound(type) {
    if (!soundOn) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === "suspended") audioCtx.resume();
      const now = audioCtx.currentTime;
      const tone = (f, d, w, v, dl = 0) => {
        const o = audioCtx.createOscillator(), g = audioCtx.createGain();
        o.type = w; o.frequency.setValueAtTime(f, now + dl);
        g.gain.setValueAtTime(v, now + dl);
        g.gain.exponentialRampToValueAtTime(0.001, now + dl + d);
        o.connect(g); g.connect(audioCtx.destination);
        o.start(now + dl); o.stop(now + dl + d);
      };
      if (type === "tap") tone(540, 0.05, "sine", 0.06);
      else if (type === "ok") { tone(659.25, 0.1, "sine", 0.12, 0); tone(880, 0.18, "sine", 0.13, 0.07); }
      else if (type === "ng") { tone(210, 0.16, "sawtooth", 0.1, 0); tone(165, 0.2, "sawtooth", 0.1, 0.09); }
      else if (type === "clear") {
        tone(523.25, 0.11, "sine", 0.12, 0); tone(659.25, 0.11, "sine", 0.12, 0.09);
        tone(783.99, 0.11, "sine", 0.12, 0.18); tone(1046.5, 0.34, "sine", 0.14, 0.27);
      }
    } catch {}
  }

  const getJSON = (k, def) => { try { return JSON.parse(localStorage.getItem(k)) || def; } catch { return def; } };
  const setJSON = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
  const getWeakIds = () => getJSON(STORAGE_WEAK_KEY, []);
  const addWeakId = id => { const l = getWeakIds(); if (!l.includes(id)) { l.push(id); setJSON(STORAGE_WEAK_KEY, l); } };
  const removeWeakId = id => setJSON(STORAGE_WEAK_KEY, getWeakIds().filter(x => x !== id));
  const updateBestTime = (key, sec) => {
    const d = getJSON(STORAGE_BEST_KEY, {});
    if (typeof d[key] !== "number" || sec < d[key]) {
      d[key] = sec; d.lastStudied = new Date().toISOString().slice(0, 10);
      setJSON(STORAGE_BEST_KEY, d); return true;
    }
    return false;
  };
  const shuffle = arr => {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };

  let activeGameTab = "match";
  let selectedUnit = unitOptions[0].id;
  let selectedMode = "basic";
  let selectedSortCourse = String(SORT_CFG.courses[0].count);
  let selectedQuizFilter = "all";
  let lastPlayedType = "match";
  let timerInterval = null, startTime = 0, elapsedSec = 0;
  let matchState = {}, collectState = {}, sortState = { nextTimer: null }, quizState = {};

  function showScreen(id) {
    document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
    document.getElementById(id).classList.add("active");
    window.scrollTo({ top: 0, behavior: "instant" });
  }
  function stopTimer() {
    if (timerInterval) { clearInterval(timerInterval); timerInterval = null; }
    if (sortState.nextTimer) { clearTimeout(sortState.nextTimer); sortState.nextTimer = null; }
  }

  function renderStartScreen() {
    ["match", "collect", "sort", "quiz"].forEach(t => {
      const cap = t.charAt(0).toUpperCase() + t.slice(1);
      document.getElementById("tab" + cap + "Btn").classList.toggle("active", activeGameTab === t);
      document.getElementById("panel" + cap).classList.toggle("active", activeGameTab === t);
    });
    const ug = document.getElementById("unitGrid");
    ug.innerHTML = "";
    unitOptions.forEach(u => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "select-btn" + (selectedUnit === u.id ? " selected" : "");
      btn.innerHTML = `${u.label}<span class="sub">${u.sub}</span>`;
      btn.onclick = () => { playSound("tap"); selectedUnit = u.id; renderStartScreen(); };
      ug.appendChild(btn);
    });
    const weakIds = getWeakIds().filter(id => ITEMS.some(x => x.id === id));
    document.getElementById("weakBtn").style.display = weakIds.length > 0 ? "block" : "none";
    document.getElementById("weakCount").textContent = String(weakIds.length);

    const bests = getJSON(STORAGE_BEST_KEY, {});
    const mb = bests[`match_${selectedUnit}_${selectedMode}`];
    document.getElementById("matchBestRecord").textContent = typeof mb === "number" ? `この条件のベストタイム：${mb.toFixed(1)}秒` : "まだクリア記録がありません";
    const cb = bests["collect_5"];
    document.getElementById("collectBestRecord").textContent = typeof cb === "number" ? `3つ集めチャレンジ ベストタイム：${cb.toFixed(1)}秒` : "まだクリア記録がありません";
    const sb = bests[`sort_${selectedSortCourse}`];
    document.getElementById("sortBestRecord").textContent = typeof sb === "number" ? `このコースのベストタイム：${sb.toFixed(1)}秒` : "まだクリア記録がありません";
    const qp = getJSON(STORAGE_QUIZ_KEY, { solved: [], wrong: [] });
    document.getElementById("quizProgressInfo").textContent = `正解済み：${qp.solved.length} / ${QUIZ_DATA.length}問（要復習：${qp.wrong.length}問）`;
  }

  // モード1：マッチング
  function startMatchGame(isWeakMode = false) {
    playSound("tap"); lastPlayedType = isWeakMode ? "weak" : "match";
    let list = isWeakMode ? ITEMS.filter(x => getWeakIds().includes(x.id))
      : selectedUnit === "ALL" ? shuffle(ITEMS).slice(0, 10) : ITEMS.filter(x => x.unit === selectedUnit);
    if (!list.length) { renderStartScreen(); return; }

    matchState = {
      isWeakMode, playedList: [...list], queue: shuffle(list), currentBatch: [],
      selectedLeft: null, selectedRight: null, matchedInBatch: 0, missCount: 0,
      combo: 0, maxCombo: 0, missedSet: new Set(), hintTimer: null
    };
    const hm = { basic: "基本定義・症状", exam: "検査所見・病態", clinical: "国試・OT臨床ポイント" };
    document.getElementById("rightColHeader").textContent = hm[selectedMode];
    document.getElementById("matchCombo").textContent = "0";
    document.getElementById("hintToast").classList.remove("show");
    showScreen("matchPlayScreen");
    stopTimer(); startTime = performance.now();
    document.getElementById("matchTimer").textContent = "0.0";
    timerInterval = setInterval(() => {
      elapsedSec = (performance.now() - startTime) / 1000;
      document.getElementById("matchTimer").textContent = elapsedSec.toFixed(1);
    }, 100);
    nextMatchBatch();
  }

  function nextMatchBatch() {
    if (!matchState.queue.length) {
      stopTimer(); elapsedSec = (performance.now() - startTime) / 1000; playSound("clear");
      const isNew = !matchState.isWeakMode && updateBestTime(`match_${selectedUnit}_${selectedMode}`, elapsedSec);
      const missed = matchState.playedList.filter(x => matchState.missedSet.has(x.id));
      renderResultScreen({ timeSec: elapsedSec, misses: matchState.missCount, isNewRecord: isNew, thirdLabel: "最大連続", thirdValue: `${matchState.maxCombo}回`, missedList: missed, topicPool: missed.length ? missed : matchState.playedList });
      return;
    }
    const batch = matchState.queue.slice(0, 5);
    matchState.queue = matchState.queue.slice(5);
    matchState.currentBatch = batch; matchState.matchedInBatch = 0;
    matchState.selectedLeft = null; matchState.selectedRight = null;
    updateMatchRem();
    const lc = document.getElementById("leftCol"), rc = document.getElementById("rightCol");
    lc.innerHTML = ""; rc.innerHTML = "";
    shuffle(batch).forEach(item => {
      const d = document.createElement("div"); d.className = "card"; d.textContent = item.name; d.dataset.id = item.id;
      d.onclick = () => selectMatch("left", d, item); lc.appendChild(d);
    });
    shuffle(batch).forEach(item => {
      const d = document.createElement("div"); d.className = "card answer-card"; d.textContent = item[selectedMode]; d.dataset.id = item.id;
      d.onclick = () => selectMatch("right", d, item); rc.appendChild(d);
    });
  }

  function updateMatchRem() {
    document.getElementById("matchRemaining").textContent = String(matchState.queue.length + (matchState.currentBatch.length - matchState.matchedInBatch));
  }

  function selectMatch(side, el, item) {
    if (el.classList.contains("correct")) return;
    playSound("tap");
    if (side === "left") { if (matchState.selectedLeft) matchState.selectedLeft.el.classList.remove("selected"); matchState.selectedLeft = { el, item }; }
    else { if (matchState.selectedRight) matchState.selectedRight.el.classList.remove("selected"); matchState.selectedRight = { el, item }; }
    el.classList.add("selected");
    if (matchState.selectedLeft && matchState.selectedRight) {
      const l = matchState.selectedLeft, r = matchState.selectedRight;
      matchState.selectedLeft = null; matchState.selectedRight = null;
      if (l.el.dataset.id === r.el.dataset.id) {
        playSound("ok");
        l.el.classList.remove("selected"); r.el.classList.remove("selected");
        l.el.classList.add("correct"); r.el.classList.add("correct");
        matchState.combo++; matchState.maxCombo = Math.max(matchState.maxCombo, matchState.combo);
        document.getElementById("matchCombo").textContent = String(matchState.combo);
        if (matchState.isWeakMode && !matchState.missedSet.has(l.item.id)) removeWeakId(l.item.id);
        matchState.matchedInBatch++; updateMatchRem();
        if (matchState.matchedInBatch === matchState.currentBatch.length) setTimeout(nextMatchBatch, 300);
      } else {
        playSound("ng"); matchState.missCount++; matchState.combo = 0;
        document.getElementById("matchCombo").textContent = "0";
        matchState.missedSet.add(l.item.id); addWeakId(l.item.id);
        l.el.classList.remove("selected"); r.el.classList.remove("selected");
        l.el.classList.add("wrong"); r.el.classList.add("wrong");
        setTimeout(() => { l.el.classList.remove("wrong"); r.el.classList.remove("wrong"); }, 380);
        const toast = document.getElementById("hintToast");
        toast.textContent = `💡 ${l.item.name}：${l.item.clinical}`; toast.classList.add("show");
        if (matchState.hintTimer) clearTimeout(matchState.hintTimer);
        matchState.hintTimer = setTimeout(() => toast.classList.remove("show"), 3600);
      }
    }
  }

  // モード2：3つ集め
  function startCollectGame() {
    playSound("tap"); lastPlayedType = "collect";
    collectState = { order: shuffle(COLLECT_THEMES), idx: 0, cards: [], selected: new Set(), missCount: 0, isLocked: false };
    document.getElementById("collectMiss").textContent = "0";
    showScreen("collectPlayScreen");
    stopTimer(); startTime = performance.now();
    document.getElementById("collectTimer").textContent = "0.0";
    timerInterval = setInterval(() => {
      elapsedSec = (performance.now() - startTime) / 1000;
      document.getElementById("collectTimer").textContent = elapsedSec.toFixed(1);
    }, 100);
    loadCollectQ();
  }

  function loadCollectQ() {
    const th = collectState.order[collectState.idx];
    collectState.selected = new Set(); collectState.isLocked = false;
    collectState.cards = shuffle([...th.correct.map((t, i) => ({ id: "ok_" + i, text: t, ok: true })), ...th.dummy.map((t, i) => ({ id: "ng_" + i, text: t, ok: false }))]);
    document.getElementById("collectProgress").textContent = `第${collectState.idx + 1}問 / 全${COLLECT_THEMES.length}問`;
    document.getElementById("collectTargetTitle").textContent = th.title;
    document.getElementById("collectSelectCount").textContent = "選択中: 0 / 3";
    const fb = document.getElementById("collectFeedback"); fb.className = "collect-feedback"; fb.textContent = "";
    renderCollectCards();
  }

  function renderCollectCards() {
    const g = document.getElementById("collectGrid"); g.innerHTML = "";
    collectState.cards.forEach(c => {
      const b = document.createElement("button"); b.type = "button";
      b.className = "collect-card" + (collectState.selected.has(c.id) ? " selected" : "");
      b.dataset.id = c.id; b.textContent = c.text;
      b.onclick = () => {
        if (collectState.isLocked) return;
        playSound("tap");
        if (collectState.selected.has(c.id)) collectState.selected.delete(c.id);
        else if (collectState.selected.size < 3) collectState.selected.add(c.id);
        document.getElementById("collectSelectCount").textContent = `選択中: ${collectState.selected.size} / 3`;
        renderCollectCards();
        if (collectState.selected.size === 3) judgeCollect();
      };
      g.appendChild(b);
    });
  }

  function judgeCollect() {
    collectState.isLocked = true;
    const th = collectState.order[collectState.idx];
    const chosen = collectState.cards.filter(c => collectState.selected.has(c.id));
    const wrongs = chosen.filter(c => !c.ok);
    const fb = document.getElementById("collectFeedback");
    document.querySelectorAll("#collectGrid .collect-card").forEach(el => {
      if (collectState.selected.has(el.dataset.id)) {
        el.classList.remove("selected");
        const obj = collectState.cards.find(c => c.id === el.dataset.id);
        el.classList.add(obj.ok ? "correct" : "wrong");
      }
    });
    if (!wrongs.length) {
      playSound("ok"); fb.className = "collect-feedback show-ok"; fb.textContent = `⭕ 正解！${th.exp}`;
      setTimeout(() => {
        collectState.idx++;
        if (collectState.idx >= collectState.order.length) {
          stopTimer(); elapsedSec = (performance.now() - startTime) / 1000; playSound("clear");
          const isNew = updateBestTime("collect_5", elapsedSec);
          renderResultScreen({ timeSec: elapsedSec, misses: collectState.missCount, isNewRecord: isNew, thirdLabel: "クリア問題数", thirdValue: `全${COLLECT_THEMES.length}問`, missedList: [], topicPool: ITEMS });
        } else loadCollectQ();
      }, 900);
    } else {
      playSound("ng"); collectState.missCount++;
      document.getElementById("collectMiss").textContent = String(collectState.missCount);
      fb.className = "collect-feedback show-ng";
      fb.textContent = `❌ 不正解！「${wrongs[0].text}」は違います。最初からやり直し！`;
      setTimeout(() => { collectState.order = shuffle(COLLECT_THEMES); collectState.idx = 0; loadCollectQ(); }, 1800);
    }
  }

  // モード3：高速2択仕分け
  function startSortGame() {
    playSound("tap"); lastPlayedType = "sort";
    const n = Number(selectedSortCourse);
    const qs = shuffle(SORT_ITEMS).slice(0, n);
    sortState = { course: selectedSortCourse, questions: qs, index: 0, missCount: 0, combo: 0, maxCombo: 0, isLocked: false, nextTimer: null };
    document.getElementById("sortCombo").textContent = "0";
    showScreen("sortPlayScreen");
    stopTimer(); startTime = performance.now();
    document.getElementById("sortTimer").textContent = "0.0";
    timerInterval = setInterval(() => {
      elapsedSec = (performance.now() - startTime) / 1000;
      document.getElementById("sortTimer").textContent = elapsedSec.toFixed(1);
    }, 100);
    renderSortQ();
  }

  function renderSortQ() {
    const q = sortState.questions[sortState.index];
    document.getElementById("sortProgress").textContent = `第${sortState.index + 1}問 / 全${sortState.questions.length}問`;
    document.getElementById("sortMainText").textContent = q.text;
    document.getElementById("sortSubBadge").textContent = q.sub;
    document.getElementById("sortQuestionCard").classList.remove("flash-ok", "flash-ng");
    const fb = document.getElementById("sortFeedback"); fb.className = "collect-feedback"; fb.textContent = "";
  }

  function answerSort(choice) {
    if (sortState.isLocked) return;
    sortState.isLocked = true;
    const q = sortState.questions[sortState.index];
    const card = document.getElementById("sortQuestionCard"), fb = document.getElementById("sortFeedback");
    if (q.type === choice) {
      playSound("ok"); sortState.combo++; sortState.maxCombo = Math.max(sortState.maxCombo, sortState.combo);
      document.getElementById("sortCombo").textContent = String(sortState.combo);
      card.classList.add("flash-ok"); fb.className = "collect-feedback show-ok"; fb.textContent = `⭕ 正解！【${q.type}】${q.exp}`;
      sortState.nextTimer = setTimeout(advanceSort, 650);
    } else {
      playSound("ng"); sortState.missCount++; sortState.combo = 0;
      document.getElementById("sortCombo").textContent = "0";
      card.classList.add("flash-ng"); fb.className = "collect-feedback show-ng"; fb.textContent = `❌ 不正解！正解は【${q.type}】${q.exp}`;
      sortState.nextTimer = setTimeout(advanceSort, 1500);
    }
  }

  function advanceSort() {
    sortState.nextTimer = null; sortState.index++;
    if (sortState.index >= sortState.questions.length) {
      stopTimer(); elapsedSec = (performance.now() - startTime) / 1000; playSound("clear");
      const isNew = updateBestTime(`sort_${sortState.course}`, elapsedSec);
      renderResultScreen({ timeSec: elapsedSec, misses: sortState.missCount, isNewRecord: isNew, thirdLabel: "最大連続", thirdValue: `${sortState.maxCombo}回`, missedList: [], topicPool: ITEMS });
    } else { sortState.isLocked = false; renderSortQ(); }
  }

  // モード4：国試過去問
  function startQuizGame() {
    playSound("tap");
    const qp = getJSON(STORAGE_QUIZ_KEY, { solved: [], wrong: [] });
    let pool = QUIZ_DATA;
    if (selectedQuizFilter === "wrong") pool = QUIZ_DATA.filter(q => qp.wrong.includes(q.id));
    else if (selectedQuizFilter !== "all") pool = QUIZ_DATA.filter(q => String(q.difficulty) === selectedQuizFilter);
    if (!pool.length) { alert("該当する問題がありません（すべて正解済みです！）。"); return; }
    quizState = { pool, idx: 0, selected: new Set(), answered: false };
    showScreen("quizPlayScreen");
    renderQuizQ();
  }

  function renderQuizQ() {
    const q = quizState.pool[quizState.idx];
    quizState.selected = new Set(); quizState.answered = false;
    const stars = q.difficulty === 1 ? "★☆☆" : q.difficulty === 2 ? "★★☆" : "★★★";
    document.getElementById("qNumber").textContent = `問題 ${quizState.idx + 1} / ${quizState.pool.length}（${q.year}）`;
    document.getElementById("qBadge").textContent = `${stars}${q.multiSelect ? "・2つ選べ" : ""}`;
    document.getElementById("qText").textContent = q.question;
    const wrap = document.getElementById("qChoices"); wrap.innerHTML = "";
    q.choices.forEach((ch, idx) => {
      const btn = document.createElement("button"); btn.type = "button"; btn.className = "quiz-choice-btn"; btn.textContent = ch;
      btn.onclick = () => {
        if (quizState.answered) return;
        playSound("tap");
        if (q.multiSelect) {
          if (quizState.selected.has(idx)) { quizState.selected.delete(idx); btn.classList.remove("selected"); }
          else if (quizState.selected.size < 2) { quizState.selected.add(idx); btn.classList.add("selected"); }
        } else {
          quizState.selected.clear(); wrap.querySelectorAll(".quiz-choice-btn").forEach(b => b.classList.remove("selected"));
          quizState.selected.add(idx); btn.classList.add("selected");
        }
      };
      wrap.appendChild(btn);
    });
    document.getElementById("qSubmitBtn").style.display = "block";
    document.getElementById("qNextBtn").style.display = "none";
    const exp = document.getElementById("qExp"); exp.className = "quiz-exp"; exp.innerHTML = "";
  }

  document.getElementById("qSubmitBtn").onclick = () => {
    const q = quizState.pool[quizState.idx], req = q.multiSelect ? 2 : 1;
    if (quizState.selected.size !== req) { alert(q.multiSelect ? "選択肢を2つ選んでください。" : "選択肢を1つ選んでください。"); return; }
    quizState.answered = true;
    const selArr = Array.from(quizState.selected).sort((a, b) => a - b);
    const isOk = JSON.stringify(selArr) === JSON.stringify(q.answers);
    playSound(isOk ? "ok" : "ng");
    document.querySelectorAll("#qChoices .quiz-choice-btn").forEach((btn, idx) => {
      btn.classList.remove("selected");
      if (q.answers.includes(idx)) btn.classList.add("correct");
      else if (quizState.selected.has(idx)) btn.classList.add("wrong");
    });
    const qp = getJSON(STORAGE_QUIZ_KEY, { solved: [], wrong: [] });
    if (isOk) { if (!qp.solved.includes(q.id)) qp.solved.push(q.id); qp.wrong = qp.wrong.filter(id => id !== q.id); }
    else { if (!qp.wrong.includes(q.id)) qp.wrong.push(q.id); }
    setJSON(STORAGE_QUIZ_KEY, qp);
    const exp = document.getElementById("qExp");
    exp.className = "quiz-exp " + (isOk ? "show-ok" : "show-ng");
    exp.innerHTML = `<strong>${isOk ? "⭕ 正解！" : "❌ 不正解"}</strong><br>${q.explanation}`;
    document.getElementById("qSubmitBtn").style.display = "none";
    const nb = document.getElementById("qNextBtn"); nb.style.display = "block";
    nb.textContent = quizState.idx + 1 < quizState.pool.length ? "次の問題へ ▶" : "演習を終了してタイトルへ";
    nb.onclick = () => { playSound("tap"); if (quizState.idx + 1 < quizState.pool.length) { quizState.idx++; renderQuizQ(); } else { renderStartScreen(); showScreen("startScreen"); } };
  };

  // リザルト画面
  function renderResultScreen({ timeSec, misses, isNewRecord, thirdLabel, thirdValue, missedList, topicPool }) {
    let rank = "B", sub = "粘り強くクリアできました！ミスを見直してリベンジしよう！";
    if (misses === 0) { rank = "S"; sub = `パーフェクト！${CFG.title}の理解がバッチリ定着しています！`; }
    else if (misses <= 2) { rank = "A"; sub = "素晴らしい！あと少しでパーフェクトクリアです！"; }
    document.getElementById("newRecordBadge").style.display = isNewRecord ? "inline-block" : "none";
    const rb = document.getElementById("rankBadge"); rb.textContent = rank; rb.className = `rank-badge ${rank}`;
    document.getElementById("resultSub").textContent = sub;
    document.getElementById("finalTime").textContent = `${timeSec.toFixed(1)}秒`;
    document.getElementById("finalMiss").textContent = `${misses}回`;
    document.getElementById("finalThirdLabel").textContent = thirdLabel;
    document.getElementById("finalThirdValue").textContent = thirdValue;

    const topic = topicPool[Math.floor(Math.random() * topicPool.length)];
    document.getElementById("topicTarget").textContent = `お題：${topic.name}`;
    const ta = document.getElementById("topicAnswer"); ta.classList.remove("open");
    ta.innerHTML = `<div><strong>基本定義：</strong>${topic.basic}</div><div><strong>検査・病態：</strong>${topic.exam}</div><div style="margin-top:4px; color:var(--primary);"><strong>💡 国試・OT臨床ポイント：</strong>${topic.clinical}</div>`;

    const ms = document.getElementById("missSection");
    if (missedList.length) {
      ms.style.display = "block";
      document.getElementById("missList").innerHTML = missedList.map(x => `<div class="miss-item"><div class="miss-name">${x.name}</div><div><strong>特徴：</strong>${x.basic}</div><div><strong>所見：</strong>${x.exam}</div><div style="color:var(--muted); margin-top:2px;">💡 ${x.clinical}</div></div>`).join("");
    } else ms.style.display = "none";
    showScreen("resultScreen");
  }

  // イベント登録
  document.getElementById("soundToggle").onclick = e => { soundOn = !soundOn; e.target.textContent = soundOn ? "🔊 音 ON" : "🔇 音 OFF"; if (soundOn) playSound("tap"); };
  document.getElementById("tabMatchBtn").onclick = () => { playSound("tap"); activeGameTab = "match"; renderStartScreen(); };
  document.getElementById("tabCollectBtn").onclick = () => { playSound("tap"); activeGameTab = "collect"; renderStartScreen(); };
  document.getElementById("tabSortBtn").onclick = () => { playSound("tap"); activeGameTab = "sort"; renderStartScreen(); };
  document.getElementById("tabQuizBtn").onclick = () => { playSound("tap"); activeGameTab = "quiz"; renderStartScreen(); };

  document.querySelectorAll(".mode-btn").forEach(b => b.onclick = () => {
    playSound("tap"); document.querySelectorAll(".mode-btn").forEach(x => x.classList.remove("selected"));
    b.classList.add("selected"); selectedMode = b.dataset.mode; renderStartScreen();
  });
  document.querySelectorAll(".sort-course-btn").forEach(b => b.onclick = () => {
    playSound("tap"); document.querySelectorAll(".sort-course-btn").forEach(x => x.classList.remove("selected"));
    b.classList.add("selected"); selectedSortCourse = b.dataset.course; renderStartScreen();
  });
  document.querySelectorAll("#quizFilterChips .filter-chip").forEach(c => c.onclick = () => {
    playSound("tap"); document.querySelectorAll("#quizFilterChips .filter-chip").forEach(x => x.classList.remove("active"));
    c.classList.add("active"); selectedQuizFilter = c.dataset.filter;
  });

  document.getElementById("startMatchBtn").onclick = () => startMatchGame(false);
  document.getElementById("weakBtn").onclick = () => startMatchGame(true);
  document.getElementById("startCollectBtn").onclick = () => startCollectGame();
  document.getElementById("startSortBtn").onclick = () => startSortGame();
  document.getElementById("startQuizBtn").onclick = () => startQuizGame();
  document.getElementById("sortOpt1Btn").onclick = () => answerSort(SORT_CFG.opt1.value);
  document.getElementById("sortOpt2Btn").onclick = () => answerSort(SORT_CFG.opt2.value);

  ["quitMatchBtn", "quitCollectBtn", "quitSortBtn", "quitQuizBtn", "backHomeBtn"].forEach(id => {
    document.getElementById(id).onclick = () => { stopTimer(); playSound("tap"); renderStartScreen(); showScreen("startScreen"); };
  });
  document.getElementById("toggleTopicAnswer").onclick = () => { playSound("tap"); document.getElementById("topicAnswer").classList.toggle("open"); };
  document.getElementById("retryBtn").onclick = () => {
    if (lastPlayedType === "collect") startCollectGame();
    else if (lastPlayedType === "sort") startSortGame();
    else if (lastPlayedType === "weak") { getWeakIds().length ? startMatchGame(true) : (renderStartScreen(), showScreen("startScreen")); }
    else startMatchGame(false);
  };

  renderStartScreen();
})();