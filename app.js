(function () {
  const $ = (id) => document.getElementById(id);
  const state = {
    domainId: null,
    domain: null,
    asked: new Set(),
    history: [],
    scores: {},
    branchState: {},
    trace: [],
    current: null,
    maxQuestions: 10
  };

  function initWizard() {
    const profSel = $("profession");
    const domSel = $("domain");

    function refreshDomains() {
      const prof = QUIZ_DATA.professions.find(p => p.id === profSel.value);
      const domains = (prof?.domains || [])
        .map(id => ({ id, label: QUIZ_DATA.domains[id]?.label || id }))
        .filter(d => QUIZ_DATA.domains[d.id]);

      domSel.replaceChildren(...domains.map(d => {
        const option = document.createElement("option");
        option.value = d.id;
        option.textContent = d.label;
        return option;
      }));
      updateMeta();
    }

    function updateMeta() {
      const domain = QUIZ_DATA.domains[domSel.value];
      $("wizardMeta").textContent = domain ? domain.description : "";
    }

    profSel.replaceChildren(...QUIZ_DATA.professions.map(p => {
      const option = document.createElement("option");
      option.value = p.id;
      option.textContent = p.label;
      return option;
    }));

    profSel.onchange = refreshDomains;
    domSel.onchange = updateMeta;
    refreshDomains();

    $("startBtn").onclick = startQuiz;
    $("submitBtn").onclick = submitAnswer;
    $("skipBtn").onclick = () => submitAnswer(true);
    $("restartBtn").onclick = () => location.reload();
  }

  function startQuiz() {
    state.domainId = $("domain").value;
    state.domain = QUIZ_DATA.domains[state.domainId];
    if (!state.domain) return;
    state.maxQuestions = Math.min(10, state.domain.questions.length);

    state.asked.clear();
    state.history = [];
    state.scores = {};
    state.branchState = {};
    state.trace = [];

    state.domain.tree.forEach(node => {
      state.branchState[node.id] = { answered: 0, targetDiff: 3, probed: 0 };
      node.children.forEach(topic => {
        state.scores[topic] = { correct: 0, total: 0, skipped: 0, sumDiff: 0 };
      });
    });

    const focus = getFocusTerms();
    if (focus.length) {
      state.trace.push(`اولویت شروع: ${focus.join("، ")}. پوشش شاخه‌ها همچنان حفظ می‌شود.`);
    }
    state.trace.push("روش انتخاب: یک پرسش آغازین از هر شاخه، سپس تنظیم پله‌ای سختی بر اساس پاسخ‌های ثبت‌شده.");

    $("wizard").classList.add("hidden");
    $("result").classList.add("hidden");
    $("quiz").classList.remove("hidden");
    nextQuestion(focus);
  }

  function getFocusTerms() {
    return $("focus").value
      .split(",")
      .map(term => term.trim().toLocaleLowerCase())
      .filter(Boolean);
  }

  function availableQuestions() {
    return state.domain.questions.filter(question => !state.asked.has(question.id));
  }

  // Transparent staircase: cover unprobed branches first, then prioritize
  // branches with fewer answered items. This is not a psychometric CAT model.
  function selectNextQuestion(focus) {
    const available = availableQuestions();
    if (!available.length) return null;

    const parents = state.domain.tree.map(node => node.id);
    const unprobed = parents.filter(parent => state.branchState[parent].probed === 0);

    if (unprobed.length) {
      let pool = available.filter(question => unprobed.includes(question.parent));

      if (focus.length) {
        const focused = pool.filter(question =>
          focus.some(term =>
            question.topic.toLocaleLowerCase().includes(term) ||
            question.parent.toLocaleLowerCase().includes(term) ||
            question.prompt.toLocaleLowerCase().includes(term)
          )
        );
        if (focused.length) pool = focused;
      }

      pool.sort((a, b) =>
        Math.abs(a.difficulty - 3) - Math.abs(b.difficulty - 3)
      );

      if (pool.length) {
        return {
          q: pool[0],
          reason: `پوشش اولیه شاخه «${pool[0].parent}» با پرسشی نزدیک به سختی میانه.`
        };
      }
    }

    const activeParents = parents.filter(parent => available.some(question => question.parent === parent));
    const targetParent = activeParents.sort((a, b) => {
      const left = state.branchState[a];
      const right = state.branchState[b];
      if (left.answered !== right.answered) return left.answered - right.answered;
      return left.probed - right.probed;
    })[0];

    let pool = available.filter(question => question.parent === targetParent);
    if (!pool.length) pool = available;

    const targetDiff = state.branchState[targetParent]?.targetDiff ?? 3;
    pool.sort((a, b) =>
      Math.abs(a.difficulty - targetDiff) - Math.abs(b.difficulty - targetDiff)
    );

    return {
      q: pool[0],
      reason: `پوشش متوازن: شاخه «${pool[0].parent}»، با اولویت شواهد کمتر و سختی هدف ${targetDiff}.`
    };
  }

  function nextQuestion(focus = []) {
    if (state.history.length >= state.maxQuestions) {
      return finish();
    }

    const pick = selectNextQuestion(focus);
    if (!pick) return finish();

    state.current = pick.q;
    state.asked.add(pick.q.id);
    renderQuestion(pick.reason);
  }

  function renderQuestion(reason) {
    const question = state.current;
    $("qDomain").textContent = state.domain.label;
    $("qTopic").textContent = `${question.parent} / ${question.topic}`;
    $("qDiff").textContent = `سختی ${question.difficulty}/5`;
    $("progress").textContent = `پرسش ${state.history.length + 1} از ${state.maxQuestions}`;
    $("qText").textContent = question.prompt;
    $("engineNote").textContent = reason;

    const wrap = $("choices");
    wrap.replaceChildren();
    wrap.dataset.selected = "";

    question.choices.forEach((choice, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "choice";
      button.textContent = choice;
      button.setAttribute("aria-pressed", "false");
      button.onclick = () => {
        wrap.querySelectorAll(".choice").forEach(option => {
          option.classList.remove("selected");
          option.setAttribute("aria-pressed", "false");
        });
        button.classList.add("selected");
        button.setAttribute("aria-pressed", "true");
        wrap.dataset.selected = String(index);
        $("submitBtn").disabled = false;
      };
      wrap.appendChild(button);
    });

    $("submitBtn").disabled = true;
  }

  function submitAnswer(skipped = false) {
    const question = state.current;
    const selected = skipped ? null : Number($("choices").dataset.selected);
    const validSelection = Number.isInteger(selected) &&
      selected >= 0 &&
      selected < question.choices.length;

    if (!skipped && !validSelection) return;

    const correct = !skipped && selected === question.answer;
    state.history.push({
      id: question.id,
      topic: question.topic,
      parent: question.parent,
      difficulty: question.difficulty,
      correct,
      skipped
    });

    if (!state.scores[question.topic]) {
      state.scores[question.topic] = { correct: 0, total: 0, skipped: 0, sumDiff: 0 };
    }

    const score = state.scores[question.topic];
    if (skipped) {
      score.skipped += 1;
    } else {
      score.total += 1;
      score.sumDiff += question.difficulty;
      if (correct) score.correct += 1;
    }

    const branch = state.branchState[question.parent];
    if (branch) {
      branch.probed += 1;

      if (skipped) {
        state.trace.push(`${question.parent}: پرسش رد شد؛ سختی هدف تغییر نکرد.`);
      } else {
        branch.answered += 1;
        branch.targetDiff = correct
          ? Math.min(5, question.difficulty + 1)
          : Math.max(1, question.difficulty - 1);

        state.trace.push(
          `${question.parent}: ${correct ? "پاسخ درست" : "پاسخ نادرست"} در سختی ${question.difficulty}؛ سختی هدف بعدی ${branch.targetDiff}.`
        );
      }
    }

    $("choices").dataset.selected = "";
    $("submitBtn").disabled = true;
    nextQuestion(getFocusTerms());
  }

  function finish() {
    $("quiz").classList.add("hidden");
    $("result").classList.remove("hidden");

    const total = state.history.length;
    const correct = state.history.filter(item => item.correct).length;
    const skipped = state.history.filter(item => item.skipped).length;
    const attempted = total - skipped;
    const incorrect = attempted - correct;

    $("summary").textContent =
      `در ${total} پرسش: ${correct} پاسخ درست، ${incorrect} پاسخ نادرست و ${skipped} پرسش ردشده. حوزه: ${state.domain.label}. این خلاصه فقط عملکرد در همین پرسش‌ها را نشان می‌دهد و آزمون معتبر سنجش سطح نیست.`;

    const profile = $("profile");
    profile.replaceChildren();

    state.domain.tree.forEach(node => {
      let correctCount = 0;
      let attemptedCount = 0;
      let skippedCount = 0;

      node.children.forEach(topic => {
        const score = state.scores[topic];
        if (score) {
          correctCount += score.correct;
          attemptedCount += score.total;
          skippedCount += score.skipped;
        }
      });

      const accuracy = attemptedCount
        ? Math.round((correctCount / attemptedCount) * 100)
        : null;

      const card = document.createElement("article");
      card.className = "card profile-card";

      const title = document.createElement("strong");
      title.textContent = node.label;

      const meta = document.createElement("p");
      meta.className = "meta";
      meta.textContent = attemptedCount
        ? `${attemptedCount} پاسخ ثبت‌شده؛ ${correctCount} درست؛ ${skippedCount} ردشده؛ دقت مشاهده‌شده ${accuracy}%.`
        : `هنوز پاسخ قابل ارزیابی ثبت نشده؛ ${skippedCount} پرسش ردشده.`;

      const bar = document.createElement("div");
      bar.className = "bar";
      bar.setAttribute("aria-hidden", "true");

      const fill = document.createElement("span");
      fill.style.width = `${accuracy ?? 0}%`;
      bar.appendChild(fill);

      card.append(title, meta, bar);
      profile.appendChild(card);
    });

    const trace = $("trace");
    trace.replaceChildren();

    const finishReason = state.history.length >= state.maxQuestions
      ? "بودجه پرسش‌ها به پایان رسید."
      : "پرسش‌های استفاده‌نشده در مخزن باقی نمانده است.";

    state.trace.concat([finishReason]).forEach(message => {
      const item = document.createElement("li");
      item.textContent = message;
      trace.appendChild(item);
    });
  }

  initWizard();
})();
