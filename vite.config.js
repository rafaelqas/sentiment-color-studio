import { defineConfig } from "vite";
import { cp, copyFile, mkdir, readFile, writeFile } from "node:fs/promises";

const SITE_URL = "https://sentiment-color-studio.pages.dev";
const LOCALES = [
  { code: "pt", htmlLang: "pt-BR", hreflang: "pt-BR", ogLocale: "pt_BR" },
  { code: "en", htmlLang: "en", hreflang: "en", ogLocale: "en_US" },
  { code: "jp", htmlLang: "ja", hreflang: "ja", ogLocale: "ja_JP" },
  { code: "es", htmlLang: "es", hreflang: "es", ogLocale: "es_ES" },
  { code: "fr", htmlLang: "fr", hreflang: "fr", ogLocale: "fr_FR" },
  { code: "de", htmlLang: "de", hreflang: "de", ogLocale: "de_DE" },
  { code: "it", htmlLang: "it", hreflang: "it", ogLocale: "it_IT" },
  { code: "ko", htmlLang: "ko", hreflang: "ko", ogLocale: "ko_KR" },
  { code: "ru", htmlLang: "ru", hreflang: "ru", ogLocale: "ru_RU" },
  { code: "nl", htmlLang: "nl", hreflang: "nl", ogLocale: "nl_NL" }
];

const PAGES = [
  { file: "index.html", titleKey: "metaHomeTitle", descriptionKey: "metaHomeDescription" },
  { file: "color-wheel.html", titleKey: "colorWheelTitle", descriptionKey: "colorWheelDescription" },
  { file: "color-converter.html", titleKey: "converterTitle", descriptionKey: "converterSubtitle" },
  { file: "contrast-checker.html", titleKey: "contrastCheckerTitle", descriptionKey: "contrastCheckerDescription" },
  { file: "daltonism-simulator.html", titleKey: "daltonismTitle", descriptionKey: "daltonismSubtitle" },
  { file: "map-palette-generator.html", titleKey: "mapPaletteTitle", descriptionKey: "mapPaletteDescription" },
  { file: "gradient-generator.html", titleKey: "gradientTitle", descriptionKey: "gradientDescription" },
  { file: "palette-comparator.html", titleKey: "comparatorTitle", descriptionKey: "comparatorDescription" },
  { file: "image-color-extractor.html", titleKey: "imageExtractorTitle", descriptionKey: "imageExtractorDescription" },
  { file: "custom-palette.html", titleKey: "customCreatorTitle", descriptionKey: "customCreatorDescription" },
  { file: "chart-palette-generator.html", titleKey: "chartTitle", descriptionKey: "chartDescription" },
  { file: "ui-palette-generator.html", titleKey: "uiTitle", descriptionKey: "uiDescription" },
  { file: "social-palette-generator.html", titleKey: "socialTitle", descriptionKey: "socialDescription" }
];

