import { access, readFile, readdir, stat } from "node:fs/promises";
import { join } from "node:path";
import { gzipSync } from "node:zlib";

const dist = new URL("../dist/", import.meta.url);
const routes = [
  "index.html",
  "projects/engolearn/index.html",
  "projects/vitaloom/index.html",
];
const gzip = (source) => gzipSync(source).length;
const asset = (source) => new URL(source.replace(/^\//, ""), dist);
let oversize = false;
const documents = [];
function check(used, limit, label) {
  console.log(`${label} ${used} B / ${limit} B`);
  oversize ||= used > limit;
}
for (const route of routes) {
  const html = await readFile(new URL(route, dist), "utf8");
  documents.push(html);
  const js = new Set();
  const css = new Set();
  let inlineJs = 0;
  let inlineCss = 0;
  for (const [, attrs, body] of html.matchAll(
    /<script\b([^>]*)>([\s\S]*?)<\/script>/g,
  )) {
    const src = attrs.match(/\bsrc="([^"]+)"/)?.[1];
    if (src) js.add(src);
    else if (body && !attrs.includes("application/ld+json"))
      inlineJs += gzip(body);
  }
  for (const [, body] of html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/g))
    inlineCss += gzip(body);
  for (const [link] of html.matchAll(/<link\b[^>]*>/g)) {
    const href = link.match(/\bhref="([^"]+)"/)?.[1];
    if (!href) continue;
    if (link.includes('rel="stylesheet"')) css.add(href);
    if (link.includes('rel="modulepreload"')) js.add(href);
  }
  const sum = async (files) =>
    (
      await Promise.all(
        [...files].map(async (file) => gzip(await readFile(asset(file)))),
      )
    ).reduce((a, b) => a + b, 0);
  check(inlineJs + (await sum(js)), 30000, route + " initial JS gzip");
  check(inlineCss + (await sum(css)), 30000, route + " initial CSS gzip");
}
const { fileURLToPath } = await import("node:url");
const directory = fileURLToPath(new URL("_astro/", dist));
const images = {
  graphite: ["hero", 250000],
  engolearn: ["projects", 200000],
  vitaloom: ["projects", 200000],
  landing: ["engolearn", 200000],
  "speaking-assessment": ["engolearn", 200000],
  "speaking-workspace": ["engolearn", 200000],
  "topic-discovery": ["engolearn", 200000],
  "sleep-journal": ["vitaloom", 200000],
  "sleep-tracking": ["vitaloom", 200000],
  "water-progress": ["vitaloom", 200000],
  "water-tracking": ["vitaloom", 200000],
  "demo-poster": ["vitaloom", 100000],
};

const largest = new Map();
for (const file of await readdir(directory)) {
  const name = file.match(/^([^.]+)\..*\.(webp|avif)$/)?.[1];
  if (!name || !Object.hasOwn(images, name)) continue;
  const referenced = documents.some((html) => html.includes("/_astro/" + file));
  const original = /^[^.]+\.[\w-]{8}\.webp$/.test(file);
  // Astro can emit the source file for an import, even when HTML uses only derivatives.
  if (
    original &&
    !referenced &&
    !["graphite", "engolearn", "vitaloom"].includes(name)
  )
    continue;

  const bytes = (await stat(join(directory, file))).size;
  largest.set(name, Math.max(bytes, largest.get(name) ?? 0));
}

for (const [name, [folder, limit]] of Object.entries(images)) {
  const source = new URL(
    `../src/assets/${folder}/${name}.webp`,
    import.meta.url,
  );
  const present = await access(source).then(
    () => true,
    () => false,
  );
  const required =
    present && !["engolearn", "vitaloom", "demo-poster"].includes(name);
  const expectedPoster =
    name === "demo-poster" &&
    present &&
    documents.some((html) => html.includes("<project-demo"));
  const bytes = largest.get(name);
  if (!bytes && (required || expectedPoster))
    throw new Error("No built image variants for " + name);
  if (bytes) check(bytes, limit, name + " largest emitted variant");
}
if (oversize) process.exitCode = 1;
