import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { preview } from 'astro';
import puppeteer from 'puppeteer';

test('StudyMD static preview', async t => {
  const server = await preview({ server: { host: '127.0.0.1' } });
  t.after(() => server.stop());
  const browser = await puppeteer.launch();
  t.after(() => browser.close());
  const page = await browser.newPage();
  const root = 'http://127.0.0.1:' + server.port + '/StudyMD/';
  const paths = ['', 'guide/', 'examples/', 'privacy/', 'support/', 'releases/'];
  const errors = [];
  page.on('response', res => { if (!res.ok() && res.status() !== 304) errors.push(res.url()); });
  const mobileContext = await browser.createBrowserContext();
  const phone = await mobileContext.newPage();
  await phone.emulateMediaFeatures([{name: 'prefers-reduced-motion', value: 'no-preference'}]);
  await phone.setViewport({ width: 320, height: 800, isMobile: true, hasTouch: true });
  await phone.goto(root);
  for (const width of [320, 360, 375, 390, 412, 430]) {
    await phone.setViewport({ width, height: 800, isMobile: true, hasTouch: true });
    const pageWidth = await phone.evaluate(async () => {
      await document.fonts.ready;
      const [orbit] = document.querySelector('.orbit').getAnimations({ subtree: true });
      // A rotating square reaches its widest bounds at 45 degrees.
      orbit.pause();
      orbit.currentTime = orbit.effect.getTiming().duration / 8;
      return document.documentElement.scrollWidth;
    });
    assert.equal(pageWidth, width, 'Product animation overflow at ' + width + 'px');
  }
  await mobileContext.close();
  for (const path of paths) {
    await page.setViewport({ width: 360, height: 800 });
    assert.equal((await page.goto(root + path)).status(), 200);
    assert.ok([200, 304].includes((await page.reload()).status()));
    const mark = root + 'mark.png';
    assert.equal(await page.$eval('.brand img', img => img.src), mark);
    assert.equal(await page.$eval('.brand img', img => img.naturalWidth), 180);
    for (const rel of ['icon', 'apple-touch-icon']) {
      assert.equal(await page.$eval(`link[rel="${rel}"]`, link => link.href), mark);
    }
    const links = await page.$$eval('a', els => els.map(el => el.href));
    if (!path || path === 'releases/') {
      const download = await page.$eval('main a.button', link => link.href);
      assert.equal(download, 'https://github.com/pankajpatil2003/StudyMD/releases/download/v0.1.0-beta.1/StudyMD-0.1.0-beta.1.apk');
      assert.match(await page.$eval('#apk-info', el => el.textContent), /114 MiB/);
    }
    await page.keyboard.press('Tab');
    assert.equal(await page.evaluate(() => document.activeElement.hash), '#main');
    await page.keyboard.press('Enter');
    assert.equal(await page.evaluate(() => document.activeElement.id), 'main');
    const menuVisible = () => page.$eval('#main-nav', nav => nav.offsetHeight > 0);
    assert.equal(await menuVisible(), false);
    await page.click('.nav-toggle');
    assert.equal(await menuVisible(), true);
    assert.equal(await page.$eval('#main-nav [aria-current]', a => a.href), root + path);
    await page.keyboard.press('Tab');
    assert.equal(await page.evaluate(() => document.activeElement.closest('nav')?.id), 'main-nav');
    await page.keyboard.press('Escape');
    assert.equal(await menuVisible(), false);
    assert.ok(await page.$('.nav-toggle:focus[aria-expanded="false"]'));
    for (const link of links) {
      if (link.startsWith('https://github.com/')) continue;
      assert.ok([...paths, 'networks.md'].some(p => link.split('#')[0] === root + p), link);
    }
    if (!path) {
      const selected = () => page.$eval('.tour [aria-pressed="true"]', el => el.textContent);
      await page.evaluate(() => document.querySelector('.tour').scrollIntoView());
      await page.waitForSelector('.tour.playing');
      await page.waitForSelector('.tour button:nth-child(2)[aria-pressed="true"]', {timeout: 8000});
      await page.click('.tour button:nth-child(3)');
      assert.equal(await selected(), 'Themes');
      assert.ok(await page.$('.toggle[aria-label="Play preview"]'));
      await page.click('.toggle');
      await page.waitForSelector('.tour.playing');
      await page.evaluate(() => document.querySelector('footer').scrollIntoView());
      await page.waitForSelector('.tour:not(.playing)');
      await page.emulateMediaFeatures([{name:'prefers-reduced-motion', value:'reduce'}]);
      await page.reload();
      await page.waitForSelector('.controls:not([hidden])');
      assert.ok(await page.$('.toggle[aria-label="Play preview"]'));
      await page.click('.tour button:nth-child(2)');
      assert.equal(await selected(), 'Reader');
      assert.equal(await page.$eval('.tour', el => el.getAnimations({subtree:true}).length), 0);
      assert.ok(await page.$$eval('.display img', imgs => imgs.length === 3 && imgs.every(img => img.naturalWidth === 780 && img.naturalHeight === 1688)));
      assert.equal(await page.$$eval('.themes input', inputs => inputs.length), 8);
      await page.click('input[value="Midnight"]');
      assert.equal(await page.$eval('.excerpt', el => getComputedStyle(el).backgroundColor), 'rgb(16, 25, 41)');
      await page.click('summary');
      assert.match(await page.$eval('details[open] code', el => el.textContent), /sequenceDiagram/);
      assert.ok(await page.$$eval('img', imgs => imgs.every(img => img.naturalWidth > 0)));
    }
    if (path === 'examples/') {
      assert.ok(await page.$('article img[alt], article svg'));
      assert.ok(await page.$eval('article img', img => img.naturalWidth > 0));
      for (const part of ['table', '.katex-display', 'pre .hljs-number']) assert.ok(await page.$(part), part);
    }
    for (const size of [18, 36]) {
      await page.evaluate(px => { document.documentElement.style.fontSize = px + 'px'; }, size);
      const width = await page.evaluate(() => document.documentElement.scrollWidth);
      assert.equal(width, 360, path + ' at ' + size + 'px is ' + width + 'px wide');
    }
  }
  await page.setViewport({ width: 390, height: 844, hasTouch: true });
  await page.goto(root);
  await page.tap('.nav-toggle');
  await page.tap('main h1');
  assert.equal(await page.$('#main-nav').then(nav => nav.isVisible()), false);
  await page.tap('.nav-toggle');
  await Promise.all([page.waitForNavigation(), page.tap('#main-nav a:nth-child(2)')]);
  assert.equal(page.url(), root + 'guide/');
  await page.tap('.nav-toggle');
  await page.setViewport({ width: 1024, height: 768, hasTouch: true });
  await page.waitForSelector('.nav-toggle[aria-expanded="false"]', { hidden: true });
  assert.ok(await page.$eval('#main-nav', nav => nav.offsetHeight > 0));
  for (const width of [769, 1024, 1440]) {
    await page.setViewport({ width, height: 800, hasTouch: true });
    const layout = await page.evaluate(() => {
      const brand = document.querySelector('.brand').getBoundingClientRect();
      const nav = document.querySelector('#main-nav').getBoundingClientRect();
      const rows = new Set([...document.querySelectorAll('#main-nav a')].map(a => a.offsetTop));
      return { gap: nav.left - brand.right, center: nav.left + nav.width / 2, rows: rows.size };
    });
    assert.ok(layout.gap >= 20);
    assert.equal(layout.rows, 1);
    if (width >= 1024) assert.ok(Math.abs(layout.center - width / 2) < 1);
  }
  await page.setViewport({ width: 320, height: 640, hasTouch: true });
  await page.waitForSelector('#main-nav', { hidden: true });
  await page.setJavaScriptEnabled(false);
  await page.reload();
  assert.ok(await page.$eval('#main-nav', nav => nav.offsetHeight > 0));
  assert.deepEqual(errors, []);
  const raw = await fetch(root + 'networks.md');
  assert.equal(await raw.text(), await readFile('../examples/networks.md', 'utf8'));
});