const PAGE_BY_FILE = new Map(PAGES.map((page) => [page.file, page]));
const SEO_COPY = {
  pt: { toolSuffix: "Ferramenta grátis", descriptionTail: "Ferramenta online gratuita.", homeDescription: "Ferramentas grátis de cor para artistas e designers: crie paletas, extraia cores de imagens, verifique contraste, converta formatos e gere gradientes.", toolsHeading: "Ferramentas", detailsHeading: "Detalhes", browserNote: "As ferramentas são gratuitas, funcionam no navegador e salvam paletas localmente quando necessário." },
  en: { toolSuffix: "Free tool", descriptionTail: "Free online tool.", homeDescription: "Free color tools for artists and designers: create palettes, extract image colors, check contrast, convert formats, and generate gradients.", toolsHeading: "Tools", detailsHeading: "Details", browserNote: "The tools are free, run in the browser, and save palettes locally only when needed." },
  jp: { toolSuffix: "無料ツール", descriptionTail: "無料オンラインツール。", homeDescription: "アーティストとデザイナー向けの無料カラーツール。パレット作成、画像からの色抽出、コントラスト確認、色変換、グラデーション生成に対応。", toolsHeading: "ツール", detailsHeading: "詳細", browserNote: "ツールは無料でブラウザ上で動作し、必要な場合のみパレットをローカルに保存します。" },
  es: { toolSuffix: "Herramienta gratuita", descriptionTail: "Herramienta online gratuita.", homeDescription: "Herramientas de color gratuitas para artistas y diseñadores: crea paletas, extrae colores de imágenes, revisa contraste, convierte formatos y genera degradados.", toolsHeading: "Herramientas", detailsHeading: "Detalles", browserNote: "Las herramientas son gratuitas, funcionan en el navegador y guardan las paletas localmente solo cuando es necesario." },
  fr: { toolSuffix: "Outil gratuit", descriptionTail: "Outil en ligne gratuit.", homeDescription: "Outils de couleur gratuits pour artistes et designers : créez des palettes, extrayez les couleurs d’images, vérifiez le contraste et créez des dégradés.", toolsHeading: "Outils", detailsHeading: "Détails", browserNote: "Les outils sont gratuits, fonctionnent dans le navigateur et n’enregistrent les palettes localement que si nécessaire." },
  de: { toolSuffix: "Kostenloses Tool", descriptionTail: "Kostenloses Online-Tool.", homeDescription: "Kostenlose Farbtools für Künstler und Designer: Paletten erstellen, Bildfarben extrahieren, Kontrast prüfen, Formate umwandeln und Verläufe erzeugen.", toolsHeading: "Werkzeuge", detailsHeading: "Details", browserNote: "Die Tools sind kostenlos, laufen im Browser und speichern Paletten nur bei Bedarf lokal." },
  it: { toolSuffix: "Strumento gratuito", descriptionTail: "Strumento online gratuito.", homeDescription: "Strumenti di colore gratuiti per artisti e designer: crea palette, estrai colori dalle immagini, verifica il contrasto e genera sfumature.", toolsHeading: "Strumenti", detailsHeading: "Dettagli", browserNote: "Gli strumenti sono gratuiti, funzionano nel browser e salvano le palette localmente solo quando necessario." },
  ko: { toolSuffix: "무료 도구", descriptionTail: "무료 온라인 도구입니다.", homeDescription: "아티스트와 디자이너를 위한 무료 색상 도구입니다. 팔레트 제작, 이미지 색상 추출, 대비 확인, 색상 변환, 그라데이션 생성을 지원합니다.", toolsHeading: "도구", detailsHeading: "세부 정보", browserNote: "도구는 무료로 브라우저에서 실행되며 필요한 경우에만 팔레트를 로컬에 저장합니다." },
  ru: { toolSuffix: "Бесплатный инструмент", descriptionTail: "Бесплатный онлайн-инструмент.", homeDescription: "Бесплатные инструменты цвета для художников и дизайнеров: создавайте палитры, извлекайте цвета из изображений, проверяйте контраст и создавайте градиенты.", toolsHeading: "Инструменты", detailsHeading: "Сведения", browserNote: "Инструменты бесплатны, работают в браузере и сохраняют палитры локально только при необходимости." },
  nl: { toolSuffix: "Gratis tool", descriptionTail: "Gratis online tool.", homeDescription: "Gratis kleurhulpmiddelen voor kunstenaars en ontwerpers: maak paletten, extraheer kleuren uit afbeeldingen, controleer contrast, converteer formaten en maak verlopen.", toolsHeading: "Tools", detailsHeading: "Details", browserNote: "De tools zijn gratis, werken in de browser en slaan paletten alleen lokaal op wanneer dat nodig is." }
};

const SEO_KEYWORDS = {
  pt: "paleta de cores, ferramenta de cores, artistas, designers, design",
  en: "color palette, color tool, artists, designers, design",
  jp: "カラーパレット, カラーツール, アーティスト, デザイナー, デザイン",
  es: "paleta de colores, herramienta de color, artistas, diseñadores, diseño",
  fr: "palette de couleurs, outil de couleur, artistes, designers, design",
  de: "Farbpalette, Farbwerkzeug, Künstler, Designer, Design",
  it: "palette colori, strumento colore, artisti, designer, design",
  ko: "색상 팔레트, 색상 도구, 아티스트, 디자이너, 디자인",
  ru: "цветовая палитра, инструмент для работы с цветом, художники, дизайнеры, дизайн",
  nl: "kleurenpalet, kleurentool, kunstenaars, ontwerpers, design"
};

