const runtime = window.ToolRuntime;
const tool = document.body.dataset.tool;

const hexToRgb = (hex) => {
  const value = parseInt(hex.slice(1), 16);
  return [(value >> 16) & 255, (value >> 8) & 255, value & 255];
};
const luminance = (hex) => hexToRgb(hex).map((value) => {
  const channel = value / 255;
  return channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
}).reduce((sum, value, index) => sum + value * [0.2126, 0.7152, 0.0722][index], 0);
const contrast = (a, b) => {
  const values = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return ((values[0] + 0.05) / (values[1] + 0.05)).toFixed(2);
};
const hsl = (h, s, l) => {
  s /= 100; l /= 100;
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs((h / 60) % 2 - 1));
  const m = l - c / 2;
  const [r, g, b] = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x];
  return `#${[r, g, b].map((v) => Math.round((v + m) * 255).toString(16).padStart(2, "0")).join("")}`.toUpperCase();
};
const randomHue = () => Math.floor(Math.random() * 360);
const inputs = (selector) => [...document.querySelectorAll(selector)];
const colorsFrom = (selector = 'input[type="color"]') => inputs(selector).map((input) => input.value.toUpperCase());
const renderStrip = (container, colors, labels = []) => {
  container.innerHTML = colors.map((color, index) => `<button class="generated-swatch" style="background:${color}" data-color="${color}" type="button"><span>${labels[index] || color}</span></button>`).join("");
  container.querySelectorAll("[data-color]").forEach((button) => button.addEventListener("click", () => runtime.copyText(button.dataset.color)));
};
const bindSave = (buttonId, nameId, getColors) => document.querySelector(buttonId)?.addEventListener("click", () => runtime.savePalette(document.querySelector(nameId)?.value || runtime.t("defaultCustomPaletteName"), getColors()));
const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));

function syncColorCodeInput(colorInput, onChange) {
  if (!colorInput || colorInput.dataset.codeSynced === "true") return null;
  colorInput.dataset.codeSynced = "true";
  let container = colorInput.parentElement;

  if (!container?.classList.contains("color-code-control") && !container?.classList.contains("tool-field")) {
    container = document.createElement("label");
    container.className = "color-code-control";
    colorInput.parentNode.insertBefore(container, colorInput);
    container.appendChild(colorInput);
  }

  const codeInput = document.createElement("input");
  codeInput.className = "color-code-input";
  codeInput.type = "text";
  codeInput.value = colorInput.value.toUpperCase();
  codeInput.maxLength = 24;
  codeInput.spellcheck = false;
  codeInput.autocomplete = "off";
  codeInput.setAttribute("aria-label", runtime.t("colorCodeLabel"));
  codeInput.dataset.translate = "colorCodeLabel";
  codeInput.dataset.translateAria = "true";
  codeInput.placeholder = "#4F46E5";

  container.appendChild(codeInput);

  colorInput.addEventListener("input", () => {
    codeInput.value = colorInput.value.toUpperCase();
    onChange?.();
  });

  const applyTypedColor = () => {
    const normalized = runtime.normalizeColorInput(codeInput.value);
    if (!normalized) {
      codeInput.value = colorInput.value.toUpperCase();
      runtime.showToast(runtime.t("invalidColorMessage"));
      return;
    }
    colorInput.value = normalized;
    codeInput.value = normalized;
    colorInput.dispatchEvent(new Event("input", { bubbles: true }));
  };

  codeInput.addEventListener("change", applyTypedColor);
  codeInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      applyTypedColor();
    }
  });

  return codeInput;
}

function enhanceColorInputs(selector, onChange) {
  inputs(selector).forEach((input) => syncColorCodeInput(input, onChange));
}

