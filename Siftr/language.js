(() => {
  "use strict";

  const STORAGE_KEY = "siftr.language";
  const SUPPORTED = ["zh-Hans", "zh-Hant", "zh-HK", "ja", "en", "ru", "fr", "ko", "de", "es"];
  const ALIASES = {
    "zh": "zh-Hans",
    "zh-CN": "zh-Hans",
    "zh-SG": "zh-Hans",
    "zh-MY": "zh-Hans",
    "zh-Hans": "zh-Hans",
    "zh-TW": "zh-Hant",
    "zh-Hant": "zh-Hant",
    "zh-Hant-TW": "zh-Hant",
    "zh-HK": "zh-HK",
    "zh-MO": "zh-HK",
    "zh-Hant-HK": "zh-HK",
    "zh-Hant-MO": "zh-HK",
    "yue": "zh-HK",
    "yue-Hant": "zh-HK",
    "yue-HK": "zh-HK"
  };

  const UI_STRINGS = {
    "zh-Hans": { language: "语言", copy: "复制", copied: "已复制" },
    "zh-Hant": { language: "語言", copy: "複製", copied: "已複製" },
    "zh-HK": { language: "語言", copy: "複製", copied: "已複製" },
    "ja": { language: "言語", copy: "コピー", copied: "コピー済み" },
    "en": { language: "Language", copy: "Copy", copied: "Copied" },
    "ru": { language: "Язык", copy: "Копировать", copied: "Скопировано" },
    "fr": { language: "Langue", copy: "Copier", copied: "Copié" },
    "ko": { language: "언어", copy: "복사", copied: "복사됨" },
    "de": { language: "Sprache", copy: "Kopieren", copied: "Kopiert" },
    "es": { language: "Idioma", copy: "Copiar", copied: "Copiado" }
  };

  function normalizeLanguage(raw) {
    if (!raw) { return null; }
    const cleaned = String(raw).trim().replace(/^#/, "").replace(/_/g, "-");
    if (!cleaned) { return null; }
    if (SUPPORTED.includes(cleaned)) { return cleaned; }
    if (ALIASES[cleaned]) { return ALIASES[cleaned]; }
    const lower = cleaned.toLowerCase();
    for (const code of SUPPORTED) {
      if (code.toLowerCase() === lower) { return code; }
    }
    for (const [alias, target] of Object.entries(ALIASES)) {
      if (alias.toLowerCase() === lower) { return target; }
    }
    if (lower.startsWith("zh-hk") || lower.startsWith("zh-mo") || lower.includes("hant-hk") || lower.includes("hant-mo") || lower.startsWith("yue")) {
      return "zh-HK";
    }
    if (lower.startsWith("zh-tw") || lower.includes("hant")) {
      return "zh-Hant";
    }
    if (lower.startsWith("zh")) {
      return "zh-Hans";
    }
    const prefix = lower.split("-")[0];
    return SUPPORTED.find((code) => code.toLowerCase() === prefix) || null;
  }

  function readStoredLanguage() {
    try {
      return normalizeLanguage(window.localStorage.getItem(STORAGE_KEY));
    } catch (_) {
      return null;
    }
  }

  function writeStoredLanguage(language) {
    try {
      window.localStorage.setItem(STORAGE_KEY, language);
    } catch (_) {}
  }

  function languageFromHash() {
    return normalizeLanguage(window.location.hash);
  }

  function browserLanguage() {
    const candidates = Array.isArray(navigator.languages) && navigator.languages.length
      ? navigator.languages
      : [navigator.language];
    let sawNonEmpty = false;
    for (const candidate of candidates) {
      if (candidate && String(candidate).trim()) {
        sawNonEmpty = true;
      }
      const normalized = normalizeLanguage(candidate);
      if (normalized) { return normalized; }
    }
    return sawNonEmpty ? "en" : "zh-Hans";
  }

  function activeLanguage() {
    return languageFromHash() || readStoredLanguage() || browserLanguage();
  }

  function resolvePageLanguage(requested) {
    const panels = Array.from(document.querySelectorAll(".language-panel[data-language]"));
    if (!panels.length) {
      return SUPPORTED.includes(requested) ? requested : "zh-Hans";
    }
    const available = new Set(panels.map((panel) => panel.dataset.language));
    if (available.has(requested)) { return requested; }
    if (available.has("en")) { return "en"; }
    if (available.has("zh-Hans")) { return "zh-Hans"; }
    return panels[0].dataset.language || "zh-Hans";
  }

  function updateLinks(language) {
    document.querySelectorAll("[data-localized-link]").forEach((link) => {
      const base = link.dataset.localizedLink || link.getAttribute("href") || "";
      const withoutHash = base.split("#")[0];
      link.setAttribute("href", `${withoutHash}#${language}`);
    });
  }

  function updateCopyButtons(language) {
    const strings = UI_STRINGS[language] || UI_STRINGS.en;
    document.querySelectorAll(".code-copy-btn").forEach((btn) => {
      const isCopied = btn.dataset.copied === "1";
      btn.textContent = isCopied ? strings.copied : strings.copy;
      btn.setAttribute("aria-label", strings.copy);
    });
  }

  function copyText(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      return navigator.clipboard.writeText(text);
    }
    return new Promise((resolve, reject) => {
      try {
        const area = document.createElement("textarea");
        area.value = text;
        area.setAttribute("readonly", "");
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.select();
        const ok = document.execCommand("copy");
        document.body.removeChild(area);
        if (ok) { resolve(); } else { reject(new Error("execCommand failed")); }
      } catch (err) {
        reject(err);
      }
    });
  }

  function enhanceCodeBlocks() {
    document.querySelectorAll("article.language-panel pre > code, [data-copyable-code] > code").forEach((code) => {
      const pre = code.parentElement;
      if (!pre || pre.dataset.copyEnhanced === "1") { return; }
      pre.dataset.copyEnhanced = "1";
      pre.classList.add("has-copy-btn");

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "code-copy-btn";
      let timer = null;

      btn.addEventListener("click", () => {
        const lang = document.documentElement.lang || activeLanguage();
        const strings = UI_STRINGS[lang] || UI_STRINGS.en;
        copyText(code.textContent || "").then(() => {
          btn.dataset.copied = "1";
          btn.classList.add("is-copied");
          btn.textContent = strings.copied;
          if (timer) { clearTimeout(timer); }
          timer = setTimeout(() => {
            btn.dataset.copied = "0";
            btn.classList.remove("is-copied");
            const currentStrings = UI_STRINGS[document.documentElement.lang] || strings;
            btn.textContent = currentStrings.copy;
          }, 1800);
        }).catch(() => {});
      });

      pre.appendChild(btn);
    });
  }

  function syncThemeColor() {
    const meta = document.querySelector('meta[name="theme-color"]');
    if (!meta || !window.matchMedia) { return; }
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const apply = () => {
      meta.setAttribute("content", mq.matches ? "#111413" : "#f7f5ef");
    };
    apply();
    if (typeof mq.addEventListener === "function") {
      mq.addEventListener("change", apply);
    }
  }

  function showLanguage(requestedLanguage) {
    const language = resolvePageLanguage(requestedLanguage);
    let activeTitle = null;
    document.querySelectorAll("[data-language]").forEach((node) => {
      const isActive = node.dataset.language === language;
      node.classList.toggle("is-active", isActive);
      node.hidden = !isActive;
      if (isActive && node.dataset.title) {
        activeTitle = node.dataset.title;
      }
    });
    document.documentElement.lang = language;
    if (activeTitle) {
      document.title = activeTitle;
    }
    const strings = UI_STRINGS[language] || UI_STRINGS.en;
    document.querySelectorAll("select[data-language-select]").forEach((select) => {
      select.value = language;
      select.setAttribute("aria-label", strings.language);
    });
    updateLinks(language);
    updateCopyButtons(language);
    window.dispatchEvent(new CustomEvent("siftr:languagechange", { detail: { language } }));
  }

  function setLanguage(language, focusMain) {
    if (!SUPPORTED.includes(language)) { return; }
    writeStoredLanguage(language);
    const url = `${window.location.pathname}${window.location.search}#${language}`;
    window.history.replaceState(null, "", url);
    showLanguage(language);
    if (focusMain) {
      const main = document.querySelector("main");
      if (main) { main.focus({ preventScroll: true }); }
    }
  }

  document.querySelectorAll("select[data-language-select]").forEach((select) => {
    select.addEventListener("change", (event) => {
      setLanguage(event.target.value, true);
    });
  });

  window.addEventListener("hashchange", () => {
    const fromHash = languageFromHash();
    if (fromHash) {
      writeStoredLanguage(fromHash);
      showLanguage(fromHash);
    }
  });

  syncThemeColor();
  enhanceCodeBlocks();
  const initialFromHash = languageFromHash();
  if (initialFromHash) {
    writeStoredLanguage(initialFromHash);
  }
  showLanguage(activeLanguage());
})();
