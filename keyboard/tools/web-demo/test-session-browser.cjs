// Run build-session.sh first. Serve only staged resources on a private fake origin.
const assert = require('node:assert/strict');
const fs = require('node:fs'), path = require('node:path');
const { chromium } = require('playwright');
const root = path.resolve(__dirname, '../../../build/bizic-session/keyboard');
(async () => {
  const executablePath = process.env.CHROMIUM_EXECUTABLE ||
    ['/usr/bin/google-chrome', '/usr/bin/chromium'].find(p => fs.existsSync(p));
  const browser = await chromium.launch({executablePath});
  try {
    const page = await browser.newPage({viewport:{width:1280,height:900}});
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.route('**/*', route => {
      const { origin, pathname } = new URL(route.request().url());
      if (origin !== 'https://bizic.invalid' || !/^\/keyboard\/[\w.-]*$/.test(pathname))
        return route.abort();
      const file = pathname.slice('/keyboard/'.length) || 'index.html';
      return route.fulfill({path:path.join(root, file)});
    });
    await page.goto('https://bizic.invalid/keyboard/');
    await page.locator('#engineLoad').waitFor({state:'hidden',timeout:90000});
    const draft = page.locator('#draft');
    await draft.fill('chirou');
    const card = page.locator('#candidates .word').filter({hasText:'sǐ gá'}).first();
    await card.waitFor();
    assert.equal(await card.locator('small').innerText(), '吃肉‹组›');
    assert.doesNotMatch(await card.innerText(), /组合|w2059|w684/);
    if (process.argv[2]) await page.screenshot({path:process.argv[2]});
    await card.click();
    assert.equal(await page.evaluate(() => output.value), 'sǐ gá');
    assert.equal(await page.evaluate(() => editorContext().ids.split(' ').slice(-2).join(' ')), 'w2059 w684');
    await draft.fill('chidongxi');
    const whole = page.locator('#candidates .word').filter({hasText:'yě gá'}).first();
    assert.doesNotMatch(await whole.locator('small').innerText(), /‹组›/);
    await whole.click();
    assert.equal(await page.evaluate(() => editorContext().ids.split(' ').at(-1)), 'han-tujia-85-f8914bb80cee28');
    assert.deepEqual(await page.evaluate(() => {
      const row = core.reverseChinese('chirou', 0, 1, '', false).find(c => c.ids === 'w2059 w684');
      return [row.short, row.sessionChoice.shortMeaning, row.sessionChoice.composed, row.sessionChoice.lexemeIds];
    }), ['吃肉‹组›', '吃肉', true, 'w2059 w684']);
    await page.locator('#ipaMode').click();
    await page.locator('#ipa-shortcuts').check();
    await draft.pressSequentially('m:35ng:55');
    assert.equal(await page.locator('#candidates .word strong').first().innerText(), 'm̩³⁵ŋ̍⁵⁵');
    await draft.fill('');
    await page.locator('#ipa-physical').check();
    assert(!(await page.locator('#ipa-shortcuts').isChecked()));
    const special = {'<':'Backspace', '>':'Tab', ']':'ArrowDown', '[':'ArrowUp'};
    const traces = fs.readFileSync(path.join(__dirname,'../../rime/ipa-typing.tsv'),'utf8').trim().split(/\r?\n/);
    for(const trace of traces){
      const [keys,expected] = trace.split('\t');
      await page.evaluate(()=>{output.value='';output.setSelectionRange(0,0)});
      await draft.focus();
      for(const key of keys)await page.keyboard.press(special[key]||key);
      assert.equal(await draft.inputValue(),expected,keys);
      if(process.argv[2] && keys==='nga35n]]['){
        await page.screenshot({path:path.join(path.dirname(process.argv[2]),'ipa.png')});
      }
      await page.keyboard.press('Space');
      assert.equal(await page.evaluate(()=>output.value),expected,keys);
      assert.equal(await draft.inputValue(),'',keys);
    }
    console.log('PASS: Chromium physical IPA keyboard previews and commits',traces.length);
    assert.deepEqual(errors, []);
    console.log('PASS: Chromium commit of generated and dictionary OV choices with exact source IDs');
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
