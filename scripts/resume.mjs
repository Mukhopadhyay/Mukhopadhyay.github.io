/**
 * Prints /resume from the static export to public/Resume-Pranesh.M.pdf.
 * Run it with `npm run resume`, which builds the site first. It uses the
 * Chrome installed on this machine. The Pages build never runs it.
 */
import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright-core";

const OUT = path.resolve("out");
const PDF = "Resume-Pranesh.M.pdf";
const ORIGIN = "http://resume.local";
const MAX_PAGES = 2;

if (!fs.existsSync(path.join(OUT, "resume.html"))) {
  throw new Error("out/resume.html is missing. Run `npm run resume` from the repo root.");
}

const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({ colorScheme: "light", reducedMotion: "reduce" });

  // Answer every request from out/, so no server or port is needed.
  await page.route("**/*", (route) => {
    const { origin, pathname } = new URL(route.request().url());
    const file = path.join(OUT, pathname === "/resume" ? "resume.html" : decodeURIComponent(pathname));
    return origin === ORIGIN && fs.existsSync(file) && fs.statSync(file).isFile()
      ? route.fulfill({ path: file })
      : route.abort();
  });

  await page.goto(`${ORIGIN}/resume`, { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  const pdf = await page.pdf({ preferCSSPageSize: true, tagged: true });

  const pages = pdf.toString("latin1").match(/\/Type\s*\/Page\b/g)?.length ?? 0;
  if (pages === 0 || pages > MAX_PAGES) {
    throw new Error(`The resume is ${pages} pages, expected 1 to ${MAX_PAGES}. Nothing was written.`);
  }

  fs.writeFileSync(path.join("public", PDF), pdf);
  fs.writeFileSync(path.join(OUT, PDF), pdf);
  console.log(`public/${PDF}: ${pages} pages, ${Math.round(pdf.length / 1024)} KB`);
} finally {
  await browser.close();
}
