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
const bindSave = (buttonId, nameId, getColors) => document.querySelector(buttonId)?.addEventListener("click", () => runtime.savePalette(document.querySelector(nameId)?.value || "Minha Paleta", getColors()));

function initGradient() {
  const preview = document.querySelector("#gradient-preview");
  const code = document.querySelector("#gradient-code");
  const update = () => {
    const colors = colorsFrom(".gradient-color");
    const type = document.querySelector("#gradient-type").value;
    const direction = document.querySelector("#gradient-direction").value;
    const value = type === "radial" ? `radial-gradient(circle, ${colors.join(", ")})` : `linear-gradient(${direction}, ${colors.join(", ")})`;
    preview.style.background = value;
    code.textContent = `background: ${value};`;
  };
  document.querySelectorAll(".gradient-color, #gradient-type, #gradient-direction").forEach((item) => item.addEventListener("input", update));
  document.querySelector("#copy-gradient")?.addEventListener("click", () => runtime.copyText(code.textContent));
  update();
}

async function initComparator() {
  const data = await Promise.all([fetch("paletas.json").then((r) => r.json()), fetch("data/paletas_sentimentos_vibepalette_180.json").then((r) => r.json())]);
  const catalog = {};
  data.forEach((collection) => Object.entries(collection).forEach(([name, value]) => {
    const colors = Array.isArray(value) ? value : value.colors;
    if (Array.isArray(colors)) catalog[name] = colors;
  }));
  Object.assign(catalog, runtime.loadCustomPalettes());
  const options = Object.keys(catalog).sort().map((name) => `<option value="${name}">${name}</option>`).join("");
  const selects = inputs(".palette-select");
  selects.forEach((select) => select.innerHTML = options);
  if (selects[1]) selects[1].selectedIndex = Math.min(1, selects[1].options.length - 1);
  const render = () => selects.forEach((select, index) => renderStrip(document.querySelector(`#compare-palette-${index + 1}`), catalog[select.value] || []));
  selects.forEach((select) => select.addEventListener("change", render));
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
  inputs(".compare-color").forEach((input) => input.addEventListener("input", updateColors));
  bindSave("#save-color-pair", "#color-pair-name", () => colorsFrom(".compare-color"));
  render(); updateColors();
}

function initCustom() {
  const update = () => renderStrip(document.querySelector("#custom-preview"), colorsFrom(".manual-color"));
  inputs(".manual-color").forEach((input) => input.addEventListener("input", update));
  bindSave("#save-custom-palette", "#custom-palette-name", () => colorsFrom(".manual-color"));
  update();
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
  const roles = ["Background", "Surface", "Text", "Primary", "Secondary", "Link"];
  const generate = () => {
    const dark = document.querySelector("#ui-mode").value === "dark";
    const base = document.querySelector("#ui-base").value;
    const hue = randomHue();
    colors = dark ? ["#101426", "#171D35", "#F2F4FF", base, hsl((hue + 60) % 360, 72, 58), hsl((hue + 180) % 360, 78, 66)] : ["#F8FAFC", "#FFFFFF", "#172033", base, hsl((hue + 60) % 360, 65, 45), hsl((hue + 180) % 360, 70, 42)];
    renderStrip(document.querySelector("#ui-preview"), colors, roles);
    document.querySelector("#ui-css").textContent = `:root {\n${roles.map((role, index) => `  --color-${role.toLowerCase()}: ${colors[index]};`).join("\n")}\n}`;
  };
  document.querySelectorAll("#ui-mode, #ui-base").forEach((input) => input.addEventListener("input", generate));
  document.querySelector("#copy-ui-css")?.addEventListener("click", () => runtime.copyText(document.querySelector("#ui-css").textContent));
  bindSave("#save-ui", "#ui-name", () => colors);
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
  document.querySelector("#export-social-png")?.addEventListener("click", () => runtime.exportPng(document.querySelector("#social-name").value || "Social Palette", colors));
  bindSave("#save-social", "#social-name", () => colors);
  generate();
}

window.addEventListener("vibe-runtime-ready", () => {
  ({ gradient: initGradient, comparator: initComparator, custom: initCustom, chart: initChart, ui: initUi, social: initSocial })[tool]?.();
});
