const FALLBACK_PALETTES = {
  "Tokyo Night": ["#1A1B2E", "#2D3748", "#4A5568", "#718096", "#A78BFA"],
  "Café no Outono": ["#8B4513", "#D2691E", "#F4A460", "#DEB887", "#3F2922"],
  "City Pop": ["#FF6B6B", "#4ECDC4", "#45B7D1", "#FFBE0B", "#FB5607"],
  "Sunset Beach": ["#FF9F1C", "#FF6B6B", "#FFD166", "#06D6A0", "#118AB2"],
  "Minimalista Nórdico": ["#F8FAFC", "#CBD5E1", "#64748B", "#334155", "#0F172A"],
  "Chuva em Lisboa": ["#2F3E46", "#52796F", "#84A98C", "#CAD2C5"],
  "Jardim Botânico": ["#283618", "#606C38", "#DDA15E", "#FEFAE0", "#BC6C25"],
  "Aurora Boreal": ["#0B132B", "#1C2541", "#3A506B", "#5BC0BE", "#C77DFF"],
  "Doce Nostalgia": ["#FFAFCC", "#FFC8DD", "#BDE0FE", "#A2D2FF", "#CDB4DB"],
  "Cyber Lime": ["#101820", "#4F46E5", "#10B981", "#D9F99D", "#EC4899"],
  "Noite de Jazz": ["#111827", "#3D2C2E", "#8D5A4A", "#D4AF37", "#F9F5E7"],
  "Praia Serena": ["#006D77", "#83C5BE", "#EDF6F9", "#FFDDD2", "#E29578"],
  "Floresta Nebulosa": ["#1B4332", "#2D6A4F", "#40916C", "#95D5B2", "#D8F3DC"],
  "Sorvete de Morango": ["#F72585", "#FF99C8", "#FCF6BD", "#D0F4DE", "#A9DEF9"],
  "Céu de Inverno": ["#0F172A", "#1E293B", "#64748B", "#CBD5E1", "#F8FAFC"],
  "Manga Verde": ["#004B23", "#38B000", "#70E000", "#CCFF33", "#FFB703"],
  "Deserto Rosa": ["#5E3023", "#895737", "#C08552", "#F3E9DC", "#EC4899"],
  "Oceano Profundo": ["#03045E", "#023E8A", "#0077B6", "#00B4D8", "#CAF0F8"],
  "Lavanda Elétrica": ["#240046", "#5A189A", "#9D4EDD", "#C77DFF", "#E0AAFF"],
  "Feira Tropical": ["#FF006E", "#FB5607", "#FFBE0B", "#3A86FF", "#10B981"],
  "Biblioteca Antiga": ["#2B2118", "#6F4E37", "#A67C52", "#DDB892", "#F3E9DC"],
  "Manhã de Domingo": ["#FFF7ED", "#FDBA74", "#FB7185", "#A7F3D0", "#93C5FD"],
  "Tech Indigo": ["#111827", "#312E81", "#4F46E5", "#818CF8", "#E0E7FF"],
  "Sakura Pop": ["#FFCAD4", "#F4ACB7", "#9D8189", "#FFE5D9", "#D8E2DC"],
  "Garagem Punk": ["#0A0A0A", "#EF4444", "#FACC15", "#F3F4F6", "#4B5563"],
  "Campo Dourado": ["#3A5A40", "#588157", "#A3B18A", "#DAD7CD", "#F2CC8F"],
  "Pixel Arcade": ["#2B2D42", "#8D99AE", "#EDF2F4", "#EF233C", "#D90429"],
  "Calma Mineral": ["#264653", "#2A9D8F", "#E9C46A", "#F4A261", "#E76F51"],
  "Bruma Lilás": ["#3C1642", "#6D597A", "#B56576", "#E56B6F", "#EAAC8B"],
  "Neon Seoul": ["#09090B", "#22D3EE", "#A3E635", "#F472B6", "#FDE047"],
  "Madeira Clara": ["#582F0E", "#7F4F24", "#936639", "#A68A64", "#B6AD90"],
  "Verão Analógico": ["#FF7A59", "#F4D35E", "#0EAD69", "#3A86FF", "#8338EC"],
  "Ritual Lunar": ["#0B1026", "#2E1065", "#6D28D9", "#D8B4FE", "#F8FAFC"],
  "Studio Editorial": ["#111827", "#F9FAFB", "#E5E7EB", "#4F46E5", "#EC4899"],
  "Citrus Fresh": ["#004E64", "#00A5CF", "#9FFFCB", "#F9F871", "#FFB703"],
  "Chá Verde": ["#1B4332", "#74C69D", "#B7E4C7", "#F1FAEE", "#D4A373"],
  "Rua Chuvosa": ["#111827", "#374151", "#6B7280", "#9CA3AF", "#60A5FA"],
  "Baile Vintage": ["#540B0E", "#9E2A2B", "#E09F3E", "#FFF3B0", "#335C67"],
  "Papel e Tinta": ["#111111", "#FFFFFF", "#F3F4F6", "#4F46E5", "#10B981"],
  "Dreamcore": ["#F0ABFC", "#C4B5FD", "#A5B4FC", "#BAE6FD", "#FDE68A"],
  "Volcano Glow": ["#1C1917", "#7F1D1D", "#DC2626", "#F97316", "#FED7AA"],
  "Quiet Luxury": ["#101010", "#D6CCC2", "#EDEDE9", "#B7B7A4", "#6B705C"],
  "Cobalto Solar": ["#00296B", "#00509D", "#FDC500", "#FFD500", "#FFFFFF"],
  "Melancolia Azul": ["#0F172A", "#1D4ED8", "#60A5FA", "#BFDBFE", "#E0F2FE"],
  "Festa Junina": ["#D62828", "#F77F00", "#FCBF49", "#EAE2B7", "#003049"],
  "Café Gelado": ["#2F1B12", "#6F4E37", "#B08968", "#E6CCB2", "#F8F4EF"],
  "Orquídea Urbana": ["#22162B", "#5D2E8C", "#A4508B", "#EC4899", "#F9A8D4"],
  "Lago Alpino": ["#0B3954", "#087E8B", "#BFD7EA", "#FFFCF9", "#C81D25"],
  "Pêssego Nebuloso": ["#FFF1E6", "#FAD2E1", "#C5DEDD", "#DBE7E4", "#F0EFEB"],
  "Mars Colony": ["#2D1E2F", "#6B2D5C", "#B23A48", "#F06449", "#F7EDE2"],
  "Mint Terminal": ["#0B0F0E", "#14342B", "#10B981", "#A7F3D0", "#ECFEFF"],
  "Rosa Brutalista": ["#1F2937", "#EC4899", "#F9A8D4", "#10B981", "#FFFFFF"],
  "Capuccino Digital": ["#201A17", "#6B4F4F", "#A47551", "#D7A86E", "#FDF0D5"],
  "Ilha Vulcânica": ["#001219", "#005F73", "#0A9396", "#EE9B00", "#AE2012"],
  "Grafite Neon": ["#121212", "#393E46", "#00ADB5", "#EEEEEE", "#EC4899"],
  "Alvorecer Pastel": ["#FFE5EC", "#FFC2D1", "#BDE0FE", "#CDEAC0", "#FFF3B0"],
  "Museu Moderno": ["#FAFAFA", "#111827", "#4F46E5", "#10B981", "#EC4899"],
  "Tangerina Cósmica": ["#190B28", "#6852A3", "#FF7A00", "#FFB703", "#F8F9FA"],
  "Sertão Florido": ["#7C2D12", "#C2410C", "#F59E0B", "#84CC16", "#FDE68A"],
  "Polar Pop": ["#E0F2FE", "#7DD3FC", "#38BDF8", "#4F46E5", "#F0ABFC"]
};

const popularNames = [
  "Tokyo Night",
  "Café no Outono",
  "City Pop",
  "Sunset Beach",
  "Minimalista Nórdico",
  "Jardim Botânico"
];

const FAVORITES_KEY = "favoritePalettes";
const LEGACY_FAVORITES_KEY = "sentiment-favorite-palettes";
const CUSTOM_PALETTES_KEY = "customPalettes";
const LANGUAGE_KEY = "language";
const LANGUAGE_SEQUENCE = window.SentimentShell?.languages || ["pt", "en", "jp"];
const LANGUAGE_OPTIONS = window.SentimentShell?.languageOptions || {
  pt: { flagLabel: "Brasil", nativeName: "Português", htmlLang: "pt-BR" },
  en: { flagLabel: "United States", nativeName: "English", htmlLang: "en" },
  jp: { flagLabel: "日本", nativeName: "日本語", htmlLang: "ja" }
};
const NO_RESULTS_MESSAGE = null;
const SEARCH_MIN_SCORE = 22;

const SEMANTIC_CONFIG = window.VIBEPALETTE_SEMANTIC || {};
const EXTERNAL_SEMANTIC_RELATIONS = SEMANTIC_CONFIG.relations || {};
const SEMANTIC_FAMILIES = SEMANTIC_CONFIG.families || {};
const SEMANTIC_EXPRESSIONS = SEMANTIC_CONFIG.expressions || [];
const LOCALIZED_SEARCH_ALIASES = window.VIBEPALETTE_SEARCH_ALIASES || {};
const RELATION_TYPE_WEIGHTS = {
  direct: 0.78,
  synonym: 0.78,
  aesthetic: 0.64,
  color: 0.6,
  environment: 0.58,
  use: 0.56,
  culture: 0.52,
  family: 0.46,
  distant: 0.34
};

