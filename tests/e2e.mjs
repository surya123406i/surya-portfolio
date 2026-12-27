import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";
import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const PORT = 3100;
const BASE_URL = `http://127.0.0.1:${PORT}`;
const SCREENSHOT_DIR =
  "/home/hikaru/.gemini/antigravity-cli/brain/c947aa0b-df86-46f0-bbeb-f4a96d824c00/scratch/hikaru-screenshots-v3";

fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });

async function waitForServer(url, timeoutMs = 20000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 300));
  }
  throw new Error(`Server did not respond within ${timeoutMs}ms`);
}

function assertCleanRenderedText(bodyText, routeLabel) {
  if (/\bSPV\b|\bSP\b/.test(bodyText)) {
    throw new Error(`Unexpected SPV/SP initials detected on ${routeLabel}`);
  }
  if (/\bKIVA\b|\bNexusVoca\b|Campus Pulse|\bFlutter\b/i.test(bodyText)) {
    throw new Error(
      `Forbidden excluded token (KIVA/NexusVoca/Campus Pulse/Flutter) found in rendered DOM on ${routeLabel}`
    );
  }
}

async function main() {
  const server = spawn(
    "npx",
    ["next", "start", "-p", String(PORT), "-H", "127.0.0.1"],
    { cwd: process.cwd(), stdio: "pipe" }
  );

  let browser;
  try {
    await waitForServer(BASE_URL);
    console.log("Production Next.js server listening on", BASE_URL);

    browser = await chromium.launch({
      executablePath: "/usr/bin/chromium",
      headless: true,
      args: ["--no-sandbox", "--disable-setuid-sandbox"],
    });

    const consoleErrors = [];
    const pageErrors = [];

    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      permissions: ["clipboard-read", "clipboard-write"],
    });
    const page = await context.newPage();

    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });
    page.on("pageerror", (err) => {
      pageErrors.push(err.message);
    });

    // 1. Load Home & Capture Hero + Scroll Portrait -> SURYA VADAPALLI Morph
    await page.goto(BASE_URL, { waitUntil: "networkidle" });
    await page.waitForTimeout(1300);
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "01-hero-choreography.png"),
      fullPage: false,
    });

    await page.evaluate(() => window.scrollTo(0, Math.round(window.innerHeight * 0.92)));
    await page.waitForTimeout(350);
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "01a-hero-morph-surya-vadapalli.png"),
      fullPage: false,
    });

    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(250);

    const homeBodyText = await page.locator("body").innerText();
    assertCleanRenderedText(homeBodyText, "/");

    // Verify Hero interactive speech bubble
    await page.getByRole("button", { name: /Hi, I'm Hikaru/i }).click();
    await page.getByRole("button", { name: /CMRIT ’28/i }).waitFor();

    // 2. Test Email Copy Button in Navbar
    await page.getByRole("button", { name: /placeholder email address/i }).click();
    await page.getByRole("button", { name: /Copied placeholder email address/i }).waitFor();

    // 3. Test Minimal About Section (Single Approved Paragraph, No Photo)
    await page.locator("#about").scrollIntoViewIfNeeded();
    await page.waitForTimeout(200);
    const aboutText = (await page.locator("#about").innerText()).trim();
    const expectedAbout =
      "I'm Surya Praveen, a Computer Science student specializing in AI & ML, with interests in cybersecurity, penetration testing, and full-stack development. I enjoy building practical software, identifying security vulnerabilities, and exploring emerging technologies.";
    if (aboutText !== expectedAbout) {
      throw new Error(`About text mismatch.\nExpected: ${expectedAbout}\nActual: ${aboutText}`);
    }
    const aboutImgCount = await page.locator("#about img").count();
    if (aboutImgCount !== 0) {
      throw new Error(`Expected 0 images in #about, found ${aboutImgCount}`);
    }

    // 4. Test Minimal Horizontal Process Workflow
    await page.locator("#process").scrollIntoViewIfNeeded();
    await page.waitForTimeout(200);
    for (const step of [
      "IDEA",
      "RESEARCH",
      "PLANNING",
      "DESIGN",
      "DEVELOPMENT",
      "SECURITY TESTING",
      "DEPLOYMENT",
    ]) {
      await page.locator("#process").getByText(step, { exact: true }).waitFor();
    }

    // 5. Test Projects Section (Exactly 4 Projects, Short Descriptions)
    await page.locator("#projects").scrollIntoViewIfNeeded();
    await page.waitForTimeout(200);
    const projectCards = await page.locator("#projects article").count();
    if (projectCards !== 4) {
      throw new Error(`Expected 4 projects, found ${projectCards}`);
    }
    for (const title of [
      "JanaSankalp",
      "Bitcoin Transaction Monitoring System",
      "AI-Powered BTC/USDT Trading System",
      "Maa Tarini Xerox & Stationery",
    ]) {
      await page.locator("#projects").getByText(title, { exact: true }).waitFor();
    }

    // 6. Test Skills Section (3 Tiers + Android Studio)
    await page.locator("#skills").scrollIntoViewIfNeeded();
    await page.waitForTimeout(350);
    await page.locator("#skills").getByRole("button", { name: "Currently Learning", exact: true }).click();
    await page.locator("#skills").getByRole("button", { name: "All Levels", exact: true }).click();
    await page.locator("#skills").getByRole("tab", { name: /Android Development/i }).click();
    await page.getByText(/Android Studio/i).first().waitFor();
    await page.getByRole("tab", { name: /All Categories/i }).click();
    await page.waitForTimeout(350);
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "03-skills-matrix.png"),
      fullPage: false,
    });

    // 7. Test Contact Form Validation & Submission
    await page.locator("#contact").scrollIntoViewIfNeeded();
    await page.waitForTimeout(350);
    await page.locator("#contact-name").fill("Client Reviewer");
    await page.locator("#contact-email").fill("reviewer@example.com");
    await page.locator("#contact-message").fill("Testing validated enquiry route.");
    await page.getByRole("button", { name: /Send Message/i }).click();
    await page.getByText(/Enquiry validated by the \/api\/contact endpoint/i).waitFor();

    const homeAxe = await new AxeBuilder({ page }).analyze();
    console.log("Axe Home Violations:", homeAxe.violations.length);

    // 8. Test /labs (SystemInMotion + Interactive Demos)
    await page.goto(`${BASE_URL}/labs`, { waitUntil: "networkidle" });
    await page.waitForTimeout(450);
    assertCleanRenderedText(await page.locator("body").innerText(), "/labs");
    await page.getByRole("tab", { name: /03\s*ANALYZE/i }).click();
    await page.getByText(/ANALYZE — Deterministic Evidence/i).waitFor();
    await page.getByRole("tab", { name: /Cybersecurity Network Lab/i }).click();
    await page.getByRole("button", { name: /Simulate Anomaly Sweep/i }).click();
    await page.getByText("ANOMALY SWEEP", { exact: true }).waitFor();

    // 9. Test /freelance Realistic Services & Capsule Link
    await page.locator("header").getByRole("link", { name: /Hikaru/i }).click();
    await page.waitForURL("**/freelance");
    await page.waitForTimeout(400);
    assertCleanRenderedText(await page.locator("body").innerText(), "/freelance");
    await page.getByRole("heading", { name: "Website Security Basics" }).click();
    const selectedType = await page.locator("#freelance-type").inputValue();
    if (selectedType !== "Website Security Basics") {
      throw new Error(`Expected Website Security Basics prefill, got ${selectedType}`);
    }
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "04-freelance-realistic.png"),
      fullPage: false,
    });

    const freelanceAxe = await new AxeBuilder({ page }).analyze();
    console.log("Axe Freelance Violations:", freelanceAxe.violations.length);

    // 10. Test 12-Part Execution Case Study (/projects/bitcoin-intelligence) & Remaining Routes
    const subRoutes = ["/projects", "/skills", "/blog", "/contact", "/projects/iris", "/projects/localconnect", "/projects/xerox-platform"];
    for (const route of subRoutes) {
      const res = await page.goto(`${BASE_URL}${route}`, { waitUntil: "networkidle" });
      if (!res || res.status() !== 200) {
        throw new Error(`Route ${route} returned status ${res?.status()}`);
      }
      assertCleanRenderedText(await page.locator("body").innerText(), route);
    }

    await page.goto(`${BASE_URL}/projects/bitcoin-intelligence`, { waitUntil: "networkidle" });
    await page.waitForTimeout(350);
    await page.getByText(/01 · Problem/i).waitFor();
    await page.getByText(/12 · Future Improvements/i).waitFor();
    const caseAxe = await new AxeBuilder({ page }).analyze();
    console.log("Axe Case Study Violations:", caseAxe.violations.length);

    for (const route of ["/robots.txt", "/sitemap.xml", "/icon.svg", "/portrait-particles.json"]) {
      const r = await fetch(`${BASE_URL}${route}`);
      if (!r.ok) throw new Error(`${route} returned ${r.status}`);
    }

    // 11. Responsive Overflow Checks across 4 Viewports
    const viewports = [
      { name: "desktop", width: 1440, height: 900 },
      { name: "laptop", width: 1280, height: 800 },
      { name: "tablet", width: 768, height: 1024 },
      { name: "mobile", width: 390, height: 844 },
    ];

    for (const vp of viewports) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto(BASE_URL, { waitUntil: "networkidle" });
      await page.waitForTimeout(400);
      const overflow = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
      }));
      console.log(`Viewport ${vp.name} (${vp.width}x${vp.height}):`, overflow);
      if (overflow.scrollWidth > overflow.innerWidth) {
        throw new Error(
          `Horizontal overflow on ${vp.name}: ${overflow.scrollWidth} > ${overflow.innerWidth}`
        );
      }
      if (vp.name === "mobile") {
        await page.screenshot({
          path: path.join(SCREENSHOT_DIR, "05-mobile-hero.png"),
          fullPage: false,
        });
      }
    }

    // 12. Broken Image & Error Gates
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(BASE_URL, { waitUntil: "networkidle" });
    const brokenImgs = await page.evaluate(() =>
      [...document.querySelectorAll("img")]
        .filter((img) => !img.complete || img.naturalWidth === 0)
        .map((img) => img.src)
    );
    if (brokenImgs.length > 0) {
      throw new Error(`Broken images found: ${brokenImgs.join(", ")}`);
    }

    if (consoleErrors.length > 0 || pageErrors.length > 0) {
      throw new Error(
        `Runtime errors detected! console=${JSON.stringify(consoleErrors)} page=${JSON.stringify(
          pageErrors
        )}`
      );
    }

    if (
      homeAxe.violations.length > 0 ||
      freelanceAxe.violations.length > 0 ||
      caseAxe.violations.length > 0
    ) {
      throw new Error("Accessibility violations detected by axe-core.");
    }

    console.log("ALL HIKARU PORTFOLIO CHECKS PASSED!");
  } finally {
    if (browser) await browser.close();
    server.kill("SIGTERM");
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
