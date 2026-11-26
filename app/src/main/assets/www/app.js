let currentSubject = "ALL";
let currentSearch = "";
let quizIndex = 0;
let quizScore = 0;

// bi(x): show Swahili + English / onyesha Kiswahili + Kiingereza
const bi = x => typeof x === "string" ? x : `<span class="sw">${x.sw}</span><span class="en">${x.en}</span>`;
// txt(x): plain text for search / maandishi kwa ajili ya kutafuta
const txt = x => typeof x === "string" ? x : `${x.sw} ${x.en}`;

document.addEventListener("DOMContentLoaded", () => {
  initSubjectFilter();
  initTabs();
  initSearch();
  renderAll();
  renderQuiz();
});

function initSubjectFilter() {
  const select = document.getElementById("subjectSelect");
  QT_DATA.subjects.forEach(subj => {
    const opt = document.createElement("option");
    opt.value = subj;
    opt.textContent = subj;
    select.appendChild(opt);
  });

  select.addEventListener("change", (e) => {
    currentSubject = e.target.value;
    renderAll();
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

      filterBar.style.display = (target === "topics" || target === "recurring") ? "flex" : "none";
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
  const filtered = QT_DATA.topics.filter(t =>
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
  const filtered = QT_DATA.techniques.filter(tech =>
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
  const filtered = QT_DATA.recurringQuestions.filter(q =>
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

function renderQuiz() {
  const container = document.getElementById("quizContainer");
  if (quizIndex >= QT_DATA.quiz.length) {
    container.innerHTML = `
      <h3>Umekamilisha Mazoezi! / Quiz complete!</h3>
      <p style="margin:10px 0;">Alama zako / Your score: <strong>${quizScore} kati ya / out of ${QT_DATA.quiz.length}</strong></p>
      <button class="btn-primary" onclick="restartQuiz()">Rudia Mazoezi / Try Again</button>
    `;
    return;
  }

  const q = QT_DATA.quiz[quizIndex];
  container.innerHTML = `
    <span class="card-tag">Swali / Question ${quizIndex + 1} / ${QT_DATA.quiz.length}</span>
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
  const q = QT_DATA.quiz[quizIndex];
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
