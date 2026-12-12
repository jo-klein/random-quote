# Build log

One line per iteration: date · what changed · tests (pass/fail count). Append-only; the builder writes it.

2026-12-11 · Card #9 Tests and hosting: CI (ci.yml from the prototype template), Pages deploy (deploy.yml), placeholder site/index.html, Vitest + Playwright (chromium-375) setup, README live-site line and Using it, TDD APPROVED line, HISTORY TDD entry · unit 2/2 pass, browser 1/1 pass
2026-12-11 · Card #9 review fixes: dropped LOG.md placeholder line, reworded README test-running line · no tests: docs only
2026-12-11 · Card #10 The page with a random quote: site/index.html, style.css, quotes.js (20 quotes checked on Wikiquote), pick.js (pickIndex), main.js; placeholder page and tests replaced; README quotes.js row · unit 7/7 pass, browser 2/2 pass; deliberate-bug check (off-by-one in pickIndex) caught by 2 unit tests
2026-12-11 · Card #10 review fix: replaced the Theodore Roosevelt quote (he credits it to a proverb) with Poe, "All that we see or seem is but a dream within a dream.", checked on Wikiquote · unit 7/7 pass, browser 2/2 pass
2026-12-11 · Card #11 The "Another quote" button: button in index.html and style.css, pickOther in pick.js, click handling in main.js, HISTORY Build entry · unit 9/9 pass, browser 3/3 pass
2026-12-11 · Card #11 review: button text 16 px and blue #2f4fb8 as in the mockup's source; hover colour only under (hover: hover) · unit 9/9 pass, browser 3/3 pass