const RUNTIME_FILES = [
  "paletas.json",
  "translations.json",
  "translations-extra.json",
  "site-shell.js",
  "tools-catalog.js",
  "tool-runtime.js",
  "new-tools.js",
  "logo.svg"
];

const htmlEscape = (value) => String(value)
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;")
  .replaceAll("'", "&#39;");

const xmlEscape = htmlEscape;

function publicRoute(file) {
  return file === "index.html" ? "" : file.replace(/\.html$/i, "");
}

function localizedUrl(locale, file) {
  const route = publicRoute(file);
  if (locale.code === "pt") return route ? `${SITE_URL}/${route}` : `${SITE_URL}/`;
  return route ? `${SITE_URL}/${locale.code}/${route}` : `${SITE_URL}/${locale.code}/`;
}

function localizeDescription(description, locale, file) {
  if (file === "index.html") return description;
  const expanded = `${description} ${SEO_COPY[locale.code].descriptionTail}`.trim();
  return expanded.length <= 160 ? expanded : description;
}

function buildSeoTitle(shortTitle, locale) {
  const suffix = SEO_COPY[locale.code].toolSuffix;
  const candidates = [
    `${shortTitle} | ${suffix} | Sentiment Color Studio`,
    `${shortTitle} | Sentiment Color Studio`,
    `${shortTitle} | ${suffix}`,
    shortTitle
  ];
  return candidates.find((title) => [...title].length <= 60) || shortTitle;
}

function buildPageContext(catalogs, locale, page, staticMetadata = {}) {
  const catalog = catalogs[locale.code] || catalogs.pt;
  const shortTitle = catalog?.[page.titleKey] || page.titleKey;
  const baseDescription = String(catalog?.[page.descriptionKey] || page.descriptionKey).replace(/<[^>]+>/g, "");
  const sourceMetadata = locale.code === "pt" ? staticMetadata[page.file] : null;
  if (sourceMetadata?.title && sourceMetadata?.description) {
    return {
      ...page,
      shortTitle,
      title: sourceMetadata.title,
      description: page.file === "index.html" ? SEO_COPY[locale.code].homeDescription : sourceMetadata.description,
      url: localizedUrl(locale, page.file)
    };
  }

  return {
    ...page,
    shortTitle,
    title: page.file === "index.html" ? shortTitle : buildSeoTitle(shortTitle, locale),
    description: page.file === "index.html" ? SEO_COPY[locale.code].homeDescription : localizeDescription(baseDescription, locale, page.file),
    url: localizedUrl(locale, page.file)
  };
}

function readStaticMetadata(html) {
  return {
    title: html.match(/<title>([\s\S]*?)<\/title>/i)?.[1].trim() || "",
    description: html.match(/<meta\s+name="description"\s+content="([\s\S]*?)"\s*\/?>/i)?.[1] || ""
  };
}

function replaceMetaContent(html, attribute, value, content) {
  const expression = new RegExp(`(<meta\\s+${attribute}="${value}"\\s+content=")[^"]*("[^>]*>)`, "i");
  return html.replace(expression, `$1${htmlEscape(content)}$2`);
}

function replaceCanonical(html, url) {
  return html.replace(/<link\s+rel="canonical"\s+href="[^"]+"\s*\/?>/i, `<link rel="canonical" href="${url}" />`);
}

function getAttribute(tag, name) {
  const match = tag.match(new RegExp(`\\b${name}\\s*=\\s*(["'])(.*?)\\1`, "i"));
  return match?.[2] ?? null;
}

function setAttribute(tag, name, value) {
  const escaped = htmlEscape(value);
  const pattern = new RegExp(`(\\b${name}\\s*=\\s*)(["'])(.*?)\\2`, "i");
  if (pattern.test(tag)) return tag.replace(pattern, (_, prefix) => `${prefix}"${escaped}"`);
  return tag.replace(/(\s*\/?>)$/, (_, ending) => ` ${name}="${escaped}"${ending}`);
}

