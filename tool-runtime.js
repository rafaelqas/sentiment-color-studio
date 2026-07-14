const LANGUAGE_KEY = "language";
const THEME_KEY = "sentiment-theme";
const CUSTOM_KEY = "customPalettes";
const FAVORITES_KEY = "favoritePalettes";
const LEGACY_FAVORITES_KEY = "sentiment-favorite-palettes";
const LANGUAGES = window.SentimentShell?.languages || ["pt", "en", "jp"];
const LANGUAGE_OPTIONS = window.SentimentShell?.languageOptions || {
  pt: { flagLabel: "Brasil", nativeName: "Português", htmlLang: "pt-BR" },
  en: { flagLabel: "United States", nativeName: "English", htmlLang: "en" },
  jp: { flagLabel: "日本", nativeName: "日本語", htmlLang: "ja" }
};

let translations = {};
let language = "pt";

const fallback = {
  pt: {
    toolsBtn: "Ferramentas", backToHome: "Voltar ao início", savePaletteBtn: "Salvar Paleta",
    languageBtn: "🌐 PT",
    languageModalTitle: "Escolha o idioma",
    copyBtn: "Copiar", generateBtn: "Gerar", paletteNameLabel: "Nome da paleta",
    toastToolSaved: "Paleta salva em 'Minhas Paletas'!", toastCopied: "Copiado!",
    gradientTitle: "Gerador de Gradientes", comparatorTitle: "Comparador de Paletas e Cores",
    customCreatorTitle: "Criador de Paleta Personalizada", chartTitle: "Gerador de Paletas para Gráficos",
    uiTitle: "Gerador de Paletas para UI/UX", socialTitle: "Paletas para Redes Sociais",
    imageExtractorToolName: "Extrair Cores de Imagem", imageExtractorToolDescription: "Extraia cores dominantes de uma imagem e salve como paleta",
    imageExtractorTitle: "Extrair Cores de Imagem", imageExtractorDescription: "Envie uma imagem e gere uma paleta com as cores dominantes.",
    imageUploadLabel: "Enviar imagem", imageUploadHelp: "Clique ou arraste uma imagem aqui. PNG, JPG, WebP ou GIF. A análise acontece apenas no seu navegador.",
    imageNoFileSelected: "Nenhuma imagem selecionada", imageColorCountLabel: "Número de cores",
    imagePreviewPlaceholder: "A prévia da imagem aparecerá aqui.", imageExtractedPaletteTitle: "Paleta extraída",
    imageExtractorEmptyState: "Envie uma imagem para extrair as cores dominantes.", imageExtractorInvalidFile: "Envie um arquivo de imagem válido.",
    copyPaletteBtn: "Copiar paleta",
    warmLabel: "Quente", coolLabel: "Fria", title: "Transforme sentimentos em cores",
    gradientTypeLabel: "Tipo", gradientDirectionLabel: "Direção", copyGradientBtn: "Copiar CSS",
    paletteModeBtn: "Paletas", colorModeBtn: "Cores", paletteOneLabel: "Paleta 1", paletteTwoLabel: "Paleta 2",
    colorOneLabel: "Cor 1", colorTwoLabel: "Cor 2", contrastMetric: "Contraste", temperatureMetric: "Temperatura",
    chartTypeLabel: "Tipo", colorCountLabel: "Cores", uiModeLabel: "Tema", baseColorLabel: "Cor principal",
    copyCssVariablesBtn: "Copiar CSS Variables", socialStyleLabel: "Estilo", exportPngBtn: "Exportar PNG",
    searchPaletteLabel: "Pesquisar paleta", searchPalettePlaceholder: "Buscar por nome",
    allPalettesFilter: "Todas", favoritesFilter: "Favoritos", customFilter: "Minhas Paletas",
    colorCodeLabel: "Código da cor", addGradientColorBtn: "+ Adicionar cor", removeGradientColorBtn: "Remover cor",
    invalidColorMessage: "Digite uma cor válida, como #4F46E5 ou blue.",
    privacyBtn: "🔒 Política de Privacidade", privacyModalTitle: "Política de Privacidade",
    privacyModalText1: "Todos os dados do <strong>Sentiment Color Studio</strong> são armazenados <strong>localmente no seu navegador</strong> (usando localStorage).",
    privacyModalText2: "<strong>Nenhuma informação é enviada para servidores externos</strong> ou compartilhada com terceiros.",
    privacyModalText3: "As paletas criadas ou favoritadas <strong>ficam salvas apenas no seu dispositivo</strong>."
  },
  en: {
    toolsBtn: "Tools", backToHome: "Back to home", savePaletteBtn: "Save Palette",
    languageBtn: "🌐 EN",
    languageModalTitle: "Choose language",
    copyBtn: "Copy", generateBtn: "Generate", paletteNameLabel: "Palette name",
    toastToolSaved: "Palette saved to 'My Palettes'!", toastCopied: "Copied!",
    gradientTitle: "Gradient Generator", comparatorTitle: "Palette and Color Comparator",
    customCreatorTitle: "Custom Palette Creator", chartTitle: "Chart Palette Generator",
    uiTitle: "UI/UX Palette Generator", socialTitle: "Social Media Palettes",
    imageExtractorToolName: "Image Color Extractor", imageExtractorToolDescription: "Extract dominant colors from an image and save them as a palette",
    imageExtractorTitle: "Image Color Extractor", imageExtractorDescription: "Upload an image and generate a palette with its dominant colors.",
    imageUploadLabel: "Upload image", imageUploadHelp: "Click or drag an image here. PNG, JPG, WebP or GIF. The analysis runs only in your browser.",
    imageNoFileSelected: "No image selected", imageColorCountLabel: "Number of colors",
    imagePreviewPlaceholder: "The image preview will appear here.", imageExtractedPaletteTitle: "Extracted palette",
    imageExtractorEmptyState: "Upload an image to extract dominant colors.", imageExtractorInvalidFile: "Upload a valid image file.",
    copyPaletteBtn: "Copy palette",
    warmLabel: "Warm", coolLabel: "Cool", title: "Turn feelings into colors",
    gradientTypeLabel: "Type", gradientDirectionLabel: "Direction", copyGradientBtn: "Copy CSS",
    paletteModeBtn: "Palettes", colorModeBtn: "Colors", paletteOneLabel: "Palette 1", paletteTwoLabel: "Palette 2",
    colorOneLabel: "Color 1", colorTwoLabel: "Color 2", contrastMetric: "Contrast", temperatureMetric: "Temperature",
    chartTypeLabel: "Type", colorCountLabel: "Colors", uiModeLabel: "Theme", baseColorLabel: "Primary color",
    copyCssVariablesBtn: "Copy CSS Variables", socialStyleLabel: "Style", exportPngBtn: "Export PNG",
    searchPaletteLabel: "Search palette", searchPalettePlaceholder: "Search by name",
    allPalettesFilter: "All", favoritesFilter: "Favorites", customFilter: "My Palettes",
    colorCodeLabel: "Color code", addGradientColorBtn: "+ Add color", removeGradientColorBtn: "Remove color",
    invalidColorMessage: "Enter a valid color, such as #4F46E5 or blue.",
    privacyBtn: "🔒 Privacy Policy", privacyModalTitle: "Privacy Policy",
    privacyModalText1: "All data in <strong>Sentiment Color Studio</strong> is stored <strong>locally in your browser</strong> (using localStorage).",
    privacyModalText2: "<strong>No information is sent to external servers</strong> or shared with third parties.",
    privacyModalText3: "The palettes you create or favorite <strong>are saved only on your device</strong>."
  },
  jp: {
    toolsBtn: "ツール", backToHome: "ホームに戻る", savePaletteBtn: "パレットを保存",
    languageBtn: "🌐 JP",
    languageModalTitle: "言語を選択",
    copyBtn: "コピー", generateBtn: "生成", paletteNameLabel: "パレット名",
    toastToolSaved: "パレットを保存しました！", toastCopied: "コピーしました！",
    gradientTitle: "グラデーション生成", comparatorTitle: "パレット・カラー比較",
    customCreatorTitle: "カスタムパレット作成", chartTitle: "グラフ用パレット",
    uiTitle: "UI/UXパレット", socialTitle: "SNS用パレット",
    imageExtractorToolName: "画像から色を抽出", imageExtractorToolDescription: "画像の主要な色を抽出してパレットとして保存します",
    imageExtractorTitle: "画像から色を抽出", imageExtractorDescription: "画像をアップロードして、主要な色のパレットを生成します。",
    imageUploadLabel: "画像をアップロード", imageUploadHelp: "ここをクリックするか、画像をドラッグしてください。PNG、JPG、WebP、GIFに対応。解析はブラウザ内だけで行われます。",
    imageNoFileSelected: "画像が選択されていません", imageColorCountLabel: "色の数",
    imagePreviewPlaceholder: "画像プレビューがここに表示されます。", imageExtractedPaletteTitle: "抽出されたパレット",
    imageExtractorEmptyState: "画像をアップロードして主要な色を抽出します。", imageExtractorInvalidFile: "有効な画像ファイルをアップロードしてください。",
    copyPaletteBtn: "パレットをコピー",
    warmLabel: "暖色", coolLabel: "寒色", title: "感情を色に変える",
    gradientTypeLabel: "種類", gradientDirectionLabel: "方向", copyGradientBtn: "CSSをコピー",
    paletteModeBtn: "パレット", colorModeBtn: "色", paletteOneLabel: "パレット1", paletteTwoLabel: "パレット2",
    colorOneLabel: "色1", colorTwoLabel: "色2", contrastMetric: "コントラスト", temperatureMetric: "色温度",
    chartTypeLabel: "種類", colorCountLabel: "色数", uiModeLabel: "テーマ", baseColorLabel: "メインカラー",
    copyCssVariablesBtn: "CSS変数をコピー", socialStyleLabel: "スタイル", exportPngBtn: "PNGを書き出す",
    searchPaletteLabel: "パレット検索", searchPalettePlaceholder: "名前で検索",
    allPalettesFilter: "すべて", favoritesFilter: "お気に入り", customFilter: "マイパレット",
    colorCodeLabel: "カラーコード", addGradientColorBtn: "+ 色を追加", removeGradientColorBtn: "色を削除",
    invalidColorMessage: "有効な色を入力してください。例: #4F46E5 または blue。",
    privacyBtn: "🔒 プライバシーポリシー", privacyModalTitle: "プライバシーポリシー",
    privacyModalText1: "<strong>Sentiment Color Studio</strong> のすべてのデータは、localStorageを使用して<strong>ブラウザ内にローカル保存</strong>されます。",
    privacyModalText2: "<strong>外部サーバーへ情報は送信されず</strong>、第三者と共有されません。",
    privacyModalText3: "作成またはお気に入り登録したパレットは、<strong>この端末だけに保存</strong>されます。"
  }
};

