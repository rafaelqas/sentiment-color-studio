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

const FAVORITES_KEY = "sentiment-favorite-palettes";

let palettes = {};
let favoriteNames = [];

const searchInput = document.querySelector("#search-input");
const searchForm = document.querySelector("#search-form");
const autocompleteList = document.querySelector("#autocomplete-list");
const resultsGrid = document.querySelector("#results-grid");
const favoritesGrid = document.querySelector("#favorites-grid");
const popularGrid = document.querySelector("#popular-grid");
const themeToggle = document.querySelector("#theme-toggle");
const toast = document.querySelector("#toast");
let activeSuggestionIndex = -1;

init();

async function init() {
  applySavedTheme();
  palettes = await loadPalettes();
  favoriteNames = loadFavoriteNames();
  renderResults(Object.entries(palettes));
  renderFavoritePalettes();
  renderPopularPalettes();

  searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    filterPalettes(searchInput.value);
  });

  searchInput.addEventListener("input", (event) => {
    filterPalettes(event.target.value);
    renderAutocomplete(event.target.value);
  });

  searchInput.addEventListener("focus", () => {
    renderAutocomplete(searchInput.value);
  });

  searchInput.addEventListener("keydown", handleAutocompleteKeydown);

  document.addEventListener("click", (event) => {
    if (!event.target.closest(".autocomplete")) {
      hideAutocomplete();
    }
  });

  themeToggle.addEventListener("click", toggleTheme);
}

async function loadPalettes() {
  try {
    const [legacyData, expandedData] = await Promise.all([
      fetchJson("paletas.json"),
      fetchJson("data/paletas_sentimentos_vibepalette_180.json")
    ]);

    return mergePaletteCatalogs(
      normalizePaletteCollection(legacyData),
      normalizePaletteCollection(expandedData)
    );
  } catch (error) {
    // Mantém o site funcional quando aberto direto pelo arquivo index.html.
    return normalizePaletteCollection(FALLBACK_PALETTES);
  }
}

async function fetchJson(path) {
  const response = await fetch(path, { cache: "no-store" });
  if (!response.ok) throw new Error(`${path} não encontrado`);
  return response.json();
}

function normalizePaletteCollection(data) {
  const entries = Array.isArray(data)
    ? data.map((palette) => [palette.name, palette])
    : Object.entries(data);

  return entries.reduce((catalog, [name, palette]) => {
    const normalizedPalette = normalizePaletteRecord(name, palette);
    if (normalizedPalette) {
      catalog[normalizedPalette.name] = normalizedPalette;
    }
    return catalog;
  }, {});
}

