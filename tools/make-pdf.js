// Build cv-en.pdf and cv-vi.pdf from index.html with the print stylesheet.
// Needs Node and Playwright with Chromium:  node tools/make-pdf.js
const path = require("path");
const { chromium } = require("playwright");

(async () => {
  const root = path.resolve(__dirname, "..");
  const url = "file://" + path.join(root, "index.html");
  const browser = await chromium.launch();
  for (const lang of ["en", "vi"]) {
    const page = await browser.newPage();
    await page.goto(`${url}?lang=${lang}`, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    await page.emulateMedia({ media: "print" });
    await page.evaluate(() => document.querySelectorAll("details").forEach(d => { d.open = true; }));
    const file = path.join(root, `cv-${lang}.pdf`);
    await page.pdf({ path: file, format: "A4", printBackground: true, preferCSSPageSize: true });
    console.log("wrote", file);
    await page.close();
  }
  await browser.close();
})();