const BASE_SEMANTIC_RELATIONS = {
  tristeza: ["melancolia", "saudade", "solidao", "chuva", "azul", "cinza", "noite", "silencio", "frio"],
  melancolia: ["tristeza", "saudade", "solidao", "azul", "cinza", "noite", "inverno"],
  saudade: ["tristeza", "melancolia", "nostalgia", "memoria", "azul", "cinza", "chuva", "outono"],
  solidao: ["tristeza", "melancolia", "silencio", "noite", "azul", "cinza", "frio"],
  alegria: ["feliz", "festa", "solar", "verao", "amarelo", "laranja", "vibrante", "pop"],
  feliz: ["alegria", "festa", "solar", "amarelo", "colorido"],
  raiva: ["furia", "tensao", "perigo", "vermelho", "preto", "alarme", "fogo", "intenso"],
  furia: ["raiva", "tensao", "perigo", "vermelho", "preto"],
  tensao: ["raiva", "perigo", "alarme", "vermelho", "noir", "suspense"],
  perigo: ["raiva", "tensao", "alarme", "vermelho", "preto"],
  calma: ["serenidade", "paz", "cura", "verde", "azul", "pastel", "spa", "meditacao", "leve"],
  paz: ["calma", "serenidade", "cura", "azul", "verde", "pastel", "minimal"],
  cura: ["calma", "paz", "verde", "azul", "spa", "natureza"],
  meditacao: ["calma", "paz", "serenidade", "spa", "verde", "azul"],
  amor: ["romance", "paixao", "rosa", "vermelho", "pessego", "ternura", "delicado"],
  romance: ["amor", "paixao", "rosa", "vermelho", "pastel", "ternura"],
  paixao: ["amor", "romance", "vermelho", "rosa", "intenso"],
  ternura: ["amor", "romance", "pessego", "rosa", "pastel", "suave"],
  futurista: ["tech", "cyberpunk", "neon", "holograma", "ia", "robo", "digital", "clinico"],
  tech: ["futurista", "cyberpunk", "ia", "robo", "hacker", "digital", "limpo", "azul"],
  tecnologia: ["tech", "futurista", "ia", "digital", "hacker", "limpo", "azul"],
  hacker: ["cyberpunk", "tech", "neon", "preto", "verde", "terminal"],
  ia: ["futurista", "tech", "robo", "digital", "clinico", "azul", "branco"],
  robo: ["futurista", "tech", "ia", "metal", "cinza", "azul"],
  cyberpunk: ["futurista", "tech", "neon", "hacker", "noite", "roxo", "rosa", "ciano"],
  retro: ["vintage", "anos 70", "anos 80", "anos 90", "vaporwave", "synthwave", "nostalgia"],
  vintage: ["retro", "anos 70", "anos 80", "anos 90", "nostalgia", "sepia"],
  "anos 80": ["retro", "vaporwave", "synthwave", "neon", "pop", "rosa", "roxo", "ciano"],
  "anos 90": ["retro", "vaporwave", "pop", "grafite", "neon"],
  vaporwave: ["retro", "anos 80", "synthwave", "rosa", "roxo", "ciano", "neon"],
  synthwave: ["retro", "anos 80", "vaporwave", "neon", "roxo", "rosa"],
  natureza: ["floresta", "mar", "deserto", "chuva", "neve", "campo", "outono", "verde"],
  floresta: ["natureza", "verde", "mistico", "magico", "amazonia", "botanico", "musgo"],
  mar: ["natureza", "oceano", "praia", "azul", "turquesa", "calma"],
  deserto: ["natureza", "areia", "dourado", "laranja", "quente", "saara"],
  chuva: ["natureza", "tristeza", "melancolia", "azul", "cinza", "noite"],
  neve: ["natureza", "frio", "branco", "azul", "minimal"],
  noite: ["escuro", "azul", "preto", "estrela", "neon", "mistério"],
  luxo: ["ouro", "dourado", "preto", "champagne", "veludo", "marmore", "esmeralda", "elegante", "premium"],
  elegante: ["luxo", "dourado", "champagne", "preto", "minimal", "editorial"],
  dourado: ["ouro", "luxo", "champagne", "solar", "amarelo"],
  horror: ["sangue", "escuro", "mofo", "estranho", "porao", "culto", "preto", "vermelho", "noir"],
  fantasia: ["magico", "floresta", "mistico", "roxo", "verde", "dourado", "encantado"],
  magica: ["magico", "fantasia", "floresta", "mistico", "roxo", "verde"],
  magico: ["fantasia", "floresta", "mistico", "roxo", "verde", "dourado"],
  kawaii: ["fofo", "pastel", "rosa", "doce", "infantil", "cute"],
  noir: ["cinema", "preto", "cinza", "vermelho", "suspense", "noite", "elegante"],
  "dark academia": ["academia", "biblioteca", "vintage", "marrom", "preto", "dourado", "outono"],
  limpo: ["minimal", "branco", "azul", "clinico", "ui", "tecnologia", "leve"],
  site: ["ui", "landing", "interface", "limpo", "digital", "produto"],
  ui: ["interface", "site", "limpo", "azul", "branco", "tech", "fintech"],
  azul: ["mar", "calma", "paz", "tecnologia", "noite", "frio"],
  verde: ["natureza", "floresta", "calma", "cura", "matcha", "botanico"],
  rosa: ["amor", "romance", "kawaii", "pastel", "doce"],
  vermelho: ["raiva", "paixao", "amor", "perigo", "horror"],
  preto: ["luxo", "horror", "noir", "escuro", "premium"],
  branco: ["limpo", "minimal", "clinico", "neve", "leve"],
  cinza: ["tristeza", "melancolia", "urbano", "neutro", "chuva"],
  amarelo: ["alegria", "solar", "dourado", "energia"],
  laranja: ["alegria", "verao", "solar", "quente", "deserto"],
  roxo: ["fantasia", "misterio", "cyberpunk", "vaporwave", "luxo"]
};

const SEMANTIC_RELATIONS = mergeSemanticRelations(BASE_SEMANTIC_RELATIONS, EXTERNAL_SEMANTIC_RELATIONS);

const UI_FALLBACK = {
  pt: {
    surpriseBtn: "Surpreenda-me", saveSurpriseBtn: "Salvar surpresa", surpriseResult: "Uma paleta aleatória para desbloquear novas ideias.",
    copyCssVariablesBtn: "Copiar CSS Variables", exportBtn: "Exportar", exportPaletteTitle: "Exportar paleta",
    toastCssCopied: "CSS Variables copiadas!", toastExported: "Paleta exportada!",
    languageModalTitle: "Escolha o idioma"
  },
  en: {
    surpriseBtn: "Surprise me", saveSurpriseBtn: "Save surprise", surpriseResult: "A random palette to spark new ideas.",
    copyCssVariablesBtn: "Copy CSS Variables", exportBtn: "Export", exportPaletteTitle: "Export palette",
    toastCssCopied: "CSS Variables copied!", toastExported: "Palette exported!",
    languageModalTitle: "Choose language"
  },
  jp: {
    surpriseBtn: "おまかせ", saveSurpriseBtn: "保存", surpriseResult: "新しいアイデアのためのランダムパレット。",
    copyCssVariablesBtn: "CSS変数をコピー", exportBtn: "書き出し", exportPaletteTitle: "パレットを書き出す",
    toastCssCopied: "CSS変数をコピーしました！", toastExported: "パレットを書き出しました！",
    languageModalTitle: "言語を選択"
  }
};

// Translation helper - must be defined before init() calls it
function t(key) {
  return translations[currentLanguage]?.[key] || UI_FALLBACK[currentLanguage]?.[key] || translations.pt?.[key] || UI_FALLBACK.pt[key] || key;
}

let palettes = {};
let favoritePalettes = {};
let searchIndex = [];
let customPalettes = {};
let editingPaletteName = "";
let activePaletteView = "all";
let translations = {};
let paletteVocabulary = {};
let currentLanguage = "pt";
let visiblePalettes = 12;
const palettesPerLoad = 12;

const searchInput = document.querySelector("#search-input");
const searchForm = document.querySelector("#search-form");
const filterButtons = document.querySelectorAll(".filter-btn[data-filter]");
const autocompleteList = document.querySelector("#autocomplete-list");
const resultsSection = document.querySelector("#popular-palettes");
const resultsGrid = document.querySelector("#palettes-container");
const resultsSummary = document.querySelector("#results-summary");
const favoritesSection = document.querySelector("#my-favorites");
const favoritesGrid = document.querySelector("#favorites-grid");
const favoritesCount = document.querySelector("#favorites-count");
const popularSection = document.querySelector("#popular-palettes");
const popularGrid = document.querySelector("#popular-grid");
const popularCount = document.querySelector("#popular-count");
const customSection = document.querySelector("#my-palettes");
const customGrid = document.querySelector("#custom-grid");
const customCount = document.querySelector("#custom-count");
const themeToggle = document.querySelector("#theme-toggle");
const languageToggle = document.querySelector("#language-toggle");
const toast = document.querySelector("#toast");
const palettesContainer = document.querySelector("#palettes-container");
const loadMoreBtn = document.querySelector("#load-more-btn");
const showLessBtn = document.querySelector("#show-less-btn");
const scrollToTopBtn = document.querySelector("#scroll-to-top-btn");
const editModal = document.querySelector("#edit-modal");
const editModalTitle = document.querySelector("#edit-modal-title");
const editPaletteName = document.querySelector("#edit-palette-name");
const editColorList = document.querySelector("#edit-color-list");
const savePaletteButton = document.querySelector("#save-palette");
const cancelEditButton = document.querySelector("#cancel-edit");
const deletePaletteButton = document.querySelector("#delete-palette");
const clearFavoritesButton = document.querySelector("#clear-favorites");
const clearCustomPalettesButton = document.querySelector("#clear-custom-palettes");
const surpriseButton = document.querySelector("#surprise-btn");
const saveSurpriseButton = document.querySelector("#save-surprise-btn");
const exportModal = document.querySelector("#export-modal");
const exportPaletteName = document.querySelector("#export-palette-name");
const closeExportModalButton = document.querySelector("#close-export-modal");
let activeSuggestionIndex = -1;
let surprisePalette = null;
let palettePendingExport = null;

