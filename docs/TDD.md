# TDD — random-quote   (status: APPROVED by jo-klein, 2026-12-11)

Built from the approved [PRD](PRD.md) (revision 1). Level: prototype.

## Stack & architecture
- **What users do:** read a random quote on load (PRD 5.1); tap "Another quote" for a different one (5.2). The owner edits the quotes file and merges a PR (PRD journey 2). Not in this build: PRD section 9.
- **Rough numbers:** a handful of visitors, 20 quotes, one page of a few KB. Nothing to scale.
- **Stack:** static files on GitHub Pages, the simplest option: plain HTML, CSS and JavaScript modules, with no framework, bundler or server. Nothing is written at run time, so a server or store would have no PRD requirement behind it.
- **Files** (all in `site/`, which is exactly what gets published):
  - `index.html`: the page, which loads `style.css` and `main.js` by relative paths (`./main.js`), because Pages serves the site under `/random-quote/`.
  - `quotes.js`: the one quotes file, a module that exports a list of 20 entries `{ text, author, died, source }`. `died` is the author's year of death and `source` is the Wikiquote page the wording was checked against (PRD 5.3, 5.4).
  - `pick.js`: the logic, which never touches the page. `pickIndex(count, random)` gives a random index. `pickOther(count, current, random)` gives a random index other than `current`, by picking from the other `count − 1` indexes, so it never loops and never returns `current`. `random` defaults to `Math.random`, so tests can pass in their own.
  - `main.js`: on load it shows `quotes[pickIndex(…)]`; the button's click shows `quotes[pickOther(…)]`.
  - `style.css`: the look from the mockups. Newsreader italic for the quote and Inter for the rest, both from Google Fonts, with Georgia and the system sans-serif font as fallbacks.
- **Data:** the 20 quotes are in the repo and change only by commit. Nothing is stored at run time: no cookies, no local storage and no accounts.
- **Hosting:** GitHub Pages at https://jo-klein.github.io/random-quote/, deployed by a GitHub Actions workflow that publishes `site/` on every push to `main`. It's free for a public repo. GitHub Pages makes no preview of each PR, so each PR is tried locally with `npm start` (below).
- **CI:** GitHub Actions, from apb's prototype CI: on every PR and every push to `main`, the unit tests run, and the browser tests run unless the change is docs only. There is no build step: `npm run build` does nothing, and it stays because the CI template runs it.
- **Tools, all at exact versions in `package-lock.json`:** Node 22 (`.nvmrc`), Vitest for the unit tests, Playwright with Chromium for the browser tests, and `http-server` for `npm start` and for the browser tests' local server. `npm start` runs it with `-c-1` (caching off), so a reload during the early-look check shows the latest CSS.
- **Security:** there are no secrets. The deploy uses the workflow's own `GITHUB_TOKEN` with `pages: write` and `id-token: write`, which `actions/deploy-pages` needs. The quotes are shown with `textContent`, never as HTML.

## Test plan
| PRD check | Test | Kind |
|---|---|---|
| 5.1 Quote on load: every quote can come up | `pickIndex` over 2,000 draws reaches all 20 indexes; with a fixed `random`, it returns the expected index | unit |
| 5.1 Quote on load: visible with no click | load the page: the quote and the author are not empty and are visible | browser |
| 5.2 Never the same twice running, reaches all 20 | `pickOther` over a chain of 2,000 calls never returns `current` and reaches all 20 indexes; with `random` at 0 and at just under 1, it stays in range and never returns `current` | unit |
| 5.2 One click changes the quote | click "Another quote": the quote text differs from before; click 10 more times and it never repeats the one just shown | browser |
| 5.3 The quote list | `quotes.js` has 20 entries; `text`, `author`, `died` and `source` are filled for each; `source` starts with `https://en.wikiquote.org/`; no two `text`s are the same | unit |
| 5.4 Short and public domain | every `text` is at most 120 characters, and every `died` is before 1956 | unit |
| 5.5 Readable at 375 px | at 375 × 667, with `Math.random` stubbed by `page.addInitScript` so the longest quote loads: the page's scroll width is no more than 375 px; the button is at least 44 px tall | browser |
| 5.6 Live on GitHub Pages | after each merge to `main`, the orchestrator loads https://jo-klein.github.io/random-quote/ and checks that a quote and an author are shown (CLAUDE.md: "check the live product") | live check, not a test |

- **Browsers and widths:** the browser tests run in one browser at one width: Chromium at 375 × 667, the Playwright project `chromium-375`. The logic gets plain unit tests. Because there is only one width, no test is marked as depending on it. There is no mutation testing, property-based testing, Lighthouse speed check, size limit, accessibility or contrast check, live smoke test or rollback trial.
- **Time limits on child processes:** the only child process is the local server Playwright starts (`webServer` in `playwright.config`), with `timeout: 30_000`. Each Playwright test has the default 30 s limit, each Vitest test the default 5 s, and each CI job its `timeout-minutes`.

## Work pieces
The Tests and hosting card comes first (the cards skill adds it): CI, the Pages deploy and the go-live check. The split is the one the PRD input names.

1. **The page with a random quote, live on GitHub Pages.** It adds `site/index.html`, `style.css`, `quotes.js` with the 20 quotes picked and checked on Wikiquote, `pick.js` with `pickIndex`, and `main.js`. It covers 5.1, 5.3, 5.4, the no-sideways-scroll part of 5.5, and 5.6: when it merges, the live site shows a quote. **Early look**: it sets the look and the quotes.
   - Needs merged first: Tests and hosting.
   - What the human looks at: the live site once the card merges, or before that, `npm start` and http://localhost:8080 at phone width. One check: does a quote with its author show, and does it read well?
2. **The "Another quote" button.** It adds the button, `pickOther`, and the click handling in `main.js`. It covers 5.2 and the button-height part of 5.5.
   - Needs merged first: card 1, because it changes the same `index.html` and `main.js`.
   - What the human looks at: the live site after the merge, or `npm start` before it. One check: tap the button a few times; the quote changes each time.

The two cards can't be built at the same time, because both touch `index.html` and `main.js`.

## Risks
- **A misworded or misattributed quote.** Each quote's Wikiquote page goes in `source`, and the reviewer spot-checks a few of them against those pages in card 1.
- **The first Pages deploy fails**, because Pages isn't switched to "GitHub Actions" or the workflow lacks `pages: write` and `id-token: write`. The Tests and hosting card's go-live check catches this before card 1 starts.
- **Google Fonts doesn't load.** The fallback fonts keep the page readable, just plainer.

## Decided for you
| # | Choice | What was chosen, and why |
|---|---|---|
| 11 | Framework | None: plain HTML, CSS and JS modules. One page with one button doesn't need one. (Stack & architecture) |
| 12 | Quotes file format | `site/quotes.js`, a JS module, rather than JSON fetched at run time, so there is no loading step and no failure state. It's still one plain list the owner can edit. (Stack & architecture) |
| 13 | Hosting and deploy | GitHub Pages, published from `site/` by a GitHub Actions workflow on every push to `main`. (Stack & architecture) |
| 14 | Trying a PR | `npm start` on the laptop, because GitHub Pages has no preview of each PR. (Stack & architecture) |
| 15 | Test tools | Vitest for the logic, and Playwright with Chromium at 375 × 667 for the page. (Test plan) |
| 16 | Picking "another" | A pick from the other 19 quotes, not a re-roll until it differs, so it can't show the same quote twice running and can't loop. (Stack & architecture) |
| 17 | Fonts | Google Fonts, as in the mockups, with system fallbacks rather than font files in the repo. (Stack & architecture) |

The human can overturn any of these at any time by its number.
