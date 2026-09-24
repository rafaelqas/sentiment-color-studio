const aliases = Object.freeze({
  pt: "pt", gl: "pt", en: "en", ja: "jp", es: "es", ca: "es", ast: "es",
  fr: "fr", de: "de", it: "it", ko: "ko", ru: "ru", nl: "nl", af: "nl"
});
const portugueseRoutes = new Set([
  "/", "/color-wheel", "/color-converter", "/contrast-checker", "/daltonism-simulator",
  "/map-palette-generator", "/gradient-generator", "/palette-comparator",
  "/image-color-extractor", "/custom-palette", "/chart-palette-generator",
  "/ui-palette-generator", "/social-palette-generator"
]);

function requestedLanguage(request) {
  const saved = request.headers.get("Cookie")?.match(/(?:^|;\s*)language=([a-z]{2,3})(?:;|$)/i)?.[1]?.toLowerCase();
  if (saved && Object.values(aliases).includes(saved)) return saved;
  const header = request.headers.get("Accept-Language");
  if (!header) return "pt";
  const preferred = header.split(",")
    .map((part) => {
      const [tag, ...parameters] = part.trim().split(";");
      const weight = parameters.find((parameter) => parameter.trim().startsWith("q="));
      return { tag: tag.toLowerCase(), q: weight ? Number(weight.trim().slice(2)) : 1 };
    })
    .filter((entry) => entry.tag && entry.q > 0)
    .sort((a, b) => b.q - a.q)[0]?.tag;
  if (!preferred || preferred === "*") return "en";
  return aliases[preferred.split("-")[0]] || "en";
}

export function onRequest(context) {
  const url = new URL(context.request.url);
  if (!portugueseRoutes.has(url.pathname)) return context.next();
  const language = requestedLanguage(context.request);
  if (language === "pt") return context.next();
  url.pathname = `/${language}${url.pathname}`;
  return new Response(null, {
    status: 302,
    headers: {
      Location: url.toString(),
      Vary: "Accept-Language, Cookie",
      "Cache-Control": "private, no-store"
    }
  });
}
