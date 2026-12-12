# random-quote

A one-page site that shows a random quote, with a button for another.

Built with the apb process: https://github.com/hornof/apb. New to apb? Its start-to-finish example walks through every step a project like this one goes through: https://github.com/hornof/apb/blob/main/docs/example.md

## Where things live

- Repo: https://github.com/jo-klein/random-quote
- Board: https://github.com/users/jo-klein/projects/1, where the project stands
- Live site: https://jo-klein.github.io/random-quote/
- Local folder: `~/src/random-quote`

## Using it

The site is live at https://jo-klein.github.io/random-quote/. Every push to `main` publishes it again.

To run it on your own computer (Node 22, as in `.nvmrc`):

```sh
npm install
npm start
```

Then open http://localhost:8080. This is also how to try a PR before it merges, since GitHub Pages has no preview of each PR.

To run the tests: `npm test` runs the unit tests. For the browser tests, run `npx playwright install chromium` once, then `npx playwright test`.

## Files

| File | What it is | Who reads it |
|---|---|---|
| docs/HISTORY.md | The project's turning points for people, oldest first: decisions, surprises, changes of mind. Start here to learn the project's history | anyone |
| docs/PRD.md | What it does and for whom (written from the PRD input), with any mockups in docs/mockups/ | collaborator, Claude |
| docs/TDD.md | How it's built and tested (written after the PRD is approved) | collaborator, Claude |
| site/ | The site itself, published to GitHub Pages exactly as it is | anyone |
| site/quotes.js | The 20 quotes, each with its author, year of death and the Wikiquote page it was checked on. Edit it to change a quote; the tests check it | owner |
| tests/ | The unit tests (`tests/unit`, Vitest) and the browser tests (`tests/browser`, Playwright) | collaborator, Claude |
| .github/workflows/ | CI (`ci.yml`) and the Pages deploy (`deploy.yml`) | collaborator, Claude |
| CLAUDE.md | Rules every Claude session follows in this repo | Claude |
| .claude/settings.json | What Claude is allowed to do here, shared by everyone | Claude |
| LOG.md | Claude's record of every build step: what changed and whether tests passed | Claude |
| LESSONS.md | Technical lessons from debugging and testing; each rule they lead to also goes in CLAUDE.md | Claude, builders |