function tagEnd(html, start) {
  let quote = null;
  for (let i = start + 1; i < html.length; i += 1) {
    if (html[i] === quote) quote = null;
    else if (!quote && (html[i] === '"' || html[i] === "'")) quote = html[i];
    else if (!quote && html[i] === ">") return i + 1;
  }
  return html.length;
}

function prerenderTranslations(html, locale, catalogs) {
  const catalog = catalogs[locale.code] || {};
  const portuguese = catalogs.pt || {};
  const lookup = (key) => catalog[key] ?? portuguese[key];
  const voidTags = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"]);
  const edits = [];
  const stack = [];
  let cursor = 0;

  while (cursor < html.length) {
    const start = html.indexOf("<", cursor);
    if (start < 0) break;
    if (html.startsWith("<!--", start)) {
      const end = html.indexOf("-->", start + 4);
      cursor = end < 0 ? html.length : end + 3;
      continue;
    }
    const end = tagEnd(html, start);
    const tag = html.slice(start, end);
    const closing = tag.match(/^<\s*\/\s*([a-z][\w:-]*)/i);
    if (closing) {
      const name = closing[1].toLowerCase();
      const index = stack.findLastIndex((node) => node.name === name);
      if (index >= 0) {
        const node = stack[index];
        stack.length = index;
        if (node.translation != null && !node.ariaOnly) {
          edits.push({ start: node.end, end: start, value: node.html ? String(node.translation) : htmlEscape(node.translation), content: true });
        }
      }
      cursor = end;
      continue;
    }

    const opening = tag.match(/^<\s*([a-z][\w:-]*)\b/i);
    if (!opening) {
      cursor = end;
      continue;
    }
    const name = opening[1].toLowerCase();
    if (name === "script" || name === "style") {
      const close = html.toLowerCase().indexOf(`</${name}`, end);
      cursor = close < 0 ? html.length : close;
      continue;
    }

    const key = getAttribute(tag, "data-translate");
    const translation = key ? lookup(key) : null;
    const ariaOnly = getAttribute(tag, "data-translate-aria") === "true";
    let localizedTag = tag;
    if (translation != null && ariaOnly) localizedTag = setAttribute(localizedTag, "aria-label", translation);
    const placeholder = getAttribute(tag, "data-placeholder");
    if (placeholder && lookup(placeholder) != null) localizedTag = setAttribute(localizedTag, "placeholder", lookup(placeholder));
    const valueKey = getAttribute(tag, "data-value-translate");
    if (valueKey && lookup(valueKey) != null) localizedTag = setAttribute(localizedTag, "value", lookup(valueKey));
    if (localizedTag !== tag) edits.push({ start, end, value: localizedTag });

    if (!voidTags.has(name) && !/\/\s*>$/.test(tag)) {
      stack.push({ name, end, translation, ariaOnly, html: getAttribute(tag, "data-translate-html") === "true" });
    }
    cursor = end;
  }

  const contentEdits = edits.filter((edit) => edit.content);
  return edits
    .filter((edit) => !contentEdits.some((parent) => parent !== edit && parent.start <= edit.start && parent.end >= edit.end))
    .sort((a, b) => b.start - a.start)
    .reduce((output, edit) => output.slice(0, edit.start) + edit.value + output.slice(edit.end), html);
}

function pageFromUrl(url) {
  try {
    const parsed = new URL(url);
    if (parsed.origin !== SITE_URL) return null;
    const route = parsed.pathname.endsWith("/")
      ? ""
      : parsed.pathname.split("/").pop() || "";
    const file = route ? (route.endsWith(".html") ? route : `${route}.html`) : "index.html";
    return PAGE_BY_FILE.get(file) || null;
  } catch {
    return null;
  }
}

function rewriteInternalRoutes(html) {
  return PAGES.reduce((output, page) => {
    const escapedFile = page.file.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const route = page.file === "index.html" ? "./" : publicRoute(page.file);
    const hrefPattern = new RegExp(`(href\\s*=\\s*["'])${escapedFile}(["'])`, "gi");
    const locationPattern = new RegExp(`(location\\.href\\s*=\\s*["'])${escapedFile}(["'])`, "gi");
    return output
      .replace(hrefPattern, `$1${route}$2`)
      .replace(locationPattern, `$1${route}$2`);
  }, html);
}

