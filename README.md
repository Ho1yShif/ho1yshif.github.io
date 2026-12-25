# Shifra Williams' portfolio website

This is the source of [ho1yshif.github.io](https://ho1yshif.github.io/), a one-page portfolio. Visitors pick a question, watch it become SQL, and see the answer.

The site is static HTML, CSS, and JavaScript. It has no build step.

## Run the site locally

```bash
git clone https://github.com/Ho1yShif/ho1yshif.github.io.git
cd ho1yshif.github.io
npm install
npm run dev
```

The site opens at `http://localhost:3000` and reloads when you save a file.

## Edit the content

| To change this | Edit this file |
| --- | --- |
| Roles, dates, results, and related work | `content/experience.md` |
| The category of a work entry, and the filter buttons | `content/work-categories.md` |
| The About paragraphs | `content/about.txt` |
| Work entries, first-screen questions, skills, FAQs, and acknowledgements | `data.js` |
| The three numbers on the first screen | `index.html`, and the matching `metric` in `data.js` |

The two Markdown files in `content/` have instructions at the top. Save the file and reload the page to see a change.

When you update a view or visit count, also update `METRICS_UPDATED` in `data.js`. When a current role changes, edit the FAQ answer to "What are you doing now?" by hand.

### Check the content before you push

```bash
npm run llms
npm test
```

`npm run llms` checks the content files and stops with a message if a title, role, or date is wrong. It then writes `llms.txt` and `llms-full.txt`, the text versions of the site for AI tools. Commit both files.

### Add a work entry

1. Add the entry to `PortfolioData` in `data.js` with a new `id`. The `id` is part of the link to the entry, such as `#work/trender`.
2. Add its title under a heading in `content/work-categories.md`.
3. If it has an image, export two WebP files to `assets/images/work/`: `<name>-480.webp`, and `<name>-<width>.webp` at up to 960px wide.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page structure and metadata |
| `styles.css` | Dark theme, with colors as variables at the top |
| `script.js` | Questions, filters, rows that open, and links inside the page |
| `content-parser.js` | Reads the content files for the page and for `npm run llms` |
| `scripts/generate-llms.js` | Writes the text files |
| `tests/` | Tests for the parser, the data, and `index.html` |

The fonts are [Figtree](https://github.com/erikdkennedy/figtree) and [IBM Plex Mono](https://github.com/IBM/plex). Their licenses are in `assets/fonts/`.

## License

MIT License. You can use and change this site for your own portfolio.
