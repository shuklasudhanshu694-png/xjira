# IssueCraft — Jira Delivery Workbench

A local-first, dependency-free web application for preparing Jira descriptions, building JQL, editing Jira wiki markup, and formatting project updates. IssueCraft is an independent project and is not affiliated with Atlassian or MarkdownMe.

## Included tools

1. **Markdown ↔ Jira** — browser-side Markdown-to-Jira wiki markup and reverse conversion; supports headings, lists, inline styles, code blocks, blockquotes and simple tables.
2. **JQL builder** — builds a query from project, status, assignee, priority, issue type, updated window and sort order; basic validation and `.jql` download.
3. **Wiki markup editor** — editable source with a safe, approximate preview.
4. **Update formatter** — formats one input as Jira comment, Slack, email, stand-up and Markdown.
5. **Field guide** — quick syntax reminders.

## Run locally

No package install or build step is required. Open `index.html` in a modern browser. For the service worker/offline cache, serve the folder over localhost (for example `python -m http.server 8000`) and visit `http://localhost:8000`.

## Deploy

This is a static site. Publish the repository root to any static hosting provider (GitHub Pages, Cloudflare Pages, Netlify, or Render Static Site). Set the publish directory to the project root; there is no build command.

## Privacy and limitations

- User-entered Jira text is processed in browser JavaScript; the application does not call Jira, use OAuth, send content to an AI service, or have a backend.
- The web app can still make ordinary hosting requests to retrieve its own static files. Fonts are system-local; no external font CDN is required.
- Conversion is a best-effort formatter, not an official Jira renderer. Advanced macros, custom fields, editor-specific formatting, and tenant-specific JQL values require verification in the target Jira site.
- The preview is intentionally sanitized and approximate; it is not a full Jira renderer.
- No application analytics, third-party runtime dependencies, or account system are included.

## Project structure

```
index.html              app shell
src/styles.css         responsive UI and theme
src/app.js             tool logic and local interactions
src/favicon.svg        app icon
manifest.webmanifest    installable app metadata
sw.js                  basic offline cache
```

## Quality checks

- JavaScript syntax: `node --check src/app.js`
- Static file paths and project archive are checked during packaging.

## License

MIT. See `LICENSE`.
