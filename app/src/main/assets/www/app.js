let D = QT_DATA;            // data ya sasa / current dataset
let currentLevel = "qt";
let currentSubject = "ALL";
let currentSearch = "";
let quizIndex = 0;
let quizScore = 0;

// bi(x): show Swahili + English / onyesha Kiswahili + Kiingereza
const bi = x => typeof x === "string" ? x : `<span class="sw">${x.sw}</span>${x.en ? `<span class="en">${x.en}</span>` : ""}`;
// txt(x): plain text for search / maandishi kwa ajili ya kutafuta
const txt = x => typeof x === "string" ? x : `${x.sw} ${x.en || ""}`;
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : v; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
};

document.addEventListener("DOMContentLoaded", () => {
  initLevel();
  initTabs();
  initSearch();
  initSolver();
  setLevel(store.get("level", "qt"));
});

function initLevel() {
  document.querySelectorAll(".level-btn").forEach(b =>
    b.addEventListener("click", () => setLevel(b.dataset.level)));
}

function setLevel(level) {
  currentLevel = level === "f4" ? "f4" : "qt";
  store.set("level", currentLevel);
  D = currentLevel === "f4" ? F4_DATA : QT_DATA;
  currentSubject = "ALL";
  document.querySelectorAll(".level-btn").forEach(b =>
    b.classList.toggle("active", b.dataset.level === currentLevel));
  document.getElementById("subtitle").textContent = currentLevel === "f4"
    ? "Masomo Yote ya Kidato cha Nne • Mada, Mbinu, Mitihani & AI Solver"
    : "Mada Muhimu, Mbinu za Kujibu & Maswali Yanayojirudia Kila Mwaka";
  initSubjectFilter();
  quizIndex = 0; quizScore = 0;
  examStop();
  renderAll();
  renderQuiz();
  renderExamStart();
}

function initSubjectFilter() {
  const select = document.getElementById("subjectSelect");
  select.innerHTML = '<option value="ALL">Masomo Yote / All Subjects</option>';
  if (!select.dataset.bound) {
    select.addEventListener("change", (e) => {
      currentSubject = e.target.value;
      renderAll(); quizIndex = 0; quizScore = 0; renderQuiz(); renderExamStart();
    });
    select.dataset.bound = "1";
  }
  D.subjects.forEach(subj => {
    const opt = document.createElement("option");
    opt.value = subj;
    opt.textContent = subj;
    select.appendChild(opt);
  });
}

function initTabs() {
  const buttons = document.querySelectorAll(".tab-btn");
  const panels = document.querySelectorAll(".tab-panel");
  const filterBar = document.getElementById("subjectFilterBar");

  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      buttons.forEach(b => b.classList.remove("active"));
      panels.forEach(p => p.classList.remove("active"));

      btn.classList.add("active");
      const target = btn.dataset.tab;
      document.getElementById(`tab-${target}`).classList.add("active");

      filterBar.style.display = (["topics","recurring","quiz","exam"].includes(target)) ? "flex" : "none";
    });
  });
}

function initSearch() {
  const input = document.getElementById("searchInput");
  input.addEventListener("input", (e) => {
    currentSearch = e.target.value.toLowerCase().trim();
    renderAll();
  });
}

function matchesFilter(subject, textBlob) {
  const subjMatch = currentSubject === "ALL" || subject === currentSubject;
  const searchMatch = !currentSearch || textBlob.toLowerCase().includes(currentSearch);
  return subjMatch && searchMatch;
}

function renderAll() {
  renderTopics();
  renderTechniques();
  renderRecurring();
}