function initGradient() {
  const preview = document.querySelector("#gradient-preview");
  const code = document.querySelector("#gradient-code");
  const form = document.querySelector(".tool-form-grid");
  let colors = colorsFrom(".gradient-color").slice(0, 5);
  if (colors.length < 2) colors = ["#4F46E5", "#10B981"];

  const oldColorInputs = inputs(".gradient-color");
  oldColorInputs.forEach((input) => input.closest("label")?.remove());

  const colorList = document.createElement("div");
  colorList.id = "gradient-colors";
  colorList.className = "tool-color-list";

  const colorActions = document.createElement("div");
  colorActions.className = "tool-actions inline-tool-actions";
  colorActions.innerHTML = `
    <button id="add-gradient-color" class="tool-secondary" type="button" data-translate="addGradientColorBtn">${runtime.t("addGradientColorBtn")}</button>
    <button id="remove-gradient-color" class="tool-secondary" type="button" data-translate="removeGradientColorBtn">${runtime.t("removeGradientColorBtn")}</button>
  `;
  form?.appendChild(colorActions);
  form?.appendChild(colorList);

  const renderColorControls = () => {
    colorList.innerHTML = colors.map((color, index) => `
      <label class="tool-field gradient-color-field">
        <span>${index + 1}</span>
        <input class="gradient-color" type="color" value="${color}">
      </label>
    `).join("");
    inputs(".gradient-color").forEach((input, index) => {
      input.addEventListener("input", () => {
        colors[index] = input.value.toUpperCase();
        update();
      });
      syncColorCodeInput(input, () => {
        colors[index] = input.value.toUpperCase();
        update();
      });
    });
    const addButton = document.querySelector("#add-gradient-color");
    const removeButton = document.querySelector("#remove-gradient-color");
    if (addButton) addButton.disabled = colors.length >= 5;
    if (removeButton) removeButton.disabled = colors.length <= 2;
  };

  const update = () => {
    const type = document.querySelector("#gradient-type").value;
    const direction = document.querySelector("#gradient-direction").value;
    const value = type === "radial" ? `radial-gradient(circle, ${colors.join(", ")})` : `linear-gradient(${direction}, ${colors.join(", ")})`;
    preview.style.background = value;
    code.textContent = `background: ${value};`;
  };
  document.querySelectorAll("#gradient-type, #gradient-direction").forEach((item) => item.addEventListener("input", update));
  document.querySelector("#add-gradient-color")?.addEventListener("click", () => {
    if (colors.length >= 5) return;
    colors.push("#FFFFFF");
    renderColorControls();
    update();
  });
  document.querySelector("#remove-gradient-color")?.addEventListener("click", () => {
    if (colors.length <= 2) return;
    colors.pop();
    renderColorControls();
    update();
  });
  document.querySelector("#copy-gradient")?.addEventListener("click", () => runtime.copyText(code.textContent));
  renderColorControls();
  update();
}