function detectLanguage() {
  return window.SentimentShell?.detectLanguage() || "en";
}

function detectTheme() {
  return localStorage.getItem(THEME_KEY) ||
    (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
}

function t(key, params = {}) {
  let text = translations[language]?.[key] || fallback[language]?.[key] || translations.pt?.[key] || key;
  Object.entries(params).forEach(([name, value]) => {
    text = text.replaceAll(`{${name}}`, String(value));
  });
  return text;
}

function normalizeText(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function tPaletteName(name) {
  return window.SentimentShell?.translatePaletteName(translations, language, name)
    ?? translations.paletteNames?.[language]?.[name]
    ?? name;
}

function normalizeColorInput(value) {
  const raw = String(value || "").trim();
  if (!raw) return null;

  const bareHex = raw.replace(/^#/, "");
  if (/^[0-9a-fA-F]{3}$/.test(bareHex)) {
    return `#${bareHex.split("").map((char) => char + char).join("")}`.toUpperCase();
  }
  if (/^[0-9a-fA-F]{6}$/.test(bareHex)) return `#${bareHex}`.toUpperCase();

  const parser = document.createElement("canvas").getContext("2d");
  parser.fillStyle = "#000001";
  parser.fillStyle = raw;
  const parsed = parser.fillStyle;

  if (parsed === "#000001" && raw.toLowerCase() !== "#000001") return null;
  if (/^#[0-9a-fA-F]{6}$/.test(parsed)) return parsed.toUpperCase();

  const rgb = parsed.match(/^rgba?\((\d+),\s*(\d+),\s*(\d+)/i);
  if (!rgb) return null;
  return `#${rgb.slice(1, 4).map((channel) => Number(channel).toString(16).padStart(2, "0")).join("")}`.toUpperCase();
}

function applyLanguage() {
  if (window.SentimentShell) {
    window.SentimentShell.applyTranslations(translations, language);
    updateLanguageModalState();
    return;
  }

  document.documentElement.lang = LANGUAGE_OPTIONS[language]?.htmlLang || language;
  document.querySelectorAll("[data-translate]").forEach((element) => {
    const value = t(element.dataset.translate);
    if (value === element.dataset.translate) return;
    if (element.dataset.translateHtml === "true") element.innerHTML = value;
    else element.textContent = value;
  });
  document.querySelectorAll("[data-placeholder]").forEach((element) => {
    element.placeholder = t(element.dataset.placeholder);
  });
  const languageButton = document.querySelector("#language-toggle");
  if (languageButton) languageButton.textContent = t("languageBtn");
  updateLanguageModalState();
}

function applyTheme(theme = detectTheme()) {
  document.body.classList.toggle("dark", theme === "dark");
  const themeButton = document.querySelector("#theme-toggle");
  if (themeButton) {
    themeButton.textContent = theme === "dark" ? "✨" : "☾";
    themeButton.setAttribute("aria-label", t("toggleThemeAria"));
  }
}

function showToast(message) {
  const toast = document.querySelector("#toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.remove("is-visible");
  void toast.offsetWidth;
  toast.classList.add("is-visible");
}

async function copyText(text, message = t("toastCopied")) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const helper = document.createElement("textarea");
    helper.value = text;
    document.body.appendChild(helper);
    helper.select();
    document.execCommand("copy");
    helper.remove();
  }
  showToast(message);
}

function loadCustomPalettes() {
  try {
    return JSON.parse(localStorage.getItem(CUSTOM_KEY) || "{}");
  } catch {
    return {};
  }
}

function loadFavoriteNames() {
  let current = {};
  try {
    current = JSON.parse(localStorage.getItem(FAVORITES_KEY) || "{}");
  } catch {
    current = {};
  }

  const currentNames = Array.isArray(current)
    ? current
    : Object.entries(current || {}).filter(([, enabled]) => enabled).map(([name]) => name);

  let legacyNames = [];
  try {
    const legacy = JSON.parse(localStorage.getItem(LEGACY_FAVORITES_KEY) || "[]");
    if (Array.isArray(legacy)) legacyNames = legacy;
  } catch {
    legacyNames = [];
  }

  return new Set([...currentNames, ...legacyNames].map(normalizeText));
}

function savePalette(name, colors) {
  const cleanName = name.trim() || `Palette ${new Date().toLocaleTimeString()}`;
  const cleanColors = colors.map((color) => color.toUpperCase());
  const palettes = loadCustomPalettes();
  palettes[cleanName] = cleanColors;
  localStorage.setItem(CUSTOM_KEY, JSON.stringify(palettes));
  showToast(t("toastToolSaved"));
  return cleanName;
}

function download(content, filename, type) {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

function paletteCss(name, colors) {
  const slug = name.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-");
  return `:root {\n${colors.map((color, index) => `  --${slug}-color-${index + 1}: ${color};`).join("\n")}\n}`;
}

function paletteSvg(name, colors) {
  const width = 900;
  const swatch = width / colors.length;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="360" viewBox="0 0 ${width} 360"><rect width="100%" height="100%" fill="#fff"/><text x="32" y="52" font-family="sans-serif" font-size="28" font-weight="700">${name}</text>${colors.map((color, index) => `<rect x="${index * swatch}" y="90" width="${swatch + 1}" height="220" fill="${color}"/><text x="${index * swatch + 12}" y="340" font-family="monospace" font-size="17">${color}</text>`).join("")}</svg>`;
}

function exportPng(name, colors) {
  const canvas = document.createElement("canvas");
  canvas.width = 1200;
  canvas.height = 500;
  const context = canvas.getContext("2d");
  context.fillStyle = "#fff";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = "#172033";
  context.font = "bold 38px sans-serif";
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
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${name.replace(/\s+/g, "-").toLowerCase()}.png`;
    link.click();
    URL.revokeObjectURL(url);
  });
}

function bindModals() {
  const overlay = document.querySelector("#modal-overlay");
  const toolsModal = document.querySelector("#tools-modal");
  const donateModal = document.querySelector("#donate-modal");
  const privacyModal = document.querySelector("#privacy-modal");
  const languageModal = ensureLanguageModal();
  const openModal = (modal) => {
    if (!modal) return;
    modal.classList.add("active");
    modal.setAttribute("aria-hidden", "false");
    overlay?.classList.add("active");
    overlay?.setAttribute("aria-hidden", "false");
  };
  const close = () => {
    [toolsModal, donateModal, privacyModal, languageModal].forEach((modal) => {
      modal?.classList.remove("active");
      modal?.setAttribute("aria-hidden", "true");
    });
    overlay?.classList.remove("active");
    overlay?.setAttribute("aria-hidden", "true");
  };
  document.querySelector("#open-tools-modal")?.addEventListener("click", () => openModal(toolsModal));
  document.querySelector("#language-toggle")?.addEventListener("click", () => openModal(languageModal));
  document.querySelectorAll(".open-donate-modal").forEach((button) => {
    button.addEventListener("click", () => openModal(donateModal));
  });
  document.querySelectorAll(".open-privacy-modal").forEach((button) => {
    button.addEventListener("click", () => openModal(privacyModal));
  });
  document.querySelector("#close-tools-modal")?.addEventListener("click", close);
  document.querySelector("#close-donate-modal")?.addEventListener("click", close);
  document.querySelector("#close-privacy-modal")?.addEventListener("click", close);
  document.querySelector("#close-language-modal")?.addEventListener("click", close);
  languageModal?.querySelectorAll("[data-language-option]").forEach((button) => {
    button.addEventListener("click", () => {
      setLanguage(button.dataset.languageOption);
      close();
    });
  });
  overlay?.addEventListener("click", close);
  document.addEventListener("keydown", (event) => event.key === "Escape" && close());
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
      ${LANGUAGES.map((code) => {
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
    const selected = button.dataset.languageOption === language;
    button.classList.toggle("active", selected);
    button.setAttribute("aria-pressed", selected ? "true" : "false");
  });
}

function setLanguage(nextLanguage) {
  if (!LANGUAGES.includes(nextLanguage) || nextLanguage === language) return;
  language = nextLanguage;
  localStorage.setItem(LANGUAGE_KEY, language);
  applyLanguage();
  window.dispatchEvent(new CustomEvent("vibe-language-change", { detail: language }));
}

async function init() {
  language = detectLanguage();
  try {
    translations = window.SentimentShell
      ? await window.SentimentShell.loadTranslations()
      : await fetch("translations.json").then((response) => response.json());
  } catch {
    translations = fallback;
  }
  applyLanguage();
  applyTheme();
  bindModals();
  document.querySelector("#theme-toggle")?.addEventListener("click", () => {
    const next = document.body.classList.contains("dark") ? "light" : "dark";
    localStorage.setItem(THEME_KEY, next);
    applyTheme(next);
  });
  const media = window.matchMedia?.("(prefers-color-scheme: dark)");
  media?.addEventListener?.("change", (event) => {
    if (!localStorage.getItem(THEME_KEY)) applyTheme(event.matches ? "dark" : "light");
  });
  window.dispatchEvent(new CustomEvent("vibe-runtime-ready"));
}

window.ToolRuntime = {
  t, showToast, copyText, savePalette, loadCustomPalettes, download,
  paletteCss, paletteSvg, exportPng, tPaletteName, normalizeText,
  normalizeColorInput, loadFavoriteNames, get language() { return language; }
};

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
else init();
