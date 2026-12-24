**English** | [中文](README.md)

# GitHub Back to Top

A lightweight userscript that adds a "Back to Top" button to GitHub pages. After the page has been scrolled down a certain distance, the button fades in at the bottom-right corner; clicking it returns the page to the top.

<p align="center">
  <a href="https://greasyfork.org/en/scripts/587799-github-back-to-top"><img src="https://img.shields.io/badge/version-1.1.0-blue" alt="Version"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-green" alt="License"></a>
</p>

## Features

- **Scroll-triggered**: after the page is scrolled down more than 300px, a round up-arrow button fades in at the bottom-right corner; it hides again near the top.
- **One-click return**: clicking the button scrolls smoothly back to the top; if the system enables "reduce motion", it jumps immediately instead.
- **Theme-aware**: adapts to GitHub's light and dark interfaces, keeping the visual style consistent with the page.
- **Survives in-site navigation**: keeps working when switching between repository pages, Issues, Pull Requests and similar pages.
- **Adapts to the new page structure**: when the content area scrolls inside the page, it still detects the scroll position correctly, so the button never fails to appear.
- **Unobtrusive**: while hidden, the button is not visible, not clickable and not reachable via the Tab key.
- **Lightweight and dependency-free**: no third-party dependencies, no data collection and no external network requests.

## Installation

### Install from Greasy Fork (recommended)

1. Install the [Tampermonkey](https://www.tampermonkey.net/) or [Violentmonkey](https://violentmonkey.github.io/) userscript manager in your browser.
2. Open [GitHub Back to Top](https://greasyfork.org/en/scripts/587799) and click "Install this script".

> [!TIP]
> The script updates automatically when a new version is released; no manual action is required.

### Manual installation

1. A userscript manager is required as well.
2. Create a new script in the manager, paste the entire contents of [`github-back-to-top.user.js`](github-back-to-top.user.js) and save; alternatively, drag the file into the manager to install it.

> [!TIP]
> Manually installed versions do not update automatically; replace the file yourself when a new version is released.

## Compatibility

- **Browsers**: modern browsers such as Chrome, Edge, Firefox and Safari.
- **Userscript managers**: Tampermonkey and Violentmonkey.
- **Site**: all of `github.com`, including repository pages, Issues, Pull Requests, the dashboard and search results.

## License

[MIT](LICENSE) © l3e0x7b
