# FarmerTao.github.io

Personal academic homepage for **Yuyang Tao** (`https://farmertao.github.io/`), PhD candidate in Computer Science at Fudan University focusing on AI for Biology.

## Local Preview

```bash
python3 -m http.server 18766
```

Open `http://127.0.0.1:18766/` in your browser.

## Updating Content

Edit [`data.js`](data.js) to update:
- `profile.email` and `profile.cvUrl` (currently optional and empty)
- `copy.en` / `copy.zh` (biography and AI for Biology research threads)
- `publications` (`bio` and earlier `tda` papers, venues, DOIs, BibTeX)
- `software` (open-source repositories)

The interactive hero figure is implemented in [`biomolecule.js`](biomolecule.js). No build step or static site generator is required—`.nojekyll` tells GitHub Pages to serve the files directly from the `master` branch root.

## Publishing to GitHub Pages

1. Commit your changes on `master` and push to `origin`:
   ```bash
   git push origin master
   ```
2. GitHub Pages automatically builds from `master` (`/`) and serves at `https://farmertao.github.io/` within ~1 minute.
3. Optional custom domain: add a `CNAME` file containing your domain name at the repository root and configure the corresponding `CNAME` / `A` DNS records.
