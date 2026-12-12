// Writes the root of a port's site, a site with one school in a repository of its own (the
// campus-world-model skill, "Identity seams", About): index.html, which opens the school's map and
// carries its About, the section the map's About link points at (#about-<id>, aboutHref in
// src/app/links.ts); 404.html, which GitHub Pages gives every unknown path; and the favicon and the
// picture for link previews both name. It replaces scripts/build-root.ts, whose page lists every
// school of the original site and the campus worlds made by others.
//   node scripts/build-port-root.ts <id> <site>
// The school is laid out at <site>/<id>/ first: its meta.json and About are read from there.
import fs from "node:fs";
import path from "node:path";
import { INSPIRED_BY, LANDMARK_LIDAR, LINZ_ELEVATION_CREDIT, PORT_OF, REPO, SITE } from "../src/app/links.ts";
import type { Words } from "../src/shared/school.ts";
import { loadSchoolAbout, schoolAboutHtml } from "./lib/about.ts";
import { STYLE, escapeHtml as e, schoolWords, word } from "./lib/picker.ts";
import { headTags, siteUrl } from "./lib/seo.ts";

const [id, site, ...rest] = process.argv.slice(2);
if (!id || !site || rest.length) {
  console.error("usage: node scripts/build-port-root.ts <id> <site>");
  process.exit(2);
}

const root = path.resolve(import.meta.dirname, "..");
/** The path the site is served under, "/<repository>/" on GitHub Pages: 404.html is served at any depth, so its links start here. */
const under = new URL(SITE).pathname;
// About is always open here: the picker's style hides it until the address points at it.
const style = `${STYLE}\n#about:not(:target):not(:has(:target)){display:block}\n.open{display:inline-block;margin:20px 0 0;padding:12px 20px;border-radius:12px;background:var(--panel);color:var(--text);font:600 1rem/1 var(--font);text-decoration:none}\n.open:hover{background:var(--ink)}\n.open:focus-visible{outline:2px solid var(--accent);outline-offset:3px}`;

try {
  const data = path.join(site, id, "data");
  if (!fs.existsSync(path.join(data, "meta.json"))) throw new Error(`${data}/meta.json is missing: lay out the school at ${path.join(site, id)} first`);
  const shared = JSON.parse(fs.readFileSync(path.join(root, "src", "i18n", "locales", "en.json"), "utf8")) as Words;
  const words = schoolWords(root, id, shared);
  const title = word(words, "app.title");
  const links = { repo: REPO, landmarkLidar: LANDMARK_LIDAR, linzElevationCredit: LINZ_ELEVATION_CREDIT };
  const a = (href: string, text: string) => `<a href="${e(href)}" rel="noopener noreferrer">${e(text)}</a>`;
  const page = (documentTitle: string, head: string, body: string) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#dfe8ec">
<meta name="description" content="${e(word(words, "app.description"))}">
${head}
<link rel="icon" type="image/svg+xml" href="${e(under)}favicon.svg">
<title>${e(documentTitle)}</title>
<style>${style}</style>
</head>
<body>
<main>
${body}
</main>
</body>
</html>
`;
  const index = page(
    word(words, "app.documentTitle"),
    [
      `<meta property="og:title" content="${e(word(words, "app.documentTitle"))}">`,
      `<meta property="og:description" content="${e(word(words, "app.ogDescription"))}">`,
      `<meta property="og:type" content="website">`,
      headTags({ url: siteUrl(), image: siteUrl("og.jpg"), imageAlt: word(shared, "picker.schoolPage.imageAlt", { site: title, school: word(shared, `picker.schools.${id}.name`) }) }),
    ].join("\n"),
    [
      `<h1>${e(title)}</h1>`,
      `<p class="lead">${e(word(words, "app.description"))}</p>`,
      `<p class="notice">${e(word(shared, "picker.port.notice"))}</p>`,
      `<p><a class="open" id="open-map" href="${e(id)}/">${e(word(shared, "picker.port.open"))}</a></p>`,
      `<section id="about" aria-labelledby="about-title">`,
      `<h2 id="about-title">${e(word(shared, "about.title"))}</h2>`,
      `<h3>${e(word(shared, "about.codeTitle"))}</h3>`,
      `<p>${e(word(shared, "about.code"))} ${a(REPO, word(shared, "about.repo"))}</p>`,
      `<h3>${e(word(shared, "picker.port.creditTitle"))}</h3>`,
      `<p id="port-of">${e(word(shared, "picker.port.credit", { name: PORT_OF.name }))} ${a(PORT_OF.url, PORT_OF.name)}</p>`,
      `<p id="inspiration">${e(word(shared, "picker.port.inspiration", { name: PORT_OF.name }))} ${a(INSPIRED_BY.url, word(shared, `travel.worlds.${INSPIRED_BY.id}.name`))}</p>`,
      schoolAboutHtml(id, title, words, loadSchoolAbout(root, data, id), links),
      `</section>`,
    ].join("\n"),
  );
  const notFound = page(
    `${word(shared, "picker.notFound.heading")} · ${word(words, "app.documentTitle")}`,
    `<meta name="robots" content="noindex">`,
    [
      `<h1>${e(word(shared, "picker.notFound.heading"))}</h1>`,
      `<p class="lead">${e(word(shared, "picker.port.notFoundLead"))}</p>`,
      `<p><a class="open" href="${e(under)}">${e(word(shared, "picker.port.home"))}</a></p>`,
    ].join("\n"),
  );
  fs.writeFileSync(path.join(site, "index.html"), index);
  fs.writeFileSync(path.join(site, "404.html"), notFound);
  fs.copyFileSync(path.join(root, "public", "favicon.svg"), path.join(site, "favicon.svg"));
  fs.copyFileSync(path.join(root, "docs", "og", `${id}.jpg`), path.join(site, "og.jpg"));
  console.log(`${site}: index.html, with About of ${id}, and 404.html written for ${SITE}`);
} catch (err) {
  console.error((err as Error).message);
  process.exit(1);
}