function localizeStructuredData(data, context, locale, catalogs, staticMetadata) {
  const contextFor = (page) => buildPageContext(catalogs, locale, page, staticMetadata);
  const walk = (value) => {
    if (Array.isArray(value)) return value.map(walk);
    if (!value || typeof value !== "object") return value;

    const result = Object.fromEntries(Object.entries(value).map(([key, child]) => [key, walk(child)]));
    const linkedPage = typeof result.url === "string" ? pageFromUrl(result.url) : null;
    if (linkedPage) {
      const linkedContext = contextFor(linkedPage);
      result.url = linkedContext.url;
      if ("name" in result) result.name = linkedContext.shortTitle;
      if ("description" in result) result.description = linkedContext.description;
      result.inLanguage = locale.htmlLang;
    }
    if (result.publisher?.["@type"] === "Person") {
      result.publisher.sameAs = [
        "https://github.com/rafaelqas/sentiment-color-studio",
        "https://msha.ke/rafaelqas#links"
      ];
    }
    return result;
  };

  const schema = walk(data);
  if (!schema || typeof schema !== "object" || Array.isArray(schema)) return schema;
  schema["@id"] = `${context.url}#${context.file === "index.html" ? "website" : "application"}`;
  schema.url = context.url;
  schema.name = context.shortTitle;
  schema.description = context.description;
  schema.inLanguage = locale.htmlLang;
  schema.isAccessibleForFree = true;
  schema.keywords = `${context.shortTitle}, ${SEO_KEYWORDS[locale.code]}`;

  if (context.file === "index.html") {
    schema.availableLanguage = LOCALES.map((item) => item.htmlLang);
  } else {
    const home = contextFor(PAGE_BY_FILE.get("index.html"));
    schema.breadcrumb = {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: home.shortTitle, item: home.url },
        { "@type": "ListItem", position: 2, name: context.shortTitle, item: context.url }
      ]
    };
  }
  return schema;
}

function createNoScriptFallback(context, locale, catalogs, staticMetadata) {
  const copy = SEO_COPY[locale.code];
  const links = PAGES
    .filter((page) => page.file !== context.file)
    .map((page) => {
      const target = buildPageContext(catalogs, locale, page, staticMetadata);
      return `<li><a href="${target.url}">${htmlEscape(target.shortTitle)}</a></li>`;
    })
    .join("");
  return `<noscript>
    <style>
      body > header, body > main, body > footer, body > div, body > script { display: none !important; }
      noscript, noscript #seo-fallback { display: block !important; }
      #seo-fallback { max-width: 760px; margin: 32px auto; padding: 24px; font-family: sans-serif; line-height: 1.6; }
      #seo-fallback a { color: #4338ca; }
    </style>
    <main id="seo-fallback">
      <h1>${htmlEscape(context.shortTitle)}</h1>
      <p>${htmlEscape(context.description)}</p>
      <p>${htmlEscape(copy.browserNote)}</p>
      <nav aria-label="${htmlEscape(copy.toolsHeading)}"><h2>${htmlEscape(copy.toolsHeading)}</h2><ul>${links}</ul></nav>
    </main>
  </noscript>`;
}

function replaceStructuredData(html, context, locale, catalogs, staticMetadata) {
  return html.replace(/(<script\s+type="application\/ld\+json">)([\s\S]*?)(<\/script>)/i, (match, open, raw, close) => {
    try {
      const schema = localizeStructuredData(JSON.parse(raw), context, locale, catalogs, staticMetadata);
      return `${open}${JSON.stringify(schema, null, 2)}${close}`;
    } catch {
      return match;
    }
  });
}