function renderTopics() {
  const container = document.getElementById("topicsContainer");
  const filtered = D.topics.filter(t =>
    matchesFilter(t.subject, `${t.subject} ${t.title} ${txt(t.summary)} ${t.keyPoints.map(txt).join(" ")}`)
  );

  if (!filtered.length) {
    container.innerHTML = `<div class="card"><p>Hakuna mada iliyopatikana kwa kigezo ulichochagua. / No topic found for your filter.</p></div>`;
    return;
  }

  container.innerHTML = filtered.map(t => `
    <article class="card">
      <span class="card-tag">${t.subject}</span>
      <h3>${t.title}</h3>
      <p>${bi(t.summary)}</p>
      <ul>
        ${t.keyPoints.map(pt => `<li>${bi(pt)}</li>`).join("")}
      </ul>
    </article>
  `).join("");
}

function renderTechniques() {
  const container = document.getElementById("techniquesContainer");
  const filtered = D.techniques.filter(tech =>
    !currentSearch || `${tech.command} ${txt(tech.meaning)} ${txt(tech.strategy)} ${txt(tech.example)}`.toLowerCase().includes(currentSearch)
  );

  container.innerHTML = filtered.map(tech => `
    <article class="card">
      <span class="card-tag">Neno Elekezi / Command Word</span>
      <h3>${tech.command}</h3>
      <p><strong>Maana / Meaning:</strong> ${bi(tech.meaning)}</p>
      <p style="margin-top:6px;"><strong>Mbinu ya Kujibu / Answering Strategy:</strong> ${bi(tech.strategy)}</p>
      <div class="answer-box"><strong>Mfano / Example:</strong> ${bi(tech.example)}</div>
    </article>
  `).join("");
}

function renderRecurring() {
  const container = document.getElementById("recurringContainer");
  const filtered = D.recurringQuestions.filter(q =>
    matchesFilter(q.subject, `${q.subject} ${q.question} ${txt(q.modelAnswer)} ${txt(q.markingGuide)}`)
  );

  if (!filtered.length) {
    container.innerHTML = `<div class="card"><p>Hakuna swali lililopatikana kwa somo au utafutaji huu. / No question found for this subject or search.</p></div>`;
    return;
  }

  container.innerHTML = filtered.map((q, idx) => `
    <div class="accordion-item" id="rec-${idx}">
      <button class="accordion-header" onclick="toggleAccordion('rec-${idx}')">
        <div>
          <span class="card-tag">${q.subject}</span>
          <div>${q.question}</div>
        </div>
        <span class="freq-pill">${bi(q.frequency)}</span>
      </button>
      <div class="accordion-body">
        <p style="margin-top:10px;"><strong>Mgawanyo wa Alama / Marking Guide:</strong> ${bi(q.markingGuide)}</p>
        <div class="answer-box">
          <strong>Mwongozo wa Jibu Kamili / Full Model Answer:</strong><br/>
          <pre style="white-space:pre-wrap; font-family:inherit; margin-top:6px;">${bi(q.modelAnswer)}</pre>
        </div>
      </div>
    </div>
  `).join("");
}

function toggleAccordion(id) {
  const el = document.getElementById(id);
  el.classList.toggle("open");
}

function quizPool() {
  return D.quiz.filter(q => currentSubject === "ALL" || !q.subject || q.subject === currentSubject);
}

function renderQuiz() {
  const container = document.getElementById("quizContainer");
  const pool = quizPool();
  if (!pool.length) {
    container.innerHTML = `<p>Hakuna maswali kwa somo hili bado. / No questions for this subject yet.</p>`;
    return;
  }
  if (quizIndex >= pool.length) {
    container.innerHTML = `
      <h3>Umekamilisha Mazoezi! / Quiz complete!</h3>
      <p style="margin:10px 0;">Alama zako / Your score: <strong>${quizScore} kati ya / out of ${pool.length}</strong></p>
      <button class="btn-primary" onclick="restartQuiz()">Rudia Mazoezi / Try Again</button>
    `;
    return;
  }

  const q = pool[quizIndex];
  container.innerHTML = `
    <span class="card-tag">${q.subject ? q.subject + " • " : ""}Swali / Question ${quizIndex + 1} / ${pool.length}</span>
    <h3 style="margin-bottom:12px;">${bi(q.question)}</h3>
    <div id="quizOptions">
      ${q.options.map((opt, i) => `
        <button class="quiz-option" onclick="selectOption(${i})">${bi(opt)}</button>
      `).join("")}
    </div>
    <div id="quizFeedback" style="margin-top:12px;"></div>
  `;
}

