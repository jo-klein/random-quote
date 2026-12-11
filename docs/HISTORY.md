# random-quote: how it was built

The history of this project, one entry per stage, oldest first. A newcomer should be able to read it in five minutes and understand why the project looks the way it does. The PRs hold the details; this file holds the turning points.

What's worth writing down:
- **Decisions and why.** What was chosen, what was turned down, and the reason.
- **Surprises.** What turned out harder, easier or different than expected.
- **Mistakes and the fix.** What went wrong, and the rule added so it doesn't happen again.
- **Changes of mind.** A feature that moved to later, a requirement that was dropped.

What isn't: routine progress ("wrote tests, they pass"), anything the board or the PR list already shows.

## 2026-12-11: Setup
- Repo and board created. PRD input: https://github.com/jo-klein/random-quote/issues/2.

## 2026-12-11: PRD approved (gate 1)
- One page, 20 public-domain quotes in one file, an "Another quote" button that never repeats the quote just shown, readable at 375 px, live on GitHub Pages. No technical uncertainties, so no spikes.
- Claude set the rules the input left open: "public domain" means the author died before 1956, "short" means at most 120 characters, and the quotes are picked and checked on Wikiquote in card 1.
- The reviewer noted that a translated quote's wording belongs to its translator; the risk is low for short quotes and was accepted.