function hreflangTags(page) {
  const localeTags = LOCALES
    .map((locale) => `<link rel="alternate" hreflang="${locale.hreflang}" href="${localizedUrl(locale, page.file)}" />`)
    .join("\n    ");
  const defaultLocale = LOCALES.find((locale) => locale.code === "en");
  return `${localeTags}\n    <link rel="alternate" hreflang="x-default" href="${localizedUrl(defaultLocale, page.file)}" />`;
}

function transformPageHtml(html, context, locale, catalogs, staticMetadata, isLocalized) {
  const localeAttributes = isLocalized ? ` data-locale="${locale.code}"` : "";
  let output = html.replace(/<html\b[^>]*>/i, `<html lang="${locale.htmlLang}" data-localized-routes="true"${localeAttributes}>`);
  output = output.replace(/<title>[\s\S]*?<\/title>/i, `<title>${htmlEscape(context.title)}</title>`);
  output = replaceMetaContent(output, "name", "description", context.description);
  output = replaceMetaContent(output, "property", "og:title", context.title);
  output = replaceMetaContent(output, "property", "og:description", context.description);
  output = replaceMetaContent(output, "property", "og:url", context.url);
  output = replaceMetaContent(output, "name", "twitter:title", context.title);
  output = replaceMetaContent(output, "name", "twitter:description", context.description);
  output = replaceCanonical(output, context.url);
  output = replaceStructuredData(output, context, locale, catalogs, staticMetadata);
  output = output
    .replace(/\s*<link rel="alternate" hreflang="[^"]+" href="[^"]+"\s*\/?>/gi, "")
    .replace(/\s*<meta property="og:locale(?::alternate)?" content="[^"]+"\s*\/?>/gi, "");

  const ogAlternates = LOCALES
    .filter((item) => item.code !== locale.code)
    .map((item) => `<meta property="og:locale:alternate" content="${item.ogLocale}" />`)
    .join("\n    ");
  const headMetadata = `\n    <meta property="og:locale" content="${locale.ogLocale}" />\n    <meta property="og:image:alt" content="${htmlEscape(context.shortTitle)} — Sentiment Color Studio" />\n    <meta name="twitter:image:alt" content="${htmlEscape(context.shortTitle)} — Sentiment Color Studio" />\n    ${ogAlternates}\n    ${hreflangTags(context)}`;
  output = output.replace(/<\/head>/i, `${headMetadata}\n  </head>`);
  output = output.replace(/<body\b[^>]*>/i, (body) => `${body}${createNoScriptFallback(context, locale, catalogs, staticMetadata)}`);
  return rewriteInternalRoutes(prerenderTranslations(output, locale, catalogs));
}

function createSitemap() {
  const urls = LOCALES.flatMap((locale) => PAGES.map((page) => `  <url>\n    <loc>${xmlEscape(localizedUrl(locale, page.file))}</loc>\n  </url>`));
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`;
}

function createLlmsDocument(locale, catalogs, staticMetadata) {
  const copy = SEO_COPY[locale.code];
  const home = buildPageContext(catalogs, locale, PAGE_BY_FILE.get("index.html"), staticMetadata);
  const tools = PAGES
    .filter((page) => page.file !== "index.html")
    .map((page) => {
      const context = buildPageContext(catalogs, locale, page, staticMetadata);
      return `- [${context.shortTitle}](${context.url}): ${context.description}`;
    });
  return [
    `# ${home.shortTitle}`,
    "",
    `> ${home.description}`,
    "",
    `## ${copy.toolsHeading}`,
    "",
    ...tools,
    "",
    `## ${copy.detailsHeading}`,
    "",
    copy.browserNote,
    `Source repository: https://github.com/rafaelqas/sentiment-color-studio`
  ].join("\n") + "\n";
}

async function readJson(path) {
  return JSON.parse(await readFile(path, "utf8"));
}

async function loadCatalogs() {
  const [base, extra] = await Promise.all([readJson("translations.json"), readJson("translations-extra.json")]);
  const entries = await Promise.all(LOCALES.map(async (locale) => {
    let localized = {};
    if (!["pt", "en", "jp"].includes(locale.code)) {
      localized = await readJson(`locales/${locale.code}.json`);
    }
    return [locale.code, { ...(base[locale.code] || {}), ...(extra[locale.code] || {}), ...localized }];
  }));
  return Object.fromEntries(entries);
}