function selectOption(selected) {
  const q = quizPool()[quizIndex];
  const buttons = document.querySelectorAll(".quiz-option");
  buttons.forEach((btn, i) => {
    btn.disabled = true;
    if (i === q.answer) btn.classList.add("correct");
    if (i === selected && selected !== q.answer) btn.classList.add("wrong");
  });

  if (selected === q.answer) quizScore++;

  const feedback = document.getElementById("quizFeedback");
  feedback.innerHTML = `
    <div class="answer-box">${bi(q.explanation)}</div>
    <button class="btn-primary" onclick="nextQuiz()">Swali Linalofuata / Next Question</button>
  `;
}

function nextQuiz() {
  quizIndex++;
  renderQuiz();
}

function restartQuiz() {
  quizIndex = 0;
  quizScore = 0;
  renderQuiz();
}

/* =========================================================
   MOCK EXAM / MTIHANI WA MAJARIBIO
   ========================================================= */
let exam = null, examTimer = null;

const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// NECTA CSEE grading / Madaraja
function necta(p) { return p >= 75 ? "A" : p >= 65 ? "B" : p >= 45 ? "C" : p >= 30 ? "D" : "F"; }

function examStop() { if (examTimer) clearInterval(examTimer); examTimer = null; exam = null; }

function renderExamStart() {
  const box = document.getElementById("examContainer");
  if (!box) return;
  examStop();
  const pool = quizPool();
  const best = store.get(`best-${currentLevel}-${currentSubject}`, "");
  if (pool.length < 2) { box.innerHTML = "<p>Hakuna maswali ya kutosha. / Not enough questions.</p>"; return; }
  const max = Math.min(pool.length, 20);
  box.innerHTML = `
    <h3>Mtihani wa Majaribio / Mock Exam</h3>
    <p>Somo / Subject: <strong>${currentSubject === "ALL" ? "Mchanganyiko / Mixed" : currentSubject}</strong> • Maswali yanayopatikana: ${pool.length}</p>
    <p class="sw-en-note">Muda: dakika 1 kwa swali. Alama hupangwa kwa daraja la NECTA: A 75+, B 65–74, C 45–64, D 30–44, F chini ya 30.</p>
    ${best ? `<p>Rekodi yako bora / Your best: <strong>${best}</strong></p>` : ""}
    <div class="tool-row"><label>Idadi ya maswali / Questions
      <select id="examCount">${[5, 10, 15, 20].filter(n => n <= max).concat(max > 20 || [5,10,15,20].includes(max) ? [] : [max]).map(n => `<option value="${n}">${n}</option>`).join("")}</select></label></div>
    <button class="btn-primary" onclick="examStart()">Anza Mtihani / Start Exam</button>`;
}

function examStart() {
  const n = parseInt(document.getElementById("examCount").value, 10);
  const qs = shuffle(quizPool()).slice(0, n).map(q => {
    const order = shuffle(q.options.map((o, i) => i));
    return { q, order, picked: null };
  });
  exam = { qs, left: n * 60, i: 0 };
  examTimer = setInterval(() => {
    if (!exam) return;
    exam.left--;
    const t = document.getElementById("examTime");
    if (t) t.textContent = fmtTime(exam.left);
    if (exam.left <= 0) examFinish();
  }, 1000);
  renderExamQ();
}

const fmtTime = s => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

