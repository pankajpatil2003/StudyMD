# StudyMD website

Run these commands in `website/` with Node 24.19 and npm.

```sh
npm ci
npm test
npm run preview
```

Open the printed local URL under `/StudyMD/`. Use `npm run dev` for live edits.
Puppeteer needs its Chrome installation for both Mermaid rendering and browser tests.
If npm skipped that download, run `npx puppeteer browsers install chrome`.

The guide and sample come from `../docs/reader-guide.md` and `../examples/networks.md`.
Only render trusted repository content. The static build includes the downloadable Markdown,
diagram, highlighted code, and local math fonts.

Review the preview and privacy text against the release plan before publishing.
The [Pages workflow](../.github/workflows/pages.yml) builds and tests each push to
`master` before publishing `website/dist` to [StudyMD](https://pankajpatil2003.github.io/StudyMD/).
