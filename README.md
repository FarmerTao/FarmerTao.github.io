# FarmerTao.github.io

Personal academic homepage for **Yuyang Tao** (`https://farmertao.github.io/`), PhD candidate in Complex System Science at Fudan University focusing on AI for Biology.

## Local Preview

```bash
python3 -m http.server 18768
```

Open `http://127.0.0.1:18768/` in your browser.

## Updating Content & Figures

Edit [`data.js`](data.js) to update:
- `profile.email` and `profile.cvUrl` (optional)
- `copy.en` / `copy.zh` (biography, hero showcase, research threads)
- `publications` (`bio` and earlier topological data analysis papers, `figure.src`, `summary`, DOIs, BibTeX)
- `software` (open-source repositories)

Paper main figures live under [`assets/papers/`](assets/papers/). No build step or static site generator is required—`.nojekyll` tells GitHub Pages to serve the files directly from the `master` branch root.

## Publishing to GitHub Pages

```bash
git push origin master
```

GitHub Pages automatically builds from `master` (`/`) and serves at `https://farmertao.github.io/`.