function renderExamQ() {
  const box = document.getElementById("examContainer");
  const item = exam.qs[exam.i];
  box.innerHTML = `
    <div class="timer"><span>Swali ${exam.i + 1}/${exam.qs.length}</span><span id="examTime">${fmtTime(exam.left)}</span></div>
    <span class="card-tag">${item.q.subject || ""}</span>
    <h3 style="margin-bottom:12px;">${bi(item.q.question)}</h3>
    ${item.order.map((oi, pos) => `<button class="quiz-option ${item.picked === pos ? "correct" : ""}" onclick="examPick(${pos})">${bi(item.q.options[oi])}</button>`).join("")}
    <div class="tool-row" style="margin-top:12px">
      <button class="btn-primary" ${exam.i === 0 ? "disabled" : ""} onclick="examGo(-1)">⟵ Nyuma</button>
      ${exam.i < exam.qs.length - 1
        ? `<button class="btn-primary" onclick="examGo(1)">Mbele ⟶</button>`
        : `<button class="btn-primary" onclick="examFinish()">Maliza / Submit</button>`}
    </div>`;
}

function examPick(pos) { exam.qs[exam.i].picked = pos; renderExamQ(); }
function examGo(d) { exam.i = Math.max(0, Math.min(exam.qs.length - 1, exam.i + d)); renderExamQ(); }

function examFinish() {
  if (!exam) return;
  const qs = exam.qs;
  let score = 0;
  const review = qs.map((it, k) => {
    const correctPos = it.order.indexOf(it.q.answer);
    const ok = it.picked === correctPos;
    if (ok) score++;
    return `<div class="review-item"><strong>${k + 1}.</strong> ${bi(it.q.question)}<br/>
      ${ok ? '<span class="ok">✔ Sahihi</span>' : `<span class="bad">✘ ${it.picked === null ? "Hukujibu" : "Si sahihi"}</span> — Jibu: <strong>${bi(it.q.options[it.q.answer])}</strong>`}
      <br/><span class="sw-en-note">${bi(it.q.explanation)}</span></div>`;
  }).join("");
  const pct = Math.round(score / qs.length * 100);
  const key = `best-${currentLevel}-${currentSubject}`;
  const prev = parseInt(store.get(key, "0"), 10) || 0;
  if (pct > prev) store.set(key, `${pct}% (${necta(pct)})`);
  examStop();
  document.getElementById("examContainer").innerHTML = `
    <h3>Matokeo / Results</h3>
    <div class="grade">${necta(pct)}</div>
    <p><strong>${score} / ${qs.length}</strong> (${pct}%)</p>
    ${review}
    <button class="btn-primary" onclick="renderExamStart()" style="margin-top:12px">Jaribu Tena / Try Again</button>`;
}

/* =========================================================
   AI SOLVER (offline) — hatua kwa hatua
   ========================================================= */
