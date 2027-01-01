<div align="center">

# Skim

### Read what your AI wrote. Instantly.

<video src="https://github.com/user-attachments/assets/0900f307-c365-49f7-a841-f37556aa8a82" width="860" controls autoplay loop muted playsinline>
  <img width="860" src="promo/png/01-hero.png" alt="Skim rendering a markdown plan with a table-of-contents sidebar and scrollspy">
</video>

Beautiful Markdown in your browser. Local files, URLs, and everything your AI agents keep writing.

A free, open-source **Markdown viewer and reader** browser extension for **Chrome, Firefox, Edge, Brave, Opera, Vivaldi, and Arc**. Render `.md` files, local Markdown, GitHub READMEs, and raw Markdown URLs into clean, formatted pages with GitHub Flavored Markdown, KaTeX math, Mermaid diagrams, syntax highlighting, and live reload. All offline, no data collected.

<br>

[![Visit skim.md][visit-badge]][site]
&nbsp;
[![Open the reader][reader-badge]][reader]

<br>

**Add to your browser**

[![Add to Chrome][chrome-badge]][chrome-store]
&nbsp;
[![Add to Firefox][firefox-badge]][firefox-store]
&nbsp;
[![Add to Edge][edge-badge]][edge-store]

[Every install option →][install-all]

<br>

