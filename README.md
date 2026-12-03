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

## Writing a Blog Post

1. Create `blog/posts/<slug>.md` (slug: lowercase letters, digits, hyphens, e.g. `protein-design-notes`). Write the body in Markdown; don't repeat the title as an `# H1`, it's added automatically.
2. Add an entry at the top of [`blog/posts.json`](blog/posts.json):

   ```json
   {
     "slug": "protein-design-notes",
     "title": "Notes on LLM-driven protein design",
     "date": "2026-12-10",
     "summary": "One or two sentences shown on the homepage and the blog list.",
     "tags": ["protein design", "LLM"]
   }
   ```

   Add `"draft": true` to hide a post from the lists (it is still reachable by its direct link).
3. Images: put them in `blog/images/` and reference them as `![caption](images/figure.png)`.
4. Commit and push. The newest three posts appear on the homepage; all posts are at `/blog/`, and each post lives at `/blog/?p=<slug>`.

You can also do all of this from the GitHub web editor ("Add file → Create new file") without cloning the repo.

## Publishing to GitHub Pages

After changing `styles.css`, `data.js`, `main.js`, or `blog/blog.js`, bump the `?v=` value on their `<link>`/`<script>` tags in `index.html` and `blog/index.html` so returning visitors don't mix cached old files with the new page. (Blog posts and `posts.json` don't need this.)

```bash
git push origin master
```

GitHub Pages automatically builds from `master` (`/`) and serves at `https://farmertao.github.io/`.
