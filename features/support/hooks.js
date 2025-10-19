console.log("✅ hooks.js loaded");

import { Before, After, AfterStep, BeforeStep, setDefaultTimeout } from '@cucumber/cucumber';
import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

setDefaultTimeout(60 * 1000);

// Before each scenario
Before(async function () {
  this.browser = await chromium.launch({ headless: false });
  this.context = await this.browser.newContext();
  this.page = await this.context.newPage();
  await this.page.goto('https://qaplayground.dev');
});
BeforeStep(async function ({ pickleStep }) {
  try {
    const stepText = pickleStep.text || 'unknown-step';
    const safeStepText = stepText.replace(/[^a-z0-9]/gi, '_').substring(0, 80);

    const screenshotDir = path.join(process.cwd(), 'reports', 'screenshots');
    if (!fs.existsSync(screenshotDir)) fs.mkdirSync(screenshotDir, { recursive: true });

    const filePath = path.join(screenshotDir, `before-${safeStepText}-${Date.now()}.png`);

    const buffer = await this.page.screenshot({ fullPage: false });
    fs.writeFileSync(filePath, buffer);
    await this.attach(buffer, 'image/png');

    console.log(`📸 BEFORE step screenshot captured for: "${stepText}"`);
  } catch (error) {
    console.warn('⚠️ Failed to capture BEFORE step screenshot:', error.message);
  }
});
// Capture a screenshot after each step
// Capture a screenshot after each step
AfterStep(async function (step) {
  try {
    const screenshotDir = path.join(process.cwd(), 'reports', 'screenshots');
    if (!fs.existsSync(screenshotDir)) fs.mkdirSync(screenshotDir, { recursive: true });

    const stepText = step.pickleStep?.text || 'unknown-step';
    const safeStepText = stepText.replace(/[^a-z0-9]/gi, '_').substring(0, 80);
    const filePath = path.join(screenshotDir, `screenshot-${safeStepText}-${Date.now()}.png`);

    const lowerStep = stepText.toLowerCase();

    // 🧭 Enhanced scroll logic
    try {
      let locator = null;

      if (lowerStep.includes('click')) {
        const targetName = stepText.match(/click[s]? on (.+)$/i)?.[1]?.trim();
        if (targetName) {
          locator = this.page.locator(`text=${targetName}`);
        } else {
          locator = this.page.locator('button, a, [role="button"]');
        }
      } else if (lowerStep.includes('verify') || lowerStep.includes('check')) {
        locator = this.page.locator('text=/super ?hero|table|dynamic/i');
      }

      if (locator && (await locator.count()) > 0) {
        const target = locator.first();
        await target.scrollIntoViewIfNeeded();
        await this.page.waitForTimeout(500);

        // 🧩 Center the element more visually (scroll a bit up)
        await this.page.evaluate((el) => {
          const rect = el.getBoundingClientRect();
          window.scrollBy({
            top: rect.top - window.innerHeight / 3, // move element to 1/3rd from top
            behavior: 'smooth',
          });
        }, await target.elementHandle());

        await this.page.waitForTimeout(600);

      } else {
        // Fallback: multiple soft scrolls to get deeper into page
        for (let i = 0; i < 2; i++) {
          await this.page.evaluate(() => window.scrollBy(0, window.innerHeight / 2));
          await this.page.waitForTimeout(400);
        }
      }
    } catch (scrollErr) {
      console.warn('⚠️ Scroll attempt failed:', scrollErr.message);
    }

    // 🖼 Capture screenshot *after scroll adjustments*
    const buffer = await this.page.screenshot({ fullPage: false });
    fs.writeFileSync(filePath, buffer);
    await this.attach(buffer, 'image/png');

    console.log(`📸 Scroll-centered screenshot captured for: "${stepText}"`);
  } catch (error) {
    console.warn('⚠️ Screenshot capture failed:', error.message);
  }
});



// After each scenario
After(async function () {
  if (this.page) await this.page.close();
  if (this.context) await this.context.close();
  if (this.browser) await this.browser.close();
  console.log('✅ Scenario finished, browser closed');
});