const f = n => { const r = Math.round(n * 10000) / 10000; return String(r); };
const SOLVERS = {
  linear: { label: "Mlinganyo: ax + b = c", fields: [["a", "a"], ["b", "b"], ["c", "c"]], run: ([a, b, c]) => {
    if (a === 0) return err("a haiwezi kuwa 0 / a cannot be 0");
    const x = (c - b) / a;
    return ok([`${f(a)}x + ${f(b)} = ${f(c)}`, `${f(a)}x = ${f(c)} − ${f(b)} = ${f(c - b)}`, `x = ${f(c - b)} ÷ ${f(a)}`], `x = ${f(x)}`);
  } },
  simul: { label: "Simultaneous: a₁x + b₁y = c₁ ; a₂x + b₂y = c₂", fields: [["a₁"], ["b₁"], ["c₁"], ["a₂"], ["b₂"], ["c₂"]], run: ([a1, b1, c1, a2, b2, c2]) => {
    const D = a1 * b2 - a2 * b1;
    if (D === 0) return err("Hakuna jibu la kipekee (mistari inalingana au haikutani). / No unique solution.");
    const x = (c1 * b2 - c2 * b1) / D, y = (a1 * c2 - a2 * c1) / D;
    return ok([
      `Mlingano 1: ${f(a1)}x + ${f(b1)}y = ${f(c1)}; Mlingano 2: ${f(a2)}x + ${f(b2)}y = ${f(c2)}`,
      `Zidisha (1) kwa ${f(b2)} na (2) kwa ${f(b1)} ili y ifanane, kisha toa: (${f(a1)}×${f(b2)} − ${f(a2)}×${f(b1)})x = ${f(c1)}×${f(b2)} − ${f(c2)}×${f(b1)}`,
      `${f(D)}x = ${f(c1 * b2 - c2 * b1)} ⇒ x = ${f(x)}`,
      `Weka x kwenye (1): ${f(a1)}(${f(x)}) + ${f(b1)}y = ${f(c1)} ⇒ y = ${f(y)}`,
      `Kagua (2): ${f(a2)}(${f(x)}) + ${f(b2)}(${f(y)}) = ${f(a2 * x + b2 * y)} ✔`], `x = ${f(x)}, y = ${f(y)}`);
  } },
  quad: { label: "Quadratic: ax² + bx + c = 0", fields: [["a"], ["b"], ["c"]], run: ([a, b, c]) => {
    if (a === 0) return err("a haiwezi kuwa 0 / a cannot be 0");
    const D = b * b - 4 * a * c;
    const st = [`Discriminant D = b² − 4ac = ${f(b)}² − 4(${f(a)})(${f(c)}) = ${f(D)}`];
    if (D < 0) return ok(st.concat("D < 0 ⇒ hakuna mizizi halisi / no real roots"), "Hakuna mizizi halisi / No real roots");
    const r = Math.sqrt(D), x1 = (-b + r) / (2 * a), x2 = (-b - r) / (2 * a);
    st.push(`x = (−b ± √D) / 2a = (${f(-b)} ± √${f(D)}) / ${f(2 * a)}`);
    if (D === 0) return ok(st, `x = ${f(x1)} (mzizi mmoja / repeated root)`);
    st.push(`x₁ = (${f(-b)} + ${f(r)}) / ${f(2 * a)} = ${f(x1)}`, `x₂ = (${f(-b)} − ${f(r)}) / ${f(2 * a)} = ${f(x2)}`);
    return ok(st, `x = ${f(x1)} au / or x = ${f(x2)}`);
  } },
  simple: { label: "Simple Interest: I = PRT/100", fields: [["P (Tsh)"], ["R (%)"], ["T (miaka)"]], run: ([P, R, T]) => {
    const I = P * R * T / 100;
    return ok([`I = (P × R × T) / 100`, `I = (${f(P)} × ${f(R)} × ${f(T)}) / 100 = ${f(I)}`, `Amount A = P + I = ${f(P)} + ${f(I)} = ${f(P + I)}`], `I = Tsh ${f(I)}; A = Tsh ${f(P + I)}`);
  } },
  compound: { label: "Compound Interest: A = P(1 + R/100)ᵀ", fields: [["P (Tsh)"], ["R (%)"], ["T (miaka)"]], run: ([P, R, T]) => {
    const A = P * Math.pow(1 + R / 100, T);
    return ok([`A = P(1 + R/100)ᵀ`, `A = ${f(P)} × (1 + ${f(R)}/100)^${f(T)} = ${f(A)}`, `Interest = A − P = ${f(A - P)}`], `A = Tsh ${f(A)}; Interest = Tsh ${f(A - P)}`);
  } },
  profit: { label: "Profit / Loss %", fields: [["Cost Price"], ["Selling Price"]], run: ([cp, sp]) => {
    if (cp <= 0) return err("Cost price lazima iwe kubwa kuliko 0");
    const d = sp - cp, p = Math.abs(d) / cp * 100;
    return ok([`${d >= 0 ? "Profit" : "Loss"} = |SP − CP| = |${f(sp)} − ${f(cp)}| = ${f(Math.abs(d))}`, `% = (${d >= 0 ? "Profit" : "Loss"} / CP) × 100 = (${f(Math.abs(d))} / ${f(cp)}) × 100`], `${d >= 0 ? "Profit" : "Loss"} = ${f(Math.abs(d))} (${f(p)}%)`);
  } },
  pyth: { label: "Pythagoras: tafuta hypotenuse c (kutoka a na b)", fields: [["a"], ["b"]], run: ([a, b]) => {
    const c = Math.sqrt(a * a + b * b);
    return ok([`c² = a² + b²`, `c² = ${f(a)}² + ${f(b)}² = ${f(a * a + b * b)}`, `c = √${f(a * a + b * b)}`], `c = ${f(c)}`);
  } },
  leg: { label: "Pythagoras: tafuta upande a (kutoka c na b)", fields: [["c (hypotenuse)"], ["b"]], run: ([c, b]) => {
    if (c <= b) return err("c lazima iwe kubwa kuliko b / c must be longer than b");
    const a = Math.sqrt(c * c - b * b);
    return ok([`a² = c² − b²`, `a² = ${f(c)}² − ${f(b)}² = ${f(c * c - b * b)}`], `a = ${f(a)}`);
  } },
  stats: { label: "Statistics: mean, median, mode, range", text: true, run: (list) => {
    if (!list.length) return err("Weka namba zilizotenganishwa kwa koma / Enter comma-separated numbers");
    const s = list.slice().sort((x, y) => x - y), n = s.length;
    const sum = s.reduce((p, c) => p + c, 0), mean = sum / n;
    const med = n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2;
    const cnt = {}; s.forEach(v => cnt[v] = (cnt[v] || 0) + 1);
    const mx = Math.max(...Object.values(cnt));
    const mode = mx === 1 ? "hakuna / none" : Object.keys(cnt).filter(k => cnt[k] === mx).join(", ");
    return ok([`Panga: ${s.join(", ")}`, `Mean = Σx / n = ${f(sum)} / ${n} = ${f(mean)}`, `Median = thamani ya kati = ${f(med)}`, `Mode = ${mode}`, `Range = ${f(s[n - 1])} − ${f(s[0])} = ${f(s[n - 1] - s[0])}`], `Mean ${f(mean)} • Median ${f(med)} • Mode ${mode} • Range ${f(s[n - 1] - s[0])}`);
  } },
  speed: { label: "Speed = Distance / Time", fields: [["Distance"], ["Time"]], run: ([d, t]) => {
    if (t === 0) return err("Time haiwezi kuwa 0");
    return ok([`Speed = Distance ÷ Time`, `Speed = ${f(d)} ÷ ${f(t)}`], `Speed = ${f(d / t)} (kipimo / units: m/s au km/h)`);
  } },
  ohm: { label: "Physics: Ohm's Law (tafuta I na P kutoka V na R)", fields: [["V (volts)"], ["R (ohms)"]], run: ([V, R]) => {
    if (R === 0) return err("R haiwezi kuwa 0");
    const I = V / R;
    return ok([`I = V / R = ${f(V)} / ${f(R)} = ${f(I)} A`, `P = V × I = ${f(V)} × ${f(I)} = ${f(V * I)} W`], `I = ${f(I)} A; P = ${f(V * I)} W`);
  } },
  mole: { label: "Chemistry: Moles n = m / M", fields: [["Mass m (g)"], ["Molar mass M (g/mol)"]], run: ([m, M]) => {
    if (M <= 0) return err("M lazima iwe kubwa kuliko 0");
    const n = m / M;
    return ok([`n = m / M = ${f(m)} / ${f(M)} = ${f(n)} mol`, `Chembe = n × 6.02×10²³ = ${(n * 6.02e23).toExponential(3)}`], `n = ${f(n)} mol`);
  } }
};
const ok = (steps, answer) => ({ steps, answer });
const err = msg => ({ error: msg });

