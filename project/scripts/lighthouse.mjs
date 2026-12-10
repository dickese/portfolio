import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import { createServer } from "node:net";
import { chromium } from "@playwright/test";

const require = createRequire(import.meta.url);
const hostname = "127.0.0.1";

async function getAvailablePort() {
  const server = createServer();
  await new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, hostname, resolve);
  });
  const { port } = server.address();
  await new Promise((resolve, reject) => {
    server.close((error) => (error ? reject(error) : resolve()));
  });
  return port;
}

const port = await getAvailablePort();
const executablePath =
  process.env.CHROME_PATH ||
  process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE ||
  chromium.executablePath();
const browser = await chromium.launch({
  executablePath,
  args: [`--remote-debugging-port=${port}`, "--no-proxy-server"],
});

try {
  process.exitCode = await new Promise((resolve, reject) => {
    const command = spawn(
      process.execPath,
      [
        require.resolve("@lhci/cli/src/cli.js"),
        "autorun",
        ...process.argv.slice(2),
      ],
      {
        stdio: "inherit",
        windowsHide: true,
        env: {
          ...process.env,
          CHROME_PATH: executablePath,
          PORTFOLIO_LIGHTHOUSE_DEBUG_PORT: String(port),
        },
      },
    );
    command.once("error", reject);
    command.once("exit", (code) => resolve(code ?? 1));
  });
} finally {
  await browser.close();
}
