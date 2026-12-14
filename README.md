# Abhishek Vengati — Portfolio

Personal portfolio site, hosted on GitHub Pages.

## Publish it on GitHub Pages

1. Sign in to GitHub and create a new **public** repository named exactly `<your-github-username>.github.io`
   (for example `abhishekvengati.github.io`).
2. Upload `index.html`, `profile.jpg`, all the `.html` pages, `style.css`, the `fun/`, `mlai/`, `pm/` and `certs/` folders and this `README.md` to the repository
   (**Add file → Upload files**, then **Commit changes**).
3. Open **Settings → Pages**. Under **Build and deployment**, set **Source** to **Deploy from a branch**,
   choose **main** and **/ (root)**, then **Save**.
4. After a minute or two the site is live at `https://<your-github-username>.github.io`.

Or from the command line:

```bash
git clone https://github.com/<your-github-username>/<your-github-username>.github.io
cd <your-github-username>.github.io
# copy the .html pages, style.css, profile.jpg, fun/, mlai/, pm/, certs/ and README.md into this folder
git add .
git commit -m "Add portfolio site"
git push
```

## Updating

- Pages: `index.html` (home), `data-engineering.html`, `ml-ai.html`, `project-management.html`, `fun-projects.html`.
  Styles are shared in `style.css`. The top menu is repeated in each page, so update all five when it changes.
- Edit a page and push. The site updates within a minute or two.
- Screenshots for the Fun projects section live in `fun/`. They come from the
  [AI-Skool](https://github.com/abhishekvgr/AI-Skool-Claude-AV) repo's example runs.
- `ml-ai.html` is the ML AI page (Purdue PGP courses and certificate). Course cards link to
  [Purdue-PGP-AI-ML](https://github.com/abhishekvgr/Purdue-PGP-AI-ML), where the exercises go.
- Replace `resume.pdf` whenever your resume changes (keep the same file name so links keep working).

## Optional: custom domain

Buy a domain (e.g. `abhishekvengati.com`), add it under **Settings → Pages → Custom domain**,
and point the domain's DNS at GitHub Pages as GitHub's instructions describe.