function initSolver() {
  const sel = document.getElementById("solverType");
  sel.innerHTML = Object.entries(SOLVERS).map(([k, v]) => `<option value="${k}">${v.label}</option>`).join("");
  sel.addEventListener("change", renderSolverFields);
  document.getElementById("solverBtn").addEventListener("click", runSolver);
  document.getElementById("askBtn").addEventListener("click", runAsk);
  document.getElementById("askInput").addEventListener("keydown", e => { if (e.key === "Enter") runAsk(); });
  renderSolverFields();
}

function renderSolverFields() {
  const sv = SOLVERS[document.getElementById("solverType").value];
  document.getElementById("solverOut").innerHTML = "";
  document.getElementById("solverFields").innerHTML = sv.text
    ? `<label>Namba (zitenganishe kwa koma) / Numbers<input id="sf0" type="text" inputmode="decimal" placeholder="4, 7, 9, 10, 15" /></label>`
    : sv.fields.map((fl, i) => `<label>${fl[0]}<input id="sf${i}" type="number" inputmode="decimal" step="any" /></label>`).join("");
}

function runSolver() {
  const sv = SOLVERS[document.getElementById("solverType").value];
  const out = document.getElementById("solverOut");
  let vals;
  if (sv.text) {
    vals = document.getElementById("sf0").value.split(/[,\s;]+/).filter(Boolean).map(Number);
    if (vals.some(isNaN)) { out.innerHTML = `<div class="answer-box">Namba tu, tafadhali. / Numbers only, please.</div>`; return; }
  } else {
    vals = sv.fields.map((_, i) => document.getElementById("sf" + i).value);
    if (vals.some(v => v === "")) { out.innerHTML = `<div class="answer-box">Jaza sehemu zote. / Fill in all fields.</div>`; return; }
    vals = vals.map(Number);
  }
  const r = sv.run(vals);
  out.innerHTML = r.error
    ? `<div class="answer-box">⚠ ${r.error}</div>`
    : `<ol class="steps">${r.steps.map(s => `<li>${s}</li>`).join("")}</ol><div class="result-box">Jibu / Answer: ${r.answer}</div>`;
}

