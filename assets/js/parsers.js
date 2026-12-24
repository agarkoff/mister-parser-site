(function () {
  "use strict";

  var grid = document.getElementById("parsers-grid");
  var searchInput = document.getElementById("parser-search");
  var countEl = document.getElementById("parsers-count");
  var lettersEl = document.getElementById("parsers-letters");
  var loadMoreBtn = document.getElementById("load-more");
  var loadMoreWrap = document.getElementById("load-more-wrap");
  var emptyEl = document.getElementById("empty-state");
  var toast = document.getElementById("toast");

  if (!grid || !searchInput) return;

  var all = [];
  var state = { query: "", letter: "all", limit: 120 };
  var toastTimer = null;

  function showToast(text) {
    if (!toast) return;
    toast.textContent = text;
    toast.classList.add("is-visible");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove("is-visible"); }, 1600);
  }

  function firstKey(name) {
    var ch = (name || "").trim().charAt(0).toUpperCase();
    return /[0-9]/.test(ch) || !/[A-ZА-ЯЁ]/.test(ch) ? "#" : ch;
  }

  function getFiltered() {
    var q = state.query.trim().toLowerCase();
    return all.filter(function (name) {
      if (state.letter !== "all") {
        if (state.letter === "#") {
          if (!/[0-9]/.test(name.charAt(0))) return false;
        } else if (name.charAt(0).toUpperCase() !== state.letter) {
          return false;
        }
      }
      if (q && name.toLowerCase().indexOf(q) === -1) return false;
      return true;
    });
  }

  function render() {
    var filtered = getFiltered();
    var shown = filtered.slice(0, state.limit);
    grid.innerHTML = "";
    var frag = document.createDocumentFragment();
    shown.forEach(function (name) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "parser-item";
      btn.textContent = name;
      btn.title = "Скопировать: " + name;
      btn.addEventListener("click", function () { copyName(name); });
      frag.appendChild(btn);
    });
    grid.appendChild(frag);

    if (countEl) {
      countEl.innerHTML = "Показано <strong>" + shown.length.toLocaleString("ru-RU") + "</strong> из <strong>" +
        filtered.length.toLocaleString("ru-RU") + "</strong>";
    }
    if (emptyEl) emptyEl.hidden = filtered.length !== 0;
    if (loadMoreWrap) loadMoreWrap.hidden = shown.length >= filtered.length;
  }

  function copyName(name) {
    var done = function () { showToast("Скопировано: " + name); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(name).then(done).catch(function () { fallbackCopy(name, done); });
    } else {
      fallbackCopy(name, done);
    }
  }

  function fallbackCopy(text, done) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(ta);
    done();
  }

  function buildLetters() {
    if (!lettersEl) return;
    var set = {};
    all.forEach(function (name) { set[firstKey(name)] = true; });
    var keys = Object.keys(set).sort(function (a, b) {
      if (a === "#") return -1;
      if (b === "#") return 1;
      return a.localeCompare(b, "ru");
    });
    lettersEl.innerHTML = "";
    var allBtn = document.createElement("button");
    allBtn.type = "button";
    allBtn.className = "letter-btn is-active";
    allBtn.textContent = "Все";
    allBtn.addEventListener("click", function () { selectLetter("all", allBtn); });
    lettersEl.appendChild(allBtn);
    keys.forEach(function (key) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "letter-btn";
      btn.textContent = key;
      btn.setAttribute("aria-label", "Начинаются с " + key);
      btn.addEventListener("click", function () { selectLetter(key, btn); });
      lettersEl.appendChild(btn);
    });
  }

  function selectLetter(letter, btn) {
    state.letter = letter;
    state.limit = 120;
    Array.prototype.forEach.call(lettersEl.querySelectorAll(".letter-btn"), function (b) {
      b.classList.toggle("is-active", b === btn);
    });
    render();
  }

  searchInput.addEventListener("input", function () {
    state.query = searchInput.value || "";
    state.limit = 120;
    render();
  });

  if (loadMoreBtn) {
    loadMoreBtn.addEventListener("click", function () {
      state.limit += 180;
      render();
    });
  }

  fetch("assets/parsers.json")
    .then(function (res) {
      if (!res.ok) throw new Error("HTTP " + res.status);
      return res.json();
    })
    .then(function (data) {
      all = Array.isArray(data) ? data : [];
      buildLetters();
      render();
    })
    .catch(function () {
      if (countEl) countEl.textContent = "Не удалось загрузить каталог";
      if (emptyEl) {
        emptyEl.hidden = false;
        emptyEl.textContent = "Не удалось загрузить список парсеров. Обновите страницу или зайдите позже.";
      }
    });
})();
