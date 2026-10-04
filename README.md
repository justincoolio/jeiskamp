# Justin Eiskamp — Personal Website

A dependency-free personal website focused on local government finance and analytics. A minimal centered column with blue text on white in light mode and white text on #1D5597 blue in dark mode, with neutral gray supporting text in both themes. Built with semantic HTML, responsive CSS, and a small amount of JavaScript.

## Run locally

```sh
python3 -m http.server 4173
```

Then open `http://localhost:4173`.

## Structure

- `index.html` contains the site content and metadata.
- `styles.css` contains the full visual system and responsive layouts.
- `script.js` handles system appearance, saved theme selection, and the copyright year.
- `assets/` contains the portrait and favicon.

## Updating content

Keep `PORTFOLIO_CONTENT.md` in sync with career and education changes in `index.html`. Add real public-facing budget books and reports to the publications area when available. Software projects remain historical reference in the content brief, with GitHub linked on the website.
