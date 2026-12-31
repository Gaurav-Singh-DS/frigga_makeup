#!/usr/bin/env python3
"""
Rate Chart PDF generator — Frigga Makeup Studio and Academy.

Prices/offer EK hi jagah se aate hain: app/rate-chart-data.js
Wahan price ya offer badlo, phir ye command chalao, PDF apne
aap update ho jayega:

    .venv/bin/python scripts/generate-rate-chart.py

Pehli baar setup (sirf ek baar):
    python3 -m venv .venv
    .venv/bin/pip install reportlab

Output: app/rate-chart.pdf  (website ka download button yahi file deta hai)
Guide:  OFFER-UPDATE-GUIDE.md (repo root)
"""

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA_FILE = ROOT / "app" / "rate-chart-data.js"
OUT_FILE = ROOT / "app" / "rate-chart.pdf"

# Design colours (dark green / white / gold — website jaisa)
GREEN = "#0B3D2E"
GREEN_LIGHT = "#EAF2EE"
GOLD = "#C9A96E"
CREAM = "#FAF7F3"
INK = "#222222"
MUTED = "#777777"


def load_data():
    """rate-chart-data.js mein se FRIGGA_DATA wala JSON nikalo."""
    text = DATA_FILE.read_text(encoding="utf-8")
    match = re.search(r"const\s+FRIGGA_DATA\s*=\s*(\{.*?\n\});", text, re.S)
    if not match:
        sys.exit(f"ERROR: FRIGGA_DATA nahi mila {DATA_FILE} mein. File check karo.")
    return json.loads(match.group(1))


def inr(amount):
    """10000 -> ₹10,000 (Indian comma style)."""
    s = str(int(amount))
    if len(s) > 3:
        head, tail = s[:-3], s[-3:]
        parts = []
        while len(head) > 2:
            parts.insert(0, head[-2:])
            head = head[:-2]
        if head:
            parts.insert(0, head)
        s = ",".join(parts + [tail])
    return "₹" + s


