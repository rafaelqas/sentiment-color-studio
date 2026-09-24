(function () {
  const languages = ["pt", "en", "jp", "es", "fr", "de", "it", "ko", "ru", "nl"];
  // Keep automatic aliases limited to languages with strong mutual intelligibility.
  const languageAliases = Object.freeze({
    pt: "pt",
    gl: "pt",
    en: "en",
    ja: "jp",
    jp: "jp",
    es: "es",
    ca: "es",
    ast: "es",
    fr: "fr",
    de: "de",
    it: "it",
    ko: "ko",
    ru: "ru",
    nl: "nl",
    af: "nl"
  });
  const languageOptions = {
    pt: { flagLabel: "Brasil", nativeName: "Português", htmlLang: "pt-BR" },
    en: { flagLabel: "United States", nativeName: "English", htmlLang: "en" },
    jp: { flagLabel: "日本", nativeName: "日本語", htmlLang: "ja" },
    es: { flagLabel: "España", nativeName: "Español", htmlLang: "es" },
    fr: { flagLabel: "France", nativeName: "Français", htmlLang: "fr" },
    de: { flagLabel: "Deutschland", nativeName: "Deutsch", htmlLang: "de" },
    it: { flagLabel: "Italia", nativeName: "Italiano", htmlLang: "it" },
    ko: { flagLabel: "대한민국", nativeName: "한국어", htmlLang: "ko" },
    ru: { flagLabel: "Россия", nativeName: "Русский", htmlLang: "ru" },
    nl: { flagLabel: "Nederland", nativeName: "Nederlands", htmlLang: "nl" }
  };
  const pageMetadata = {
    "index.html": { titleKey: "metaHomeTitle", descriptionKey: "metaHomeDescription" },
    "color-wheel.html": { titleKey: "colorWheelTitle", descriptionKey: "colorWheelDescription" },
    "color-converter.html": { titleKey: "converterTitle", descriptionKey: "converterSubtitle" },
    "contrast-checker.html": { titleKey: "contrastCheckerTitle", descriptionKey: "contrastCheckerDescription" },
    "daltonism-simulator.html": { titleKey: "daltonismTitle", descriptionKey: "daltonismSubtitle" },
    "map-palette-generator.html": { titleKey: "mapPaletteTitle", descriptionKey: "mapPaletteDescription" },
    "gradient-generator.html": { titleKey: "gradientTitle", descriptionKey: "gradientDescription" },
    "palette-comparator.html": { titleKey: "comparatorTitle", descriptionKey: "comparatorDescription" },
    "image-color-extractor.html": { titleKey: "imageExtractorTitle", descriptionKey: "imageExtractorDescription" },
    "custom-palette.html": { titleKey: "customCreatorTitle", descriptionKey: "customCreatorDescription" },
    "chart-palette-generator.html": { titleKey: "chartTitle", descriptionKey: "chartDescription" },
    "ui-palette-generator.html": { titleKey: "uiTitle", descriptionKey: "uiDescription" },
    "social-palette-generator.html": { titleKey: "socialTitle", descriptionKey: "socialDescription" }
  };
  const seoCopy = Object.freeze({
    pt: { toolSuffix: "Ferramenta grátis", descriptionTail: "Ferramenta online gratuita." },
    en: { toolSuffix: "Free tool", descriptionTail: "Free online tool." },
    jp: { toolSuffix: "無料ツール", descriptionTail: "無料オンラインツール。" },
    es: { toolSuffix: "Herramienta gratuita", descriptionTail: "Herramienta online gratuita." },
    fr: { toolSuffix: "Outil gratuit", descriptionTail: "Outil en ligne gratuit." },
    de: { toolSuffix: "Kostenloses Tool", descriptionTail: "Kostenloses Online-Tool." },
    it: { toolSuffix: "Strumento gratuito", descriptionTail: "Strumento online gratuito." },
    ko: { toolSuffix: "무료 도구", descriptionTail: "무료 온라인 도구입니다." },
    ru: { toolSuffix: "Бесплатный инструмент", descriptionTail: "Бесплатный онлайн-инструмент." },
    nl: { toolSuffix: "Gratis tool", descriptionTail: "Gratis online tool." }
  });
  const originalPageMetadata = {
    title: document.title,
    description: document.querySelector('meta[name="description"]')?.getAttribute("content") || ""
  };
  let translationPromise;
  const paletteVocabularyPromises = {};

  const headerMarkup = `
    <div class="header-inner">
      <a class="brand" href="./">
        <img src="logo.svg" class="brand-logo" alt="">
        <span>
          <strong>Sentiment Color Studio</strong>
          <small data-translate="title">Transforme sentimentos em cores</small>
        </span>
      </a>
      <nav class="header-actions" data-translate="headerNavAria" data-translate-aria="true" aria-label="Ações principais">
        <button class="tools-link" id="open-tools-modal" type="button">
          <span class="tools-icon" aria-hidden="true">🔍</span>
          <span data-translate="toolsBtn">Ferramentas</span>
        </button>
        <button class="donate-link header-donate open-donate-modal" id="open-donate-modal" type="button" data-translate="supportProject" data-translate-aria="true" aria-label="Apoie o Projeto">
          <span class="header-donate-label" data-translate="supportProject">Apoie o Projeto ❤️</span>
          <span class="header-donate-icon" aria-hidden="true">❤️</span>
        </button>
        <button id="language-toggle" class="language-btn" type="button" data-translate="languageBtn" aria-haspopup="dialog">🌐 PT</button>
        <button id="theme-toggle" class="icon-btn" type="button" data-translate="toggleThemeAria" data-translate-aria="true" aria-label="Alternar tema">☾</button>
      </nav>
    </div>`;

  const footerMarkup = `
    <p data-translate="footerDescription">Open source, gratuito e feito para explorar cor com intenção.</p>
    <div class="footer-actions">
      <span class="footer-secondary-links">
        <a href="https://polymathtools.pages.dev/" target="_blank" rel="noreferrer" class="footer-extra-btn" data-translate="otherProjectsBtn">OUTROS PROJETOS</a>
        <a href="https://msha.ke/rafaelqas#links" target="_blank" rel="noreferrer" class="footer-extra-btn" data-translate="socialLinksBtn">REDES</a>
      </span>
      <span class="footer-primary-links">
        <button class="privacy-btn open-privacy-modal" id="open-privacy-modal" type="button" data-translate="privacyBtn">🔒 Política de Privacidade</button>
        <button class="donate-link open-donate-modal" id="open-donate-modal-footer" type="button" data-translate="supportProject">Apoie o Projeto ❤️</button>
      </span>
    </div>`;

  const modalMarkup = {
    donate: `
      <button id="close-donate-modal" class="info-modal-close" type="button" data-translate="closeModalAria" data-translate-aria="true" aria-label="Fechar modal">×</button>
      <h2 id="donate-modal-title" data-translate="donateModalTitle">Apoie o Sentiment Color Studio</h2>
      <p data-translate="donateModalText">Se gostou do projeto, considere fazer uma doação para ajudar a mantê-lo no ar.</p>
      <div class="donate-options">
        <a href="https://livepix.gg/rafaelqas" target="_blank" rel="noreferrer" class="donate-option-btn donate-pix">
          <img src="assets/livepix-logo.png" alt="" class="donate-option-logo" aria-hidden="true">
          <span data-translate="donatePix">Doar via PIX</span>
        </a>
        <a href="https://ko-fi.com/rafaelqas" target="_blank" rel="noreferrer" class="donate-option-btn donate-kofi">
          <img src="assets/kofi-symbol.png" alt="" class="donate-option-logo" aria-hidden="true">
          <span data-translate="donateKofi">Doar via Ko-fi</span>
        </a>
      </div>`,
    privacy: `
      <button id="close-privacy-modal" class="info-modal-close" type="button" data-translate="closeModalAria" data-translate-aria="true" aria-label="Fechar modal">×</button>
      <h2 id="privacy-modal-title" data-translate="privacyModalTitle">Política de Privacidade</h2>
      <div class="privacy-content">
        <p data-translate="privacyModalText1" data-translate-html="true">Todos os dados do <strong>Sentiment Color Studio</strong> são armazenados <strong>localmente no seu navegador</strong> (usando localStorage).</p>
        <p data-translate="privacyModalText2" data-translate-html="true"><strong>Nenhuma informação é enviada para servidores externos</strong> ou compartilhada com terceiros.</p>
        <p data-translate="privacyModalText3" data-translate-html="true">As paletas criadas ou favoritadas <strong>ficam salvas apenas no seu dispositivo</strong>.</p>
      </div>`,
    tools: `
      <button id="close-tools-modal" class="info-modal-close" type="button" data-translate="closeModalAria" data-translate-aria="true" aria-label="Fechar modal">×</button>
      <h2 id="tools-modal-title" data-translate="toolsModalTitle">Ferramentas</h2>
      <p data-translate="toolsModalDescription">Selecione uma ferramenta para explorar mais funcionalidades de cores.</p>
      <div class="tools-list"></div>`
  };

  function languageModalMarkup() {
    return `
      <button id="close-language-modal" class="info-modal-close" type="button" data-translate="closeModalAria" data-translate-aria="true" aria-label="Fechar modal">×</button>
      <h2 id="language-modal-title" data-translate="languageModalTitle">Escolha o idioma</h2>
      <div class="language-options">
        ${languages.map((code) => {
          const option = languageOptions[code];
          return `<button class="language-option" type="button" data-language-option="${code}">
            <span class="language-option-flag language-flag language-flag-${code}" aria-hidden="true"></span>
            <span class="sr-only">${option.flagLabel}</span>
            <span class="language-option-name" lang="${option.htmlLang}">${option.nativeName}</span>
            <span class="language-option-check" aria-hidden="true">✓</span>
          </button>`;
        }).join("")}
      </div>`;
  }

  function ensureElement(id, className, attributes = {}) {
    let element = document.getElementById(id);
    if (!element) {
      element = document.createElement("div");
      element.id = id;
      document.body.appendChild(element);
    }
    element.className = className;
    Object.entries(attributes).forEach(([name, value]) => element.setAttribute(name, value));
    return element;
  }

  function mergeTranslations(base, extra) {
    const merged = { ...base };
    new Set([...Object.keys(base || {}), ...Object.keys(extra || {})]).forEach((code) => {
      if (code === "paletteNames") return;
      if (typeof base?.[code] !== "object" && typeof extra?.[code] !== "object") return;
      merged[code] = { ...(base?.[code] || {}), ...(extra?.[code] || {}) };
    });
    return merged;
  }

  function loadTranslations() {
    if (!translationPromise) {
      const localeCodes = ["es", "fr", "de", "it", "ko", "ru", "nl"];
      translationPromise = Promise.all([
        fetch("translations.json", { cache: "no-store" }).then((response) => {
          if (!response.ok) throw new Error("translations.json not found");
          return response.json();
        }),
        fetch("translations-extra.json", { cache: "no-store" })
          .then((response) => response.ok ? response.json() : {})
          .catch(() => ({})),
        Promise.all(localeCodes.map((code) => Promise.all([
          fetch(`locales/${code}.json`, { cache: "no-store" })
            .then((response) => response.ok ? response.json() : {})
            .catch(() => ({})),
          fetch(`locales/palette-names-${code}.json`, { cache: "no-store" })
            .then((response) => response.ok ? response.json() : {})
            .catch(() => ({}))
        ]).then(([locale, paletteNames]) => [code, locale, paletteNames])))
      ]).then(([base, extra, localeEntries]) => {
        const locales = Object.fromEntries(localeEntries.map(([code, locale]) => [code, locale]));
        const merged = mergeTranslations(base, { ...extra, ...locales });
        merged.paletteNames = {
          ...(base.paletteNames || {}),
          ...Object.fromEntries(localeEntries.map(([code, , paletteNames]) => [code, paletteNames]))
        };
        return merged;
      });
    }
    return translationPromise;
  }

  function loadPaletteVocabulary(code) {
    if (code === "pt") return Promise.resolve({});
    if (!paletteVocabularyPromises[code]) {
      paletteVocabularyPromises[code] = Promise.all([
        fetch(`locales/palette-metadata-${code}.json`, { cache: "no-store" }).then((response) => response.ok ? response.json() : {}),
        fetch(`locales/palette-tags-${code}.json`, { cache: "no-store" }).then((response) => response.ok ? response.json() : {})
      ]).then(([metadata, tags]) => ({ ...metadata, ...tags })).catch(() => ({}));
    }
    return paletteVocabularyPromises[code];
  }

  function resolveLanguage(locale) {
    const normalized = String(locale || "").trim().toLowerCase().replaceAll("_", "-");
    const browserCode = normalized.split("-")[0];
    return languageAliases[browserCode] || "en";
  }

  function getRouteLanguage() {
    const routeLanguage = document.documentElement?.dataset?.locale;
    return languages.includes(routeLanguage) ? routeLanguage : null;
  }

  function hasLocalizedRoutes() {
    return document.documentElement?.dataset?.localizedRoutes === "true";
  }

  function getCurrentPageFile() {
    if (location.pathname.endsWith("/")) return "index.html";
    const route = location.pathname.split("/").pop() || "";
    if (!route) return "index.html";
    return route.endsWith(".html") ? route : `${route}.html`;
  }

  function getLocalizedPath(code) {
    const fileName = getCurrentPageFile();
    const route = fileName === "index.html" ? "" : fileName.replace(/\.html$/i, "");
    if (code === "pt") return route ? `/${route}` : "/";
    return route ? `/${code}/${route}` : `/${code}/`;
  }

  function detectLanguage() {
    const routeLanguage = getRouteLanguage();
    if (routeLanguage) return routeLanguage;
    if (hasLocalizedRoutes()) return "pt";
    let saved = null;
    try {
      saved = localStorage.getItem("language");
    } catch {
      saved = null;
    }
    if (languages.includes(saved)) return saved;
    const browserLocale = navigator.languages?.[0] || navigator.language || "";
    return resolveLanguage(browserLocale);
  }

  function translatePaletteName(catalog, code, name) {
    return catalog?.paletteNames?.[code]?.[name] ?? name;
  }

  function translate(catalog, code, key) {
    return catalog?.[code]?.[key] ?? catalog?.pt?.[key] ?? key;
  }

  function getPageMetadata(catalog, code, fileName) {
    const metadata = pageMetadata[fileName];
    if (!metadata) return null;
    if ((getRouteLanguage() === code || (code === "pt" && !getRouteLanguage()))
      && originalPageMetadata.title && originalPageMetadata.description) {
      return originalPageMetadata;
    }
    const title = translate(catalog, code, metadata.titleKey);
    const description = translate(catalog, code, metadata.descriptionKey).replace(/<[^>]+>/g, "");
    if (fileName === "index.html") return { title, description };
    const copy = seoCopy[code] || seoCopy.en;
    const expandedDescription = `${description} ${copy.descriptionTail}`.trim();
    return {
      title: `${title} | ${copy.toolSuffix} | Sentiment Color Studio`,
      description: expandedDescription.length <= 160 ? expandedDescription : description
    };
  }

  function applyPageMetadata(catalog, code) {
    const fileName = getCurrentPageFile();
    const metadata = getPageMetadata(catalog, code, fileName);
    if (!metadata) return;
    document.title = metadata.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", metadata.description);
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", document.title);
    document.querySelector('meta[property="og:description"]')?.setAttribute("content", metadata.description);
    document.querySelector('meta[name="twitter:title"]')?.setAttribute("content", document.title);
    document.querySelector('meta[name="twitter:description"]')?.setAttribute("content", metadata.description);
  }

  function applyTranslations(catalog, code) {
    const option = languageOptions[code] || languageOptions.pt;
    document.documentElement.lang = option.htmlLang;

    document.querySelectorAll("[data-translate]").forEach((element) => {
      const key = element.dataset.translate;
      const value = translate(catalog, code, key);
      if (value === key) return;
      if (element.dataset.translateAria === "true") element.setAttribute("aria-label", value);
      else if (element.dataset.translateHtml === "true") element.innerHTML = value;
      else element.textContent = value;
    });

    document.querySelectorAll("[data-placeholder]").forEach((element) => {
      element.placeholder = translate(catalog, code, element.dataset.placeholder);
    });

    document.querySelectorAll("[data-value-translate]").forEach((element) => {
      const nextValue = translate(catalog, code, element.dataset.valueTranslate);
      const previousValue = element.dataset.lastTranslatedValue;
      if (!element.dataset.valueTranslationBound) {
        element.dataset.valueTranslationBound = "true";
        element.addEventListener("input", () => { element.dataset.valueTranslationEdited = "true"; });
      }
      if (element.dataset.valueTranslationEdited !== "true" || element.value === previousValue) {
        element.value = nextValue;
        element.dataset.lastTranslatedValue = nextValue;
      }
    });

    applyPageMetadata(catalog, code);
  }

  function bindLanguageModal({ getLanguage, onSelect, open, close }) {
    const modal = document.getElementById("language-modal");
    const toggle = document.getElementById("language-toggle");
    if (!modal || !toggle || toggle.dataset.languageModalBound === "true") return () => {};
    toggle.dataset.languageModalBound = "true";

    const update = () => {
      const current = getLanguage();
      modal.querySelectorAll("[data-language-option]").forEach((button) => {
        const selected = button.dataset.languageOption === current;
        button.classList.toggle("active", selected);
        button.setAttribute("aria-pressed", selected ? "true" : "false");
      });
    };

    toggle.addEventListener("click", () => {
      update();
      open(modal);
    });
    modal.querySelector("#close-language-modal")?.addEventListener("click", close);
    modal.querySelectorAll("[data-language-option]").forEach((button) => {
      button.addEventListener("click", () => {
        onSelect(button.dataset.languageOption);
        update();
        close();
      });
    });
    update();
    return update;
  }

  function render() {
    const header = document.querySelector(".site-header");
    if (header) header.innerHTML = headerMarkup;

    const footer = document.querySelector(".site-footer");
    if (footer) footer.innerHTML = footerMarkup;

    const overlay = ensureElement("modal-overlay", "modal-overlay", { "aria-hidden": "true" });
    overlay.setAttribute("aria-hidden", "true");

    const donateModal = ensureElement("donate-modal", "info-modal", {
      role: "dialog", "aria-modal": "true", "aria-labelledby": "donate-modal-title", "aria-hidden": "true"
    });
    donateModal.innerHTML = modalMarkup.donate;

    const privacyModal = ensureElement("privacy-modal", "info-modal", {
      role: "dialog", "aria-modal": "true", "aria-labelledby": "privacy-modal-title", "aria-hidden": "true"
    });
    privacyModal.innerHTML = modalMarkup.privacy;

    const toolsModal = ensureElement("tools-modal", "info-modal", {
      role: "dialog", "aria-modal": "true", "aria-labelledby": "tools-modal-title", "aria-hidden": "true"
    });
    toolsModal.innerHTML = modalMarkup.tools;

    const languageModal = ensureElement("language-modal", "info-modal language-modal", {
      role: "dialog", "aria-modal": "true", "aria-labelledby": "language-modal-title", "aria-hidden": "true"
    });
    languageModal.innerHTML = languageModalMarkup();

    document.dispatchEvent(new CustomEvent("sentiment-shell-ready"));
  }

  window.addEventListener("vibe-language-change", (event) => {
    const nextLanguage = event.detail;
    if (!hasLocalizedRoutes() || !languages.includes(nextLanguage) || getRouteLanguage() === nextLanguage) return;
    document.cookie = `language=${nextLanguage}; Path=/; Max-Age=31536000; SameSite=Lax; Secure`;
    const targetPath = getLocalizedPath(nextLanguage);
    if (targetPath === location.pathname) return;
    location.assign(`${targetPath}${location.search}${location.hash}`);
  });

  window.SentimentShell = Object.freeze({
    languages,
    languageOptions,
    pageMetadata,
    render,
    loadTranslations,
    loadPaletteVocabulary,
    detectLanguage,
    getRouteLanguage,
    getLocalizedPath,
    getPageMetadata,
    resolveLanguage,
    translatePaletteName,
    applyTranslations,
    applyPageMetadata,
    bindLanguageModal
  });
  if (document.querySelector(".site-header")) render();
  else document.addEventListener("DOMContentLoaded", render, { once: true });
})();
