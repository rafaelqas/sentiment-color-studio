import { readFile } from "node:fs/promises";
import { onRequest } from "../functions/_middleware.js";

const site = "https://sentiment-color-studio.pages.dev";
const languages = { pt: "pt-BR", en: "en", jp: "ja", es: "es", fr: "fr", de: "de", it: "it", ko: "ko", ru: "ru", nl: "nl" };
const [sitemap, robots, notFound, base, extra] = await Promise.all([
  readFile("dist/sitemap.xml", "utf8"),
  readFile("dist/robots.txt", "utf8"),
  readFile("dist/404.html", "utf8"),
  readFile("translations.json", "utf8").then(JSON.parse),
  readFile("translations-extra.json", "utf8").then(JSON.parse)
]);
const routes = JSON.parse(await readFile("dist/_routes.json", "utf8"));
const catalogs = Object.fromEntries(await Promise.all(Object.keys(languages).map(async (code) => {
  const additional = ["pt", "en", "jp"].includes(code) ? {} : JSON.parse(await readFile(`locales/${code}.json`, "utf8"));
  return [code, { ...(base[code] || {}), ...(extra[code] || {}), ...additional }];
})));
const locations = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
const failures = [];
const assert = (condition, message) => { if (!condition) failures.push(message); };

assert(locations.length === 130 && new Set(locations).size === 130, "O sitemap deve conter 130 URLs distintas.");
assert(robots.includes(`Sitemap: ${site}/sitemap.xml`), "robots.txt não aponta para o sitemap publicado.");
assert(/<meta name="robots" content="noindex"/.test(notFound), "A página 404 precisa ter noindex.");
assert(routes.include.length === 13 && routes.exclude.length === 0, "As rotas de negociação de idioma estão incompletas.");

for (const address of locations) {
  const url = new URL(address);
  const segments = url.pathname.split("/").filter(Boolean);
  const code = segments[0] in languages && segments[0] !== "pt" ? segments.shift() : "pt";
  const file = segments.length ? `${segments[0]}.html` : "index.html";
  const path = `dist/${code === "pt" ? "" : `${code}/`}${file}`;
  let html;
  try { html = await readFile(path, "utf8"); }
  catch { failures.push(`Arquivo ausente: ${path}`); continue; }

  const title = html.match(/<title>([\s\S]*?)<\/title>/i)?.[1] || "";
  const description = html.match(/<meta name="description" content="([^"]+)"/i)?.[1] || "";
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/i)?.[1];
  const structured = html.match(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/i)?.[1];
  const main = html.match(/<main\b(?![^>]*id="seo-fallback")[^>]*>([\s\S]*?)<\/main>/i)?.[1] || "";
  const heading = main.match(/<h1\b[^>]*data-translate="([^"]+)"[^>]*>([\s\S]*?)<\/h1>/i);
  const expected = heading && (catalogs[code][heading[1]] ?? catalogs.pt[heading[1]]);
  const headingText = heading?.[2].replace(/<[^>]*>/g, "").replaceAll("&amp;", "&").replaceAll("&#39;", "'").trim();
  const expectedText = typeof expected === "string" ? expected.replace(/<[^>]*>/g, "").trim() : "";

  assert(html.includes(`<html lang="${languages[code]}"`), `${path}: idioma HTML incorreto.`);
  assert(canonical === address, `${path}: canonical não corresponde ao sitemap.`);
  assert(!/noindex/i.test(html.match(/<meta name="robots"[^>]*>/i)?.[0] || ""), `${path}: noindex encontrado.`);
  assert(title && !/[\p{L}]\?[\p{L}]/u.test(title), `${path}: título ausente ou com acentos corrompidos.`);
  assert(description && !description.includes("?"), `${path}: descrição ausente ou com acentos corrompidos.`);
  assert(heading && headingText === expectedText, `${path}: h1 principal não está pré-traduzido (${headingText || "ausente"}).`);
  assert((html.match(/rel="alternate" hreflang=/g) || []).length === 11, `${path}: hreflang incompleto.`);
  try { JSON.parse(structured); }
  catch { failures.push(`${path}: dados estruturados ausentes ou inválidos.`); }
}

async function checkRoute(path, headers, expected) {
  const request = new Request(`${site}${path}`, { headers });
  const response = await onRequest({ request, next: () => new Response("Página estática", { status: 200 }) });
  assert(response.status === (expected ? 302 : 200), `${path}: status da negociação de idioma incorreto.`);
  if (expected) {
    assert(response.headers.get("Location") === `${site}${expected}`, `${path}: destino do idioma incorreto.`);
    assert(response.headers.get("Cache-Control") === "private, no-store", `${path}: redirecionamento pode ser armazenado em cache.`);
  }
}

await Promise.all([
  checkRoute("/", {}, null),
  checkRoute("/color-wheel", { "Accept-Language": "en-US,en;q=0.8" }, "/en/color-wheel"),
  checkRoute("/", { "Accept-Language": "ca-ES,es;q=0.8" }, "/es/"),
  checkRoute("/", { "Accept-Language": "zh-CN,fr;q=0.8" }, "/en/"),
  checkRoute("/", { "Accept-Language": "en-US", Cookie: "language=pt" }, null),
  checkRoute("/", { "Accept-Language": "en-US", Cookie: "language=jp" }, "/jp/"),
  checkRoute("/es/", { "Accept-Language": "en-US" }, null)
]);

if (failures.length) {
  console.error(failures.join("\n"));
  process.exitCode = 1;
} else {
  console.log(`SEO: ${locations.length} páginas, robots.txt, sitemap, 404 e negociação de idioma OK.`);
}