// Answer finder: pata majibu kutoka kwenye maudhui ya app
function runAsk() {
  const q = document.getElementById("askInput").value.toLowerCase().trim();
  const out = document.getElementById("askOut");
  const words = q.split(/[^a-z0-9ăāéèàùâêôûÿçñ']+/i).filter(w => w.length > 2);
  if (!words.length) { out.innerHTML = ""; return; }
  const items = [];
  [QT_DATA, F4_DATA].forEach(ds => {
    ds.topics.forEach(t => items.push({ kind: "Mada / Topic", subject: t.subject, title: t.title, body: t.keyPoints.map(txt).join(" • "), blob: `${t.title} ${txt(t.summary)} ${t.keyPoints.map(txt).join(" ")}` }));
    ds.recurringQuestions.forEach(r => items.push({ kind: "Swali / Question", subject: r.subject, title: r.question, body: txt(r.modelAnswer), blob: `${r.question} ${txt(r.modelAnswer)} ${txt(r.markingGuide)}` }));
    ds.techniques.forEach(t => items.push({ kind: "Mbinu / Technique", subject: "", title: t.command, body: txt(t.strategy), blob: `${t.command} ${txt(t.meaning)} ${txt(t.strategy)}` }));
  });
  const scored = items.map(it => {
    const b = it.blob.toLowerCase();
    return { it, s: words.reduce((n, w) => n + (b.includes(w) ? 1 : 0) + (it.title.toLowerCase().includes(w) ? 2 : 0), 0) };
  }).filter(x => x.s > 0).sort((a, b) => b.s - a.s).slice(0, 4);
  out.innerHTML = scored.length
    ? scored.map(({ it }) => `<div class="match"><span class="card-tag">${it.kind}${it.subject ? " • " + it.subject : ""}</span><br/><strong>${it.title}</strong><br/><pre style="white-space:pre-wrap;font-family:inherit">${it.body.length > 450 ? it.body.slice(0, 450) + "…" : it.body}</pre></div>`).join("")
    : `<div class="answer-box">Hakuna kilichopatikana. Jaribu neno kuu tofauti. / Nothing found. Try another keyword.</div>`;
}
