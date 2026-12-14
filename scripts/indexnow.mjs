/**
 * Avisa a los buscadores compatibles con IndexNow (Bing, Yandex, Seznam…) de las páginas de la web
 * tras cada compilación de producción en Vercel. Nunca hace fallar la compilación.
 *
 * Uso manual: node scripts/indexnow.mjs --force
 */
import { readFile } from "node:fs/promises";

const HOST = "www.andreibenedec.com";
const KEY = "038c9c450305878e01bc1f62916825cb"; // Coincide con public/<KEY>.txt
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;

const isProduction = process.env.VERCEL_ENV === "production";
const forced = process.argv.includes("--force");

async function getUrls() {
  // Sitemap que acaba de generar la compilación; si no está, el publicado
  try {
    const xml = await readFile(".next/server/app/sitemap.xml.body", "utf8");
    return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
  } catch {
    const res = await fetch(`https://${HOST}/sitemap.xml`);
    const xml = await res.text();
    return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
  }
}

async function main() {
  if (!isProduction && !forced) {
    console.log("[indexnow] No es producción: no se avisa a los buscadores.");
    return;
  }

  const urlList = (await getUrls()).filter((url) => new URL(url).host === HOST);
  if (urlList.length === 0) {
    console.log("[indexnow] Sin URLs que enviar.");
    return;
  }

  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList }),
  });
  console.log(`[indexnow] ${urlList.length} URLs enviadas → HTTP ${res.status}`);
}

main().catch((error) => {
  console.log(`[indexnow] No se pudo avisar (no afecta a la web): ${error.message}`);
});
