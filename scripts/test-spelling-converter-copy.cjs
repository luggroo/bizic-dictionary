const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');

(async () => {
  const executablePath = process.env.CHROMIUM_EXECUTABLE ||
    ['/usr/bin/google-chrome', '/usr/bin/chromium'].find(file => fs.existsSync(file));
  const browser = await chromium.launch({ executablePath, args: ['--no-sandbox'] });
  try {
    const page = await browser.newPage();
    await page.setContent('<main></main>');
    for (const file of ['rules.js', 'engine.js', 'ui.js']) {
      await page.addScriptTag({ path: path.join(__dirname, '../site/spelling-converter', file) });
    }
    await page.evaluate(() => {
      Object.defineProperty(navigator, 'clipboard', {
        value: { writeText: async text => { globalThis.copiedText = text; } }
      });
      BizicConverter.mount(document.querySelector('main'), () => 'zh');
    });
    const source = page.locator('#spl-input');
    const copy = page.locator('[data-copy]');
    assert.equal(await copy.isDisabled(), true);
    for (const [input, expected] of [
      ['huf', 'ɸu³⁵'],
      ['gaf-liex', 'ka³⁵liɛ⁵⁵'],
      ['huf\nrie!', 'ɸu³⁵\nrie!'],
      ['rie\n?!', 'rie\n?!']
    ]) {
      await source.fill(input);
      assert.equal(await copy.isEnabled(), true);
      await copy.click();
      assert.equal(await page.evaluate(() => globalThis.copiedText), expected);
    }
    await source.fill('');
    assert.equal(await copy.isDisabled(), true);
    console.log('PASS: copy works without text selection, including entirely unconverted source');
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
