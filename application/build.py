"""Builds the CV, the cover letter and the link preview image with headless Chrome.

    python3 application/build.py

    cv.html                        -> docs/assets/Mukul_Namagiri_CV_Geodesic.pdf
    letter_body.html + print.css   -> docs/assets/Mukul_Namagiri_Cover_Letter_Geodesic.pdf
    og_card.html                   -> docs/assets/og-image.jpg

dome.svg is the line art behind the CV and letter, net.svg the unfolded globe
on the card. Needs google-chrome, pdfinfo and Pillow.
"""
import re
import subprocess
import sys
import tempfile
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from PIL import Image

HERE = Path(__file__).resolve().parent
OUT = HERE.parent / 'docs/assets'
SITE = 'https://mukullight.github.io/geodesic_cv/'

LETTER = '''<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><base href="{base}/"><title>{title}</title>
<link href="https://fonts.googleapis.com/css2?family=Cormorant:ital,wght@0,300..700;1,400&family=Karla:ital,wght@0,400..700;1,400&display=block" rel="stylesheet">
<style>{css}</style></head><body class="letter">
<header><div class="top"><h1>Mukul <em>Namagiri</em></h1><p class="for">Cover letter for Geodesic Research</p></div>
<p class="contact"><a href="mailto:mukul.namagiri.pm@gmail.com">mukul.namagiri.pm@gmail.com</a><span>+91 9550121741</span><a href="https://github.com/Mukullight">github.com/Mukullight</a><a href="https://www.linkedin.com/in/mukul-namagiri-434427190/">LinkedIn</a><a href="{site}">Portfolio</a></p></header>
<main>{body}</main></body></html>'''


def chrome(src, *args):
    # headless Chrome now and then hangs on start; a render takes about 2 s, so give up early and try again
    for attempt in range(3):
        with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as tmp:
            try:
                return subprocess.run(['google-chrome', '--headless=new', '--disable-gpu', '--hide-scrollbars',
                                       f'--user-data-dir={tmp}', '--virtual-time-budget=10000', *args, src.as_uri()],
                                      check=True, stderr=subprocess.DEVNULL, timeout=12)
            except subprocess.TimeoutExpired:
                print(f'Chrome stalled on {src.name}, attempt {attempt + 1} of 3')
    sys.exit(f'Chrome did not finish {src.name}.')


def pages(pdf):
    info = subprocess.run(['pdfinfo', str(pdf)], capture_output=True, text=True).stdout
    return int(re.search(r'Pages:\s+(\d+)', info).group(1))


def print_pdf(src, name, max_pages):
    chrome(src, '--no-pdf-header-footer', f'--print-to-pdf={OUT / name}')
    n = pages(OUT / name)
    print(f'wrote {OUT / name} ({n} page{"s" if n > 1 else ""})')
    if n > max_pages:
        sys.exit(f'{name} runs to {n} pages; trim it to {max_pages}.')


def letter():
    html = LETTER.format(title='Mukul Namagiri, Cover letter for Geodesic Research', site=SITE, base=HERE.as_uri(),
                         css=(HERE / 'print.css').read_text(), body=(HERE / 'letter_body.html').read_text())
    with tempfile.TemporaryDirectory() as tmp:
        src = Path(tmp) / 'letter.html'
        src.write_text(html)
        print_pdf(src, 'Mukul_Namagiri_Cover_Letter_Geodesic.pdf', 1)


def cv():
    print_pdf(HERE / 'cv.html', 'Mukul_Namagiri_CV_Geodesic.pdf', 2)


def og_card():
    with tempfile.TemporaryDirectory() as tmp:
        png = Path(tmp) / 'og.png'
        chrome(HERE / 'og_card.html', '--window-size=1200,800', f'--screenshot={png}')
        Image.open(png).convert('RGB').crop((0, 0, 1200, 627)).save(OUT / 'og-image.jpg', quality=90)
    print(f'wrote {OUT / "og-image.jpg"}')


if __name__ == '__main__':
    with ThreadPoolExecutor() as pool:
        for job in [pool.submit(f) for f in (cv, letter, og_card)]:
            job.result()
