(() => {
  const normalizeLanguage = PlacrRouting.matchLanguage;

  function browserLanguage() {
    for (const value of navigator.languages || [navigator.language]) {
      const normalized = normalizeLanguage(value);
      if (normalized) return normalized;
    }
    return "en";
  }

  // hash 来自不受控的 URL 输入，`#%` 这类非法编码会让 decodeURIComponent
  // 直接抛 URIError。解析失败按"没有语言指示"处理，回落浏览器语言，
  // 不能让整个脚本死在初始化途中。
  function hashLanguage() {
    try {
      return normalizeLanguage(
        decodeURIComponent(window.location.hash.slice(1))
      );
    } catch {
      return null;
    }
  }

  // 首页与下载页用 ?lang= 传界面语言；hash 是早期链接形式，保留兼容。
  // hash 优先：用户在本页切换过语言后刷新，仍尊重自己的选择。
  function queryLanguage() {
    try {
      return normalizeLanguage(
        new URLSearchParams(window.location.search).get("lang")
      );
    } catch {
      return null;
    }
  }

  function storedLanguage() {
    try {
      return normalizeLanguage(window.localStorage.getItem("placr.lang"));
    } catch {
      return null;
    }
  }

  let activeLanguage =
    hashLanguage() || queryLanguage() || storedLanguage() || browserLanguage();

  function localizedTarget(link, language) {
    const base = link.dataset.localizedLink;
    return `${base}?lang=${encodeURIComponent(language)}`;
  }

  function showLanguage(language, updateHash = false) {
    activeLanguage = normalizeLanguage(language) || "en";
    document.documentElement.lang = activeLanguage;

    try {
      window.localStorage.setItem("placr.lang", activeLanguage);
    } catch {}

    document.querySelectorAll("[data-language]").forEach((panel) => {
      const isActive = panel.dataset.language === activeLanguage;
      panel.classList.toggle("is-active", isActive);
      panel.hidden = !isActive;
      if (isActive && panel.dataset.title) {
        document.title = panel.dataset.title;
      }
    });

    const select = document.querySelector("[data-language-select]");
    if (select && select.value !== activeLanguage) {
      select.value = activeLanguage;
    }

    document.querySelectorAll("[data-localized-link]").forEach((link) => {
      link.href = localizedTarget(link, activeLanguage);
    });

    if (updateHash) {
      const url = new URL(window.location.href);
      url.searchParams.set("lang", activeLanguage);
      url.hash = "";
      history.replaceState(null, "", url.pathname + url.search);
    }
  }

  const languageSelect = document.querySelector("[data-language-select]");
  if (languageSelect) {
    languageSelect.addEventListener("change", () => {
      showLanguage(languageSelect.value, true);
      document.querySelector("main")?.focus({ preventScroll: true });
    });
  }

  window.addEventListener("hashchange", () => {
    const language = hashLanguage();
    if (language) showLanguage(language);
  });

  showLanguage(activeLanguage);

  // 只有走到这一步（解析、监听、首屏激活全部成功）才给 <html> 加 .js，
  // CSS 的"隐藏非当前语言"规则才生效。脚本加载失败或中途抛错时，
  // 各种语言的正文保持全部可见——隐私和支持页宁可冗余也不空白。
  document.documentElement.classList.add("js");
})();
