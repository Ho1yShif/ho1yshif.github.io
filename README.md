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

| To change this                                            | Edit this file in `content/` |
| --------------------------------------------------------- | ---------------------------- |
| Roles, dates, and results                                 | `experience.md`              |
| The category of a work entry, and the filter buttons      | `work-categories.md`         |
| Work entries and featured cards                           | `work.json`                  |
| Accomplishments and subjects taught, for the first screen | `career.json`                |
| The About paragraphs                                      | `about.md`                   |
| Skills                                                    | `skills.json`                |
| FAQs                                                      | `faqs.json`                  |
| Acknowledgements                                          | `acknowledgements.json`      |

The two Markdown files have instructions at the top. Save a file and reload the page to see a change.

The questions on the first screen are in `src/hero-questions.js`. Each SQL query is next to the function that answers it, so change them together.

- **Order:** The page shows entries in file order. Put work entries without links last. The first FAQ is open when the page loads.
- **Ids:** An `id` in `work.json` or `faqs.json` is part of a public link, such as `#work/trender`. Do not change it.
- **Links:** Results in `experience.md` and answers in `faqs.json` can contain `[text](address)` links.
- **Accomplishments:** The first screen shows the three with the highest `pride` value.
- **Counts:** When you update a view or visit count, also update `metricsUpdated` in `work.json`.
- **FAQs:** Do not repeat a question from the first screen.

### Check the content before you push

```bash
npm run llms
npm run lint
npm test
```

`npm run llms` checks the content files and stops with a message if a title, role, or date is wrong. It then writes `llms.txt` and `llms-full.txt`, the text versions of the site for AI tools. Commit both files. `npm run lint` checks the code and the format, and `npm run format` corrects the format. GitHub runs the lint and the tests on each pull request.

### Add a work entry

1. Add the entry to `items` in `content/work.json` with a new `id`.
2. Add its title under a heading in `content/work-categories.md`. The two titles must match.
3. If it has an image, export two WebP files to `assets/images/work/`: `<name>-480.webp`, and `<name>-<width>.webp` at up to 960px wide. Set `image` to the name, and to the width and height of the larger file.
4. If a link has a new `type`, add its text to `LINK_LABELS` in `src/work-data.js`.

Some tests check the number of entries and the order of the first ones. Update them when you add or remove work entries, roles, skill categories, FAQs, or acknowledgements.

To show an entry as a card above the table, give it an image, a `summary`, and a `featured` number. The number sets the position of the card. The card opens the first link of the entry.

## Files

| File                                          | Purpose                                                              |
| --------------------------------------------- | -------------------------------------------------------------------- |
| `index.html`                                  | Page structure and metadata                                          |
| `styles.css`                                  | Dark and light themes, with colors as variables at the top           |
| `content/`                                    | The text and data of the page                                        |
| `src/main.js`                                 | Loads the content and renders each section                           |
| `src/load-content.js`, `src/parse-content.js` | Read and check the content, for the page and for `npm run llms`      |
| `src/sections/`                               | One file for each section of the page                                |
| `src/navigation.js`                           | Links inside the page                                                |
| `src/theme.js`, `src/menu.js`                 | The theme button and the menu on small screens                       |
| `scripts/generate-llms.js`                    | Writes the text files                                                |
| `tests/`                                      | Tests for the content, the parsers, the text files, and `index.html` |

When you add a file to `src/`, also add a `modulepreload` tag for it in `index.html`.

The fonts are [Figtree](https://github.com/erikdkennedy/figtree) and [IBM Plex Mono](https://github.com/IBM/plex). Their licenses are in `assets/fonts/`.

## License

MIT License. You can use and change this site for your own portfolio.