async function copyRuntimeData() {
  await mkdir("dist/data", { recursive: true });
  await Promise.all([
    copyFile("paletas.json", "dist/paletas.json"),
    copyFile("translations.json", "dist/translations.json"),
    copyFile("translations-extra.json", "dist/translations-extra.json"),
    copyFile("site-shell.js", "dist/site-shell.js"),
    copyFile("tools-catalog.js", "dist/tools-catalog.js"),
    copyFile("tool-runtime.js", "dist/tool-runtime.js"),
    copyFile("new-tools.js", "dist/new-tools.js"),
    copyFile("robots.txt", "dist/robots.txt"),
    copyFile("404.html", "dist/404.html"),
    copyFile("_routes.json", "dist/_routes.json"),
    copyFile("llms.txt", "dist/llms.txt"),
    copyFile("logo.svg", "dist/logo.svg"),
    cp("data", "dist/data", { recursive: true }),
    cp("locales", "dist/locales", { recursive: true }),
    cp("assets", "dist/assets", { recursive: true })
  ]);
}

async function copyLocaleRuntime(locale) {
  const target = `dist/${locale.code}`;
  await mkdir(target, { recursive: true });
  await Promise.all([
    ...RUNTIME_FILES.map((file) => copyFile(`dist/${file}`, `${target}/${file}`)),
    cp("dist/data", `${target}/data`, { recursive: true }),
    cp("dist/locales", `${target}/locales`, { recursive: true }),
    cp("assets", `${target}/assets`, { recursive: true })
  ]);
}

const localizedSeoBuild = () => ({
  name: "localized-seo-build",
  apply: "build",
  async closeBundle() {
    await copyRuntimeData();
    const catalogs = await loadCatalogs();
    const pageHtml = Object.fromEntries(await Promise.all(PAGES.map(async (page) => [page.file, await readFile(`dist/${page.file}`, "utf8")])));
    const staticMetadata = Object.fromEntries(PAGES.map((page) => [page.file, readStaticMetadata(pageHtml[page.file])]));
    const portuguese = LOCALES.find((locale) => locale.code === "pt");

    await Promise.all(PAGES.map((page) => {
      const context = buildPageContext(catalogs, portuguese, page, staticMetadata);
      return writeFile(`dist/${page.file}`, transformPageHtml(pageHtml[page.file], context, portuguese, catalogs, staticMetadata, false));
    }));

    for (const locale of LOCALES.filter((item) => item.code !== "pt")) {
      await copyLocaleRuntime(locale);
      await Promise.all(PAGES.map((page) => {
        const context = buildPageContext(catalogs, locale, page, staticMetadata);
        return writeFile(`dist/${locale.code}/${page.file}`, transformPageHtml(pageHtml[page.file], context, locale, catalogs, staticMetadata, true));
      }));
    }

    await writeFile("dist/sitemap.xml", createSitemap());
    await Promise.all(LOCALES.map((locale) => writeFile(`dist/llms-${locale.code}.txt`, createLlmsDocument(locale, catalogs, staticMetadata))));
    await writeFile("dist/llms-full.txt", createLlmsDocument(LOCALES.find((locale) => locale.code === "en"), catalogs, staticMetadata));
  }
});

export default defineConfig({
  plugins: [localizedSeoBuild()],
  server: {
    host: true
  },
  build: {
    rollupOptions: {
      input: {
        main: "./index.html",
        "color-wheel": "./color-wheel.html",
        "color-converter": "./color-converter.html",
        "contrast-checker": "./contrast-checker.html",
        "daltonism-simulator": "./daltonism-simulator.html",
        "map-palette-generator": "./map-palette-generator.html",
        "gradient-generator": "./gradient-generator.html",
        "palette-comparator": "./palette-comparator.html",
        "image-color-extractor": "./image-color-extractor.html",
        "custom-palette": "./custom-palette.html",
        "chart-palette-generator": "./chart-palette-generator.html",
        "ui-palette-generator": "./ui-palette-generator.html",
        "social-palette-generator": "./social-palette-generator.html"
      }
    }
  }
});