// Funções de detecção automática
function detectSystemTheme() {
  if (typeof window === 'undefined' || !window.matchMedia) return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function applyInitialTheme() {
  const savedTheme = localStorage.getItem("sentiment-theme");
  const theme = savedTheme || detectSystemTheme();
  document.body.classList.toggle("dark", theme === "dark");
  const tt = document.querySelector('#theme-toggle');
  if (tt) {
    tt.textContent = theme === "dark" ? "✨" : "☾";
    tt.setAttribute("aria-label", t("darkModeToggle"));
  }

  // If the user didn't pick a theme explicitly, follow system changes live.
  try {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handleSystemChange = (e) => {
      const explicit = localStorage.getItem("sentiment-theme");
      if (explicit) return; // preference wins if user set one
      const newTheme = e.matches ? 'dark' : 'light';
      document.body.classList.toggle('dark', newTheme === 'dark');
      const tt2 = document.querySelector('#theme-toggle');
      if (tt2) tt2.textContent = newTheme === 'dark' ? '✨' : '☾';
    };
    if (mq.addEventListener) mq.addEventListener('change', handleSystemChange);
    else if (mq.addListener) mq.addListener(handleSystemChange);
  } catch (err) {
    // ignore - older browsers may not support matchMedia listeners
  }
}

function detectSystemLanguage() {
  return window.SentimentShell?.detectLanguage() || "en";
}

function applyInitialLanguage() {
  const routeLanguage = window.SentimentShell?.getRouteLanguage?.();
  const savedLang = localStorage.getItem(LANGUAGE_KEY);
  if (routeLanguage && translations[routeLanguage]) {
    currentLanguage = routeLanguage;
  } else if (savedLang && translations[savedLang]) {
    currentLanguage = savedLang;
  } else {
    currentLanguage = detectSystemLanguage();
  }
  window.currentLanguage = currentLanguage;
  updateLanguage();
  updateLanguageButton();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}

async function init() {
  await loadTranslations();
  // Expor traduções e helpers globalmente para páginas que usam apenas scripts embedados (ex: color-converter.html)
  try {
    window.translations = translations;
    window.currentLanguage = currentLanguage;
    window.getTranslation = function(key, params = {}) {
      const lang = currentLanguage || (document.documentElement.lang ? (document.documentElement.lang.startsWith('pt') ? 'pt' : document.documentElement.lang.startsWith('ja') ? 'jp' : 'en') : 'pt');
      const langData = window.translations && window.translations[lang] ? window.translations[lang] : window.translations?.pt || {};
      let str = langData[key] || key;
      for (const [param, value] of Object.entries(params || {})) {
        str = str.replace(`{${param}}`, value);
      }
      return str;
    };
    // showToast é definido mais abaixo; expor referência (pode ser sobrescrito por páginas locais)
    window.showToast = function(msg){ if (typeof showToast === 'function') return showToast(msg); const t = document.getElementById('toast'); if(t){ t.textContent = msg; t.classList.add('is-visible'); setTimeout(()=>t.classList.remove('is-visible'),2500); } };
    // Expose theme and language toggles globally for pages that bind to window.toggleTheme/window.changeLanguage
    window.toggleTheme = function(){ try { toggleTheme(); } catch(e){ console.warn('toggleTheme not ready', e); } };
    window.changeLanguage = function(){ try { changeLanguage(); } catch(e){ console.warn('changeLanguage not ready', e); } };
  } catch (e) {
    console.warn('Não foi possível expor traduções globalmente', e);
  }

  applyInitialLanguage();
  applyInitialTheme();
  themeToggle?.addEventListener("click", toggleTheme);
  setupLanguageModal();

  const isPaletteStudioPage = Boolean(searchInput && palettesContainer && popularCount);
  if (!isPaletteStudioPage) return;

  paletteVocabulary = await (window.SentimentShell?.loadPaletteVocabulary(currentLanguage) || Promise.resolve({}));
  customPalettes = loadCustomPalettes();
  palettes = await loadPalettes();
  searchIndex = buildSearchIndex(palettes);
  favoritePalettes = loadFavoritePalettes();
  visiblePalettes = palettesPerLoad;
  renderFavoritePalettes();
  renderPopularPalettes();
  renderCustomPalettes();
  applyPaletteViewFilter();

  searchForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    filterPalettes(searchInput.value);
  });

  searchInput?.addEventListener("input", (event) => {
    filterPalettes(event.target.value);
    renderAutocomplete(event.target.value);
  });

  searchInput?.addEventListener("focus", () => {
    renderAutocomplete(searchInput.value);
  });

  searchInput?.addEventListener("keydown", handleAutocompleteKeydown);
  
  filterButtons.forEach((button) => {
    button?.addEventListener("click", () => {
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");
      activePaletteView = button.dataset.filter;
      applyPaletteViewFilter();
    });
  });

  document.addEventListener("click", (event) => {
    if (!event.target.closest(".autocomplete")) {
      hideAutocomplete();
    }

    const emptyAction = event.target.closest("[data-empty-action]");
    if (emptyAction) {
      handleEmptyAction(emptyAction.dataset.emptyAction);
    }
  });

  if (savePaletteButton) savePaletteButton.addEventListener("click", saveEditedPalette);
  if (cancelEditButton) cancelEditButton.addEventListener("click", closeEditModal);
  if (deletePaletteButton) deletePaletteButton.addEventListener("click", deleteEditedPalette);
  if (clearFavoritesButton) clearFavoritesButton.addEventListener("click", clearFavoritePalettes);
  if (clearCustomPalettesButton) clearCustomPalettesButton.addEventListener("click", clearCustomPalettes);
  surpriseButton?.addEventListener("click", showRandomPalette);
  saveSurpriseButton?.addEventListener("click", saveRandomPalette);
  closeExportModalButton?.addEventListener("click", closeExportModal);
  exportModal?.querySelectorAll("[data-export-format]").forEach((button) => {
    button.addEventListener("click", () => exportPalette(button.dataset.exportFormat));
  });
  if (editModal) {
    editModal.addEventListener("click", (event) => {
      if (event.target === editModal) closeEditModal();
    });
  }
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && editModal && editModal.classList.contains("is-visible")) closeEditModal();
  });
  
  // Paginação progressiva
  if (loadMoreBtn) {
    loadMoreBtn.addEventListener("click", loadMorePalettes);
  }
  if (showLessBtn) {
    showLessBtn.addEventListener("click", showLessPalettes);
  }
  
  // Scroll to top
  if (scrollToTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 300) {
        scrollToTopBtn.classList.add('visible');
      } else {
        scrollToTopBtn.classList.remove('visible');
      }
    });
    scrollToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
  
  exposeSearchDebug();
}

async function loadPalettes() {
  try {
    const [legacyData, expandedData] = await Promise.all([
      fetchJson("paletas.json"),
      fetchJson("data/paletas_sentimentos_vibepalette_180.json")
    ]);

    return mergePaletteCatalogs(
      normalizePaletteCollection(legacyData),
      normalizePaletteCollection(expandedData),
      normalizePaletteCollection(customPalettes, "custom")
    );
  } catch (error) {
    // Mantém o site funcional quando aberto direto pelo arquivo index.html.
    return mergePaletteCatalogs(
      normalizePaletteCollection(FALLBACK_PALETTES),
      normalizePaletteCollection(customPalettes, "custom")
    );
  }
}

async function fetchJson(path) {
  const response = await fetch(path, { cache: "no-store" });
  if (!response.ok) throw new Error(`${path} não encontrado`);
  return response.json();
}

async function loadTranslations() {
  try {
    translations = window.SentimentShell
      ? await window.SentimentShell.loadTranslations()
      : await fetchJson("translations.json");
  } catch (error) {
    console.error("Erro ao carregar traduções:", error);
    translations = {};
  }
}

function initLanguage() {
  const savedLang = localStorage.getItem(LANGUAGE_KEY);
  if (savedLang && translations[savedLang]) {
    currentLanguage = savedLang;
  }

  updateLanguage();
  updateLanguageButton();
}

function changeLanguage() {
  console.log("Trocando idioma para:", currentLanguage);
  const currentIndex = LANGUAGE_SEQUENCE.indexOf(currentLanguage);
  const nextIndex = (currentIndex + 1) % LANGUAGE_SEQUENCE.length;
  setLanguage(LANGUAGE_SEQUENCE[nextIndex]);
}

async function setLanguage(nextLanguage) {
  if (!LANGUAGE_SEQUENCE.includes(nextLanguage)) return;
  currentLanguage = nextLanguage;
  window.currentLanguage = currentLanguage;
  localStorage.setItem(LANGUAGE_KEY, currentLanguage);
  updateLanguage();
  updateLanguageButton();
  updateLanguageModalState();
  window.dispatchEvent(new CustomEvent("vibe-language-change", { detail: currentLanguage }));
  if (searchInput && palettesContainer) {
    paletteVocabulary = await (window.SentimentShell?.loadPaletteVocabulary(currentLanguage) || Promise.resolve({}));
    searchIndex = buildSearchIndex(palettes);
  }
  rerenderLocalizedContent();
}

function updateLanguage() {
  const langData = translations[currentLanguage];
  if (!langData) return;

  if (window.SentimentShell) {
    window.SentimentShell.applyTranslations(translations, currentLanguage);
    return;
  }

  document.documentElement.lang = LANGUAGE_OPTIONS[currentLanguage]?.htmlLang || currentLanguage;
  document.title = `${langData.title} - Sentiment Color Studio`;

  document.querySelectorAll("[data-translate]").forEach((element) => {
    const key = element.getAttribute("data-translate");
    const value = langData[key] || UI_FALLBACK[currentLanguage]?.[key];
    if (!value) return;
    if (key === "subtitle" || key.startsWith("privacyModalText")) {
      element.innerHTML = value;
      return;
    }
    if (element.hasAttribute("data-translate-aria")) {
      element.setAttribute("aria-label", value);
    } else {
      element.textContent = value;
    }
  });

  document.querySelectorAll("[data-placeholder]").forEach((element) => {
    const key = element.getAttribute("data-placeholder");
    if (langData[key]) element.placeholder = langData[key];
  });
}

function updateLanguageButton() {
  const lt = document.querySelector('#language-toggle');
  if (!lt || !translations[currentLanguage]) return;
  lt.textContent = translations[currentLanguage].languageBtn;
}

function setupLanguageModal() {
  const modal = ensureLanguageModal();
  languageToggle?.addEventListener("click", () => openInfoModal(modal));
  modal?.querySelector("#close-language-modal")?.addEventListener("click", closeInfoModals);
  modal?.querySelectorAll("[data-language-option]").forEach((button) => {
    button.addEventListener("click", () => {
      setLanguage(button.dataset.languageOption);
      closeInfoModals();
    });
  });
}

