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
- The home page follows the layout of geodesicresearch.ai. The dome behind the name is drawn at the end of `site.js`, and the line on it is a computed shortest path.
- The three scenes on the home page are drawn by `docs/assets/scenes.js`, one for each of three Geodesic papers. The busts and the knight are triangle meshes made by `python3 application/scenes/build_mesh.py` (needs numpy, scipy and Pillow). The shoggoth and the model are 3D (WebGL2). Visitors who ask for reduced motion get a still frame, and browsers without WebGL2 get `docs/assets/scene-*.webp` instead, so remake those three pictures if the drawings change.

The busts of Plato and Aristotle come from public domain photographs on Wikimedia Commons: "Plato Silanion Musei Capitolini MC1377.png" and "Aristotle Altemps Inv8575 (png).png".

Icons on the Skills page are from [Lucide](https://lucide.dev) (ISC). Fonts are Cormorant, Karla and JetBrains Mono, from Google Fonts.

This is a personal application and is not affiliated with Geodesic Research.
