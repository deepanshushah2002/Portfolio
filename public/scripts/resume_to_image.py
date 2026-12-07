"""Turn public/resume.pdf (page 1) into public/images/resume-page.png.
Run from the project folder:  python scripts/resume_to_image.py
Needs:  pip install pymupdf
"""
import fitz

fitz.open("public/resume.pdf")[0].get_pixmap(dpi=200).save("public/images/resume-page.png")
print("Saved public/images/resume-page.png")
