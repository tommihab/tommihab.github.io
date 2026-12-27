# Agent instructions — Tommi Haberstock ePortfolio

## Scope and priorities
- This is the personal academic portfolio at https://tommihab.github.io/, published from `master` via GitHub Pages/Jekyll.
- Read [ARCHITECTURE.md](ARCHITECTURE.md) before touching navigation, translations, SEO, global CSS, or the globe.
- Use small, targeted edits to the current source. Avoid framework migrations, unrelated redesigns and wholesale rewrites. Preserve the existing visual style, layout, mobile behaviour and dark mode.
- Do not invent qualifications, project findings, publication status, dates, affiliations, or links. Use the owner's supplied information and existing sources. Ask before changing user-facing claims or publishing new private data.

## Efficient workflow
1. Inspect the current branch and affected files; do not rely on an old rendered copy. Record the base commit.
2. Locate the shared include/data/CSS/JS first. Prefer editing the shared source over copying markup into five pages.
3. For multilingual UI/content changes, maintain English, German, Simplified Chinese, Italian and Czech; project detail articles are intentionally English-only unless translations are requested. Preserve URLs and correct language codes.
4. Keep each requested change in a small, descriptive commit. Do not force-push, rewrite history, remove unrelated files or publish unrelated work. If the owner requests rollback, revert only the relevant commit.
5. Check syntax, run the Jekyll build if available, then test affected desktop/mobile pages and deploy status. Report what actually passed; if a build/live test cannot run, say so.

## Guardrails
- The repository and rendered site are public. Never commit tokens, passwords, private keys, personal records or unapproved photos. Do not put credentials in frontend JS or Liquid.
- Keep HTTPS, local-first scripts, pinned dependencies, safe external links and the CSP/referrer policy in `_includes/head.html`. Do not loosen permissions or add trackers/CDNs/forms/iframes without a documented reason and approval.
- Keep Formspree contact submissions working; do not send live test messages unless asked. Its published form endpoint is not a private key.
- SEO: keep indexable content server-rendered, page-specific titles/descriptions, reciprocal hreflang, self-canonicals, sitemap and accurate structured data. Do not stuff keywords or claim guaranteed ranking.
- Keep sample posts unpublished and placeholder pages out of the index. Do not publish this file or ARCHITECTURE.md in the rendered site.
- Do not modify the separate Hebron StoryMap, Liminal or other repositories unless explicitly requested.

## Minimum checks before reporting
- `bundle exec jekyll build` (when Ruby/dependencies are installed); inspect `_site` without committing it.
- `node --check assets/js/<changed-file>.js`, parse changed JSON and verify all asset paths.
- Open at least one affected page via its direct URL and via in-page navigation. Verify Back/Forward, language switching, dark mode and error-free console.
- For SEO changes: one title/description/canonical, five hreflang links + x-default on translated routes only, sitemap, robots, JSON-LD.
- For security changes: check CSP console violations, icons, globe, external embedded maps, PDF links and contact form without submitting.
