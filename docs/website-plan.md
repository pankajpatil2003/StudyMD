# Website and release plan

[Project home](../README.md)

## First visitor journey

A student should be able to preview a chapter, understand offline import and find the latest verified Android release on a phone. Until a build exists, the primary action opens the [sample](../examples/networks.md). Avoid inactive download buttons and unverified screenshots.

## Build order

1. Start with the GitHub README, [reader guide](reader-guide.md) and example. Test links from a signed-out mobile browser after publication.
2. When the public pages grow, create an Astro static site in `website/`. Reuse the Markdown guides as content. Add Starlight if navigation and documentation search become useful. Keep the reader itself outside the site for this milestone.
3. Design Home, Guide, Examples, Releases, Privacy and Support pages. Each should have a clear next action. Include keyboard navigation, descriptive image text and a layout that works at 360 px and at enlarged text sizes.
4. Build a preview for GitHub Pages under the project base path `/StudyMD/`. Test links, images and direct page reloads under that prefix. Check case-sensitive paths before deploying from the repository's actual default branch.
5. Publish the site only after reviewing the preview. Use a visible version label with links to release notes and older versions. Review the privacy page against the actual app and site behavior before publishing it.

## Release checklist

- [ ] Receive an approved signed APK, version, checksum, release notes and applicable license notices.
- [ ] Attach the APK and checksum to a draft GitHub Release. Keep large release binaries out of Git history.
- [ ] Include any required corresponding source or source access instructions for that build. The automatic website archive cannot substitute for mobile source.
- [ ] State supported devices, installation steps, known issues and any migration or backup instructions.
- [ ] Test a clean install, upgrade and offline sample import on an Android device. Compare the downloaded checksum with the approved build.
- [ ] Publish after review. Verify download access without signing in and update the guide to reflect actual controls.
- [ ] If a build is defective, mark the affected version, update the download destination and explain recovery. Check data compatibility before suggesting an older build.
