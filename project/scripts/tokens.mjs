import { readFile, writeFile } from "node:fs/promises";

const hasFlag = (flag) => process.argv.includes(flag);
const sourcePath = process.argv.find((value) => value.endsWith(".json"));
const source =
  sourcePath || new URL("../../artifacts/DESIGN_TOKENS.json", import.meta.url);
const target = new URL("../src/styles/tokens.css", import.meta.url);
const tokens = JSON.parse(await readFile(source, "utf8"));
const kebab = (name) =>
  name.replace(/[A-Z]/g, (letter) => "-" + letter.toLowerCase());
const lines = [];
function visit(section, prefix = "") {
  for (const [name, value] of Object.entries(section)) {
    const property = prefix + kebab(name).replace(/-(ms|px)$/, "");
    if (typeof value === "object") visit(value, property + "-");
    else {
      const unit = name.endsWith("Ms") ? "ms" : name.endsWith("Px") ? "px" : "";
      lines.push(`  --${property}: ${value}${unit};`);
    }
  }
}
for (const [name, value] of Object.entries(tokens)) {
  if (typeof value === "object") visit(value, kebab(name) + "-");
}
const css =
  "/* Generated from DESIGN_TOKENS.json. Run npm run tokens:sync. */\n:root {\n" +
  lines.join("\n") +
  "\n}\n";
if (hasFlag("--check")) {
  if ((await readFile(target, "utf8")).replace(/\r\n/g, "\n") !== css) {
    throw new Error("Design token drift. Run npm run tokens:sync.");
  }
} else await writeFile(target, css);
