import { readFile, readdir, stat } from "node:fs/promises";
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
function check(used, limit, label) {
  console.log(`${label} ${used} B / ${limit} B`);
  oversize ||= used > limit;
}
for (const route of routes) {
  const html = await readFile(new URL(route, dist), "utf8");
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
const groups = new Map();
for (const file of await readdir(directory)) {
  const name = file.match(
    /^(graphite|engolearn|vitaloom)\..*\.(webp|avif)$/,
  )?.[1];
  if (!name) continue;
  const bytes = (await stat(join(directory, file))).size;
  groups.set(name, Math.max(bytes, groups.get(name) ?? 0));
}
for (const name of ["graphite", "engolearn", "vitaloom"]) {
  const size = groups.get(name);
  if (!size) throw new Error("No built image variants for " + name);
  check(
    size,
    name === "graphite" ? 250000 : 200000,
    name + " largest emitted variant",
  );
}
if (oversize) process.exitCode = 1;
