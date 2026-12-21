// Pós-build: grava o HTML da página inicial dentro de dist/index.html (IAs e buscadores
// leem sem rodar JavaScript) e gera robots.txt, sitemap.xml, llms.txt e index.md.
import { readFile, rm, writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const ssr = await import(pathToFileURL(resolve(root, ".ssr/entry-server.js")).href);

const dist = resolve(root, "dist");
const url = "https://renatohidraulica.com.br";
const hoje = new Date().toISOString().slice(0, 10);

const ld = JSON.stringify(ssr.jsonLd()).replace(/</g, "\\u003c");
const head = `<script type="application/ld+json">${ld}</script>`;
let html = await readFile(resolve(dist, "index.html"), "utf8");
if (!html.includes("<!--app-html-->"))
  throw new Error("dist/index.html sem o marcador <!--app-html-->");
html = html.replace("<!--app-html-->", ssr.renderHome()).replace("<!--app-head-->", head);
await writeFile(resolve(dist, "index.html"), html);

const md = ssr.markdown();
await writeFile(resolve(dist, "llms.txt"), md);
await writeFile(resolve(dist, "index.md"), md);
await writeFile(
  resolve(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${url}/</loc><lastmod>${hoje}</lastmod></url>\n</urlset>\n`,
);
await writeFile(
  resolve(dist, "robots.txt"),
  [
    "User-agent: *",
    "Allow: /",
    "",
    "Disallow: /admin",
    "Disallow: /auth",
    "Content-Signal: search=yes, ai-input=yes, ai-train=yes",
    "",
    `Sitemap: ${url}/sitemap.xml`,
    "",
  ].join("\n"),
);
await rm(resolve(root, ".ssr"), { recursive: true, force: true });
console.log("prerender: index.html, llms.txt, index.md, sitemap.xml e robots.txt gerados");
