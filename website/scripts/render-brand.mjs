// Run from website/ with the path to the trusted local StudyMD design package.
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import puppeteer from 'puppeteer';

const folder = process.argv[2];
if (!folder) throw new Error('Supply a StudyMD design folder containing mark.svg and the three screens.');
const fonts = await Promise.all(['inter', 'lora'].map(async family => {
  const data = await readFile(`node_modules/@fontsource-variable/${family}/files/${family}-latin-wght-normal.woff2`, 'base64');
  return `@font-face {font-family: ${family}; font-weight: 400 700; src: url(data:font/woff2;base64,${data})}`;
}));
const browser = await puppeteer.launch();
try {
  const page = await browser.newPage();
  await page.setJavaScriptEnabled(false);
  await page.setOfflineMode(true);
  for (const name of ['mark', 'library', 'reader', 'themes']) {
    const svg = await readFile(join(folder, name + '.svg'), 'utf8');
    const logo = name === 'mark';
    await page.setViewport(logo ? {width: 180, height: 180} : {width: 390, height: 844, deviceScaleFactor: 2});
    await page.setContent(`<!doctype html><style>${fonts.join('')}body{margin:0}body>svg{display:block;width:100vw;height:100vh}</style>${svg}`);
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({path: 'public/' + name + '.png', omitBackground: true});
  }
} finally {
  await browser.close();
}