def main():
    try:
        from reportlab.lib.colors import HexColor
        from reportlab.lib.pagesizes import A4
        from reportlab.pdfbase import pdfmetrics
        from reportlab.pdfbase.ttfonts import TTFont
        from reportlab.pdfgen import canvas
    except ImportError:
        sys.exit(
            "reportlab nahi mila. Pehli baar ye chalao:\n"
            "  python3 -m venv .venv\n"
            "  .venv/bin/pip install reportlab\n"
            "Phir: .venv/bin/python scripts/generate-rate-chart.py"
        )

    data = load_data()
    studio = data["studio"]
    offer = data.get("offer", {})

    # ₹ wala font (DejaVu, aksar Linux par pehle se hota hai)
    font = font_bold = "Helvetica"
    for name, path in [
        ("DejaVu", "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"),
        ("DejaVu-Bold", "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"),
    ]:
        if Path(path).exists():
            pdfmetrics.registerFont(TTFont(name, path))
            if name == "DejaVu":
                font = name
            else:
                font_bold = name

    green, gold, cream = HexColor(GREEN), HexColor(GOLD), HexColor(CREAM)
    light, ink, muted = HexColor(GREEN_LIGHT), HexColor(INK), HexColor(MUTED)

    W, H = A4
    c = canvas.Canvas(str(OUT_FILE), pagesize=A4)
    c.setTitle(f"{studio['name']} — Rate Chart")
    margin = 42
    width = W - 2 * margin

    # ── Header band ──
    c.setFillColor(green)
    c.rect(0, H - 118, W, 118, stroke=0, fill=1)
    y = H - 42
    c.setFillColor(cream)
    c.setFont(font_bold, 19)
    c.drawCentredString(W / 2, y, studio["name"].upper())
    y -= 22
    c.setFillColor(gold)
    c.setFont(font, 13)
    c.drawCentredString(W / 2, y, "Rate Chart")
    y -= 20
    c.setFillColor(cream)
    c.setFont(font, 9.5)
    c.drawCentredString(W / 2, y, studio["address"])
    y -= 17
    c.setFillColor(gold)
    c.setFont(font_bold, 10.5)
    c.drawCentredString(W / 2, y, f"Call / WhatsApp: {studio['whatsapp']}")

    y = H - 148

    def section(title, y):
        c.setFillColor(green)
        c.setFont(font_bold, 12.5)
        c.drawString(margin, y, title)
        y -= 7
        c.setStrokeColor(gold)
        c.setLineWidth(1.2)
        c.line(margin, y, margin + width, y)
        return y - 6

    def price_rows(rows, y):
        for i, (label, value) in enumerate(rows):
            row_h = 21
            if i % 2 == 0:
                c.setFillColor(light)
                c.rect(margin, y - row_h + 6, width, row_h, stroke=0, fill=1)
            c.setFillColor(ink)
            c.setFont(font, 10.5)
            c.drawString(margin + 8, y - 8, label)
            c.setFont(font_bold, 10.5)
            c.drawRightString(margin + width - 8, y - 8, value)
            y -= row_h
        return y

    # ── Services ──
    y = section("MAKEUP SERVICES — STARTING PRICES", y)
    y = price_rows(
        [(s["name"], f"{inr(s['price'])} {s['unit']}") for s in data["services"]], y
    )
    y -= 8
    c.setFillColor(muted)
    c.setFont(font, 9)
    c.drawString(margin, y, data.get("servicesNote", ""))
    y -= 30

    # ── Courses ──
    y = section("MAKEUP COURSES (ACADEMY)", y)
    y = price_rows(
        [
            (f"{course['name']} ({course['duration']})", inr(course["fee"]))
            for course in data["courses"]
        ],
        y,
    )
    y -= 26

    # ── Offer (sirf jab offer.active = true ho) ──
    if offer.get("active"):
        packages = offer["packages"]
        max_items = max(len(p["items"]) for p in packages)
        box_h = 72 + max_items * 14 + 16
        box_y = y - box_h
        c.setFillColor(green)
        c.setStrokeColor(gold)
        c.setLineWidth(1.2)
        c.roundRect(margin, box_y, width, box_h, 12, stroke=1, fill=1)

        ty = y - 26
        c.setFillColor(gold)
        c.setFont(font_bold, 14)
        c.drawCentredString(W / 2, ty, offer["title"].upper())
        ty -= 17
        c.setFillColor(cream)
        c.setFont(font, 9.5)
        c.drawCentredString(
            W / 2,
            ty,
            f"{offer['subtitle']} · Offer till {offer['validTill']} · {offer['limit']}",
        )
        ty -= 26

        col_w = width / len(packages)
        for i, pkg in enumerate(packages):
            x = margin + 14 + i * col_w
            c.setFillColor(gold)
            c.setFont(font_bold, 12.5)
            heading = inr(pkg["price"])
            if pkg.get("badge"):
                heading += f"  {pkg['badge']}"
            c.drawString(x, ty, heading)
            iy = ty - 17
            c.setFillColor(cream)
            for item in pkg["items"]:
                size = 8.8
                while size > 6.5 and pdfmetrics.stringWidth(
                    "• " + item, font, size
                ) > col_w - 22:
                    size -= 0.4
                c.setFont(font, size)
                c.drawString(x, iy, "• " + item)
                iy -= 14
        y = box_y - 30

    # ── Footer ──
    c.setFillColor(green)
    c.setFont(font_bold, 11.5)
    c.drawCentredString(
        W / 2, y, f"Book your date: Call / WhatsApp {studio['whatsapp']}"
    )
    y -= 18
    c.setFillColor(ink)
    c.setFont(font, 9.5)
    c.drawCentredString(
        W / 2, y, "Instagram: " + " · ".join(studio["instagram"])
    )
    y -= 16
    c.setFillColor(muted)
    c.setFont(font, 8.5)
    c.drawCentredString(W / 2, y, f"{studio['name']}, {studio['address']}")

    c.showPage()
    c.save()
    print(f"Done: {OUT_FILE} ban gaya (offer active = {bool(offer.get('active'))}).")


if __name__ == "__main__":
    main()
