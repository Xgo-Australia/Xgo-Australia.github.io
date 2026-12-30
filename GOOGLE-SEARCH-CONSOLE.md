# Google Search Console — Xgo Australia

Do this AFTER moelzy merges the PR, GitHub Pages is enabled (Settings → Pages → Deploy from branch → main → / (root) → Enforce HTTPS), and https://xgo-australia.github.io/ loads.

1. Go to https://search.google.com/search-console and sign in with moelzy's Google account.
2. Add property → URL prefix → `https://xgo-australia.github.io/`
3. Verify ownership: choose HTML tag method. Google gives a `<meta name="google-site-verification" content="...">` tag — send that tag to Xgo (it is not a password) to add to index.html head via a small PR, moelzy merges, wait for Pages to update, then click Verify. (Alternative: HTML file upload to the repo root, same PR route.)
4. Sitemaps (left menu) → enter `sitemap.xml` → Submit. Expect "Success" with 17 URLs discovered.
5. URL Inspection → enter `https://xgo-australia.github.io/` → Request Indexing. Repeat for security.html, exchange.html, defence.html, games.html, top10.html, pricing.html.
6. Check Coverage/Pages report after a few days; indexing a brand-new site typically takes days to a few weeks. No one can guarantee a Google ranking or position.
7. Also add the site link to Instagram bio (mobile app), GitHub profile/org, and Stripe business website once live — real links help Google find it.

Note: robots.txt already allows all crawlers and points to the sitemap. Canonical, Open Graph, Twitter card and schema.org structured data are on all 17 indexable pages (404.html is noindex).
