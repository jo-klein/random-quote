# PRD — random-quote   (status: APPROVED by jo-klein, 2026-12-11, revision 1)

Source: PRD input [#2](https://github.com/jo-klein/random-quote/issues/2), answered 2026-12-11. Mockups: [Design canvas](https://claude.ai/artifact/RRRsJbQZfyeUDkVpSfL1YN) (desktop and 375 px phone, clickable); screenshots in [`mockups/`](mockups/README.md).

## 1. What & why
A one-page website that shows a random well-known quote with its author, and an "Another quote" button for a different one. It's for the owner and anyone they send the link to; it isn't a trial run for someone else.

## 2. Goals and how we'll know
- A visitor sees a quote the moment the page loads. *Check: open the live address; a quote and its author are on screen with no click.*
- A visitor can get a different quote with one tap. *Check: tap "Another quote"; the quote changes.*
- It reads well on a phone. *Check: at 375 px wide, the quote, author and button fit with no sideways scrolling.*

## 3. Who it's for
- **Visitor** (the owner, or anyone with the link): comes to read a quote, and maybe a few more.
- **Owner**: keeps the list of quotes in the repo.

## 4. User journeys
1. **Read a quote:** open the link → a random quote and its author show → tap "Another quote" → a different quote shows; repeat.
2. **Change a quote (owner):** edit the one quotes file in the repo → open a PR → the tests check the file → merge → the live site shows the new list.

## 5. Requirements
1. **Quote on load:** on load the page shows one quote and its author, picked at random from the list. *Check: a unit test that, over 2,000 picks, every one of the 20 quotes comes up; in the browser, the quote and author are visible with no click.*
2. **Another quote:** an "Another quote" button replaces the quote and author with a different one from the list, never the same quote twice in a row. *Check: a unit test that 2,000 clicks in a row never show the same quote twice running and reach all 20 quotes; a browser test that one click changes the quote shown.*
3. **The quote list:** exactly 20 quotes, kept in one file in the repo; each has its text, its author, the author's year of death and the Wikiquote page its wording and author were checked against. *Check: a test that reads the file: 20 entries, every field filled, no two quotes the same.*
4. **Short and public domain:** each quote is at most 120 characters, and its author died before 1956. *Check: the same file test checks the length and the year of death.*
5. **Readable on a phone:** at 375 px wide the quote, the author and the button all fit the width, with no sideways scrolling, and the button is at least 44 px tall. *Check: a browser test at 375 × 667 px: the page is no wider than the screen, and the button's height is at least 44 px.*
6. **Live on GitHub Pages:** the page is served at https://jo-klein.github.io/random-quote/. *Check: after each merge, that address loads and shows a quote.*

## 6. Design and UX
As in the mockups: a plain light page, the quote large in an italic serif, the author below it, one blue "Another quote" button; on a phone the button spans the width. No accessibility, contrast or speed requirement unless the human asks for one.

## 7. Content
20 short, well-known, public-domain quotes, each checked on Wikiquote for wording and author, kept in one file in the repo. Claude picks and checks them while building the page (card 1).

## 8. Hosting and sharing
Public repo; GitHub Pages at https://jo-klein.github.io/random-quote/, free. No sign-in.

## 9. Not in this build
More than 20 quotes, adding quotes from the page, sharing buttons, a dark theme, categories or search, tracking or cookies.

## 10. Risks and assumptions
- A quote's popular wording can differ from its source, or be misattributed; checking each on Wikiquote guards against that.
- Assumes GitHub Pages stays free for public repos.

## 11. Technical uncertainties
None. The PRD input names none, and a static page on GitHub Pages is routine.

## 12. Decisions so far
- Who it's for: the owner and anyone with the link; not a trial run (PRD input).
- Build split: the Tests and hosting card, then card 1 (the page with a random quote, live on GitHub Pages), then card 2 (the "Another quote" button) (PRD input).
- Public domain means the author died before 1956, over 70 years ago. *Decided for you.*
- "Short" means at most 120 characters, so a quote fits a phone screen without scrolling. *Decided for you.*
- The Wikiquote page each quote was checked against is kept in the file, not shown on the page. *Decided for you.*
- "Never twice in a row" applies to the button; reloading the page picks freely. *Decided for you.*
- The quotes are picked and checked in card 1, not in this PRD. *Decided for you.*
- Look: the plain light page in the mockups, with no dark theme. *Decided for you.*

## 13. Open questions
None.
