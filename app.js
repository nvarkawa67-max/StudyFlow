(() => {
  "use strict";

  const STORAGE_KEY = "studyflow-v1";
  const RING_CIRCUMFERENCE = 2 * Math.PI * 52;

  const I18N = {
    en: {
      dir: "ltr",
      appName: "StudyFlow",
      overallProgress: "Overall progress",
      of: "of",
      lessonsDone: "lessons done",
      subjects: "Subjects",
      addSubject: "Add subject",
      editSubject: "Edit subject",
      noSubjects: "No subjects yet. Add your first course to begin.",
      studyTimer: "Study timer",
      selectSubject: "Select subject",
      start: "Start",
      pause: "Pause",
      resume: "Resume",
      reset: "Reset",
      logMinutes: "Log study minutes",
      addTime: "Add time",
      subjectTotal: "Subject total",
      allTimeTotal: "All-time total",
      goals: "Goals",
      timer: "Timer",
      dailyGoal: "Daily study goal",
      weeklyGoal: "Weekly study goal",
      minutes: "min",
      minutesToday: "minutes today",
      minutesThisWeek: "minutes this week",
      subjectName: "Subject name",
      color: "Color",
      cancel: "Cancel",
      save: "Save",
      addLesson: "Add lesson",
      lessonTitle: "Lesson / topic",
      lessons: "lessons",
      noLessons: "No lessons yet.",
      delete: "Delete",
      edit: "Edit",
      pickSubject: "Choose a subject",
      saved: "Saved",
      timeLogged: "Study time logged",
      needSubject: "Add a subject first",
      confirmDeleteSubject: "Delete this subject and its lessons?",
      confirmDeleteLesson: "Delete this lesson?",
      expand: "Details",
      collapse: "Hide",
    },
    ar: {
      dir: "rtl",
      appName: "ستادي فلو",
      overallProgress: "التقدم الإجمالي",
      of: "من",
      lessonsDone: "دروس مكتملة",
      subjects: "المواد",
      addSubject: "إضافة مادة",
      editSubject: "تعديل المادة",
      noSubjects: "لا توجد مواد بعد. أضف أول مقرر للبدء.",
      studyTimer: "مؤقت الدراسة",
      selectSubject: "اختر المادة",
      start: "بدء",
      pause: "إيقاف مؤقت",
      resume: "متابعة",
      reset: "إعادة",
      logMinutes: "تسجيل دقائق الدراسة",
      addTime: "إضافة وقت",
      subjectTotal: "مجموع المادة",
      allTimeTotal: "المجموع الكلي",
      goals: "الأهداف",
      timer: "المؤقت",
      dailyGoal: "هدف الدراسة اليومي",
      weeklyGoal: "هدف الدراسة الأسبوعي",
      minutes: "د",
      minutesToday: "دقيقة اليوم",
      minutesThisWeek: "دقيقة هذا الأسبوع",
      subjectName: "اسم المادة",
      color: "اللون",
      cancel: "إلغاء",
      save: "حفظ",
      addLesson: "إضافة درس",
      lessonTitle: "الدرس / الموضوع",
      lessons: "دروس",
      noLessons: "لا توجد دروس بعد.",
      delete: "حذف",
      edit: "تعديل",
      pickSubject: "اختر مادة",
      saved: "تم الحفظ",
      timeLogged: "تم تسجيل وقت الدراسة",
      needSubject: "أضف مادة أولاً",
      confirmDeleteSubject: "حذف هذه المادة ودروسها؟",
      confirmDeleteLesson: "حذف هذا الدرس؟",
      expand: "التفاصيل",
      collapse: "إخفاء",
    },
    ku: {
      dir: "rtl",
      appName: "ستادی فلۆ",
      overallProgress: "پێشکەوتنی گشتی",
      of: "لە",
      lessonsDone: "وانە تەواوکراوەکان",
      subjects: "بابەتەکان",
      addSubject: "زیادکردنی بابەت",
      editSubject: "دەستکاری بابەت",
      noSubjects: "هێشتا بابەت نییە. یەکەم کۆرس زیاد بکە بۆ دەستپێکردن.",
      studyTimer: "کاتژمێری خوێندن",
      selectSubject: "بابەت هەڵبژێرە",
      start: "دەستپێکردن",
      pause: "وەستان",
      resume: "بەردەوامبوون",
      reset: "ڕیسێت",
      logMinutes: "تۆمارکردنی خولەکی خوێندن",
      addTime: "زیادکردنی کات",
      subjectTotal: "کۆی بابەت",
      allTimeTotal: "کۆی گشتی",
      goals: "ئامانجەکان",
      timer: "کاتژمێر",
      dailyGoal: "ئامانجی خوێندنی ڕۆژانە",
      weeklyGoal: "ئامانجی خوێندنی هەفتانە",
      minutes: "خولەک",
      minutesToday: "خولەک ئەمڕۆ",
      minutesThisWeek: "خولەک ئەم هەفتەیە",
      subjectName: "ناوی بابەت",
      color: "ڕەنگ",
      cancel: "هەڵوەشاندنەوە",
      save: "پاشەکەوت",
      addLesson: "زیادکردنی وانە",
      lessonTitle: "وانە / بابەت",
      lessons: "وانەکان",
      noLessons: "هێشتا وانە نییە.",
      delete: "سڕینەوە",
      edit: "دەستکاری",
      pickSubject: "بابەتێک هەڵبژێرە",
      saved: "پاشەکەوت کرا",
      timeLogged: "کاتی خوێندن تۆمار کرا",
      needSubject: "سەرەتا بابەت زیاد بکە",
      confirmDeleteSubject: "ئەم بابەتە و وانەکانی بسڕدرێتەوە؟",
      confirmDeleteLesson: "ئەم وانەیە بسڕدرێتەوە؟",
      expand: "وردەکاری",
      collapse: "شاردنەوە",
    },
  };

  const COLORS = ["#0F766E", "#0369A1", "#7C3AED", "#BE185D", "#C2410C", "#15803D", "#B45309"];

  /** @type {{
   *  lang: string,
   *  subjects: Array<{id:string,name:string,color:string,lessons:Array<{id:string,title:string,done:boolean}>,studyMinutes:number}>,
   *  goals: {daily:number,weekly:number},
   *  studyLog: Array<{date:string,minutes:number,subjectId:string}>,
   *  activeTab: string,
   *  expandedId: string|null
   * }} */
  let state = loadState();

  let editingSubjectId = null;
  let lessonSubjectId = null;
  let timerSeconds = 0;
  let timerRunning = false;
  let timerInterval = null;
  let toastTimer = null;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  function uid() {
    return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
  }

  function todayKey(d = new Date()) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function startOfWeek(d = new Date()) {
    const copy = new Date(d);
    const day = copy.getDay();
    const diff = day === 0 ? -6 : 1 - day; // Monday start
    copy.setDate(copy.getDate() + diff);
    copy.setHours(0, 0, 0, 0);
    return copy;
  }

  function defaultState() {
    return {
      lang: "en",
      subjects: [],
      goals: { daily: 60, weekly: 300 },
      studyLog: [],
      activeTab: "subjects",
      expandedId: null,
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return {
        ...defaultState(),
        ...parsed,
        goals: { ...defaultState().goals, ...(parsed.goals || {}) },
        subjects: Array.isArray(parsed.subjects) ? parsed.subjects : [],
        studyLog: Array.isArray(parsed.studyLog) ? parsed.studyLog : [],
      };
    } catch {
      return defaultState();
    }
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function t(key) {
    return I18N[state.lang]?.[key] ?? I18N.en[key] ?? key;
  }

  function applyI18n() {
    const pack = I18N[state.lang] || I18N.en;
    document.documentElement.lang = state.lang;
    document.documentElement.dir = pack.dir;
    document.title = pack.appName;

    $$("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (pack[key] != null) el.textContent = pack[key];
    });

    $$(".lang-btn").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.lang === state.lang));
    });
  }

  function showToast(message) {
    const el = $("#toast");
    el.textContent = message;
    el.hidden = false;
    requestAnimationFrame(() => el.classList.add("is-show"));
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.remove("is-show");
      setTimeout(() => {
        el.hidden = true;
      }, 250);
    }, 2200);
  }

  function subjectProgress(subject) {
    const total = subject.lessons.length;
    if (!total) return 0;
    const done = subject.lessons.filter((l) => l.done).length;
    return Math.round((done / total) * 100);
  }

  function overallProgress() {
    let total = 0;
    let done = 0;
    state.subjects.forEach((s) => {
      total += s.lessons.length;
      done += s.lessons.filter((l) => l.done).length;
    });
    return {
      total,
      done,
      pct: total ? Math.round((done / total) * 100) : 0,
    };
  }

  function formatDuration(totalMinutes) {
    const m = Math.max(0, Math.round(totalMinutes));
    if (state.lang === "en") {
      if (m < 60) return `${m}m`;
      const h = Math.floor(m / 60);
      const rem = m % 60;
      return rem ? `${h}h ${rem}m` : `${h}h`;
    }
    if (m < 60) return `${m} ${t("minutes")}`;
    const h = Math.floor(m / 60);
    const rem = m % 60;
    return rem ? `${h}:${String(rem).padStart(2, "0")} ${t("minutes")}` : `${h} ${t("minutes")}`;
  }

  function formatTimer(seconds) {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return [h, m, s].map((n) => String(n).padStart(2, "0")).join(":");
  }

  function minutesForRange(predicate) {
    return state.studyLog
      .filter((entry) => predicate(entry.date))
      .reduce((sum, e) => sum + (e.minutes || 0), 0);
  }

  function updateOverview() {
    const { total, done, pct } = overallProgress();
    $("#overallPct").textContent = String(pct);
    $("#completedLessons").textContent = String(done);
    $("#totalLessons").textContent = String(total);
    const ring = $("#overallRing");
    ring.style.strokeDasharray = String(RING_CIRCUMFERENCE);
    ring.style.strokeDashoffset = String(RING_CIRCUMFERENCE * (1 - pct / 100));
  }

  function renderSubjects() {
    const list = $("#subjectsList");
    const empty = $("#subjectsEmpty");
    list.innerHTML = "";

    if (!state.subjects.length) {
      empty.hidden = false;
      return;
    }
    empty.hidden = true;

    state.subjects.forEach((subject, index) => {
      const pct = subjectProgress(subject);
      const expanded = state.expandedId === subject.id;
      const li = document.createElement("li");
      li.className = "subject-item";
      li.style.animationDelay = `${Math.min(index, 6) * 40}ms`;

      const top = document.createElement("button");
      top.type = "button";
      top.className = "subject-top";
      top.setAttribute("aria-expanded", String(expanded));
      top.innerHTML = `
        <span class="subject-swatch" style="background:${subject.color}"></span>
        <span class="subject-info">
          <h3></h3>
          <p></p>
        </span>
        <span class="subject-pct">${pct}%</span>
      `;
      top.querySelector("h3").textContent = subject.name;
      top.querySelector("p").textContent = `${subject.lessons.length} ${t("lessons")} · ${formatDuration(subject.studyMinutes || 0)}`;
      top.addEventListener("click", () => {
        state.expandedId = expanded ? null : subject.id;
        saveState();
        renderSubjects();
      });

      const body = document.createElement("div");
      body.className = "subject-body";
      body.hidden = !expanded;

      if (expanded) {
        const actions = document.createElement("div");
        actions.className = "subject-actions";

        const addLessonBtn = document.createElement("button");
        addLessonBtn.type = "button";
        addLessonBtn.className = "btn btn-primary btn-sm";
        addLessonBtn.textContent = t("addLesson");
        addLessonBtn.addEventListener("click", () => openLessonModal(subject.id));

        const editBtn = document.createElement("button");
        editBtn.type = "button";
        editBtn.className = "btn btn-ghost btn-sm";
        editBtn.textContent = t("edit");
        editBtn.addEventListener("click", () => openSubjectModal(subject.id));

        const delBtn = document.createElement("button");
        delBtn.type = "button";
        delBtn.className = "btn btn-ghost btn-sm btn-danger-text";
        delBtn.textContent = t("delete");
        delBtn.addEventListener("click", () => {
          if (!confirm(t("confirmDeleteSubject"))) return;
          state.subjects = state.subjects.filter((s) => s.id !== subject.id);
          state.studyLog = state.studyLog.filter((e) => e.subjectId !== subject.id);
          if (state.expandedId === subject.id) state.expandedId = null;
          saveState();
          renderAll();
          showToast(t("saved"));
        });

        actions.append(addLessonBtn, editBtn, delBtn);

        const lessons = document.createElement("ul");
        lessons.className = "lessons-list";

        if (!subject.lessons.length) {
          const p = document.createElement("p");
          p.className = "lessons-empty";
          p.textContent = t("noLessons");
          body.append(actions, p);
        } else {
          subject.lessons.forEach((lesson) => {
            const row = document.createElement("li");
            row.className = `lesson-row${lesson.done ? " is-done" : ""}`;

            const label = document.createElement("label");
            const cb = document.createElement("input");
            cb.type = "checkbox";
            cb.checked = !!lesson.done;
            cb.addEventListener("change", () => {
              lesson.done = cb.checked;
              saveState();
              renderAll();
            });
            const span = document.createElement("span");
            span.textContent = lesson.title;
            label.append(cb, span);

            const remove = document.createElement("button");
            remove.type = "button";
            remove.className = "btn-icon btn-danger-text";
            remove.setAttribute("aria-label", t("delete"));
            remove.textContent = "×";
            remove.addEventListener("click", () => {
              if (!confirm(t("confirmDeleteLesson"))) return;
              subject.lessons = subject.lessons.filter((l) => l.id !== lesson.id);
              saveState();
              renderAll();
            });

            row.append(label, remove);
            lessons.append(row);
          });
          body.append(actions, lessons);
        }
      }

      li.append(top, body);
      list.append(li);
    });
  }

  function renderTimerSubjectSelect() {
    const select = $("#timerSubject");
    const current = select.value;
    select.innerHTML = "";

    if (!state.subjects.length) {
      const opt = document.createElement("option");
      opt.value = "";
      opt.textContent = t("needSubject");
      select.append(opt);
      select.disabled = true;
      return;
    }

    select.disabled = false;
    state.subjects.forEach((s) => {
      const opt = document.createElement("option");
      opt.value = s.id;
      opt.textContent = s.name;
      select.append(opt);
    });

    if (current && state.subjects.some((s) => s.id === current)) {
      select.value = current;
    }
  }

  function updateTimerTotals() {
    const subjectId = $("#timerSubject").value;
    const subject = state.subjects.find((s) => s.id === subjectId);
    $("#subjectStudyTotal").textContent = formatDuration(subject?.studyMinutes || 0);
    const all = state.subjects.reduce((sum, s) => sum + (s.studyMinutes || 0), 0);
    $("#allStudyTotal").textContent = formatDuration(all);
  }

  function updateTimerDigits() {
    $("#timerDigits").textContent = formatTimer(timerSeconds);
  }

  function updateTimerButtons() {
    const startBtn = $("#btnTimerStart");
    const pauseBtn = $("#btnTimerPause");
    if (timerRunning) {
      startBtn.disabled = true;
      pauseBtn.disabled = false;
      pauseBtn.textContent = t("pause");
    } else if (timerSeconds > 0) {
      startBtn.disabled = false;
      startBtn.textContent = t("resume");
      pauseBtn.disabled = true;
    } else {
      startBtn.disabled = false;
      startBtn.textContent = t("start");
      pauseBtn.disabled = true;
    }
  }

  function addStudyMinutes(subjectId, minutes) {
    if (!subjectId || minutes <= 0) return;
    const subject = state.subjects.find((s) => s.id === subjectId);
    if (!subject) return;
    subject.studyMinutes = (subject.studyMinutes || 0) + minutes;
    state.studyLog.push({
      date: todayKey(),
      minutes,
      subjectId,
    });
    saveState();
    renderGoals();
    updateTimerTotals();
    renderSubjects();
    showToast(t("timeLogged"));
  }

  function startTimer() {
    if (!state.subjects.length) {
      showToast(t("needSubject"));
      return;
    }
    if (timerRunning) return;
    timerRunning = true;
    updateTimerButtons();
    timerInterval = setInterval(() => {
      timerSeconds += 1;
      updateTimerDigits();
    }, 1000);
  }

  function pauseTimer() {
    timerRunning = false;
    clearInterval(timerInterval);
    timerInterval = null;
    updateTimerButtons();
  }

  function resetTimer() {
    pauseTimer();
    if (timerSeconds >= 60) {
      const mins = Math.floor(timerSeconds / 60);
      const subjectId = $("#timerSubject").value;
      if (subjectId && mins > 0) addStudyMinutes(subjectId, mins);
    }
    timerSeconds = 0;
    updateTimerDigits();
    updateTimerButtons();
  }

  function renderGoals() {
    const dailyTarget = state.goals.daily;
    const weeklyTarget = state.goals.weekly;
    $("#dailyGoalInput").value = dailyTarget;
    $("#weeklyGoalInput").value = weeklyTarget;
    $("#dailyTarget").textContent = String(dailyTarget);
    $("#weeklyTarget").textContent = String(weeklyTarget);

    const today = todayKey();
    const weekStart = startOfWeek();
    const dailyDone = minutesForRange((date) => date === today);
    const weeklyDone = minutesForRange((date) => {
      const d = new Date(`${date}T12:00:00`);
      return d >= weekStart;
    });

    $("#dailyProgress").textContent = String(dailyDone);
    $("#weeklyProgress").textContent = String(weeklyDone);
    $("#dailyBar").style.width = `${Math.min(100, (dailyDone / Math.max(1, dailyTarget)) * 100)}%`;
    $("#weeklyBar").style.width = `${Math.min(100, (weeklyDone / Math.max(1, weeklyTarget)) * 100)}%`;
  }

  function setTab(tab) {
    state.activeTab = tab;
    saveState();
    $$(".nav-item").forEach((btn) => {
      const active = btn.dataset.tab === tab;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    ["subjects", "timer", "goals"].forEach((name) => {
      const panel = $(`#panel-${name}`);
      const show = name === tab;
      panel.hidden = !show;
      panel.classList.toggle("is-active", show);
    });
  }

  function openSubjectModal(id = null) {
    editingSubjectId = id;
    const modal = $("#subjectModal");
    const title = $("#subjectModalTitle");
    if (id) {
      const subject = state.subjects.find((s) => s.id === id);
      if (!subject) return;
      title.textContent = t("editSubject");
      $("#subjectName").value = subject.name;
      $("#subjectColor").value = subject.color;
    } else {
      title.textContent = t("addSubject");
      $("#subjectName").value = "";
      $("#subjectColor").value = COLORS[state.subjects.length % COLORS.length];
    }
    modal.showModal();
    setTimeout(() => $("#subjectName").focus(), 50);
  }

  function openLessonModal(subjectId) {
    lessonSubjectId = subjectId;
    $("#lessonTitle").value = "";
    $("#lessonModal").showModal();
    setTimeout(() => $("#lessonTitle").focus(), 50);
  }

  function renderAll() {
    applyI18n();
    updateOverview();
    renderSubjects();
    renderTimerSubjectSelect();
    updateTimerTotals();
    updateTimerDigits();
    updateTimerButtons();
    renderGoals();
    setTab(state.activeTab || "subjects");
  }

  function bindEvents() {
    $$(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.lang = btn.dataset.lang;
        saveState();
        applyI18n();
        renderSubjects();
        renderTimerSubjectSelect();
        updateTimerTotals();
        updateTimerButtons();
        renderGoals();
      });
    });

    $$(".nav-item").forEach((btn) => {
      btn.addEventListener("click", () => setTab(btn.dataset.tab));
    });

    $("#btnAddSubject").addEventListener("click", () => openSubjectModal());

    $("#btnCancelSubject").addEventListener("click", () => $("#subjectModal").close());
    $("#btnCancelLesson").addEventListener("click", () => $("#lessonModal").close());

    $("#subjectForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("#subjectName").value.trim();
      const color = $("#subjectColor").value || COLORS[0];
      if (!name) return;

      if (editingSubjectId) {
        const subject = state.subjects.find((s) => s.id === editingSubjectId);
        if (subject) {
          subject.name = name;
          subject.color = color;
        }
      } else {
        state.subjects.push({
          id: uid(),
          name,
          color,
          lessons: [],
          studyMinutes: 0,
        });
      }
      saveState();
      $("#subjectModal").close();
      renderAll();
      showToast(t("saved"));
    });

    $("#lessonForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const title = $("#lessonTitle").value.trim();
      if (!title || !lessonSubjectId) return;
      const subject = state.subjects.find((s) => s.id === lessonSubjectId);
      if (!subject) return;
      subject.lessons.push({ id: uid(), title, done: false });
      state.expandedId = subject.id;
      saveState();
      $("#lessonModal").close();
      renderAll();
      showToast(t("saved"));
    });

    $("#btnTimerStart").addEventListener("click", startTimer);
    $("#btnTimerPause").addEventListener("click", pauseTimer);
    $("#btnTimerReset").addEventListener("click", resetTimer);

    $("#timerSubject").addEventListener("change", updateTimerTotals);

    $("#btnLogMinutes").addEventListener("click", () => {
      const subjectId = $("#timerSubject").value;
      const minutes = Number($("#logMinutes").value);
      if (!subjectId) {
        showToast(t("needSubject"));
        return;
      }
      if (!Number.isFinite(minutes) || minutes <= 0) return;
      addStudyMinutes(subjectId, Math.round(minutes));
    });

    $("#dailyGoalInput").addEventListener("change", () => {
      const val = Math.max(5, Math.min(720, Number($("#dailyGoalInput").value) || 60));
      state.goals.daily = val;
      saveState();
      renderGoals();
    });

    $("#weeklyGoalInput").addEventListener("change", () => {
      const val = Math.max(30, Math.min(5000, Number($("#weeklyGoalInput").value) || 300));
      state.goals.weekly = val;
      saveState();
      renderGoals();
    });

    // Persist timer session lightly across refreshes within same visit
    window.addEventListener("beforeunload", () => {
      if (timerRunning && timerSeconds >= 60) {
        pauseTimer();
        const mins = Math.floor(timerSeconds / 60);
        const subjectId = $("#timerSubject").value;
        if (subjectId && mins > 0) {
          // only persist remainder without toast on unload
          const subject = state.subjects.find((s) => s.id === subjectId);
          if (subject) {
            subject.studyMinutes = (subject.studyMinutes || 0) + mins;
            state.studyLog.push({ date: todayKey(), minutes: mins, subjectId });
            timerSeconds %= 60;
            saveState();
          }
        }
      }
    });
  }

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }

  bindEvents();
  renderAll();
})();
