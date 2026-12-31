# <img src="website/public/mark.png" width="36" height="36" alt=""> StudyMD

StudyMD is an Android reader for studying Markdown notes offline. Import a chapter, follow a diagram, and pick up where you left off after revising your notes.

**Android Public Beta 1 is available.** [Download the signed APK](https://github.com/pankajpatil2003/StudyMD/releases/download/v0.1.0-beta.1/StudyMD-0.1.0-beta.1.apk) for Android 7.0 or later (114 MiB). [Installation and checksum](https://github.com/pankajpatil2003/StudyMD/releases/tag/v0.1.0-beta.1) · [Beta terms](BETA-TERMS.md)

[Visit StudyMD](https://pankajpatil2003.github.io/StudyMD/) · [Read the sample chapter](examples/networks.md) · [Reader guide](docs/reader-guide.md) · [Releases](https://github.com/pankajpatil2003/StudyMD/releases)

## Design preview

<p>
  <img src="website/public/library.png" width="31%" alt="Library with five study notes and a shortcut to resume Transformer Models">
  <img src="website/public/reader.png" width="31%" alt="Self-attention lesson with a formula and a diagram">
  <img src="website/public/themes.png" width="31%" alt="Reading settings with eight light and dark themes">
</p>

These mockups show the planned Library, Reader and reading themes. The [website](website/) includes an animated tour and an interactive chapter excerpt where you can try all eight palettes.

## Try a chapter

Open [Computer networks](examples/networks.md) and trace the three messages in a TCP handshake. Then use the table to work out how long a 1,500-byte payload takes to enter a 12 Mbps link. Check your result against the Python example and the answer at the end.

To adapt the chapter for your own course, download the raw Markdown file and follow the [formatting checklist](docs/reader-guide.md#formatting-checklist).

## Run the website locally

This repository contains the Astro website, guides and sample notes. The mobile app is developed separately.

From the repository root, use Node.js 24.19 and npm to install dependencies, build the site, run the browser tests and start a local preview.

```sh
cd website
npm ci
npm test
npm run preview
```

Open the URL printed by Astro under `/StudyMD/`. For live editing, run `npm run dev`. See the [website setup guide](website/README.md) for Chrome setup and the [release plan](docs/website-plan.md) for publication checks.

## Downloads and support

Look for the signed APK and checksum under **Assets** in [GitHub Releases](https://github.com/pankajpatil2003/StudyMD/releases). The automatic ZIP and TAR archives contain repository files and cannot install the app.

[Report an issue](https://github.com/pankajpatil2003/StudyMD/issues) with steps to reproduce the problem, your device and browser or app version, and a short fictional example. Keep personal notes and sensitive details out of public reports.

The [MIT license](LICENSE) covers the original website code. Each mobile release carries its own distribution terms.
