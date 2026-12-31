import { unified } from 'unified';
import parse from 'remark-parse';
import gfm from 'remark-gfm';
import math from 'remark-math';
import toHtml from 'remark-rehype';
import katex from 'rehype-katex';
import highlight from 'rehype-highlight';
import stringify from 'rehype-stringify';
import puppeteer from 'puppeteer';
import { renderMermaid } from '@mermaid-js/mermaid-cli';
import { base } from './site';

// Only process the repository's own study material.
function studyContent() {
  return async (tree) => {
    const links = new Map([
      ['../README.md', base],
      ['../examples/networks.md', base + 'examples/'],
    ]);
    for (const node of tree.children) {
      if (node.type === 'paragraph') {
        for (const child of node.children) {
          if (child.type === 'link' && links.has(child.url)) child.url = links.get(child.url);
        }
      }
      if (node.type !== 'code' || node.lang !== 'mermaid') continue;
      const browser = await puppeteer.launch();
      try {
        const { data, desc } = await renderMermaid(browser, node.value, 'svg', { fontEmbed: false });
        Object.assign(node, {
          type: 'image',
          alt: desc || 'TCP handshake from client to server and back, described above',
          url: 'data:image/svg+xml;base64,' + Buffer.from(data).toString('base64'),
        });
      } finally {
        await browser.close();
      }
    }
  };
}

const processor = unified().use(parse).use(gfm).use(math).use(studyContent)
  .use(toHtml).use(katex).use(highlight).use(stringify);

export async function renderChapter(markdown) {
  return String(await processor.process(markdown));
}