async function initComparator() {
  const data = await Promise.all([fetch("paletas.json").then((r) => r.json()), fetch("data/paletas_sentimentos_vibepalette_180.json").then((r) => r.json())]);
  const catalog = new Map();
  const addPalette = (name, value, source = "catalog") => {
    const cleanName = String(value?.name || name || "").trim();
    const rawColors = Array.isArray(value) ? value : value?.colors;
    const colors = Array.isArray(rawColors)
      ? rawColors.map((color) => String(color).toUpperCase()).filter((color) => /^#[0-9A-F]{6}$/.test(color))
      : [];
    if (!cleanName || !colors.length) return;
    catalog.set(runtime.normalizeText(cleanName), { name: cleanName, displayName: runtime.tPaletteName(cleanName), colors, source });
  };
  data.forEach((collection) => {
    if (Array.isArray(collection)) collection.forEach((value) => addPalette(value?.name, value));
    else Object.entries(collection || {}).forEach(([name, value]) => addPalette(name, value));
  });
  Object.entries(runtime.loadCustomPalettes()).forEach(([name, colors]) => addPalette(name, colors, "custom"));

  const catalogList = () => [...catalog.values()].map((palette) => ({
    ...palette,
    displayName: runtime.tPaletteName(palette.name)
  })).sort((a, b) => a.displayName.localeCompare(b.displayName));
  const selects = inputs(".palette-select");
  const pickerState = selects.map((select, index) => ({ select, index, filter: "all", query: "" }));

  const matchesFilter = (palette, filter) => {
    if (filter === "custom") return palette.source === "custom";
    if (filter === "favorites") return runtime.loadFavoriteNames().has(runtime.normalizeText(palette.name));
    return true;
  };

  const filteredPalettes = (state) => catalogList().filter((palette) => {
    const query = runtime.normalizeText(state.query);
    const matchesSearch = !query || runtime.normalizeText(`${palette.name} ${palette.displayName}`).includes(query);
    return matchesSearch && matchesFilter(palette, state.filter);
  });

  const populateSelect = (state, preferredName = state.select.value) => {
    const palettes = filteredPalettes(state);
    state.select.innerHTML = palettes.length
      ? palettes.map((palette) => `<option value="${escapeHtml(palette.name)}">${escapeHtml(palette.displayName)}</option>`).join("")
      : `<option value="">${escapeHtml(runtime.t("noPaletteLibraryResults"))}</option>`;
    state.select.disabled = palettes.length === 0;
    if (preferredName && [...state.select.options].some((option) => option.value === preferredName)) {
      state.select.value = preferredName;
    }
    if (!state.select.value && state.select.options.length) state.select.selectedIndex = 0;
  };

  const render = () => pickerState.forEach((state) => {
    const palette = catalog.get(runtime.normalizeText(state.select.value));
    renderStrip(document.querySelector(`#compare-palette-${state.index + 1}`), palette?.colors || []);
  });

  pickerState.forEach((state) => {
    const label = state.select.closest(".tool-field");
    const controls = document.createElement("div");
    controls.className = "palette-picker-controls";
    controls.innerHTML = `
      <input class="palette-search-input" type="search" data-placeholder="searchPalettePlaceholder" data-translate="searchPaletteLabel" data-translate-aria="true" placeholder="${runtime.t("searchPalettePlaceholder")}" aria-label="${runtime.t("searchPaletteLabel")}">
      <div class="palette-filter-row" role="group" data-translate="searchPaletteLabel" data-translate-aria="true" aria-label="${runtime.t("searchPaletteLabel")}">
        <button class="palette-filter-btn active" type="button" data-filter="all" data-translate="allPalettesFilter">${runtime.t("allPalettesFilter")}</button>
        <button class="palette-filter-btn" type="button" data-filter="favorites" data-translate="favoritesFilter">${runtime.t("favoritesFilter")}</button>
        <button class="palette-filter-btn" type="button" data-filter="custom" data-translate="customFilter">${runtime.t("customFilter")}</button>
      </div>
    `;
    label?.insertBefore(controls, state.select);

    controls.querySelector(".palette-search-input")?.addEventListener("input", (event) => {
      state.query = event.target.value;
      populateSelect(state);
      render();
    });
    controls.querySelectorAll("[data-filter]").forEach((button) => {
      button.addEventListener("click", () => {
        state.filter = button.dataset.filter;
        controls.querySelectorAll("[data-filter]").forEach((item) => item.classList.toggle("active", item === button));
        populateSelect(state);
        render();
      });
    });
    state.select.addEventListener("change", render);
    populateSelect(state);
  });
  if (selects[1]) selects[1].selectedIndex = Math.min(1, selects[1].options.length - 1);
  window.addEventListener("vibe-language-change", () => {
    pickerState.forEach((state) => populateSelect(state, state.select.value));
    render();
  });

  document.querySelectorAll("[data-compare-mode]").forEach((button) => button.addEventListener("click", () => {
    document.querySelectorAll("[data-compare-mode]").forEach((item) => item.classList.toggle("active", item === button));
    document.querySelector("#palette-compare-panel").hidden = button.dataset.compareMode !== "palettes";
    document.querySelector("#color-compare-panel").hidden = button.dataset.compareMode !== "colors";
  }));
  const updateColors = () => {
    const [a, b] = colorsFrom(".compare-color");
    document.querySelector("#color-a-preview").style.background = a;
    document.querySelector("#color-b-preview").style.background = b;
    document.querySelector("#contrast-value").textContent = `${contrast(a, b)}:1`;
    const avg = hexToRgb(a).map((v, i) => Math.round((v + hexToRgb(b)[i]) / 2));
    document.querySelector("#temperature-value").textContent = avg[0] > avg[2] ? runtime.t("warmLabel") : runtime.t("coolLabel");
  };
  inputs(".compare-color").forEach((input) => {
    input.addEventListener("input", updateColors);
    syncColorCodeInput(input, updateColors);
  });
  bindSave("#save-color-pair", "#color-pair-name", () => colorsFrom(".compare-color"));
  render(); updateColors();
}

function initCustom() {
  const update = () => renderStrip(document.querySelector("#custom-preview"), colorsFrom(".manual-color"));
  inputs(".manual-color").forEach((input) => {
    input.addEventListener("input", update);
    syncColorCodeInput(input, update);
  });
  bindSave("#save-custom-palette", "#custom-palette-name", () => colorsFrom(".manual-color"));
  update();
}

function rgbToHex([r, g, b]) {
  return `#${[r, g, b].map((value) => Math.max(0, Math.min(255, Math.round(value))).toString(16).padStart(2, "0")).join("")}`.toUpperCase();
}

function srgbToLinear(value) {
  const channel = value / 255;
  return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
}

function rgbToLab([r, g, b]) {
  const red = srgbToLinear(r);
  const green = srgbToLinear(g);
  const blue = srgbToLinear(b);
  const xyz = [
    (red * 0.4124564 + green * 0.3575761 + blue * 0.1804375) / 0.95047,
    (red * 0.2126729 + green * 0.7151522 + blue * 0.0721750) / 1.00000,
    (red * 0.0193339 + green * 0.1191920 + blue * 0.9503041) / 1.08883
  ].map((value) => value > 0.008856 ? Math.cbrt(value) : (7.787 * value) + (16 / 116));
  return [
    (116 * xyz[1]) - 16,
    500 * (xyz[0] - xyz[1]),
    200 * (xyz[1] - xyz[2])
  ];
}

function labDistance(a, b) {
  return Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
}

function rgbChroma([r, g, b]) {
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  return max === 0 ? 0 : (max - min) / max;
}

function weightedAverageRgb(items) {
  const total = items.reduce((sum, item) => sum + item.weight, 0) || 1;
  return [0, 1, 2].map((channel) => items.reduce((sum, item) => sum + item.rgb[channel] * item.weight, 0) / total);
}

function colorDistance(a, b) {
  return labDistance(rgbToLab(a), rgbToLab(b));
}

function extractDominantColors(image, count = 6) {
  const maxSize = 260;
  const scale = Math.min(1, maxSize / Math.max(image.naturalWidth, image.naturalHeight));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
  canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
  const context = canvas.getContext("2d", { willReadFrequently: true });
  context.drawImage(image, 0, 0, canvas.width, canvas.height);
  const data = context.getImageData(0, 0, canvas.width, canvas.height).data;
  const buckets = new Map();
  const pixelStep = Math.max(1, Math.floor((canvas.width * canvas.height) / 18000));

  for (let index = 0; index < data.length; index += 4 * pixelStep) {
    const alpha = data[index + 3];
    if (alpha < 160) continue;
    const rgb = [data[index], data[index + 1], data[index + 2]];
    const chroma = rgbChroma(rgb);
    const lightness = (Math.max(...rgb) + Math.min(...rgb)) / 510;
    const accentBoost = 1 + chroma * 1.4;
    const midtoneBoost = 0.72 + (1 - Math.abs(lightness - 0.52)) * 0.34;
    const weight = (alpha / 255) * accentBoost * midtoneBoost;
    const bucket = rgb.map((value) => Math.round(value / 14) * 14);
    const key = bucket.join(",");
    const current = buckets.get(key) || { rgb: [0, 0, 0], count: 0, weight: 0 };
    current.rgb[0] += rgb[0] * weight;
    current.rgb[1] += rgb[1] * weight;
    current.rgb[2] += rgb[2] * weight;
    current.count += 1;
    current.weight += weight;
    buckets.set(key, current);
  }

  const candidates = [...buckets.values()]
    .filter((bucket) => bucket.count >= 2)
    .map((bucket) => {
      const rgb = bucket.rgb.map((value) => value / bucket.weight);
      const lab = rgbToLab(rgb);
      const chroma = Math.hypot(lab[1], lab[2]);
      return {
        rgb,
        lab,
        count: bucket.count,
        weight: bucket.weight,
        score: bucket.weight * (1 + Math.min(chroma, 90) / 90 * 0.75)
      };
    })
    .sort((a, b) => b.score - a.score);

  if (!candidates.length) return [];

  const seedCount = Math.min(candidates.length, Math.max(count * 4, 14));
  const seeds = [];
  candidates.forEach((candidate) => {
    if (seeds.length >= seedCount) return;
    const minDistance = Math.max(10, 24 - seeds.length * 0.55);
    if (seeds.every((seed) => labDistance(seed.lab, candidate.lab) >= minDistance)) {
      seeds.push({ ...candidate });
    }
  });
  candidates.forEach((candidate) => {
    if (seeds.length < seedCount && !seeds.includes(candidate)) seeds.push({ ...candidate });
  });

  let clusters = seeds.map((seed) => ({ lab: seed.lab, rgb: seed.rgb, items: [] }));
  for (let iteration = 0; iteration < 8; iteration += 1) {
    clusters.forEach((cluster) => { cluster.items = []; });
    candidates.slice(0, 700).forEach((candidate) => {
      const nearest = clusters.reduce((best, cluster, index) => {
        const distance = labDistance(candidate.lab, cluster.lab);
        return distance < best.distance ? { index, distance } : best;
      }, { index: 0, distance: Infinity });
      clusters[nearest.index].items.push(candidate);
    });
    clusters = clusters.map((cluster) => {
      if (!cluster.items.length) return cluster;
      const rgb = weightedAverageRgb(cluster.items);
      return { ...cluster, rgb, lab: rgbToLab(rgb) };
    });
  }

  const refined = clusters
    .filter((cluster) => cluster.items.length)
    .map((cluster) => {
      const weight = cluster.items.reduce((sum, item) => sum + item.weight, 0);
      const population = cluster.items.reduce((sum, item) => sum + item.count, 0);
      const chroma = Math.hypot(cluster.lab[1], cluster.lab[2]);
      return {
        rgb: cluster.rgb,
        lab: cluster.lab,
        population,
        weight,
        score: (weight ** 0.86) * (1 + Math.min(chroma, 95) / 95 * 0.85)
      };
    })
    .sort((a, b) => b.score - a.score);

  const selected = [];
  const addDiverseColors = (minDistance) => {
    refined.forEach((candidate) => {
      if (selected.length >= count) return;
      if (selected.some((color) => labDistance(color.lab, candidate.lab) < minDistance)) return;
      selected.push(candidate);
    });
  };

  [18, 15, 12, 9].forEach((distance) => {
    if (selected.length < count) addDiverseColors(distance);
  });

  if (selected.length < count) {
    refined.forEach((candidate) => {
      if (selected.length >= count) return;
      if (!selected.includes(candidate)) selected.push(candidate);
    });
  }

  return selected
    .slice(0, count)
    .sort((a, b) => a.lab[0] - b.lab[0])
    .map((item) => rgbToHex(item.rgb));
}

if (typeof window !== "undefined") {
  window.extractDominantColors = extractDominantColors;
}

function initImageExtractor() {
  const fileInput = document.querySelector("#image-file");
  const countInput = document.querySelector("#image-color-count");
  const dropZone = document.querySelector(".image-upload-box");
  const preview = document.querySelector("#image-preview");
  const placeholder = document.querySelector("#image-preview-placeholder");
  const palette = document.querySelector("#image-palette");
  const code = document.querySelector("#image-palette-code");
  const uploadName = document.querySelector("#image-file-name");
  let colors = [];
  let currentImage = null;
  let currentObjectUrl = null;

  const render = () => {
    renderStrip(palette, colors);
    code.textContent = colors.length ? colors.join(" ") : runtime.t("imageExtractorEmptyState");
    document.querySelector("#copy-image-palette").disabled = colors.length === 0;
    document.querySelector("#save-image-palette").disabled = colors.length === 0;
  };

  const processImage = () => {
    if (!currentImage) return;
    colors = extractDominantColors(currentImage, Number(countInput.value || 6));
    render();
  };

  const loadFile = (file) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      runtime.showToast(runtime.t("imageExtractorInvalidFile"));
      return;
    }
    uploadName.textContent = file.name;
    if (currentObjectUrl) URL.revokeObjectURL(currentObjectUrl);
    const url = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      currentObjectUrl = url;
      currentImage = image;
      preview.src = url;
      preview.hidden = false;
      placeholder.hidden = true;
      processImage();
    };
    image.onerror = () => {
      runtime.showToast(runtime.t("imageExtractorInvalidFile"));
      URL.revokeObjectURL(url);
    };
    image.src = url;
  };

  fileInput?.addEventListener("change", () => {
    loadFile(fileInput.files?.[0]);
  });

  ["dragenter", "dragover"].forEach((eventName) => {
    dropZone?.addEventListener(eventName, (event) => {
      event.preventDefault();
      event.stopPropagation();
      dropZone.classList.add("is-drag-over");
      if (event.dataTransfer) event.dataTransfer.dropEffect = "copy";
    });
  });

  ["dragleave", "dragend"].forEach((eventName) => {
    dropZone?.addEventListener(eventName, (event) => {
      event.preventDefault();
      event.stopPropagation();
      dropZone.classList.remove("is-drag-over");
    });
  });

  dropZone?.addEventListener("drop", (event) => {
    event.preventDefault();
    event.stopPropagation();
    dropZone.classList.remove("is-drag-over");
    const droppedFiles = Array.from(event.dataTransfer?.files || []);
    loadFile(droppedFiles.find((file) => file.type.startsWith("image/")));
  });

  countInput?.addEventListener("input", processImage);
  document.querySelector("#copy-image-palette")?.addEventListener("click", () => runtime.copyText(colors.join(", ")));
  bindSave("#save-image-palette", "#image-palette-name", () => colors);
  render();
}

