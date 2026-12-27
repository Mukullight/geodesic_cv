# Geodesic CV: Mukul Namagiri

Portfolio, CV and cover letter for the Member of Staff (Operations) role at Geodesic Research.

Live site: https://mukullight.github.io/geodesic_cv/

- [CV (PDF)](docs/assets/Mukul_Namagiri_CV_Geodesic.pdf)
- [Cover letter (PDF)](docs/assets/Mukul_Namagiri_Cover_Letter_Geodesic.pdf)

## Working on it

Built with MkDocs and a custom theme (`theme/main.html`, `docs/assets/site.css`, `docs/assets/site.js`). It started from [exa_application](https://github.com/Mukullight/exa_application).

```
pip install -r docs/requirements.txt
mkdocs serve                    # preview locally
python3 application/build.py    # rebuild both PDFs and the link preview (needs google-chrome, pdfinfo, Pillow)
mkdocs gh-deploy                # publish to the gh-pages branch
```

- The CV is one HTML page, `application/cv.html`. It must stay within two A4 pages, and the letter within one; the build stops if either runs over.
- The cover letter text lives in two places: `application/letter_body.html` (PDF) and `docs/about_me/me.md` (site).
- The home page drawing is an icosahedron (20 triangles) laid flat. Its line is a true shortest path on the solid, so if you move the end points, check that still holds.

Icons on the Skills page are from [Lucide](https://lucide.dev) (ISC). Fonts are Jost, Karla and JetBrains Mono on the site, and Cormorant and Karla in the PDFs, all from Google Fonts.

This is a personal application and is not affiliated with Geodesic Research.