[![MIT](https://img.shields.io/badge/License-MIT-8b7cff.svg)](#license)
[![Version 2.3.0](https://img.shields.io/badge/version-2.3.0-informational)](#)
[![No data collected](https://img.shields.io/badge/data%20collected-none-brightgreen)](#)

</div>

---

<div align="center">

### Writes while you read.

<img width="820" src="promo/png/02-autoreload.png" alt="Terminal writing plan.md on the left, Skim live-reloading the rendered view on the right">

Skim watches the file and re-renders in place the moment it changes.

<br>

### Math and diagrams. Offline.

<img width="820" src="promo/png/04-math-mermaid.png" alt="KaTeX math and a mermaid pipeline diagram rendered offline">

KaTeX and Mermaid, rendered locally. Nothing leaves your machine.

<br>

### Quizzes, hidden in your notes.

<img width="820" src="promo/png/06-quiz.png" alt="A quiz rendered in a resizable side pane next to the document, with Hebrew text, LaTeX math, a hint, and a question palette">

Embed choice quizzes in any `.md` file with an invisible `<!-- SKIM-QUIZ -->` comment. Other renderers show nothing; Skim renders a resizable quiz pane with hints, scoring, and review. Markdown, LaTeX, and RTL text all work inside questions. See [SKIM-QUIZ-PROTOCOL.md](SKIM-QUIZ-PROTOCOL.md), or copy the protocol from the popup and hand it to your AI agent.

<br>

### Every feature. Free.

<img width="820" src="promo/png/05-free.png" alt="Skim's features, all free — no Pro tier, no paywall, no account">

No Pro tier, no paywall, no account.

</div>

---

## Install

<div align="center">

[![Add to Chrome][chrome-badge]][chrome-store]
&nbsp;
[![Add to Firefox][firefox-badge]][firefox-store]
&nbsp;
[![Add to Edge][edge-badge]][edge-store]

Prefer not to install? Open any file in the online reader at **[skim.md/viewer][reader]**.
Every option, per browser, lives at **[skim.md/install][install-all]**.

<img width="640" src="promo/png/03-file-access.png" alt="Onboarding that walks you through enabling Allow access to file URLs">

</div>

<details>
<summary><b>Install unpacked (from source)</b></summary>

<br>

The repo ships a built `dist/` and `vendor/`, so no build is needed.

1. Open `chrome://extensions`
2. Enable **Developer mode** (top right)
3. **Load unpacked** → select this folder

To read local `.md` files, the popup walks you through the one switch it needs: "Allow access to file URLs" in Chrome, or "Access local files on your computer" in Firefox 153 and later (Add-ons and themes, Skim, Permissions and data).

</details>

<details>
<summary><b>Quiz skill for Claude Code and other agents</b></summary>

<br>

Ask your agent to "add a quiz to these notes" and it writes an interactive quiz into the markdown file, hidden in an HTML comment. Every other viewer shows a normal document; Skim shows the quiz. The skill is in [`skills/skim-markdown-quiz/SKILL.md`](skills/skim-markdown-quiz/SKILL.md), and the full format is the [Skim Quiz Protocol](SKIM-QUIZ-PROTOCOL.md).

```sh
mkdir -p ~/.claude/skills/skim-markdown-quiz
curl -fsSL https://raw.githubusercontent.com/skim-md/skim/main/skills/skim-markdown-quiz/SKILL.md \
  -o ~/.claude/skills/skim-markdown-quiz/SKILL.md
```

</details>

<details>
<summary><b>Everything Skim does</b></summary>

<br>

- **GitHub-flavored Markdown** — tables, task lists, strikethrough, autolinks.
- **KaTeX math** — `$inline$`, GitHub's `` $`inline`$ `` and `$$block$$`, plus bare LaTeX environments (`\begin{align}…`), rendered offline. Double-click any formula to copy its LaTeX.
- **Syntax-highlighted code** with a copy button on every block.
- **Mermaid diagrams** — ` ```mermaid ` fences render as diagrams, lazy-loaded so pages without them pay nothing.
- **YAML frontmatter** rendered as a clean header card instead of raw `---` text.
- **Auto-reload** — re-renders in place when the file changes on disk, with fallback transports and a silent failure mode so it never breaks the page.
- **Copy for AI** — turn the whole rendered document back into clean markdown, ready to paste into your next prompt.
- **Table of contents** sidebar with scrollspy.
- **Light and dark themes** with six color schemes (grape, rosé, ocean, sunset, forest, mono), plus density, a serif or sans font, plain headings if you prefer them without the `##` marks, and a zen mode that hides the sidebar. Synced across devices via `chrome.storage.sync`.
- **Reading zoom** (opt-in).
- **Hebrew/English bidi** — each block picks its own text direction for mixed RTL/LTR documents.
- **Raw source view** and **copy-selection-as-markdown**.
- **Print / export to PDF** with a real print layout: page margins, an optional numbered contents page, and headings kept with their text.
- **Standalone HTML export** to a single self-contained file, fonts, math and diagrams inlined, so it opens anywhere offline.
- **Tab / Shift+Tab** to step through the document block by block (and through table rows).
- **Vim keys** — `j` / `k` scroll a line with eased motion, `gg` / `G` jump to the start or end, `Esc` clears the cursor. Honors reduced-motion.
- **Render clipboard as MD** — one button in the popup opens copied markdown in a full Skim tab. Reload it to re-read the clipboard.
- **Folder view** — enhances `file://` directory listings, plus a Folder button to jump to a file's containing folder.
- **Force-render from the popup** — turn any page into a rendered markdown view on demand.
- **Robust encoding handling** — UTF-8/UTF-16 BOM detection, windows-1252/1255 heuristics for undeclared legacy encodings.
- **Large-file guard** so huge documents don't lock up the tab.

Supported: `.md`, `.markdown`, `.mdown`, `.mkd`, `.mkdn`, `.mdx`, from `file://` and from `http(s)://` when the server sends the file as plain text (most static hosts, including GitHub raw and CDNs, do).

</details>

<details>
<summary><b>How it works</b></summary>

<br>

Skim only acts when Chrome is showing a markdown file as plain text (both `file://` and most static hosts serve `.md` as `text/plain` or `text/markdown`). A content script:

1. Detects the plaintext markdown page and its encoding (`src/detect.js`, `src/encoding.js`).
2. Extracts the raw source, pulls out YAML frontmatter (`src/frontmatter.js`), parses with `marked`, renders math with KaTeX, highlights code with highlight.js, and sanitizes the result with DOMPurify (`src/render.js`, `src/table.js`).
3. Replaces the page with a styled article and mounts the UI: TOC, toolbar, theme/zoom, copy buttons, print, Copy-for-AI (`src/ui.js`, `src/main.js`, `src/nav.js`, `src/print.js`, `src/copy-markdown.js`, `src/skim.css`).
4. Watches the file for changes and re-renders in place (`src/reload.js`).

Markdown served as `text/html` or as a forced download is **not** intercepted. Mermaid renders from a separate, lazily-loaded bundle (`src/mermaid.js`, `src/mermaid-entry.js`). A separate content script (`src/folder.js`) enhances `file://` directory listings. The popup, options, and onboarding pages share a settings module (`src/settings.js`) backed by `chrome.storage.sync`.

</details>

<details>
<summary><b>Build &amp; develop</b></summary>

<br>

The repo ships a built `dist/` and `vendor/`, so installing unpacked needs no build. To rebuild after editing `src/`:

```bash
npm install
npm run build            # bundle content scripts + vendor KaTeX/mermaid assets
npm test                 # run the unit tests (node --test)
npm run size             # check the shipped package against its size budget
node scripts/preview.mjs examples/sample.md   # write preview.html to eyeball
```

</details>

---

<div align="center">

**MIT** · No data collected · [github.com/skim-md/skim](https://github.com/skim-md/skim)

</div>

<sub>Skim is a markdown viewer, markdown reader, and markdown preview extension for the browser: a markdown viewer for Chrome, a markdown reader for Firefox, and a README viewer for Edge, Brave, Opera, Vivaldi, and Arc. Use it to open, view, preview, and render `.md` and `.markdown` files locally, read GitHub Flavored Markdown (GFM) offline, render Mermaid diagrams and LaTeX / KaTeX math, syntax-highlight code, and read the plans, specs, and docs written by AI coding agents like Claude, ChatGPT, Cursor, and Copilot. A free, open-source, privacy-friendly alternative to pasting markdown into an online viewer.</sub>

<!-- link & badge references -->

[site]: https://skim.md
[reader]: https://skim.md/viewer
[install-all]: https://skim.md/install
[chrome-store]: https://chromewebstore.google.com/detail/skim-%E2%80%94-markdown-viewer-re/feeikgjlekgeepjljmnifkbnpcnflcmd
[firefox-store]: https://addons.mozilla.org/en-US/firefox/addon/skim-markdown-viewer-reader/
[edge-store]: https://chromewebstore.google.com/detail/skim-%E2%80%94-markdown-viewer-re/feeikgjlekgeepjljmnifkbnpcnflcmd

[visit-badge]: https://img.shields.io/badge/-Visit%20skim.md-8b7cff?style=for-the-badge&logoColor=white
[reader-badge]: https://img.shields.io/badge/-Open%20the%20reader-7C6CF0?style=for-the-badge&logo=markdown&logoColor=white
[chrome-badge]: https://img.shields.io/badge/-Add%20to%20Chrome-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white
[firefox-badge]: https://img.shields.io/badge/-Add%20to%20Firefox-FF7139?style=for-the-badge&logo=firefoxbrowser&logoColor=white
[edge-badge]: https://img.shields.io/badge/-Add%20to%20Edge-0078D7?style=for-the-badge&logo=data%3Aimage%2Fsvg%2Bxml%3Bbase64%2CPHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iI2ZmZiI%2BPHBhdGggZD0iTTIxLjg2IDE3Ljg2cS4xNCAwIC4yNS4xMi4xLjEzLjEuMjV0LS4xMS4zM2wtLjMyLjQ2LS40My41My0uNDQuNXEtLjIxLjI1LS4zOC40MmwtLjIyLjIzcS0uNTguNTMtMS4zNCAxLjA0LS43Ni41MS0xLjYuOTEtLjg2LjQtMS43NC42NHQtMS42Ny4yNHEtLjkgMC0xLjY5LS4yOC0uOC0uMjgtMS40OC0uNzgtLjY4LS41LTEuMjItMS4xNy0uNTMtLjY2LS45Mi0xLjQ0LS4zOC0uNzctLjU4LTEuNi0uMi0uODMtLjItMS42NyAwLTEgLjMyLTEuOTYuMzMtLjk3Ljg3LTEuOC4xNC45NS41NSAxLjc3LjQxLjgyIDEuMDIgMS41LjYuNjggMS4zOCAxLjIxLjc4LjU0IDEuNjQuOS44Ni4zNiAxLjc3LjU2LjkyLjIgMS44LjIgMS4xMiAwIDIuMTgtLjI0IDEuMDYtLjIzIDIuMDYtLjcybC4yLS4xLjItLjA1em0tMTUuNS0xLjI3cTAgMS4xLjI3IDIuMTUuMjcgMS4wNi43OCAyLjAzLjUxLjk2IDEuMjQgMS43Ny43NC44MiAxLjY2IDEuNC0xLjQ3LS4yLTIuOC0uNzQtMS4zMy0uNTUtMi40OC0xLjM3LTEuMTUtLjgzLTIuMDgtMS45LS45Mi0xLjA3LTEuNTgtMi4zM1QuMzYgMTQuOTRRMCAxMy41NCAwIDEyLjA2cTAtLjgxLjMyLTEuNDkuMzEtLjY4LjgzLTEuMjMuNTMtLjU1IDEuMi0uOTYuNjYtLjQgMS4zNS0uNjYuNzQtLjI3IDEuNS0uMzkuNzgtLjEyIDEuNTUtLjEyLjcgMCAxLjQyLjEuNzIuMTIgMS40LjM1LjY4LjIzIDEuMzIuNTcuNjMuMzUgMS4xNi44My0uMzUgMC0uNy4wNy0uMzMuMDctLjY1LjIzdi0uMDJxLS42My4yOC0xLjIuNzQtLjU3LjQ2LTEuMDUgMS4wNC0uNDguNTgtLjg3IDEuMjYtLjM4LjY3LS42NSAxLjM5LS4yNy43MS0uNDIgMS40NC0uMTUuNzItLjE1IDEuMzh6TTExLjk2LjA2cTEuNyAwIDMuMzMuMzkgMS42My4zOCAzLjA3IDEuMTUgMS40My43NyAyLjYyIDEuOTMgMS4xOCAxLjE2IDEuOTggMi43LjQ5Ljk0Ljc2IDEuOTYuMjggMSAuMjggMi4wOCAwIC44OS0uMjMgMS43LS4yNC44LS42OSAxLjQ4LS40NS42OC0xLjEgMS4yMi0uNjQuNTMtMS40NS44OC0uNTQuMjQtMS4xMS4zNi0uNTguMTMtMS4xNi4xMy0uNDIgMC0uOTctLjAzLS41NC0uMDMtMS4xLS4xMi0uNTUtLjEtMS4wNS0uMjgtLjUtLjE5LS44NC0uNS0uMTItLjA5LS4yMy0uMjQtLjEtLjE2LS4xLS4zMyAwLS4xNS4xNi0uMzUuMTYtLjIuMzUtLjUuMi0uMjguMzYtLjY4LjE2LS40LjE2LS45NSAwLTEuMDYtLjQtMS45Ni0uNC0uOTEtMS4wNi0xLjY0LS42Ni0uNzQtMS41Mi0xLjI4LS44Ni0uNTUtMS43OS0uODktLjg0LS4zLTEuNzItLjQ0LS44Ny0uMTQtMS43Ni0uMTQtMS41NSAwLTMuMDYuNDVULjk0IDcuNTVxLjcxLTEuNzQgMS44MS0zLjEzIDEuMS0xLjM4IDIuNTItMi4zNVE2LjY4IDEuMSA4LjM3LjU4cTEuNy0uNTIgMy41OC0uNTJaIi8%2BPC9zdmc%2B
