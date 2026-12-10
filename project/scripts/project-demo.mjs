import { existsSync } from "node:fs";
import { copyFile, mkdir } from "node:fs/promises";

const filename = "vitaloom-demo.mp4";
const relativePath = `src/assets/vitaloom/${filename}`;
const outputPath = `media/${filename}`;

export default function projectDemo() {
  let original;
  let copyLocal = false;

  return {
    name: "portfolio-project-demo",
    hooks: {
      "astro:config:setup": ({ config, command, updateConfig }) => {
        original = new URL(relativePath, config.root);
        const hosted = process.env.PORTFOLIO_DEMO_URL;
        const local =
          !hosted &&
          !process.env.VERCEL &&
          !process.env.PORTFOLIO_DISABLE_LOCAL_DEMO &&
          existsSync(original);
        copyLocal = local && command === "build";
        let url = "";
        if (hosted) {
          const endpoint = new URL(hosted);
          if (
            endpoint.protocol !== "https:" ||
            endpoint.username ||
            endpoint.password
          ) {
            throw new Error(
              "PORTFOLIO_DEMO_URL must be an HTTPS URL without embedded credentials.",
            );
          }
          url = endpoint.href;
        } else if (local) {
          url =
            config.base.replace(/\/$/, "") +
            "/" +
            (command === "dev" ? relativePath : outputPath);
        }

        updateConfig({
          vite: {
            define: {
              "import.meta.env.PORTFOLIO_RESOLVED_DEMO_URL":
                JSON.stringify(url),
            },
          },
        });
      },
      "astro:build:done": async ({ dir }) => {
        if (!copyLocal) return;
        const output = new URL(outputPath, dir);
        await mkdir(new URL("./", output), { recursive: true });
        await copyFile(original, output);
      },
    },
  };
}
