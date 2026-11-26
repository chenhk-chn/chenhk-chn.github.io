(() => {
  "use strict";

  const PALETTES = {
    forest: {
      swatch: "#123f35",
      light: { accent: "#123f35", paper: "#fff9ee", canvas: "#f5f4ef", marker: "#c28240", ink: "#1b2220", muted: "#58635e" },
      dark: { accent: "#a3d1b5", paper: "#1a1f1d", canvas: "#111413", marker: "#e6a66a", ink: "#ecefe9", muted: "#9ea9a3" }
    },
    clay: {
      swatch: "#a8492a",
      light: { accent: "#a8492a", paper: "#faf9f5", canvas: "#f0eee6", marker: "#b98a2e", ink: "#25211e", muted: "#685e57" },
      dark: { accent: "#e59a7d", paper: "#2a2826", canvas: "#1f1e1d", marker: "#d9b26a", ink: "#f1ece7", muted: "#b2a79e" }
    },
    ink: {
      swatch: "#25467a",
      light: { accent: "#25467a", paper: "#fcfbf8", canvas: "#f1f2f4", marker: "#c47f2c", ink: "#19202b", muted: "#586273" },
      dark: { accent: "#a9c1ea", paper: "#181c23", canvas: "#0f1217", marker: "#e3a65e", ink: "#eaf0f8", muted: "#9ca8bc" }
    },
    slate: {
      swatch: "#3d4a5c",
      light: { accent: "#3d4a5c", paper: "#ffffff", canvas: "#f2f2f7", marker: "#d27a1f", ink: "#1c1c1e", muted: "#636366" },
      dark: { accent: "#c5ceda", paper: "#1c1c1e", canvas: "#000000", marker: "#ff9f0a", ink: "#f2f2f7", muted: "#aeaeb2" }
    },
    plum: {
      swatch: "#7a2c4b",
      light: { accent: "#7a2c4b", paper: "#fdf9f7", canvas: "#f4efee", marker: "#bf8a3a", ink: "#261c20", muted: "#6a5a60" },
      dark: { accent: "#e8a9c1", paper: "#221b1e", canvas: "#161214", marker: "#e2b26e", ink: "#f3eaee", muted: "#b5a2aa" }
    }
  };

  const STUDIO_COPY = {
    "zh-Hans": {
      heading: "亲自试一下阅读纸面",
      subheading: "五套实装配色、日夜纸张、衬线与黑体、展开简介与文内查找高亮",
      palettes: { forest: "松石", clay: "陶土", ink: "靛青", slate: "石板", plum: "梅子" },
      light: "日间", dark: "夜间", serif: "衬线", sans: "无衬线",
      findBtn: "文内查找", findBadge: "查找「manifest.json」 · 2/2",
      category: "每日简报", meta: "2026-11-26 · 约 4 分钟",
      title: "AI 每日简报：把信息读成理解",
      summary: "Agent 在清晨跑完检索、去重与交叉核验，把散落在二十多个信源里的噪音收拢成一份安静的早报。你不需要在聊天记录、终端输出与临时文件夹之间来回翻找，打开 Siftr 就能按期阅读、收藏与归档。",
      expand: "展开简介", collapse: "收起简介",
      section: "03｜协议也可以简单",
      bodyParts: ["不需要自建后端，也不需要数据库。只要在你的网盘目录里维护一份轻量的 ", "manifest.json", "，每次写入新文稿时原子更新索引，Siftr 就会按 ", "manifest.json", " 的内容哈希增量拉取正文并离线留存。"],
      copy: "复制", copied: "已复制"
    },
    "zh-Hant": {
      heading: "親自試一下閱讀紙面",
      subheading: "五套實裝配色、日夜紙張、襯線與黑體、展開簡介與文內尋找標示",
      palettes: { forest: "松石", clay: "陶土", ink: "靛青", slate: "石板", plum: "梅子" },
      light: "日間", dark: "夜間", serif: "襯線", sans: "無襯線",
      findBtn: "文內尋找", findBadge: "尋找「manifest.json」 · 2/2",
      category: "每日簡報", meta: "2026-11-26 · 約 4 分鐘",
      title: "AI 每日簡報：把資訊讀成理解",
      summary: "Agent 在清晨完成檢索、去重與交叉查核，把散落在二十多個來源裡的雜訊收攏成一份安靜的早報。你不必在對話紀錄、終端機輸出與暫存資料夾之間來回翻找，打開 Siftr 就能按期閱讀、收藏與封存。",
      expand: "展開簡介", collapse: "收起簡介",
      section: "03｜協定也可以簡單",
      bodyParts: ["不需要自建後端，也不需要資料庫。只要在你的雲端硬碟目錄裡維護一份輕量的 ", "manifest.json", "，每次寫入新文稿時原子更新索引，Siftr 就會依 ", "manifest.json", " 的內容雜湊增量拉取內文並離線留存。"],
      copy: "複製", copied: "已複製"
    },
    "zh-HK": {
      heading: "親自試下閱讀紙面",
      subheading: "五套實裝配色、日夜紙張、襯線與黑體、展開簡介同文內搜尋標示",
      palettes: { forest: "松石", clay: "陶土", ink: "靛青", slate: "石板", plum: "梅子" },
      light: "日間", dark: "夜間", serif: "襯線", sans: "無襯線",
      findBtn: "文內搜尋", findBadge: "搜尋「manifest.json」 · 2/2",
      category: "每日簡報", meta: "2026-11-26 · 約 4 分鐘",
      title: "AI 每日簡報：將資訊讀成理解",
      summary: "Agent 喺清晨完成檢索、去重同交叉核對，將散落喺二十幾個來源入面嘅雜訊收攏成一份安靜嘅早報。你唔使喺對話紀錄、終端機輸出同暫存資料夾之間來回搵，打開 Siftr 就可以按期閱讀、收藏同歸檔。",
      expand: "展開簡介", collapse: "收起簡介",
      section: "03｜協定都可以好簡單",
      bodyParts: ["唔需要自建後端，亦唔需要資料庫。只要喺你嘅雲端硬碟目錄入面維護一份輕量嘅 ", "manifest.json", "，每次寫入新文稿時原子更新索引，Siftr 就會跟住 ", "manifest.json", " 嘅內容雜湊增量拉取內文並離線保存。"],
      copy: "複製", copied: "已複製"
    },
    "en": {
      heading: "Try the Live Reading Sheet",
      subheading: "Switch Siftr’s five built-in palettes, light & dark paper, serif or sans, summary fold, and inline find",
      palettes: { forest: "Forest", clay: "Clay", ink: "Ink", slate: "Slate", plum: "Plum" },
      light: "Light", dark: "Dark", serif: "Serif", sans: "Sans",
      findBtn: "In-Article Find", findBadge: "Find “manifest.json” · 2/2",
      category: "Daily Briefing", meta: "2026-11-26 · 4 min read",
      title: "AI Daily Briefing: Turning Noise into Understanding",
      summary: "Your agent finishes retrieval, deduplication, and cross-checking before breakfast, distilling twenty noisy feeds into one calm morning edition. Instead of digging through chat logs or temp folders, open Siftr to read, bookmark, and archive each issue.",
      expand: "Show Summary", collapse: "Hide Summary",
      section: "03 · Protocols Can Stay Simple",
      bodyParts: ["No custom backend and no database to babysit. Maintain a single lightweight ", "manifest.json", " in your folder; each publish atomically updates the index, and Siftr fetches changed issues by ", "manifest.json", " content hash for offline reading."],
      copy: "Copy", copied: "Copied"
    },
    "ja": {
      heading: "紙面の読み心地を試す",
      subheading: "5つの内蔵テーマ、ライト／ダーク紙面、明朝／ゴシック、要約の開閉、ページ内検索ハイライト",
      palettes: { forest: "松石", clay: "陶土", ink: "藍墨", slate: "スレート", plum: "梅紫" },
      light: "ライト", dark: "ダーク", serif: "明朝", sans: "ゴシック",
      findBtn: "本文検索", findBadge: "「manifest.json」を検索 · 2/2",
      category: "デイリーブリーフィング", meta: "2026-11-26 · 約4分",
      title: "AI デイリー簡報：情報を理解へと読み解く",
      summary: "Agent が早朝のうちに収集・重複排除・裏付けを終え、散らばった情報源を静かな朝刊一冊にまとめます。チャット履歴や一時フォルダを探し回ることなく、Siftr を開くだけで号ごとに読み進め、保存・アーカイブできます。",
      expand: "概要を表示", collapse: "概要を折りたたむ",
      section: "03｜プロトコルはシンプルでいい",
      bodyParts: ["専用サーバーもデータベースも不要です。クラウドフォルダに軽量な ", "manifest.json", " を置き、記事追加時にアトミック更新するだけで、Siftr が ", "manifest.json", " のハッシュから差分だけを取得してオフライン保存します。"],
      copy: "コピー", copied: "コピー済み"
    },
    "ru": {
      heading: "Попробуйте живой лист чтения",
      subheading: "Пять встроенных палитр, дневная и ночная бумага, антиква и гротеск, сворачиваемое резюме и поиск по тексту",
      palettes: { forest: "Хвоя", clay: "Терракота", ink: "Индиго", slate: "Сланец", plum: "Слива" },
      light: "Светлая", dark: "Тёмная", serif: "Антиква", sans: "Гротеск",
      findBtn: "Поиск в тексте", findBadge: "Найдено «manifest.json» · 2/2",
      category: "Ежедневная сводка", meta: "2026-11-26 · 4 мин",
      title: "Ежедневный ИИ-дайджест: от потока к пониманию",
      summary: "Утром агент собирает источники, убирает повторы и сверяет факты, превращая десятки шумных лент в спокойный утренний выпуск. Не нужно искать ответы в чатах и временных папках — откройте Siftr, чтобы читать, сохранять и архивировать выпуски.",
      expand: "Развернуть описание", collapse: "Свернуть описание",
      section: "03 · Протокол может быть простым",
      bodyParts: ["Никакого собственного бэкенда и баз данных. Достаточно хранить компактный ", "manifest.json", " в папке облака: при публикации индекс обновляется атомарно, а Siftr сверяет хеши в ", "manifest.json", " и скачивает только новые выпуски для чтения офлайн."],
      copy: "Копировать", copied: "Скопировано"
    },
    "fr": {
      heading: "Essayez la page de lecture en direct",
      subheading: "Cinq palettes intégrées, papier clair ou sombre, sérif ou sans, résumé dépliable et recherche dans l’article",
      palettes: { forest: "Forêt", clay: "Argile", ink: "Encre", slate: "Ardoise", plum: "Prune" },
      light: "Clair", dark: "Sombre", serif: "Sérif", sans: "Sans",
      findBtn: "Rechercher", findBadge: "« manifest.json » · 2/2",
      category: "Briefing quotidien", meta: "2026-11-26 · 4 min",
      title: "Briefing IA du matin : transformer le bruit en clarté",
      summary: "Votre agent termine la collecte, le dédoublonnage et la vérification avant le café, condensant vingt flux dispersés en une édition calme. Plus besoin de fouiller les historiques de chat : ouvrez Siftr pour lire, mettre en favori et archiver chaque numéro.",
      expand: "Afficher le résumé", collapse: "Masquer le résumé",
      section: "03 · Un protocole peut rester simple",
      bodyParts: ["Aucun serveur maison ni base de données à maintenir. Gardez un simple fichier ", "manifest.json", " dans votre dossier : chaque publication met l’index à jour de façon atomique, et Siftr télécharge les nouveautés selon le hachage de ", "manifest.json", " pour la lecture hors ligne."],
      copy: "Copier", copied: "Copié"
    },
    "ko": {
      heading: "실시간 읽기 지면 체험하기",
      subheading: "5가지 내장 테마, 라이트·다크 종이 질감, 명조·고딕 서체, 요약 펼치기 및 본문 내 찾기 하이라이트",
      palettes: { forest: "포레스트", clay: "클레이", ink: "인디고", slate: "슬레이트", plum: "플럼" },
      light: "라이트", dark: "다크", serif: "명조", sans: "고딕",
      findBtn: "본문 찾기", findBadge: "‘manifest.json’ 검색 · 2/2",
      category: "데일리 브리핑", meta: "2026-11-26 · 약 4분",
      title: "AI 데일리 브리핑: 흩어진 정보를 이해로 읽다",
      summary: "에이전트가 아침마다 수집·중복 제거·교차 검증을 마쳐 스무 개 넘는 소스의 소음을 차분한 조간 한 권으로 정리합니다. 채팅 기록이나 임시 폴더를 뒤질 필요 없이 Siftr를 열어 호별로 읽고 북마크하고 아카이브하세요.",
      expand: "요약 펼치기", collapse: "요약 접기",
      section: "03｜프로토콜은 단순할수록 좋다",
      bodyParts: ["별도 백엔드도 데이터베이스도 필요 없습니다. 클라우드 폴더에 가벼운 ", "manifest.json", " 하나만 유지하면 새 글이 올라올 때 인덱스가 원자적으로 갱신되고, Siftr가 ", "manifest.json", " 해시를 비교해 변경분만 내려받아 오프라인에 보관합니다."],
      copy: "복사", copied: "복사됨"
    },
    "de": {
      heading: "Das Leseblatt direkt ausprobieren",
      subheading: "Fünf integrierte Farbpaletten, helles & dunkles Papier, Serif & Sans, aufklappbares Abstract und Textsuche",
      palettes: { forest: "Wald", clay: "Ton", ink: "Indigo", slate: "Schiefer", plum: "Pflaume" },
      light: "Hell", dark: "Dunkel", serif: "Serif", sans: "Sans",
      findBtn: "Im Text suchen", findBadge: "„manifest.json“ · 2/2",
      category: "Tagesbriefing", meta: "2026-11-26 · 4 Min.",
      title: "KI-Tagesbriefing: Aus Rauschen wird Verständnis",
      summary: "Ihr Agent erledigt Recherche, Deduplizierung und Gegenprüfung am frühen Morgen und verdichtet zwanzig verstreute Quellen zu einer ruhigen Ausgabe. Statt Chatverläufe zu durchsuchen, öffnen Sie einfach Siftr zum Lesen, Merken und Archivieren.",
      expand: "Zusammenfassung zeigen", collapse: "Zusammenfassung ausblenden",
      section: "03 · Protokolle dürfen einfach bleiben",
      bodyParts: ["Kein eigenes Backend, keine Datenbank. Pflegen Sie lediglich eine schlanke ", "manifest.json", " in Ihrem Cloud-Ordner; beim Veröffentlichen wird der Index atomar aktualisiert, und Siftr lädt neue Ausgaben anhand des ", "manifest.json", "-Hashes für die Offline-Lektüre."],
      copy: "Kopieren", copied: "Kopiert"
    },
    "es": {
      heading: "Prueba la hoja de lectura en vivo",
      subheading: "Cinco paletas integradas, papel claro y oscuro, serif o sans, resumen desplegable y búsqueda en el texto",
      palettes: { forest: "Bosque", clay: "Arcilla", ink: "Índigo", slate: "Pizarra", plum: "Ciruela" },
      light: "Claro", dark: "Oscuro", serif: "Serif", sans: "Sans",
      findBtn: "Buscar en el texto", findBadge: "«manifest.json» · 2/2",
      category: "Informe diario", meta: "2026-11-26 · 4 min",
      title: "Informe diario de IA: convertir el ruido en comprensión",
      summary: "Tu agente completa la búsqueda, deduplicación y verificación antes del desayuno, destilando veinte fuentes dispersas en una edición matinal serena. Sin rebuscar en chats ni carpetas temporales: abre Siftr para leer, guardar y archivar cada entrega.",
      expand: "Mostrar resumen", collapse: "Ocultar resumen",
      section: "03 · Los protocolos pueden ser sencillos",
      bodyParts: ["Sin backend propio ni base de datos que mantener. Basta con conservar un ligero ", "manifest.json", " en tu carpeta en la nube; cada publicación actualiza el índice de forma atómica y Siftr descarga solo los cambios según el hash de ", "manifest.json", " para leer sin conexión."],
      copy: "Copiar", copied: "Copiado"
    }
  };

  // Canonical publisher output for examples/daily.{md,json}; test_site_contracts.py
  // checks the full document, including the body hash and byte count, for drift.
  const SAMPLE_JSON = `{
  "id": "demo-ai-daily",
  "title": "AI 每日简报：把信息读成理解",
  "summary": "这里演示一份简报如何呈现重点、背景与来源。所有内容均为界面测试样例，不是实时资讯。",
  "category": "AI 资讯",
  "tags": ["示例", "Agent"],
  "published_at": "2026-10-13T08:30:00+08:00",
  "updated_at": "2026-10-13T08:30:00+08:00",
  "reading_minutes": 3,
  "source_count": 1,
  "format": "markdown",
  "path": "documents/demo-ai-daily_3575836a31a0e17caac86b4f0ac3e790df24cf67bf9bccaff36c2d2f56c77625.md",
  "content_sha256": "3575836a31a0e17caac86b4f0ac3e790df24cf67bf9bccaff36c2d2f56c77625",
  "size_bytes": 789
}`;

  const studioState = {
    palette: "forest",
    mode: window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light",
    font: "serif",
    find: false,
    expanded: false
  };

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) { node.className = className; }
    if (text !== undefined) { node.textContent = text; }
    return node;
  }

  function createMagnifierIcon(className) {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 18 18");
    svg.setAttribute("aria-hidden", "true");
    if (className) { svg.setAttribute("class", className); }
    const circle = document.createElementNS(ns, "circle");
    circle.setAttribute("cx", "7.75");
    circle.setAttribute("cy", "7.75");
    circle.setAttribute("r", "5.15");
    circle.setAttribute("fill", "none");
    circle.setAttribute("stroke", "currentColor");
    circle.setAttribute("stroke-width", "1.9");
    const handle = document.createElementNS(ns, "line");
    handle.setAttribute("x1", "11.55");
    handle.setAttribute("y1", "11.55");
    handle.setAttribute("x2", "15.7");
    handle.setAttribute("y2", "15.7");
    handle.setAttribute("stroke", "currentColor");
    handle.setAttribute("stroke-width", "2");
    handle.setAttribute("stroke-linecap", "round");
    svg.appendChild(circle);
    svg.appendChild(handle);
    return svg;
  }

  function copySnippet(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      return navigator.clipboard.writeText(text);
    }
    return Promise.reject(new Error("clipboard unavailable"));
  }

  // Each language owns one studio. Keep its controls alive so focus, keyboard
  // navigation and assistive-technology references survive every state change.
  const studioViews = new WeakMap();

  function renderStudioInto(slot, lang) {
    const existing = studioViews.get(slot);
    if (existing) { existing(); return; }
    const copy = STUDIO_COPY[lang] || STUDIO_COPY.en;

    const root = el("div", "reader-studio");

    const bar = el("div", "studio-bar");
    const heading = el("div", "studio-heading");
    heading.appendChild(el("strong", "", copy.heading));
    heading.appendChild(el("span", "", copy.subheading));
    bar.appendChild(heading);

    const controls = el("div", "studio-controls");

    const swatchGroup = el("div", "swatch-group");
    swatchGroup.setAttribute("role", "radiogroup");
    swatchGroup.setAttribute("aria-label", copy.heading);
    const paletteKeys = Object.keys(PALETTES);
    const swatchButtons = [];
    paletteKeys.forEach((key, index) => {
      const btn = el("button", "swatch-btn");
      btn.type = "button";
      btn.setAttribute("role", "radio");
      btn.setAttribute("aria-checked", String(studioState.palette === key));
      btn.setAttribute("aria-label", copy.palettes[key]);
      btn.title = copy.palettes[key];
      btn.style.setProperty("--swatch-color", PALETTES[key].swatch);
      btn.addEventListener("click", () => {
        studioState.palette = key;
        syncAllStudios();
        btn.focus();
      });
      btn.addEventListener("keydown", (event) => {
        let next = index;
        if (event.key === "ArrowRight" || event.key === "ArrowDown") { next = (index + 1) % paletteKeys.length; }
        else if (event.key === "ArrowLeft" || event.key === "ArrowUp") { next = (index + paletteKeys.length - 1) % paletteKeys.length; }
        else if (event.key === "Home") { next = 0; }
        else if (event.key === "End") { next = paletteKeys.length - 1; }
        else { return; }
        event.preventDefault();
        studioState.palette = paletteKeys[next];
        syncAllStudios();
        swatchButtons[next].focus();
      });
      swatchButtons.push(btn);
      swatchGroup.appendChild(btn);
    });
    const swatchLabel = el("span", "swatch-label", copy.palettes[studioState.palette]);
    swatchGroup.appendChild(swatchLabel);
    controls.appendChild(swatchGroup);

    const modeGroup = el("div", "seg-group");
    const modeButtons = new Map();
    [["light", copy.light], ["dark", copy.dark]].forEach(([modeKey, label]) => {
      const btn = el("button", "seg-btn", label);
      btn.type = "button";
      btn.setAttribute("aria-pressed", String(studioState.mode === modeKey));
      btn.addEventListener("click", () => {
        studioState.mode = modeKey;
        syncAllStudios();
      });
      modeButtons.set(modeKey, btn);
      modeGroup.appendChild(btn);
    });
    controls.appendChild(modeGroup);

    const fontGroup = el("div", "seg-group");
    const fontButtons = new Map();
    [["serif", copy.serif], ["sans", copy.sans]].forEach(([fontKey, label]) => {
      const btn = el("button", "seg-btn", label);
      btn.type = "button";
      btn.setAttribute("aria-pressed", String(studioState.font === fontKey));
      btn.addEventListener("click", () => {
        studioState.font = fontKey;
        syncAllStudios();
      });
      fontButtons.set(fontKey, btn);
      fontGroup.appendChild(btn);
    });
    controls.appendChild(fontGroup);

    const findBtn = el("button", "find-toggle-btn");
    findBtn.type = "button";
    findBtn.setAttribute("aria-pressed", String(studioState.find));
    findBtn.appendChild(createMagnifierIcon("find-icon"));
    findBtn.appendChild(el("span", "", copy.findBtn));
    findBtn.addEventListener("click", () => {
      studioState.find = !studioState.find;
      syncAllStudios();
    });
    controls.appendChild(findBtn);

    bar.appendChild(controls);
    root.appendChild(bar);

    const canvas = el("div", "studio-canvas");

    const paper = el("div", studioState.find ? "studio-paper show-find" : "studio-paper");
    const meta = el("div", "studio-meta");
    const leftMeta = el("div", "");
    leftMeta.appendChild(el("span", "studio-pill", copy.category));
    leftMeta.appendChild(document.createTextNode(`  ${copy.meta}`));
    meta.appendChild(leftMeta);

    const findPill = el("span", "studio-find-pill");
    findPill.appendChild(createMagnifierIcon("find-icon-sm"));
    findPill.appendChild(el("span", "", copy.findBadge));
    findPill.hidden = !studioState.find;
    meta.appendChild(findPill);
    paper.appendChild(meta);

    paper.appendChild(el("h3", "", copy.title));

    const summaryBox = el("div", "studio-summary-box");
    const summaryP = el("p", studioState.expanded ? "studio-summary-text" : "studio-summary-text is-clamped", copy.summary);
    summaryBox.appendChild(summaryP);
    const summaryToggle = el("button", "studio-summary-toggle", studioState.expanded ? copy.collapse : copy.expand);
    summaryToggle.type = "button";
    summaryToggle.setAttribute("aria-expanded", String(studioState.expanded));
    summaryToggle.addEventListener("click", () => {
      studioState.expanded = !studioState.expanded;
      syncAllStudios();
    });
    summaryBox.appendChild(summaryToggle);
    paper.appendChild(summaryBox);

    paper.appendChild(el("h4", "", copy.section));

    const bodyP = el("p", "studio-body-p");
    copy.bodyParts.forEach((segment, idx) => {
      if (idx % 2 === 1) {
        bodyP.appendChild(el("span", "studio-hit", segment));
      } else {
        bodyP.appendChild(document.createTextNode(segment));
      }
    });
    paper.appendChild(bodyP);

    const codeWrap = el("pre", "studio-code");
    codeWrap.appendChild(el("code", "", SAMPLE_JSON));
    const codeCopyBtn = el("button", "studio-code-copy", copy.copy);
    codeCopyBtn.type = "button";
    codeCopyBtn.addEventListener("click", () => {
      copySnippet(SAMPLE_JSON).then(() => {
        codeCopyBtn.classList.add("is-copied");
        codeCopyBtn.textContent = copy.copied;
        setTimeout(() => {
          codeCopyBtn.classList.remove("is-copied");
          codeCopyBtn.textContent = copy.copy;
        }, 1600);
      }).catch(() => {});
    });
    codeWrap.appendChild(codeCopyBtn);
    paper.appendChild(codeWrap);

    canvas.appendChild(paper);
    root.appendChild(canvas);
    slot.appendChild(root);

    function update() {
      const colors = PALETTES[studioState.palette][studioState.mode];
      Object.entries(colors).forEach(([name, value]) => canvas.style.setProperty(`--preview-${name}`, value));
      canvas.style.setProperty("--preview-font", studioState.font === "serif" ? "var(--font-text)" : "var(--font-ui)");
      swatchButtons.forEach((btn, index) => {
        const selected = paletteKeys[index] === studioState.palette;
        btn.setAttribute("aria-checked", String(selected));
        btn.tabIndex = selected ? 0 : -1;
      });
      swatchLabel.textContent = copy.palettes[studioState.palette];
      modeButtons.forEach((btn, key) => btn.setAttribute("aria-pressed", String(studioState.mode === key)));
      fontButtons.forEach((btn, key) => btn.setAttribute("aria-pressed", String(studioState.font === key)));
      findBtn.setAttribute("aria-pressed", String(studioState.find));
      paper.classList.toggle("show-find", studioState.find);
      findPill.hidden = !studioState.find;
      summaryP.classList.toggle("is-clamped", !studioState.expanded);
      summaryToggle.textContent = studioState.expanded ? copy.collapse : copy.expand;
      summaryToggle.setAttribute("aria-expanded", String(studioState.expanded));
    }
    studioViews.set(slot, update);
    update();
  }

  function syncAllStudios() {
    const activePanel = document.querySelector(".language-panel.is-active[data-language]") ||
      document.querySelector('.language-panel[data-language="zh-Hans"]');
    if (!activePanel) { return; }
    const lang = activePanel.dataset.language || "zh-Hans";
    const slot = activePanel.querySelector("[data-reader-studio]");
    if (slot) {
      renderStudioInto(slot, lang);
    }
  }

  /* Masthead scroll elevation */
  const masthead = document.querySelector(".masthead");
  if (masthead) {
    const onScroll = () => {
      masthead.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* Active section highlight in .section-nav */
  let sectionObserver = null;
  function observeActiveSections() {
    if (sectionObserver) {
      sectionObserver.disconnect();
      sectionObserver = null;
    }
    if (!("IntersectionObserver" in window)) { return; }
    const nav = document.querySelector(".section-nav.is-active");
    const panel = document.querySelector(".language-panel.is-active");
    if (!nav || !panel) { return; }
    const links = Array.from(nav.querySelectorAll('a[href^="#"]'));
    const map = new Map();
    links.forEach((link) => {
      const id = link.getAttribute("href").slice(1);
      const target = document.getElementById(id);
      if (target) { map.set(target, link); }
    });
    if (!map.size) { return; }

    sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) { return; }
        const activeLink = map.get(entry.target);
        if (!activeLink) { return; }
        links.forEach((link) => {
          if (link === activeLink) {
            link.setAttribute("aria-current", "true");
          } else {
            link.removeAttribute("aria-current");
          }
        });
      });
    }, { rootMargin: "-25% 0px -60% 0px", threshold: 0 });

    map.forEach((_, target) => sectionObserver.observe(target));
  }

  /* Scroll reveal */
  const groups = [
    ".reading-copy, .reading-visual, .reader-studio-slot",
    ".section-intro > *",
    ".pipeline > li",
    ".feature-columns > article",
    ".proofs > figure",
    ".tools-content > .tool-list",
    ".faq-content > .qa",
    ".friends-grid > .friend-card",
    ".closing .wrap > *"
  ];

  const targets = [];
  for (const sel of groups) {
    document.querySelectorAll(sel).forEach((node, i) => {
      node.classList.add("reveal");
      node.style.setProperty("--d", `${(i % 4) * 55}ms`);
      targets.push(node);
    });
  }

  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let revealObserver = null;
  if (reduced || !("IntersectionObserver" in window)) {
    targets.forEach((elNode) => elNode.classList.add("in"));
  } else {
    revealObserver = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          revealObserver.unobserve(e.target);
        }
      }
    }, { rootMargin: "0px 0px -6% 0px", threshold: 0.05 });
    targets.forEach((elNode) => revealObserver.observe(elNode));
  }

  window.addEventListener("siftr:languagechange", () => {
    syncAllStudios();
    observeActiveSections();
  });

  syncAllStudios();
  observeActiveSections();
})();