function initChart() {
  let colors = [];
  const generate = () => {
    const count = Number(document.querySelector("#chart-count").value);
    const hue = randomHue();
    const type = document.querySelector("#chart-kind").value;
    colors = Array.from({ length: count }, (_, index) => type === "lines" ? hsl((hue + index * 137.5) % 360, 70, 48 + (index % 2) * 12) : hsl((hue + index * 55) % 360, 62, 55));
    renderStrip(document.querySelector("#chart-preview"), colors);
  };
  document.querySelector("#generate-chart")?.addEventListener("click", generate);
  bindSave("#save-chart", "#chart-name", () => colors);
  generate();
}

function initUi() {
  let colors = [];
  const generate = () => {
    const roleIds = ["background", "surface", "text", "primary", "secondary", "link"];
    const roles = ["uiRoleBackground", "uiRoleSurface", "uiRoleText", "uiRolePrimary", "uiRoleSecondary", "uiRoleLink"].map((key) => runtime.t(key));
    const dark = document.querySelector("#ui-mode").value === "dark";
    const base = document.querySelector("#ui-base").value;
    const hue = randomHue();
    colors = dark ? ["#101426", "#171D35", "#F2F4FF", base, hsl((hue + 60) % 360, 72, 58), hsl((hue + 180) % 360, 78, 66)] : ["#F8FAFC", "#FFFFFF", "#172033", base, hsl((hue + 60) % 360, 65, 45), hsl((hue + 180) % 360, 70, 42)];
    renderStrip(document.querySelector("#ui-preview"), colors, roles);
    document.querySelector("#ui-css").textContent = `:root {\n${roleIds.map((role, index) => `  --color-${role}: ${colors[index]};`).join("\n")}\n}`;
  };
  document.querySelectorAll("#ui-mode, #ui-base").forEach((input) => input.addEventListener("input", generate));
  syncColorCodeInput(document.querySelector("#ui-base"), generate);
  document.querySelector("#copy-ui-css")?.addEventListener("click", () => runtime.copyText(document.querySelector("#ui-css").textContent));
  bindSave("#save-ui", "#ui-name", () => colors);
  window.addEventListener("vibe-language-change", generate);
  generate();
}

function initSocial() {
  let colors = [];
  const generate = () => {
    const style = document.querySelector("#social-style").value;
    const hue = randomHue();
    colors = style === "professional"
      ? [hsl(hue, 65, 38), hsl((hue + 35) % 360, 62, 52), hsl((hue + 180) % 360, 55, 48), "#F8FAFC", "#172033"]
      : [hsl(hue, 92, 57), hsl((hue + 80) % 360, 88, 55), hsl((hue + 170) % 360, 94, 58), hsl((hue + 245) % 360, 85, 62), "#FFD166"];
    renderStrip(document.querySelector("#social-preview"), colors);
  };
  document.querySelector("#generate-social")?.addEventListener("click", generate);
  document.querySelector("#export-social-png")?.addEventListener("click", () => runtime.exportPng(document.querySelector("#social-name").value || runtime.t("defaultSocialPaletteName"), colors));
  bindSave("#save-social", "#social-name", () => colors);
  generate();
}

window.addEventListener("vibe-runtime-ready", () => {
  ({ gradient: initGradient, comparator: initComparator, custom: initCustom, imageExtractor: initImageExtractor, chart: initChart, ui: initUi, social: initSocial })[tool]?.();
});