function normalizePaletteRecord(name, palette) {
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
      metadata: { source: "legacy" }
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
    metadata: { ...palette }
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

      if (getPaletteCompletenessScore(palette) > getPaletteCompletenessScore(merged[existingName])) {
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

function filterPalettes(term) {
  const normalizedTerm = normalize(term);
  const filtered = Object.entries(palettes).filter(([name, palette]) => {
    const searchable = [
      name,
      palette.colors.join(" "),
      palette.category,
      palette.tags.join(" "),
      palette.suggestedUse,
      palette.temperature,
      palette.contrast,
      palette.mood
    ].join(" ");

    return normalize(searchable).includes(normalizedTerm);
  });

  renderResults(filtered);
}

function renderAutocomplete(term) {
  const normalizedTerm = normalize(term);
  const suggestions = Object.keys(palettes)
    .filter((name) => !normalizedTerm || normalize(name).includes(normalizedTerm))
    .slice(0, 8);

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
            ${escapeHtml(name)}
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

function renderResults(entries) {
  if (!entries.length) {
    resultsGrid.innerHTML = '<p class="empty-state">Nenhuma paleta encontrada. Tente outro termo!</p>';
    return;
  }

  resultsGrid.innerHTML = entries.map(([name, colors]) => createPaletteCard(name, colors)).join("");
  bindCopyButtons(resultsGrid);
}

function renderPopularPalettes() {
  // Galeria fixa com seis paletas vindas da mesma base principal.
  const popularEntries = popularNames
    .filter((name) => palettes[name])
    .map((name) => [name, palettes[name]]);

  popularGrid.innerHTML = popularEntries.map(([name, colors]) => createPaletteCard(name, colors)).join("");
  bindCopyButtons(popularGrid);
}

function renderFavoritePalettes() {
  const favoriteEntries = favoriteNames
    .filter((name) => palettes[name])
    .map((name) => [name, palettes[name]]);

  if (!favoriteEntries.length) {
    favoritesGrid.innerHTML = '<p class="empty-state">Você ainda não favoritou nenhuma paleta.</p>';
    return;
  }

  favoritesGrid.innerHTML = favoriteEntries.map(([name, colors]) => createPaletteCard(name, colors)).join("");
  bindCopyButtons(favoritesGrid);
}

function createPaletteCard(name, colors) {
  const palette = Array.isArray(colors) ? normalizePaletteRecord(name, colors) : colors;
  const paletteColors = palette.colors;
  const metadata = createPaletteMetadata(palette);
  const tagList = palette.tags
    .slice(0, 4)
    .map((tag) => `<span>${escapeHtml(tag)}</span>`)
    .join("");
  const swatches = paletteColors.map((color) => `<span style="background:${color}" aria-label="Cor ${color}"></span>`).join("");
  const colorRows = paletteColors
    .map(
      (color) => `
        <div class="color-row">
          <span class="color-dot" style="background:${color}" aria-hidden="true"></span>
          <code>${color}</code>
          <button class="copy-btn" type="button" data-hex="${color}">Copiar</button>
        </div>
      `
    )
    .join("");

  return `
    <article class="palette-card">
      <h3>${escapeHtml(palette.name)}</h3>
      <p>${paletteColors.length} cores prontas para copiar</p>
      ${metadata}
      ${tagList ? `<div class="tag-list">${tagList}</div>` : ""}
      <div class="swatch-strip">${swatches}</div>
      <div class="color-list">${colorRows}</div>
      <button
        class="favorite-btn${isFavorite(palette.name) ? " is-favorite" : ""}"
        type="button"
        data-palette-name="${escapeAttribute(palette.name)}"
        aria-pressed="${isFavorite(palette.name)}"
      >
        ${isFavorite(palette.name) ? "❤️ Favoritado" : "❤️ Favoritar"}
      </button>
      <button
        class="share-btn"
        type="button"
        data-palette-name="${escapeAttribute(palette.name)}"
        data-palette-colors="${escapeAttribute(paletteColors.join(" "))}"
      >
        Compartilhar
      </button>
    </article>
  `;
}

function createPaletteMetadata(palette) {
  const items = [
    palette.category ? `<strong>${escapeHtml(palette.category)}</strong>` : "",
    palette.mood ? escapeHtml(palette.mood) : "",
    palette.temperature ? `Temperatura: ${escapeHtml(palette.temperature)}` : "",
    palette.contrast ? `Contraste: ${escapeHtml(palette.contrast)}` : "",
    palette.suggestedUse ? `Uso: ${escapeHtml(palette.suggestedUse)}` : ""
  ].filter(Boolean);

  if (!items.length) return "";
  return `<div class="palette-details">${items.map((item) => `<span>${item}</span>`).join("")}</div>`;
}

function bindCopyButtons(container) {
  container.querySelectorAll(".copy-btn").forEach((button) => {
    button.addEventListener("click", () => copyHex(button.dataset.hex));
  });

  container.querySelectorAll(".share-btn").forEach((button) => {
    button.addEventListener("click", () => sharePalette(button.dataset.paletteName, button.dataset.paletteColors));
  });

  container.querySelectorAll(".favorite-btn").forEach((button) => {
    button.addEventListener("click", () => toggleFavorite(button.dataset.paletteName));
  });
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

  showToast(`Hex ${hex} copiado!`);
}

function sharePalette(name, colors) {
  const text = `Acabei de gerar essa paleta no Sentiment Color Studio: ${name} + ${colors} #Design #Cores`;
  const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

function toggleFavorite(name) {
  favoriteNames = isFavorite(name)
    ? favoriteNames.filter((favoriteName) => favoriteName !== name)
    : [...favoriteNames, name];

  saveFavoriteNames();
  filterPalettes(searchInput.value);
  renderFavoritePalettes();
  renderPopularPalettes();
  showToast(isFavorite(name) ? `${name} adicionada às favoritas!` : `${name} removida das favoritas.`);
}

function isFavorite(name) {
  return favoriteNames.includes(name);
}

function loadFavoriteNames() {
  try {
    const savedFavorites = JSON.parse(localStorage.getItem(FAVORITES_KEY) || "[]");
    return Array.isArray(savedFavorites) ? savedFavorites.filter((name) => typeof name === "string") : [];
  } catch (error) {
    return [];
  }
}

function saveFavoriteNames() {
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(favoriteNames));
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
  themeToggle.textContent = isDark ? "✨" : "☾";
  themeToggle.setAttribute("aria-label", isDark ? "Ativar tema claro" : "Ativar tema escuro");
}

function applySavedTheme() {
  const savedTheme = localStorage.getItem("sentiment-theme");
  const shouldUseDark = savedTheme === "dark";

  document.body.classList.toggle("dark", shouldUseDark);
  themeToggle.textContent = shouldUseDark ? "✨" : "☾";
  themeToggle.setAttribute("aria-label", shouldUseDark ? "Ativar tema claro" : "Ativar tema escuro");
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
