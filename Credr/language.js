// Bilingual panel switching, localized links, and interactive approval stage.
(() => {
  const supported = ["zh-Hans", "en"];
  const normalize = value => {
    if (!value) return null;
    if (value.toLowerCase().startsWith("zh")) return "zh-Hans";
    if (value.toLowerCase().startsWith("en")) return "en";
    return null;
  };

  const show = (value, update = false) => {
    const language = supported.includes(value) ? value : "zh-Hans";
    document.documentElement.lang = language;
    document.querySelectorAll("[data-language]").forEach(panel => {
      panel.hidden = panel.dataset.language !== language;
      if (!panel.hidden && panel.dataset.title) document.title = panel.dataset.title;
    });
    document.querySelectorAll("[data-localized-link]").forEach(link => {
      link.href = `${link.dataset.localizedLink}?lang=${encodeURIComponent(language)}`;
    });
    const select = document.querySelector("[data-language-select]");
    if (select) select.value = language;
    document.querySelectorAll("[data-lang-btn]").forEach(btn => {
      btn.setAttribute("aria-pressed", String(btn.dataset.langBtn === language));
    });
    if (update) {
      const url = new URL(location.href);
      url.searchParams.set("lang", language);
      url.hash = "";
      history.replaceState(null, "", url);
    }
  };

  const resolve = () => normalize(location.hash.slice(1))
    || normalize(new URLSearchParams(location.search).get("lang"))
    || (navigator.languages || [navigator.language]).map(normalize).find(Boolean)
    || "zh-Hans";

  document.querySelector("[data-language-select]")?.addEventListener("change", event => {
    show(event.target.value, true);
    document.querySelector("main")?.focus({ preventScroll: true });
  });

  document.querySelectorAll("[data-lang-btn]").forEach(btn => {
    btn.addEventListener("click", () => {
      show(btn.dataset.langBtn, true);
      document.querySelector("main")?.focus({ preventScroll: true });
    });
  });

  // Interactive approval stage tabs (Desk Touch ID / Remote Face ID / Standing Grant)
  document.querySelectorAll("[data-stage]").forEach(stage => {
    const tabs = [...stage.querySelectorAll("[data-stage-tab]")];
    const panes = [...stage.querySelectorAll("[data-stage-pane]")];
    const activate = mode => {
      tabs.forEach(tab => {
        const active = tab.dataset.stageTab === mode;
        tab.setAttribute("aria-selected", String(active));
        tab.tabIndex = active ? 0 : -1;
      });
      panes.forEach(pane => {
        pane.hidden = pane.dataset.stagePane !== mode;
      });
    };
    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => activate(tab.dataset.stageTab));
      tab.addEventListener("keydown", event => {
        let nextIndex = null;
        if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
        else if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
        else if (event.key === "Home") nextIndex = 0;
        else if (event.key === "End") nextIndex = tabs.length - 1;
        if (nextIndex === null) return;
        event.preventDefault();
        const next = tabs[nextIndex];
        activate(next.dataset.stageTab);
        next.focus();
      });
    });
  });

  window.addEventListener("hashchange", () => show(resolve()));
  window.addEventListener("popstate", () => show(resolve()));
  show(resolve());
})();