function ensureLanguageModal() {
  let modal = document.querySelector("#language-modal");
  if (modal) return modal;
  modal = document.createElement("div");
  modal.id = "language-modal";
  modal.className = "info-modal language-modal";
  modal.setAttribute("aria-hidden", "true");
  modal.innerHTML = `
    <button id="close-language-modal" class="info-modal-close" type="button" aria-label="Fechar modal">×</button>
    <h2 data-translate="languageModalTitle">${t("languageModalTitle")}</h2>
    <div class="language-options">
      ${LANGUAGE_SEQUENCE.map((code) => {
        const option = LANGUAGE_OPTIONS[code];
        return `<button class="language-option" type="button" data-language-option="${code}">
          <span class="language-option-flag language-flag language-flag-${code}" aria-hidden="true"></span>
          <span class="sr-only">${option.flagLabel}</span>
          <span class="language-option-name" lang="${option.htmlLang || code}">${option.nativeName}</span>
          <span class="language-option-check" aria-hidden="true">✓</span>
        </button>`;
      }).join("")}
    </div>
  `;
  document.body.appendChild(modal);
  updateLanguageModalState();
  return modal;
}

function updateLanguageModalState() {
  document.querySelectorAll("[data-language-option]").forEach((button) => {
    const selected = button.dataset.languageOption === currentLanguage;
    button.classList.toggle("active", selected);
    button.setAttribute("aria-pressed", selected ? "true" : "false");
  });
}

function rerenderLocalizedContent() {
  if (!searchInput || !palettesContainer) {
    applySavedTheme();
    return;
  }

  filterPalettes(searchInput.value);
  renderFavoritePalettes();
  renderPopularPalettes();
  renderCustomPalettes();
  applyPaletteViewFilter();
  applySavedTheme();
}

function tPaletteName(name) {
  return window.SentimentShell?.translatePaletteName(translations, currentLanguage, name)
    ?? translations.paletteNames?.[currentLanguage]?.[name]
    ?? name;
}

function normalizePaletteCollection(data, source = "catalog") {
  const entries = Array.isArray(data)
    ? data.map((palette) => [palette.name, palette])
    : Object.entries(data);

  return entries.reduce((catalog, [name, palette]) => {
    const normalizedPalette = normalizePaletteRecord(name, palette, source);
    if (normalizedPalette) {
      catalog[normalizedPalette.name] = normalizedPalette;
    }
    return catalog;
  }, {});
}

function normalizePaletteRecord(name, palette, source = "catalog") {
  if (Array.isArray(palette)) {
    return {
      id: createPaletteId(name),
      name,
      category: "",
      tags: [],
      colors: sanitizeColors(palette),
      suggestedUse: "",
      temperature: "",
      contrast: "",
      mood: "",
      metadata: { source }
    };
  }

  if (!palette || typeof palette !== "object") return null;

  const paletteName = palette.name || name;
  const colors = sanitizeColors(palette.colors || palette.cores || []);
  if (!paletteName || !colors.length) return null;

  return {
    id: palette.id || createPaletteId(paletteName),
    name: paletteName,
    category: palette.category || palette.categoria || "",
    tags: Array.isArray(palette.tags) ? palette.tags : [],
    colors,
    suggestedUse: palette.suggestedUse || palette.usoSugerido || palette.use || "",
    temperature: palette.temperature || palette.temperatura || "",
    contrast: palette.contrast || palette.contraste || "",
    mood: palette.mood || palette.clima || palette.sentimento || palette.ambiente || "",
    metadata: { ...palette, source }
  };
}

function mergePaletteCatalogs(...catalogs) {
  const merged = {};
  const namesBySignature = {};

  catalogs.forEach((catalog) => {
    Object.values(catalog).forEach((palette) => {
      const signature = normalize(palette.name);
      const existingName = namesBySignature[signature];

      if (!existingName) {
        namesBySignature[signature] = palette.name;
        merged[palette.name] = palette;
        return;
      }

      if (
        palette.metadata?.source === "custom" ||
        getPaletteCompletenessScore(palette) > getPaletteCompletenessScore(merged[existingName])
      ) {
        delete merged[existingName];
        namesBySignature[signature] = palette.name;
        merged[palette.name] = palette;
      }
    });
  });

  return merged;
}

function getPaletteCompletenessScore(palette) {
  const metadataFields = ["category", "tags", "suggestedUse", "temperature", "contrast", "mood"];
  const metadataScore = metadataFields.reduce((score, field) => {
    const value = palette[field];
    if (Array.isArray(value)) return score + value.length;
    return score + (value ? 1 : 0);
  }, 0);

  return palette.colors.length + metadataScore;
}

