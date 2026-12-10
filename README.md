# Laksh Bharani — Portfolio

Live site: https://lakshbharani.github.io/

Edit the site in `dist/`, run the checks below, and push to `main`. GitHub Actions deploys successful pushes to GitHub Pages. Pull requests validate without deploying.

```sh
python3 check.py
node flight.test.mjs
python3 -m http.server 4173 --directory dist
```

The landing uses independent sky, mountain, name, and original-photo portrait layers. Normal page flow and reduced-motion preferences are preserved. Projects support category filters and accessible native detail dialogs.

Image/background experiments are preserved in `dist/assets/` and documented in `dist/BACKGROUNDS.md`. Third-party logo and Lenis license notices are included with their assets. Earlier site versions remain available in Git history.
