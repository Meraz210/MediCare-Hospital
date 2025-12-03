# Hospital Management System (Frontend)

This repository contains a simple frontend skeleton for a Hospital Management System dashboard. It's separated into HTML, CSS and JS so you can iterate and push to GitHub.

## How to run locally

1. Clone the repo
2. Serve with a static server (VS Code Live Server, Python, or `npx serve`)

Example using Python 3:

```bash
python -m http.server 8000
# open http://localhost:8000
```

## How to push to GitHub

```bash
git init
git add .
git commit -m "Initial commit - separated frontend files"
# create repo on GitHub and then
git remote add origin git@github.com:<your-user>/<your-repo>.git
git branch -M main
git push -u origin main
```

## Notes

- `/_sdk/element_sdk.js` and `/_sdk/data_sdk.js` are referenced as external SDKs; keep them in your hosting environment or adjust paths.
- You can further split JS into modules or add a build step if you like.
