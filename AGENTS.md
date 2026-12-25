# AGENTS.md

This repo is a one-page portfolio in plain HTML, CSS, and ES modules. [README.md](README.md) shows which file holds each type of content and how to add a work entry.

## Publishing

There is no build step. GitHub Pages publishes `main` from the repo root, so a push to `main` changes the live site. Keep `index.html`, `.nojekyll`, `llms.txt`, and `llms-full.txt` in the root. Keep npm packages in `devDependencies`, because the browser cannot load them.

## Before each commit

```bash
npm run llms
npm run lint
npm test
```

`npm run llms` writes `llms.txt` and `llms-full.txt` from `content/`. Commit both files with the content change, or the tests fail. Edit the sources of these two files, because the command overwrites them. `npm run format` corrects the format errors that `npm run lint` finds.

Some tests contain counts and titles from the content, such as the number of work entries. Update them when the content changes on purpose.

## Public links

These addresses are in links on other sites, so keep them:

- The `id` of each entry in `content/work.json` and `content/faqs.json`, such as `#work/trender`.
- The role ids. They come from the organization name in `content/experience.md`, so a new name makes a new address.
- The old section links `#projects`, `#videos`, `#appearances`, and `#writing`. `src/navigation.js` sends them to a work filter, by the id of a heading in `content/work-categories.md`.

## Values in two places

Change both places together:

- Each SQL query in `src/hero-questions.js` and the `answer` function next to it. The function must return what the query describes.
- A title in `content/work.json` and the same title in `content/work-categories.md`.
- The contact links in `index.html` and in `scripts/generate-llms.js`. The copy in `index.html` is for visitors without JavaScript.
- The job title in `content/experience.md`, `content/about.md`, `scripts/generate-llms.js`, and the metadata in `index.html`.
- The `theme` key in `localStorage`, in `src/theme.js` and in the script in the head of `index.html`.
- The 801px layout width, in `src/menu.js` and in `styles.css`.
- The files in `src/` and the `modulepreload` tags in `index.html`.

## Content loading

A content file can fail to load. The other sections must still render, so each render function must accept an empty list.

Fetch content with `cache: "no-cache"` and without preload tags. A preload tag shows old text for up to 10 minutes after an edit.

`content/experience.md` and `content/work-categories.md` are edited by hand. Keep their format and the instructions at the top.

## Layout changes

Make each change for desktop and for mobile.

Run `npm run dev` and look at the page at 320, 390, 800, 801, and 1440 pixels wide. The layout changes at 801. Check both themes, with a row open, with a work filter on, and with reduced motion.

## Writing

Use ASD-STE100 Simplified Technical English for comments, documentation, and commit messages. Use Conventional Commits, such as `fix: show the text of the invite link`.