function sanitizeColors(colors) {
  if (!Array.isArray(colors)) return [];
  return colors.filter((color) => /^#[0-9A-F]{6}$/i.test(color));
}

function createPaletteId(name) {
  return normalize(name).replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function mergeSemanticRelations(...maps) {
  return maps.reduce((merged, map) => {
    Object.entries(map || {}).forEach(([term, relations]) => {
      merged[normalizeSearchText(term)] = [...(merged[normalizeSearchText(term)] || []), ...relations];
    });
    return merged;
  }, {});
}

function buildSearchIndex(catalog) {
  return Object.entries(catalog).map(([name, palette]) => {
    const colorNames = [...new Set(palette.colors.flatMap(getApproximateColorNames))];
    const localizedTags = palette.tags.map(localizePaletteText);
    const fieldText = {
      name: `${name} ${tPaletteName(name)}`,
      category: `${palette.category} ${localizePaletteText(palette.category)}`,
      tags: `${palette.tags.join(" ")} ${localizedTags.join(" ")}`,
      colors: `${palette.colors.join(" ")} ${colorNames.join(" ")}`,
      metadata: [
        palette.suggestedUse,
        localizePaletteText(palette.suggestedUse),
        palette.temperature,
        localizePaletteText(palette.temperature),
        palette.contrast,
        localizePaletteText(palette.contrast),
        palette.mood,
        localizePaletteText(palette.mood),
        Object.values(palette.metadata || {}).filter((value) => typeof value === "string").join(" ")
      ].join(" ")
    };

    const allText = Object.values(fieldText).join(" ");

    return {
      name,
      palette,
      fieldText,
      colorNames,
      tokens: {
        name: createTokenSet(fieldText.name),
        category: createTokenSet(fieldText.category),
        tags: createTokenSet(fieldText.tags),
        colors: createTokenSet(fieldText.colors),
        metadata: createTokenSet(fieldText.metadata),
        all: createTokenSet(allText)
      },
      normalized: {
        name: normalizeSearchText(fieldText.name),
        category: normalizeSearchText(fieldText.category),
        tags: normalizeSearchText(fieldText.tags),
        colors: normalizeSearchText(fieldText.colors),
        metadata: normalizeSearchText(fieldText.metadata),
        all: normalizeSearchText(allText)
      }
    };
  });
}

function filterPalettes(term) {
  if (!term.trim()) {
    updateResultsSummary(0, "");
    renderPopularPalettes();
    return;
  }
  const rankedResults = searchPalettes(term);
  renderResults(
    rankedResults.map((result) => [result.name, result.palette, result.reasons]),
    { term, total: rankedResults.length }
  );
  if (loadMoreBtn) loadMoreBtn.classList.add('hidden');
  if (showLessBtn) showLessBtn.classList.add('hidden');
}

function searchPalettes(term) {
  const query = createSearchQuery(term);
  if (!query.tokens.length) {
    return searchIndex.map((item) => ({ ...item, score: 0, reasons: [] }));
  }

  return searchIndex
    .map((item) => scorePalette(item, query))
    .filter((result) => result.score >= SEARCH_MIN_SCORE)
    .sort((a, b) => b.score - a.score || a.name.localeCompare(b.name, "pt-BR"));
}

function createSearchQuery(term) {
  const normalizedTerm = normalizeSearchText(term);
  const tokens = tokenizeSearchText(term);
  const phrases = findQueryExpressions(normalizedTerm);
  const expanded = new Map();

  [...tokens, ...phrases].forEach((termToken) => {
    addExpandedTerm(expanded, termToken, termToken, false, "direct", 1);
    getRelatedTerms(termToken).forEach((relation) => {
      addExpandedTerm(expanded, relation.term, termToken, true, relation.type, relation.weightScale);
    });
  });

  const localizedAliases = LOCALIZED_SEARCH_ALIASES[currentLanguage] || {};
  Object.entries(localizedAliases).forEach(([localizedTerm, canonicalTerms]) => {
    const normalizedAlias = normalizeSearchText(localizedTerm);
    const matches = normalizedAlias.includes(" ")
      ? normalizedTerm.includes(normalizedAlias)
      : tokens.includes(normalizedAlias);
    if (!matches) return;
    canonicalTerms.forEach((canonicalTerm) => {
      addExpandedTerm(expanded, canonicalTerm, localizedTerm, true, "synonym", 1);
      getRelatedTerms(canonicalTerm).forEach((relation) => {
        addExpandedTerm(expanded, relation.term, localizedTerm, true, relation.type, relation.weightScale);
      });
    });
  });

  Object.entries(SEMANTIC_RELATIONS).forEach(([key, values]) => {
    const normalizedKey = normalizeSearchText(key);
    if (normalizedKey.includes(" ") && normalizedTerm.includes(normalizedKey)) {
      addExpandedTerm(expanded, normalizedKey, key, false, "direct", 1);
      normalizeRelationList(values).forEach((relation) => {
        addExpandedTerm(expanded, relation.term, key, true, relation.type, relation.weightScale);
      });
    }
  });

  return {
    raw: term,
    normalized: normalizedTerm,
    tokens,
    phrases,
    expandedTerms: [...expanded.values()]
  };
}

function addExpandedTerm(map, term, source, semantic, relationType, weightScale) {
  tokenizeSearchText(term).forEach((token) => {
    const existing = map.get(token);
    const next = {
      token,
      source: normalizeSearchText(source),
      semantic,
      relationType,
      weightScale
    };

    if (!existing || next.weightScale > existing.weightScale || (!next.semantic && existing.semantic)) {
      map.set(token, next);
    }
  });

  const normalizedTerm = normalizeSearchText(term);
  if (normalizedTerm.includes(" ")) {
    const existing = map.get(normalizedTerm);
    const next = {
      token: normalizedTerm,
      source: normalizeSearchText(source),
      semantic,
      relationType,
      weightScale
    };

    if (!existing || next.weightScale > existing.weightScale || (!next.semantic && existing.semantic)) {
      map.set(normalizedTerm, next);
    }
  }
}

function getRelatedTerms(token) {
  const normalizedToken = normalizeSearchText(token);
  const direct = normalizeRelationList(SEMANTIC_RELATIONS[normalizedToken] || []);
  const reverse = Object.entries(SEMANTIC_RELATIONS)
    .filter(([, values]) => normalizeRelationList(values).some((relation) => relation.term === normalizedToken))
    .map(([key]) => ({ term: key, type: "direct", weightScale: RELATION_TYPE_WEIGHTS.direct }));

  return [...direct, ...reverse];
}

function normalizeRelationList(values) {
  return values.map((value) => {
    if (typeof value === "string") {
      return {
        term: normalizeSearchText(value),
        type: "direct",
        weightScale: RELATION_TYPE_WEIGHTS.direct
      };
    }

    const type = value.type || "direct";
    return {
      term: normalizeSearchText(value.term),
      type,
      weightScale: value.weightScale || RELATION_TYPE_WEIGHTS[type] || RELATION_TYPE_WEIGHTS.direct
    };
  });
}

function findQueryExpressions(normalizedTerm) {
  const expressionSet = new Set([
    ...SEMANTIC_EXPRESSIONS,
    ...Object.keys(SEMANTIC_RELATIONS).filter((term) => normalizeSearchText(term).includes(" "))
  ]);

  return [...expressionSet]
    .map(normalizeSearchText)
    .filter((expression) => expression && normalizedTerm.includes(expression));
}

function scorePalette(item, query) {
  let score = 0;
  const reasons = new Map();
  const matchedOriginalTokens = new Set();

  if (query.normalized && item.normalized.name.includes(query.normalized)) {
    score += 90;
    reasons.set("nome", "nome da paleta");
  }

  query.expandedTerms.forEach(({ token, source, semantic, weightScale: semanticWeightScale }) => {
    const weightScale = semantic ? semanticWeightScale || 0.55 : 1;
    const reasonPrefix = semantic ? `relacionado a "${source}"` : "termo encontrado";

    if (fieldMatches(item, "name", token)) addScore(45 * weightScale, "nome", `${reasonPrefix} no nome`);
    if (fieldMatches(item, "category", token)) addScore(40 * weightScale, "categoria", `${reasonPrefix} na categoria`);
    if (fieldMatches(item, "tags", token)) addScore(38 * weightScale, "tag", `${reasonPrefix} nas tags`);
    if (fieldMatches(item, "colors", token)) addScore(24 * weightScale, "cor", `${reasonPrefix} nas cores`);
    if (fieldMatches(item, "metadata", token)) addScore(22 * weightScale, "uso", `${reasonPrefix} no uso/metadados`);

    if (token.length >= 4 && item.normalized.all.includes(token)) {
      addScore(8 * weightScale, "parcial", `${reasonPrefix} parcialmente`);
    }

    if (!semantic && token.length >= 5 && hasNearToken(token, item.tokens.all)) {
      addScore(6, "aproximação", `aproximação de "${token}"`);
    }

    if (!semantic && (item.tokens.all.has(token) || item.normalized.all.includes(token))) {
      matchedOriginalTokens.add(token);
    }
  });

  if (matchedOriginalTokens.size > 1) {
    addScore(25 + matchedOriginalTokens.size * 10, "combinação", "combinação de termos da busca");
  }

  const intentBonus = getIntentBonus(item, query);
  if (intentBonus.score) addScore(intentBonus.score, intentBonus.key, intentBonus.reason);

  function addScore(value, key, reason) {
    score += value;
    if (!reasons.has(key)) reasons.set(key, reason);
  }

  return {
    name: item.name,
    palette: item.palette,
    score,
    reasons: [...reasons.values()].slice(0, 3)
  };
}

function fieldMatches(item, field, token) {
  return item.tokens[field].has(token) || (token.length >= 4 && item.normalized[field].includes(token));
}

function getIntentBonus(item, query) {
  const queryTokens = new Set(query.tokens);
  const hasAnyQueryToken = (tokens) => tokens.some((token) => queryTokens.has(token));
  const itemHasAny = (tokens) => tokens.some((token) => item.tokens.all.has(token));
  const bonuses = [];

  if (
    hasAnyQueryToken(["luxo", "elegante", "japones", "japao"]) &&
    hasAnyQueryToken(["luxo", "elegante"]) &&
    hasAnyQueryToken(["japones", "japao"]) &&
    itemHasAny(["japao", "tokyo", "toquio", "kyoto", "sakura", "templo", "samurai", "minimalismo"])
  ) {
    bonuses.push({ score: 210, key: "perfil", reason: "estética japonesa para busca de luxo" });
  }

  if (
    hasAnyQueryToken(["luxo", "elegante", "japones", "japao"]) &&
    hasAnyQueryToken(["luxo", "elegante"]) &&
    hasAnyQueryToken(["japones", "japao"]) &&
    itemHasAny(["japao", "tokyo", "toquio", "kyoto", "sakura", "templo", "samurai", "minimalismo"]) &&
    itemHasAny(["luxo", "ouro", "dourado", "preto", "champagne", "elegante", "premium"])
  ) {
    bonuses.push({ score: 230, key: "perfil", reason: "combinação de luxo e estética japonesa" });
  }

  if (
    hasAnyQueryToken(["site", "ui", "limpo", "tecnologia", "tech"]) &&
    itemHasAny(["ui", "interface", "landing", "site", "digital", "produto", "tech", "fintech", "clinico", "branco", "azul"])
  ) {
    bonuses.push({ score: 55, key: "perfil", reason: "perfil de UI/tecnologia limpa" });
  }

  if (
    hasAnyQueryToken(["floresta", "magica", "magico", "fantasia"]) &&
    itemHasAny(["floresta", "fantasia", "magico", "mistico", "verde", "encantado"])
  ) {
    bonuses.push({ score: 35, key: "perfil", reason: "perfil de natureza/fantasia" });
  }

  if (
    hasAnyQueryToken(["dourado", "elegante", "luxo"]) &&
    itemHasAny(["luxo", "ouro", "dourado", "champagne", "veludo", "marmore", "elegante"])
  ) {
    bonuses.push({ score: 35, key: "perfil", reason: "perfil de luxo/elegância" });
  }

  if (
    hasAnyQueryToken(["anime", "japao", "toquio", "tokyo"]) &&
    itemHasAny(["japao", "tokyo", "toquio", "kyoto", "sakura", "anime", "manga", "escola"])
  ) {
    bonuses.push({ score: 58, key: "perfil", reason: "perfil de anime/Japão" });
  } else if (
    hasAnyQueryToken(["anime"]) &&
    itemHasAny(["kawaii", "pastel", "neon", "cyberpunk", "fantasia"])
  ) {
    bonuses.push({ score: 28, key: "perfil", reason: "associação estética de anime" });
  }

  if (
    hasAnyQueryToken(["manga", "mangá"]) &&
    itemHasAny(["manga", "quadrinhos", "nanquim", "preto", "branco", "cinza", "contraste", "noir", "tinta"])
  ) {
    bonuses.push({ score: 48, key: "perfil", reason: "perfil de mangá/preto e branco" });
  }

  if (
    hasAnyQueryToken(["depressao", "tristeza", "saudade", "luto"]) &&
    itemHasAny(["tristeza", "melancolia", "saudade", "chuva", "cinza", "azul", "noite", "quarto", "luto"])
  ) {
    bonuses.push({ score: 38, key: "perfil", reason: "perfil emocional frio/melancólico" });
  }

  if (
    hasAnyQueryToken(["horror", "hospital", "escuro"]) &&
    itemHasAny(["horror", "hospital", "sangue", "mofo", "porao", "escuro", "culto", "preto", "cinza"])
  ) {
    bonuses.push({ score: 38, key: "perfil", reason: "perfil de horror/suspense" });
  }

  if (
    hasAnyQueryToken(["dashboard", "financeiro", "fintech"]) &&
    itemHasAny(["dashboard", "ui", "fintech", "azul", "verde", "confiavel", "escuro", "limpo"])
  ) {
    bonuses.push({ score: 42, key: "perfil", reason: "perfil de dashboard/produto digital" });
  }

  return bonuses.sort((a, b) => b.score - a.score)[0] || { score: 0, key: "", reason: "" };
}

function hasNearToken(token, tokenSet) {
  return [...tokenSet].some((candidate) => {
    if (Math.abs(candidate.length - token.length) > 1) return false;
    return getLevenshteinDistance(token, candidate) <= 1;
  });
}

function getLevenshteinDistance(a, b) {
  const matrix = Array.from({ length: a.length + 1 }, (_, index) => [index]);

  for (let column = 1; column <= b.length; column++) matrix[0][column] = column;

  for (let row = 1; row <= a.length; row++) {
    for (let column = 1; column <= b.length; column++) {
      const cost = a[row - 1] === b[column - 1] ? 0 : 1;
      matrix[row][column] = Math.min(
        matrix[row - 1][column] + 1,
        matrix[row][column - 1] + 1,
        matrix[row - 1][column - 1] + cost
      );
    }
  }

  return matrix[a.length][b.length];
}

function createTokenSet(text) {
  return new Set(tokenizeSearchText(text));
}

function tokenizeSearchText(text) {
  const normalizedText = normalizeSearchText(text);
  if (!normalizedText) return [];

  const tokens = normalizedText.split(" ").filter(Boolean);
  return [...new Set(tokens.flatMap((token) => [token, ...getSimpleTokenVariants(token)]))];
}

function getSimpleTokenVariants(token) {
  const variants = [];
  if (token.length > 3 && token.endsWith("s")) variants.push(token.slice(0, -1));
  if (token.length > 4 && token.endsWith("es")) variants.push(token.slice(0, -2));
  if (token.endsWith("oes")) variants.push(`${token.slice(0, -3)}ao`);
  return variants;
}

function normalizeSearchText(value) {
  return value
    .toString()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/&/g, " e ")
    .replace(/[^\p{L}\p{N}#]+/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function getApproximateColorNames(hex) {
  const normalizedHex = hex.replace("#", "");
  const red = parseInt(normalizedHex.slice(0, 2), 16);
  const green = parseInt(normalizedHex.slice(2, 4), 16);
  const blue = parseInt(normalizedHex.slice(4, 6), 16);
  const max = Math.max(red, green, blue);
  const min = Math.min(red, green, blue);
  const lightness = (max + min) / 2 / 255;
  const delta = max - min;
  const names = [];

  if (lightness < 0.16) names.push("preto", "escuro");
  if (lightness < 0.32) names.push("escuro");
  if (lightness > 0.9) names.push("branco", "claro");
  if (lightness > 0.78) names.push("claro");
  if (delta < 18) names.push("cinza", "neutro");
  if (red > 190 && green > 140 && blue < 90) names.push("dourado", "ouro", "amarelo");
  if (red > 190 && green > 160 && blue > 110 && delta < 95) names.push("bege", "champagne");
  if (red > 170 && green > 120 && blue > 80 && red > blue) names.push("champagne", "pessego");
  if (red > green + 45 && red > blue + 35) names.push("vermelho");
  if (red > 180 && green > 80 && green < 180 && blue < 110) names.push("laranja");
  if (red > 180 && green > 170 && blue < 130) names.push("amarelo");
  if (green > red + 25 && green > blue + 15) names.push("verde");
  if (blue > red + 35 && blue > green + 20) names.push("azul");
  if (green > 130 && blue > 130 && red < 120) names.push("ciano", "turquesa");
  if (red > 120 && blue > 130 && green < 130) names.push("roxo");
  if (red > 190 && blue > 140 && green < 150) names.push("rosa", "magenta");
  if (red > 180 && blue > 180 && green < 120) names.push("magenta");
  if (red > 95 && green > 55 && green < 150 && blue < 100 && red > blue) names.push("marrom");
  if (delta < 80 && lightness > 0.72) names.push("pastel");
  if (delta > 130 && max > 200) names.push("vibrante", "neon");
  if (blue > red + 35 && blue > green + 20 && lightness < 0.38) names.push("azul escuro");
  if (blue > red + 20 && blue > green && lightness > 0.7) names.push("azul claro");
  if (red > 190 && blue > 140 && green < 170 && lightness > 0.7) names.push("rosa pastel");

  return [...new Set(names)];
}

function renderAutocomplete(term) {
  const normalizedTerm = normalize(term);
  const suggestions = normalizedTerm
    ? searchPalettes(term).map((result) => result.name).slice(0, 8)
    : Object.keys(palettes).slice(0, 8);

  if (!suggestions.length) {
    hideAutocomplete();
    return;
  }

  activeSuggestionIndex = -1;
  autocompleteList.innerHTML = suggestions
    .map(
      (name, index) => `
        <li role="option" id="autocomplete-option-${index}">
          <button class="autocomplete-option" type="button" data-palette-name="${escapeAttribute(name)}">
            ${escapeHtml(tPaletteName(name))}
          </button>
        </li>
      `
    )
    .join("");

  autocompleteList.classList.add("is-visible");
  searchInput.setAttribute("aria-expanded", "true");

  autocompleteList.querySelectorAll(".autocomplete-option").forEach((button) => {
    button.addEventListener("click", () => selectSuggestion(button.dataset.paletteName));
  });
}

function hideAutocomplete() {
  activeSuggestionIndex = -1;
  autocompleteList.classList.remove("is-visible");
  autocompleteList.innerHTML = "";
  searchInput.setAttribute("aria-expanded", "false");
  searchInput.removeAttribute("aria-activedescendant");
}

function handleAutocompleteKeydown(event) {
  const options = [...autocompleteList.querySelectorAll(".autocomplete-option")];
  if (!options.length || !autocompleteList.classList.contains("is-visible")) return;

  if (event.key === "ArrowDown") {
    event.preventDefault();
    activeSuggestionIndex = (activeSuggestionIndex + 1) % options.length;
    updateActiveSuggestion(options);
  }

  if (event.key === "ArrowUp") {
    event.preventDefault();
    activeSuggestionIndex = (activeSuggestionIndex - 1 + options.length) % options.length;
    updateActiveSuggestion(options);
  }

  if (event.key === "Enter" && activeSuggestionIndex >= 0) {
    event.preventDefault();
    selectSuggestion(options[activeSuggestionIndex].dataset.paletteName);
  }

  if (event.key === "Escape") {
    hideAutocomplete();
  }
}

function updateActiveSuggestion(options) {
  options.forEach((option, index) => {
    option.classList.toggle("is-active", index === activeSuggestionIndex);
  });

  const activeOption = options[activeSuggestionIndex];
  searchInput.setAttribute("aria-activedescendant", activeOption.parentElement.id);
  activeOption.scrollIntoView({ block: "nearest" });
}

function selectSuggestion(name) {
  searchInput.value = name;
  filterPalettes(name);
  hideAutocomplete();
  searchInput.focus();
}

function renderResults(entries, options = {}) {
  const term = options.term?.trim() || "";
  updateResultsSummary(entries.length, term);

  if (!entries.length) {
    resultsGrid.innerHTML = `<p class="empty-state" data-translate="noResults">${escapeHtml(t("noResults"))}</p>`;
    return;
  }

  resultsGrid.innerHTML = entries.map(([name, colors, reasons]) => createPaletteCard(name, colors, reasons)).join("");
  bindPaletteCardButtons(resultsGrid);
}

function updateResultsSummary(total, term) {
  if (!resultsSummary) return;

  if (!term) {
    resultsSummary.textContent = t("resultsAvailable").replace("{count}", total);
    return;
  }

  const resultText = total === 1 ? t("resultSingular") : t("resultPlural");
  resultsSummary.textContent = resultText.replace("{count}", total).replace("{term}", term);
}

function renderPopularPalettes() {
  // Galeria popular paginada com o catálogo atual.
  const popularEntries = Object.entries(palettes);

  popularCount.textContent = `(${popularEntries.length})`;
  if (!popularEntries.length) {
    palettesContainer.innerHTML = createEmptyState("noResults", "exploreBtn", "explore");
    if (loadMoreBtn) loadMoreBtn.classList.add('hidden');
    if (showLessBtn) showLessBtn.classList.add('hidden');
    return;
  }

  // Mostrar apenas as paletas visíveis
  const visibleEntries = popularEntries.slice(0, visiblePalettes);
  palettesContainer.innerHTML = visibleEntries.map(([name, colors]) => createPaletteCard(name, colors)).join("");
  bindPaletteCardButtons(palettesContainer);
  
  // Mostrar/Ocultar botão "Mostrar mais"
  if (loadMoreBtn) {
    if (visiblePalettes >= popularEntries.length) {
      loadMoreBtn.classList.add('hidden');
    } else {
      loadMoreBtn.classList.remove('hidden');
    }
  }

  if (showLessBtn) {
    if (visiblePalettes > palettesPerLoad) {
      showLessBtn.classList.remove('hidden');
    } else {
      showLessBtn.classList.add('hidden');
    }
  }
}

function loadMorePalettes() {
  visiblePalettes += palettesPerLoad;
  renderPopularPalettes();
}

function showLessPalettes() {
  visiblePalettes = palettesPerLoad;
  renderPopularPalettes();
  document.querySelector("#popular-palettes")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderFavoritePalettes() {
  const favoriteEntries = Object.keys(favoritePalettes)
    .filter((name) => palettes[name])
    .map((name) => [name, palettes[name]]);

  favoritesCount.textContent = `(${favoriteEntries.length})`;
  if (!favoriteEntries.length) {
    favoritesGrid.innerHTML = createEmptyState("noFavorites", "exploreBtn", "explore");
    return;
  }

  favoritesGrid.innerHTML = favoriteEntries.map(([name, colors]) => createPaletteCard(name, colors)).join("");
  bindPaletteCardButtons(favoritesGrid);
}

function renderCustomPalettes() {
  // Paletas editadas ficam separadas para não sobrescrever o catálogo original em disco.
  const customEntries = Object.entries(customPalettes)
    .map(([name, colors]) => [name, normalizePaletteRecord(name, colors, "custom")])
    .filter(([, palette]) => palette);

  customCount.textContent = `(${customEntries.length})`;
  if (!customEntries.length) {
    customGrid.innerHTML = createEmptyState("noCustomPalettes", "exploreBtn", "explore");
    return;
  }

  customGrid.innerHTML = customEntries.map(([name, palette]) => createPaletteCard(name, palette)).join("");
  bindPaletteCardButtons(customGrid);
}

function createEmptyState(messageKey, actionLabelKey, action) {
  return `
    <div class="empty-state collection-empty">
      <p data-translate="${messageKey}">${escapeHtml(t(messageKey))}</p>
      <button class="empty-action-btn" type="button" data-empty-action="${escapeAttribute(action)}" data-translate="${actionLabelKey}">
        ${escapeHtml(t(actionLabelKey))}
      </button>
    </div>
  `;
}

function applyPaletteViewFilter() {
  const showAll = activePaletteView === "all";

  resultsSection.hidden = !showAll;
  favoritesSection.hidden = !(showAll || activePaletteView === "favorites");
  customSection.hidden = !(showAll || activePaletteView === "custom");
}

function handleEmptyAction(action) {
  if (action !== "explore") return;

  activePaletteView = "all";
  filterButtons.forEach((btn) => btn.classList.remove("active"));
  document.querySelector(".filter-btn[data-filter='all']")?.classList.add("active");
  applyPaletteViewFilter();
  document.querySelector("#popular-palettes")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function createPaletteCard(name, colors, reasons = []) {
  const palette = Array.isArray(colors) ? normalizePaletteRecord(name, colors) : colors;
  const paletteColors = palette.colors;
  const metadata = createPaletteMetadata(palette);
  const matchReason = reasons.length
    ? `<p class="match-reason">${t("foundBy")} ${reasons.map(escapeHtml).join(", ")}</p>`
    : "";
  const tagList = palette.tags
    .slice(0, 4)
    .map((tag) => `<span>${escapeHtml(localizePaletteText(tag))}</span>`)
    .join("");
  const swatches = paletteColors.map((color) => `<span style="background:${color}" aria-label="${escapeAttribute(t("colorCodeLabel"))} ${color}"></span>`).join("");
  const colorRows = paletteColors
    .map(
      (color) => `
        <div class="color-row">
          <span class="color-dot" style="background:${color}" aria-hidden="true"></span>
          <code>${color}</code>
          <button class="copy-btn" type="button" data-hex="${color}" data-translate="copyBtn">${escapeHtml(t("copyBtn"))}</button>
        </div>
      `
    )
    .join("");

  return `
    <article class="palette-card">
      <h3>${escapeHtml(tPaletteName(palette.name))}</h3>
      <p>${t("paletteReady").replace("{count}", paletteColors.length)}</p>
      ${matchReason}
      ${metadata}
      ${tagList ? `<div class="tag-list">${tagList}</div>` : ""}
      <div class="swatch-strip">${swatches}</div>
      <div class="color-list">${colorRows}</div>
      <div class="palette-actions">
        <button
          class="action-btn favorito favorite-btn${isFavorite(palette.name) ? " is-favorite" : ""}"
          type="button"
          title="${escapeAttribute(t("favoriteBtn"))}"
          aria-label="${escapeAttribute(t("favoriteBtn"))}"
          data-palette-name="${escapeAttribute(palette.name)}"
          aria-pressed="${isFavorite(palette.name)}"
        >
          <span class="icon" aria-hidden="true">&#10084;&#65039;</span>
          <span class="text">${escapeHtml(t("favoriteBtn"))}</span>
        </button>
        <button
          class="action-btn editar edit-btn"
          type="button"
          title="${escapeAttribute(t("editBtn"))}"
          aria-label="${escapeAttribute(t("editBtn"))}"
          data-palette-name="${escapeAttribute(palette.name)}"
        >
          <span class="icon" aria-hidden="true">&#9999;&#65039;</span>
          <span class="text">${escapeHtml(t("editBtn"))}</span>
        </button>
        <button
          class="action-btn compartilhar share-btn"
          type="button"
          title="${escapeAttribute(t("shareBtn"))}"
          aria-label="${escapeAttribute(t("shareBtn"))}"
          data-palette-name="${escapeAttribute(palette.name)}"
          data-palette-colors="${escapeAttribute(paletteColors.join(" "))}"
        >
          <span class="icon" aria-hidden="true">&#128228;</span>
          <span class="text">${escapeHtml(t("shareBtn"))}</span>
        </button>
        <button
          class="action-btn css-vars-btn"
          type="button"
          title="${escapeAttribute(t("copyCssVariablesBtn"))}"
          aria-label="${escapeAttribute(t("copyCssVariablesBtn"))}"
          data-palette-name="${escapeAttribute(palette.name)}"
          data-palette-colors="${escapeAttribute(paletteColors.join(" "))}"
        >
          <span class="icon" aria-hidden="true">{ }</span>
          <span class="text">CSS</span>
        </button>
        <button
          class="action-btn export-btn"
          type="button"
          title="${escapeAttribute(t("exportBtn"))}"
          aria-label="${escapeAttribute(t("exportBtn"))}"
          data-palette-name="${escapeAttribute(palette.name)}"
          data-palette-colors="${escapeAttribute(paletteColors.join(" "))}"
        >
          <span class="icon" aria-hidden="true">↓</span>
          <span class="text">${escapeHtml(t("exportBtn"))}</span>
        </button>
      </div>
    </article>
  `;
}

function createPaletteMetadata(palette) {
  const items = [
    palette.category ? `<strong>${escapeHtml(localizePaletteText(palette.category))}</strong>` : "",
    palette.mood ? escapeHtml(localizePaletteText(palette.mood)) : "",
    palette.temperature ? `${escapeHtml(t("temperatureMetric"))}: ${escapeHtml(localizePaletteText(palette.temperature))}` : "",
    palette.contrast ? `${escapeHtml(t("contrastMetric"))}: ${escapeHtml(localizePaletteText(palette.contrast))}` : "",
    palette.suggestedUse ? `${escapeHtml(t("metadataUseLabel"))}: ${escapeHtml(localizePaletteText(palette.suggestedUse))}` : ""
  ].filter(Boolean);

  if (!items.length) return "";
  return `<div class="palette-details">${items.map((item) => `<span>${item}</span>`).join("")}</div>`;
}

function bindPaletteCardButtons(container) {
  container.querySelectorAll(".copy-btn").forEach((button) => {
    button.addEventListener("click", () => copyHex(button.dataset.hex));
  });

  container.querySelectorAll(".share-btn").forEach((button) => {
    button.addEventListener("click", () => sharePalette(button.dataset.paletteName, button.dataset.paletteColors));
  });

  container.querySelectorAll(".favorite-btn").forEach((button) => {
    button.addEventListener("click", () => toggleFavorite(button.dataset.paletteName));
  });

  container.querySelectorAll(".edit-btn").forEach((button) => {
    button.addEventListener("click", () => openEditModal(button.dataset.paletteName));
  });

  container.querySelectorAll(".css-vars-btn").forEach((button) => {
    button.addEventListener("click", () => copyCssVariables(button.dataset.paletteName, button.dataset.paletteColors.split(" ")));
  });

  container.querySelectorAll(".export-btn").forEach((button) => {
    button.addEventListener("click", () => openExportModal(button.dataset.paletteName, button.dataset.paletteColors.split(" ")));
  });
}

function localizePaletteText(value) {
  if (!value || currentLanguage === "pt") return value || "";
  return paletteVocabulary[value] || value;
}

async function copyHex(hex) {
  try {
    await navigator.clipboard.writeText(hex);
  } catch (error) {
    // Fallback para navegadores que bloqueiam Clipboard API fora de HTTPS/localhost.
    const helper = document.createElement("textarea");
    helper.value = hex;
    helper.setAttribute("readonly", "");
    helper.style.position = "fixed";
    helper.style.opacity = "0";
    document.body.appendChild(helper);
    helper.select();
    document.execCommand("copy");
    helper.remove();
  }

  showToast(t("toastCopiedWithColor").replace("{color}", hex));
}

function showRandomPalette() {
  const entries = Object.entries(palettes);
  if (!entries.length) return;
  const [name, palette] = entries[Math.floor(Math.random() * entries.length)];
  surprisePalette = { name, colors: [...palette.colors] };
  resultsSummary.textContent = t("surpriseResult");
  palettesContainer.innerHTML = createPaletteCard(name, palette);
  bindPaletteCardButtons(palettesContainer);
  saveSurpriseButton?.classList.remove("hidden");
  resultsSection.hidden = false;
  resultsSection.scrollIntoView({ behavior: "smooth", block: "start" });
}

async function saveRandomPalette() {
  if (!surprisePalette) return;
  const baseName = `${surprisePalette.name} — Surpresa`;
  let name = baseName;
  let suffix = 2;
  while (customPalettes[name]) name = `${baseName} ${suffix++}`;
  customPalettes[name] = [...surprisePalette.colors];
  persistCustomPalettes();
  await refreshCatalogAfterCustomChange();
  showToast(t("toastSavedPalette"));
}

function cssVariables(name, colors) {
  const slug = normalize(name).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "palette";
  return `:root {\n${colors.map((color, index) => `  --${slug}-color-${index + 1}: ${color};`).join("\n")}\n}`;
}

async function copyCssVariables(name, colors) {
  const content = cssVariables(name, colors);
  try {
    await navigator.clipboard.writeText(content);
  } catch {
    const helper = document.createElement("textarea");
    helper.value = content;
    document.body.appendChild(helper);
    helper.select();
    document.execCommand("copy");
    helper.remove();
  }
  showToast(t("toastCssCopied"));
}

function openExportModal(name, colors) {
  palettePendingExport = { name, colors };
  if (exportPaletteName) exportPaletteName.textContent = name;
  openInfoModal(exportModal);
}

function closeExportModal() {
  exportModal?.classList.remove("active");
  exportModal?.setAttribute("aria-hidden", "true");
  if (![donateModal, privacyModal, toolsModal].some((modal) => modal?.classList.contains("active"))) {
    modalOverlay?.classList.remove("active");
    modalOverlay?.setAttribute("aria-hidden", "true");
  }
}

function downloadPalette(content, filename, type) {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

function paletteSvg(name, colors) {
  const width = 1000;
  const swatchWidth = width / colors.length;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="420" viewBox="0 0 ${width} 420"><rect width="100%" height="100%" fill="#fff"/><text x="32" y="54" font-family="sans-serif" font-size="30" font-weight="700">${escapeHtml(name)}</text>${colors.map((color, index) => `<rect x="${index * swatchWidth}" y="90" width="${swatchWidth + 1}" height="260" fill="${color}"/><text x="${index * swatchWidth + 12}" y="390" font-family="monospace" font-size="17">${color}</text>`).join("")}</svg>`;
}

function exportPalettePng(name, colors) {
  const canvas = document.createElement("canvas");
  canvas.width = 1200;
  canvas.height = 500;
  const context = canvas.getContext("2d");
  context.fillStyle = "#FFFFFF";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = "#172033";
  context.font = "700 38px sans-serif";
  context.fillText(name, 40, 60);
  const width = canvas.width / colors.length;
  colors.forEach((color, index) => {
    context.fillStyle = color;
    context.fillRect(index * width, 100, width + 1, 300);
    context.fillStyle = "#172033";
    context.font = "22px monospace";
    context.fillText(color, index * width + 16, 450);
  });
  canvas.toBlob((blob) => {
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${normalize(name).replace(/\s+/g, "-") || "paleta"}.png`;
    link.click();
    URL.revokeObjectURL(url);
  });
}

function exportPalette(format) {
  if (!palettePendingExport) return;
  const { name, colors } = palettePendingExport;
  const filename = normalize(name).replace(/\s+/g, "-") || "paleta";
  if (format === "png") exportPalettePng(name, colors);
  if (format === "svg") downloadPalette(paletteSvg(name, colors), `${filename}.svg`, "image/svg+xml");
  if (format === "css") downloadPalette(cssVariables(name, colors), `${filename}.css`, "text/css");
  if (format === "json") downloadPalette(JSON.stringify({ name, colors }, null, 2), `${filename}.json`, "application/json");
  closeExportModal();
  showToast(t("toastExported"));
}

function sharePalette(name, colors) {
  const colorText = Array.isArray(colors) ? colors.join(" ") : String(colors || "");
  const text = t("sharePaletteText")
    .replace("{name}", name)
    .replace("{colors}", colorText);
  const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

function openEditModal(name) {
  // Reaproveita um único modal para editar paletas do catálogo ou customizadas.
  const palette = palettes[name] || normalizePaletteRecord(name, customPalettes[name], "custom");
  if (!palette) return;

  editingPaletteName = name;
  editModalTitle.textContent = `${t("editModalTitle")}: ${tPaletteName(palette.name)}`;
  editPaletteName.value = palette.name;
  editColorList.innerHTML = palette.colors
    .map(
      (color, index) => `
        <label class="edit-color-row">
          <span>${t("colorLabel").replace("{index}", index + 1)}</span>
          <input type="color" value="${color}" data-color-index="${index}" />
          <code>${color}</code>
        </label>
      `
    )
    .join("");

  editColorList.querySelectorAll('input[type="color"]').forEach((input) => {
    input.addEventListener("input", () => {
      input.nextElementSibling.textContent = input.value.toUpperCase();
    });
  });

  deletePaletteButton.hidden = !customPalettes[editingPaletteName];
  editModal.classList.add("is-visible");
  editModal.setAttribute("aria-hidden", "false");
  editPaletteName.focus();
}

function closeEditModal() {
  editModal.classList.remove("is-visible");
  editModal.setAttribute("aria-hidden", "true");
  editingPaletteName = "";
}

function saveEditedPalette() {
  // O formato em localStorage segue o contrato customPalettes: { nome: [hex...] }.
  const nextName = editPaletteName.value.trim();
  const nextColors = [...editColorList.querySelectorAll('input[type="color"]')].map((input) => input.value.toUpperCase());

  if (!nextName || !nextColors.length) return;

  if (editingPaletteName && editingPaletteName !== nextName && customPalettes[editingPaletteName]) {
    delete customPalettes[editingPaletteName];
    if (favoritePalettes[editingPaletteName]) {
      delete favoritePalettes[editingPaletteName];
      favoritePalettes[nextName] = true;
      saveFavoritePalettes();
    }
  }

  customPalettes[nextName] = nextColors;
  persistCustomPalettes();
  refreshCatalogAfterCustomChange();
  closeEditModal();
  showToast(t("toastSavedPalette"));
}

function deleteEditedPalette() {
  if (!editingPaletteName || !customPalettes[editingPaletteName]) {
    closeEditModal();
    return;
  }

  delete customPalettes[editingPaletteName];
  delete favoritePalettes[editingPaletteName];
  persistCustomPalettes();
  saveFavoritePalettes();
  refreshCatalogAfterCustomChange();
  closeEditModal();
  showToast(t("toastPaletteDeleted"));
}

function loadCustomPalettes() {
  // Descarta registros inválidos para evitar quebrar o render se o storage for editado manualmente.
  try {
    const savedPalettes = JSON.parse(localStorage.getItem(CUSTOM_PALETTES_KEY) || "{}");
    return Object.entries(savedPalettes).reduce((validPalettes, [name, colors]) => {
      const cleanColors = sanitizeColors(colors);
      if (name && cleanColors.length) validPalettes[name] = cleanColors;
      return validPalettes;
    }, {});
  } catch (error) {
    return {};
  }
}

function persistCustomPalettes() {
  localStorage.setItem(CUSTOM_PALETTES_KEY, JSON.stringify(customPalettes));
}

async function refreshCatalogAfterCustomChange() {
  palettes = await loadPalettes();
  searchIndex = buildSearchIndex(palettes);
  filterPalettes(searchInput.value);
  renderFavoritePalettes();
  renderPopularPalettes();
  renderCustomPalettes();
  applyPaletteViewFilter();
}

function toggleFavorite(name) {
  const wasFavorite = isFavorite(name);

  if (wasFavorite) {
    delete favoritePalettes[name];
  } else {
    favoritePalettes[name] = true;
  }

  saveFavoritePalettes();
  filterPalettes(searchInput.value);
  renderFavoritePalettes();
  renderPopularPalettes();
  renderCustomPalettes();
  applyPaletteViewFilter();
  showToast(wasFavorite ? t("toastRemovedFromFavorites") : t("toastAddedToFavorites"));
}

function isFavorite(name) {
  return Boolean(favoritePalettes[name]);
}

function loadFavoritePalettes() {
  try {
    const savedFavorites = JSON.parse(localStorage.getItem(FAVORITES_KEY) || "{}");
    if (savedFavorites && !Array.isArray(savedFavorites) && typeof savedFavorites === "object") {
      return Object.entries(savedFavorites).reduce((validFavorites, [name, isActive]) => {
        if (name && isActive) validFavorites[name] = true;
        return validFavorites;
      }, {});
    }

    return migrateLegacyFavorites(savedFavorites);
  } catch (error) {
    return migrateLegacyFavorites();
  }
}

function migrateLegacyFavorites(parsedLegacy = null) {
  try {
    const legacyFavorites = parsedLegacy || JSON.parse(localStorage.getItem(LEGACY_FAVORITES_KEY) || "[]");
    const migratedFavorites = Array.isArray(legacyFavorites)
      ? legacyFavorites.reduce((favorites, name) => {
          if (typeof name === "string" && name) favorites[name] = true;
          return favorites;
        }, {})
      : {};

    if (Object.keys(migratedFavorites).length) {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(migratedFavorites));
    }

    return migratedFavorites;
  } catch (error) {
    return {};
  }
}

function saveFavoritePalettes() {
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(favoritePalettes));
}

function clearFavoritePalettes() {
  favoritePalettes = {};
  saveFavoritePalettes();
  filterPalettes(searchInput.value);
  renderFavoritePalettes();
  renderPopularPalettes();
  renderCustomPalettes();
  applyPaletteViewFilter();
  showToast(t("toastFavoritesCleared"));
}

async function clearCustomPalettes() {
  customPalettes = {};
  persistCustomPalettes();
  favoritePalettes = Object.keys(favoritePalettes).reduce((favorites, name) => {
    if (palettes[name] && palettes[name].metadata?.source !== "custom") favorites[name] = true;
    return favorites;
  }, {});
  saveFavoritePalettes();
  await refreshCatalogAfterCustomChange();
  showToast(t("toastCustomCleared"));
}
function exposeSearchDebug() {
  window.vibePaletteDebugSearch = (queries = []) => {
    const terms = Array.isArray(queries) ? queries : [queries];
    return terms.map((term) => ({
      term,
      results: searchPalettes(term)
        .slice(0, 8)
        .map((result) => ({
          name: result.name,
          score: Math.round(result.score),
          reasons: result.reasons
        }))
    }));
  };
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.remove("is-visible");
  void toast.offsetWidth;
  toast.classList.add("is-visible");
}

function toggleTheme() {
  const isDark = document.body.classList.toggle("dark");
  localStorage.setItem("sentiment-theme", isDark ? "dark" : "light");
  const tt = document.querySelector('#theme-toggle');
  if (tt) {
    tt.textContent = isDark ? "✨" : "☾";
    tt.setAttribute("aria-label", t("darkModeToggle"));
  }
}

function applySavedTheme() {
  const savedTheme = localStorage.getItem("sentiment-theme");
  const shouldUseDark = savedTheme === "dark";

  document.body.classList.toggle("dark", shouldUseDark);
  const tt = document.querySelector('#theme-toggle');
  if (tt) {
    tt.textContent = shouldUseDark ? "✨" : "☾";
    tt.setAttribute("aria-label", t("darkModeToggle"));
  }
}

function normalize(value) {
  return value
    .toString()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function escapeHtml(value) {
  return value
    .toString()
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function escapeAttribute(value) {
  return escapeHtml(value);
}

// ─── Info Modals Logic (Donate & Privacy & Tools) ─────────────
const modalOverlay = document.getElementById("modal-overlay");
const donateModal = document.getElementById("donate-modal");
const privacyModal = document.getElementById("privacy-modal");
const toolsModal = document.getElementById("tools-modal");

function openInfoModal(modal) {
  if (!modal || !modalOverlay) return;
  modal.classList.add("active");
  modal.setAttribute("aria-hidden", "false");
  modalOverlay.classList.add("active");
  modalOverlay.setAttribute("aria-hidden", "false");
}

function closeInfoModals() {
  if (donateModal) {
    donateModal.classList.remove("active");
    donateModal.setAttribute("aria-hidden", "true");
  }
  if (privacyModal) {
    privacyModal.classList.remove("active");
    privacyModal.setAttribute("aria-hidden", "true");
  }
  if (toolsModal) {
    toolsModal.classList.remove("active");
    toolsModal.setAttribute("aria-hidden", "true");
  }
  const languageModal = document.getElementById("language-modal");
  if (languageModal) {
    languageModal.classList.remove("active");
    languageModal.setAttribute("aria-hidden", "true");
  }
  if (exportModal) {
    exportModal.classList.remove("active");
    exportModal.setAttribute("aria-hidden", "true");
  }
  if (modalOverlay) {
    modalOverlay.classList.remove("active");
    modalOverlay.setAttribute("aria-hidden", "true");
  }
}

// Bind open buttons
document.getElementById("open-tools-modal")?.addEventListener("click", () => openInfoModal(toolsModal));
document.getElementById("open-donate-modal")?.addEventListener("click", () => openInfoModal(donateModal));
document.getElementById("open-donate-modal-footer")?.addEventListener("click", () => openInfoModal(donateModal));
document.getElementById("open-privacy-modal")?.addEventListener("click", () => openInfoModal(privacyModal));

// Bind close buttons
document.getElementById("close-tools-modal")?.addEventListener("click", closeInfoModals);
document.getElementById("close-donate-modal")?.addEventListener("click", closeInfoModals);
document.getElementById("close-privacy-modal")?.addEventListener("click", closeInfoModals);

// Close on overlay click
modalOverlay?.addEventListener("click", closeInfoModals);

// Close on Escape key (already handled partly in handleAutocompleteKeydown, adding global listener for info modals)
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    const languageModal = document.getElementById("language-modal");
    const isInfoModalOpen = donateModal?.classList.contains("active") || privacyModal?.classList.contains("active") || toolsModal?.classList.contains("active") || languageModal?.classList.contains("active") || exportModal?.classList.contains("active");
    if (isInfoModalOpen) {
      closeInfoModals();
    }
  }
});
