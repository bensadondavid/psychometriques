"""Generate protected one-page YAELNET revision sheets from authored summaries."""

from __future__ import annotations

import re
import sys
from html import escape
from pathlib import Path

from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle

from yaelnet_revision_checks import QUICK_CHECKS

ROOT = Path(__file__).resolve().parents[1]
SOURCES = ROOT / "content/lessons/yaelnet"
ASSETS = ROOT / "content/lessons/assets"
LOGO = ROOT / "public/logo-psychos.png"
FONT = Path("/System/Library/Fonts/Supplemental/Arial Unicode.ttf")
FONT_BOLD = Path("/System/Library/Fonts/Supplemental/Arial Bold.ttf")
MAROON = colors.HexColor("#45121d")
GOLD = colors.HexColor("#b58b52")
INK = colors.HexColor("#25303b")
PAPER = colors.HexColor("#f8f4ed")


def pdf_bidi_text(text: str) -> str:
    """ReportLab lays Hebrew glyphs left to right; reverse each Hebrew run for display."""
    return re.sub(r"[\u0590-\u05ff]+", lambda match: match.group()[::-1], text)


def paragraph_text(markdown: str) -> str:
    text = escape(pdf_bidi_text(markdown))
    text = re.sub(r"\*\*(.+?)\*\*", r"<b>\1</b>", text)
    return re.sub(r"\*(.+?)\*", r"<i>\1</i>", text)


def make_pdf(source: Path) -> Path:
    raw = source.read_text(encoding="utf-8")
    title = raw.splitlines()[0].removeprefix("# ")
    summary = raw.split("## Votre fiche de révision\n", 1)[1].strip()
    if "## " in summary or "Annexe" in summary:
        raise ValueError(f"Invalid summary: {source.name}")
    paragraphs = [item.strip().replace("\n", " ") for item in re.split(r"\n\s*\n", summary) if item.strip()]
    if len(paragraphs) != 4:
        raise ValueError(f"Incomplete summary: {source.name}")

    number = source.name[:2]
    question, answer = QUICK_CHECKS[int(number)]
    output = ASSETS / f"fiche-revision-yaelnet-{source.stem[3:]}.pdf"
    body = ParagraphStyle("body", fontName="ArialUnicode", fontSize=11, leading=17, textColor=INK, spaceAfter=9)
    lead = ParagraphStyle("lead", parent=body, fontName="ArialBold", fontSize=15, leading=22, textColor=MAROON, spaceAfter=9)
    section = ParagraphStyle("section", parent=body, fontName="ArialBold", fontSize=11, leading=16, textColor=MAROON, spaceBefore=9, spaceAfter=5)
    small = ParagraphStyle("small", parent=body, fontSize=10, leading=15, spaceAfter=0)
    answer_style = ParagraphStyle("answer", parent=small, textColor=MAROON)
    doc = SimpleDocTemplate(str(output), pagesize=A4, leftMargin=50, rightMargin=50,
                            topMargin=180, bottomMargin=75,
                            title=f"Fiche de synthèse - {title} | Psychométriques.fr",
                            author="Psychométriques.fr")
    story = [
        Paragraph("Réviser, vérifier, reprendre", lead),
        Paragraph("Le geste et ses repères", section),
        Paragraph(paragraph_text(paragraphs[0]), body),
        Paragraph(paragraph_text(paragraphs[1]), body),
        Paragraph("Le point à contrôler", section),
        Paragraph(paragraph_text(paragraphs[2]), body),
        Spacer(1, 8),
    ]
    check = Table([[[
        Paragraph("Question flash — cachez la réponse", section),
        Paragraph(escape(pdf_bidi_text(question)), body),
        Spacer(1, 10),
        Paragraph("Réponse expliquée", section),
        Paragraph(escape(pdf_bidi_text(answer)), answer_style),
    ]]], colWidths=[A4[0] - 100])
    check.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, -1), colors.HexColor("#f0e6d6")),
        ("LINEBEFORE", (0, 0), (0, -1), 3, GOLD),
        ("LEFTPADDING", (0, 0), (-1, -1), 14),
        ("RIGHTPADDING", (0, 0), (-1, -1), 14),
        ("TOPPADDING", (0, 0), (-1, -1), 6),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 12),
    ]))
    story.extend([
        check,
        Spacer(1, 10),
        Paragraph("Reprise ciblée", section),
        Paragraph(paragraph_text(paragraphs[3]), small),
    ])

    def decorate(canvas, document):
        width, height = A4
        canvas.setFillColor(PAPER)
        canvas.rect(0, 0, width, height, fill=1, stroke=0)
        canvas.setFillColor(MAROON)
        canvas.rect(0, height - 155, width, 155, fill=1, stroke=0)
        canvas.setFillColor(colors.white)
        canvas.roundRect(47, height - 91, 51, 51, 5, fill=1, stroke=0)
        canvas.drawImage(str(LOGO), 50, height - 88, width=45, height=45, preserveAspectRatio=True, mask="auto")
        canvas.setFillColor(GOLD)
        canvas.setFont("ArialUnicode", 8)
        canvas.drawString(108, height - 55, f"YAELNET / LEÇON {number}")
        canvas.setFillColor(colors.white)
        canvas.setFont("ArialBold", 17)
        title_paragraph = Paragraph(escape(pdf_bidi_text(title)), ParagraphStyle("title", fontName="ArialBold", fontSize=17, leading=22, textColor=colors.white))
        _, title_height = title_paragraph.wrap(width - 158, 70)
        title_paragraph.drawOn(canvas, 108, height - 67 - title_height)
        canvas.setFont("ArialUnicode", 9)
        canvas.drawString(108, height - 139, "Fiche de synthèse")
        canvas.setStrokeColor(GOLD)
        canvas.line(50, 56, width - 50, 56)
        canvas.setFillColor(INK)
        canvas.setFont("ArialUnicode", 8)
        canvas.drawString(50, 38, "© 2026 Psychométriques.fr · Tous droits réservés")
        canvas.drawRightString(width - 50, 38, f"Page {document.page}")

    doc.build(story, onFirstPage=decorate, onLaterPages=decorate)
    return output


if __name__ == "__main__":
    pdfmetrics.registerFont(TTFont("ArialUnicode", str(FONT)))
    pdfmetrics.registerFont(TTFont("ArialBold", str(FONT_BOLD)))
    start = int(sys.argv[1]) if len(sys.argv) > 1 else 1
    for source_file in sorted(SOURCES.glob("*.md")):
        if int(source_file.name[:2]) < start:
            continue
        print(make_pdf(source_file))
