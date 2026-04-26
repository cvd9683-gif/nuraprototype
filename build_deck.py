"""
Nura — UX Case Study Deck Builder (v4 — final vertical-alignment pass)

Vertical system:
- Top margin:       1.00"   (≈ 96px)
- Eyebrow Y:        0.88"
- Headline Y:       1.20"
- Sub Y:            2.18"
- Content top:      2.95"
- SAFE_BOTTOM:      6.55"   (no content crosses this line)
- Footer Y:         7.15"   (inside bottom strip)
- Bottom margin:    0.35"   (slide ends at 7.50")

Every slide ends its primary content block at SAFE_BOTTOM (±0.05"), giving
the deck a consistent visual baseline when pages are flipped.
"""

import os
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.oxml.ns import qn
from lxml import etree

# ---------- Paths ----------
ROOT = "/Users/cathydoss/nura"
ASSETS = f"{ROOT}/public/assets"
SCREENS = f"{ASSETS}/screens"
OUT = f"{ROOT}/Nura-CaseStudy-Deck.pptx"

# ---------- Brand tokens ----------
CORAL  = RGBColor(0xE4, 0x57, 0x2E)
ORANGE = RGBColor(0xF2, 0x7A, 0x1A)
YELLOW = RGBColor(0xF2, 0xB7, 0x05)
NAVY   = RGBColor(0x1F, 0x2A, 0x44)
BROWN  = RGBColor(0x4A, 0x2C, 0x2A)
CREAM  = RGBColor(0xF7, 0xF3, 0xEF)
BEIGE  = RGBColor(0xED, 0xE6, 0xDF)
MUTED  = RGBColor(0x6B, 0x5E, 0x50)
GRAY   = RGBColor(0xA8, 0xA2, 0x9E)
OFFWHT = RGBColor(0xFF, 0xFB, 0xF5)

DISPLAY = "Fraunces"
BODY    = "Inter"

prs = Presentation()
prs.slide_width  = Inches(13.333)
prs.slide_height = Inches(7.5)
SW = prs.slide_width
SH = prs.slide_height
blank = prs.slide_layouts[6]

# ---------- Unified vertical grid ----------
MARGIN      = Inches(1.0)
EYE_Y       = Inches(0.88)
HEAD_Y      = Inches(1.20)
SUB_Y       = Inches(2.18)
CONTENT_TOP = Inches(2.95)
SAFE_BOTTOM = Inches(6.55)
FOOT_Y      = Inches(7.15)
RIGHT       = SW - MARGIN
CONTENT_W   = RIGHT - MARGIN    # ≈ 11.33"

# =========================================================
# Helpers
# =========================================================
def add_slide(bg=CREAM):
    s = prs.slides.add_slide(blank)
    bg_rect = s.shapes.add_shape(MSO_SHAPE.RECTANGLE, 0, 0, SW, SH)
    bg_rect.line.fill.background()
    bg_rect.fill.solid()
    bg_rect.fill.fore_color.rgb = bg
    bg_rect.shadow.inherit = False
    return s

def add_text(slide, x, y, w, h, text, *,
             font=BODY, size=14, bold=False, italic=False,
             color=NAVY, align=PP_ALIGN.LEFT, anchor=MSO_ANCHOR.TOP,
             spacing=None, tracking=None):
    tb = slide.shapes.add_textbox(x, y, w, h)
    tf = tb.text_frame
    tf.margin_left = tf.margin_right = 0
    tf.margin_top = tf.margin_bottom = 0
    tf.word_wrap = True
    tf.vertical_anchor = anchor
    p = tf.paragraphs[0]
    p.alignment = align
    if spacing is not None:
        p.line_spacing = spacing
    r = p.add_run()
    r.text = text
    r.font.name = font
    r.font.size = Pt(size)
    r.font.bold = bold
    r.font.italic = italic
    r.font.color.rgb = color
    if tracking is not None:
        rpr = r._r.get_or_add_rPr()
        rpr.set('spc', str(int(tracking * 100)))
    return tb

def add_runs(slide, x, y, w, h, runs, *,
             align=PP_ALIGN.LEFT, anchor=MSO_ANCHOR.TOP, spacing=None):
    tb = slide.shapes.add_textbox(x, y, w, h)
    tf = tb.text_frame
    tf.margin_left = tf.margin_right = 0
    tf.margin_top = tf.margin_bottom = 0
    tf.word_wrap = True
    tf.vertical_anchor = anchor
    p = tf.paragraphs[0]
    p.alignment = align
    if spacing is not None:
        p.line_spacing = spacing
    for rd in runs:
        r = p.add_run()
        r.text = rd["text"]
        r.font.name = rd.get("font", BODY)
        r.font.size = Pt(rd.get("size", 14))
        r.font.bold = rd.get("bold", False)
        r.font.italic = rd.get("italic", False)
        r.font.color.rgb = rd.get("color", NAVY)
        tr = rd.get("tracking")
        if tr is not None:
            rpr = r._r.get_or_add_rPr()
            rpr.set('spc', str(int(tr * 100)))
    return tb

def add_rect(slide, x, y, w, h, fill, line=None, line_w=None, corner=None):
    shp = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE if corner else MSO_SHAPE.RECTANGLE,
                                 x, y, w, h)
    shp.fill.solid()
    shp.fill.fore_color.rgb = fill
    if line is None:
        shp.line.fill.background()
    else:
        shp.line.color.rgb = line
        if line_w is not None:
            shp.line.width = line_w
    if corner is not None:
        try: shp.adjustments[0] = corner
        except Exception: pass
    shp.shadow.inherit = False
    return shp

def add_line(slide, x1, y1, x2, y2, color=BEIGE, weight=0.75):
    shp = slide.shapes.add_connector(1, x1, y1, x2, y2)
    shp.line.color.rgb = color
    shp.line.width = Pt(weight)
    return shp

def _img_px(path):
    from PIL import Image
    with Image.open(path) as im:
        return im.size

def add_rounded_pic(slide, path, x, y, w, h, corner_pct=0.035,
                    shadow=True, shadow_color="1F2A44", alpha=18000):
    pic = slide.shapes.add_picture(path, x, y, w, h)
    sp = pic._element
    spPr = sp.find(".//" + qn("p:spPr"))
    for g in list(spPr.findall(qn("a:prstGeom"))):
        spPr.remove(g)
    geom = etree.SubElement(spPr, qn("a:prstGeom"))
    geom.set("prst", "roundRect")
    av = etree.SubElement(geom, qn("a:avLst"))
    gd = etree.SubElement(av, qn("a:gd"))
    gd.set("name", "adj")
    gd.set("fmla", f"val {int(corner_pct * 50000)}")
    if shadow:
        for e in list(spPr.findall(qn("a:effectLst"))):
            spPr.remove(e)
        eff = etree.SubElement(spPr, qn("a:effectLst"))
        shd = etree.SubElement(eff, qn("a:outerShdw"))
        shd.set("blurRad", "180000"); shd.set("dist", "90000")
        shd.set("dir", "5400000");    shd.set("algn", "t")
        shd.set("rotWithShape", "0")
        srgb = etree.SubElement(shd, qn("a:srgbClr")); srgb.set("val", shadow_color)
        a = etree.SubElement(srgb, qn("a:alpha")); a.set("val", str(alpha))
    return pic

def set_gradient_fill(shape, stops, angle_deg=45):
    sp = shape._element
    spPr = sp.find(".//" + qn("p:spPr"))
    if spPr is None: return
    for tag in ("a:noFill","a:solidFill","a:gradFill","a:blipFill","a:pattFill","a:grpFill"):
        for el in list(spPr.findall(qn(tag))):
            spPr.remove(el)
    grad = etree.SubElement(spPr, qn("a:gradFill"))
    grad.set("flip","none"); grad.set("rotWithShape","1")
    gsLst = etree.SubElement(grad, qn("a:gsLst"))
    for pos, rgb in stops:
        gs = etree.SubElement(gsLst, qn("a:gs"))
        gs.set("pos", str(int(pos * 1000)))
        srgb = etree.SubElement(gs, qn("a:srgbClr"))
        srgb.set("val", "{:02X}{:02X}{:02X}".format(rgb[0], rgb[1], rgb[2]))
    lin = etree.SubElement(grad, qn("a:lin"))
    lin.set("ang", str(int(angle_deg * 60000))); lin.set("scaled","1")
    ln = spPr.find(qn("a:ln"))
    if ln is not None:
        spPr.remove(grad); ln.addprevious(grad)

def add_orchid(slide, cx, cy, size, color=CREAM):
    r_out_w = size * 0.18
    r_out_h = size * 0.30
    def petal(x, y, w, h, rot=0):
        s = slide.shapes.add_shape(MSO_SHAPE.OVAL, int(x), int(y), int(w), int(h))
        s.fill.solid(); s.fill.fore_color.rgb = color
        s.line.fill.background()
        s.rotation = rot
    petal(cx - r_out_w, cy - r_out_h*1.0, r_out_w*2, r_out_h*1.9, 0)
    petal(cx - r_out_w*2.6, cy - r_out_h*0.6, r_out_w*2, r_out_h*1.9, -40)
    petal(cx + r_out_w*0.6, cy - r_out_h*0.6, r_out_w*2, r_out_h*1.9, 40)
    petal(cx - r_out_w*0.9, cy + r_out_h*0.25, r_out_w*1.8, r_out_h*1.5, 0)
    c = slide.shapes.add_shape(MSO_SHAPE.OVAL,
        int(cx - r_out_w*0.35), int(cy - r_out_w*0.35),
        int(r_out_w*0.7), int(r_out_w*0.7))
    c.fill.solid(); c.fill.fore_color.rgb = YELLOW
    c.line.fill.background()

def add_eyebrow(slide, text, x, y):
    add_text(slide, x, y, Inches(6), Inches(0.28), text,
             font=BODY, size=9.5, bold=True, color=CORAL, tracking=2.4)

def slide_header(s, eyebrow, head_bold, head_italic, sub,
                 head_size=40, sub_w=9.5, sub_size=11.5):
    add_eyebrow(s, eyebrow, MARGIN, EYE_Y)
    add_runs(s, MARGIN, HEAD_Y, SW - MARGIN*2, Inches(1.4),
             [
               {"text": head_bold,   "font": DISPLAY, "size": head_size, "bold": True,  "color": NAVY},
               {"text": head_italic, "font": DISPLAY, "size": head_size, "italic": True, "color": NAVY},
             ],
             spacing=1.02)
    if sub:
        add_text(s, MARGIN, SUB_Y, Inches(sub_w), Inches(0.7),
                 sub, font=BODY, size=sub_size, color=MUTED, spacing=1.5)

def add_foot_num(slide, n, total, color_foot=GRAY, color_num=GRAY):
    add_text(slide, MARGIN, FOOT_Y, Inches(4), Inches(0.24),
             "NURA · CASE STUDY", font=BODY, size=8, color=color_foot, tracking=2.2, bold=True)
    add_text(slide, SW - MARGIN - Inches(1), FOOT_Y, Inches(1), Inches(0.24),
             f"{n:02d} / {total:02d}", font=BODY, size=8, color=color_num, tracking=2.2,
             bold=True, align=PP_ALIGN.RIGHT)

TOTAL = 13

# =========================================================
# SLIDE 1 — TITLE
# =========================================================
def slide_title():
    s = add_slide(bg=CORAL)
    grad = s.shapes.add_shape(MSO_SHAPE.RECTANGLE, 0, 0, SW, SH)
    grad.line.fill.background()
    set_gradient_fill(grad, [(0, CORAL), (50, ORANGE), (100, YELLOW)], angle_deg=135)

    add_orchid(s, cx=MARGIN + Inches(0.15), cy=Inches(1.1), size=Inches(0.55), color=CREAM)
    add_text(s, MARGIN + Inches(0.45), Inches(0.85), Inches(4), Inches(0.5),
             "nura", font=DISPLAY, size=22, bold=True, color=CREAM, tracking=2)
    add_text(s, SW - MARGIN - Inches(5), EYE_Y, Inches(5), Inches(0.3),
             "UX CASE STUDY  ·  AI + DESIGN  ·  2026",
             font=BODY, size=10, bold=True, color=CREAM, tracking=2.6,
             align=PP_ALIGN.RIGHT)

    add_runs(s, MARGIN, Inches(2.3), SW - MARGIN*2, Inches(2.0),
             [{"text": "Nura.", "font": DISPLAY, "size": 108, "bold": True, "color": CREAM}],
             spacing=0.95)
    add_runs(s, MARGIN, Inches(3.8), SW - MARGIN*2, Inches(1.4),
             [
               {"text": "A health companion, ", "font": DISPLAY, "size": 38, "bold": True, "color": CREAM},
               {"text": "designed with AI.",    "font": DISPLAY, "size": 38, "italic": True, "color": CREAM},
             ],
             spacing=1.05)
    add_text(s, MARGIN, Inches(5.1), Inches(10.0), Inches(0.9),
             "An AI-assisted mobile product for symptom and cycle tracking, pattern recognition, and clear communication with a healthcare provider.",
             font=DISPLAY, size=16, color=CREAM, spacing=1.5)

    # Meta — aligned to SAFE_BOTTOM - 0.15 for even baseline
    meta_y = Inches(6.3)
    lx = MARGIN
    for label, value in [("DESIGNER", "Cathy Doss"),
                         ("ROLE", "UX / Product"),
                         ("TOOLS", "Claude · Figma AI"),
                         ("PRODUCT", "Nura — Women's Health")]:
        add_text(s, lx, meta_y, Inches(3), Inches(0.22),
                 label, font=BODY, size=8, bold=True, color=CREAM, tracking=2.4)
        add_text(s, lx, meta_y + Inches(0.24), Inches(3), Inches(0.28),
                 value, font=DISPLAY, size=12.5, bold=True, color=CREAM)
        lx += Inches(2.85)

    add_text(s, MARGIN, FOOT_Y, Inches(4), Inches(0.24),
             "NURA · CASE STUDY", font=BODY, size=8, bold=True, color=CREAM, tracking=2.2)
    add_text(s, SW - MARGIN - Inches(1), FOOT_Y, Inches(1), Inches(0.24),
             f"01 / {TOTAL:02d}", font=BODY, size=8, bold=True, color=CREAM, tracking=2.2,
             align=PP_ALIGN.RIGHT)


# =========================================================
# SLIDE 2 — PROBLEM
# =========================================================
def slide_problem():
    s = add_slide()
    slide_header(s, "02  ·  PROBLEM", "The data is ", "already there.",
                 "Women track their cycles, symptoms, moods, and appointments — yet the information rarely makes it into the exam room in a form that's actually useful.")

    items = [
        ("i.",  "Fragmented inputs.",
         "Cycle apps, notes apps, memory — information lives in pieces."),
        ("ii.", "Patterns get missed.",
         "Symptoms that recur every few weeks look random in isolation."),
        ("iii.","Short appointments.",
         "A 15-minute visit isn't enough to surface months of context."),
        ("iv.", "No post-visit support.",
         "Users decode medical terms, new meds, and next steps alone."),
    ]
    col_x = MARGIN
    col_w = CONTENT_W
    col_y = CONTENT_TOP + Inches(0.35)     # = 3.30
    row_h = Inches(0.78)                   # 4 rows × 0.78 = 3.12 → ends 6.42
    for i, (n, title, body) in enumerate(items):
        y = col_y + i*row_h
        add_line(s, col_x, y, col_x + col_w, y, color=BEIGE, weight=0.5)
        add_text(s, col_x, y + Inches(0.18), Inches(0.7), Inches(0.4),
                 n, font=DISPLAY, size=13, italic=True, color=CORAL)
        add_text(s, col_x + Inches(0.85), y + Inches(0.14), Inches(3.4), Inches(0.4),
                 title, font=DISPLAY, size=17, bold=True, color=NAVY)
        add_text(s, col_x + Inches(4.5), y + Inches(0.17), col_w - Inches(4.5), Inches(0.5),
                 body, font=BODY, size=11.5, color=MUTED, spacing=1.45)
    add_line(s, col_x, col_y + len(items)*row_h, col_x + col_w,
             col_y + len(items)*row_h, color=BEIGE, weight=0.5)

    add_foot_num(s, 2, TOTAL)


# =========================================================
# SLIDE 3 — OPPORTUNITY
# =========================================================
def slide_opportunity():
    s = add_slide()
    slide_header(s, "03  ·  OPPORTUNITY", "A clearer ", "record of the body.",
                 "If tracking, recognition, and summarization happen in one place, the user walks in prepared — and leaves understood.")

    add_runs(s, MARGIN, CONTENT_TOP + Inches(0.05), CONTENT_W, Inches(1.3),
             [
                {"text": "Help women ", "font": DISPLAY, "size": 24, "color": NAVY},
                {"text": "organize, understand, and communicate", "font": DISPLAY, "size": 24, "italic": True, "color": CORAL},
                {"text": " their health — without diagnosing it for them.", "font": DISPLAY, "size": 24, "color": NAVY},
             ],
             spacing=1.22)

    # Cards sized to end at SAFE_BOTTOM
    card_h = Inches(1.75)
    card_y = SAFE_BOTTOM - card_h                # = 4.80
    gap = Inches(0.2)
    card_w = (CONTENT_W - gap*2) / 3
    cards = [
        ("ORGANIZE",    "Track symptoms, cycle, energy, and notes in one place.",   CORAL),
        ("UNDERSTAND",  "Surface patterns a user wouldn't catch in isolation.",     ORANGE),
        ("COMMUNICATE", "Clear summaries before the visit, clear answers after.",   YELLOW),
    ]
    for i, (cap, body, accent) in enumerate(cards):
        cx = MARGIN + i*(card_w + gap)
        rect = add_rect(s, cx, card_y, card_w, card_h, OFFWHT)
        rect.line.color.rgb = BEIGE; rect.line.width = Pt(0.5)
        add_rect(s, cx, card_y, Inches(0.06), card_h, accent)
        add_text(s, cx + Inches(0.32), card_y + Inches(0.24), Inches(3.5), Inches(0.3),
                 cap, font=BODY, size=9.5, bold=True, color=accent, tracking=2.4)
        add_text(s, cx + Inches(0.32), card_y + Inches(0.58), card_w - Inches(0.5), Inches(1.1),
                 body, font=DISPLAY, size=15, bold=True, color=NAVY, spacing=1.3)

    add_foot_num(s, 3, TOTAL)


# =========================================================
# SLIDE 4 — SOLUTION OVERVIEW
# =========================================================
def slide_solution():
    s = add_slide()
    slide_header(s, "04  ·  SOLUTION OVERVIEW", "Nura is a ", "companion, not a clinician.",
                 "A mobile product that gathers daily health data, helps the user see the shape of it, and hands off a clean brief to their provider.",
                 sub_w=7.5)

    # LEFT — 3 capability rows, ends at SAFE_BOTTOM
    col_x = MARGIN
    col_w = Inches(7.0)
    col_y = CONTENT_TOP + Inches(0.3)       # = 3.25
    row_h = Inches(0.95)                    # 3 rows = 2.85, ends 6.10 (+ 0.45 for final rule)
    caps = [
        ("01", "Track",       "Mood, energy, symptoms, notes — in under a minute."),
        ("02", "Recognize",   "AI surfaces patterns across cycle, sleep, and symptoms."),
        ("03", "Communicate", "Auto-drafts a pre-visit brief and a post-visit explainer."),
    ]
    for i, (num, title, body) in enumerate(caps):
        y = col_y + i*row_h
        add_line(s, col_x, y, col_x + col_w, y, color=BEIGE, weight=0.5)
        add_text(s, col_x, y + Inches(0.22), Inches(0.6), Inches(0.3),
                 num, font=DISPLAY, size=13, italic=True, color=CORAL)
        add_text(s, col_x + Inches(0.7), y + Inches(0.18), Inches(2.4), Inches(0.32),
                 title, font=DISPLAY, size=19, bold=True, color=NAVY)
        add_text(s, col_x + Inches(2.9), y + Inches(0.22), col_w - Inches(2.9), Inches(0.6),
                 body, font=BODY, size=11, color=MUTED, spacing=1.5)
    add_line(s, col_x, col_y + len(caps)*row_h, col_x + col_w,
             col_y + len(caps)*row_h, color=BEIGE, weight=0.5)

    # RIGHT — hero Home screen, ends at SAFE_BOTTOM
    im_w, im_h = _img_px(f"{SCREENS}/home.png")
    hero_h = Inches(4.45)
    hero_w = int(hero_h * im_w / im_h)
    hero_x = SW - MARGIN - hero_w - Inches(0.4)
    hero_y = SAFE_BOTTOM - hero_h           # = 2.10
    add_rounded_pic(s, f"{SCREENS}/home.png", hero_x, hero_y, hero_w, hero_h)

    add_foot_num(s, 4, TOTAL)


# =========================================================
# SLIDE 5 — ROLE OF AI
# =========================================================
def slide_role_of_ai():
    s = add_slide()
    slide_header(s, "05  ·  THE ROLE OF AI", "AI supports ", "the user, it does not diagnose.",
                 "AI in Nura is scoped tightly to four jobs. Diagnosis, treatment, and medical advice are explicitly out of scope.",
                 head_size=36, sub_w=7.5)

    rules = [
        ("Recognize patterns",     "Correlates symptoms, mood, and cycle data."),
        ("Summarize before visits","Drafts a 30–90 day brief for the provider."),
        ("Explain after visits",   "Translates diagnoses into plain language."),
        ("Never diagnoses",        "No inference. No treatment advice. Every output is labeled."),
    ]
    col_x = MARGIN
    col_w = Inches(6.8)
    col_y = CONTENT_TOP                     # = 2.95
    row_h = Inches(0.9)                     # 4 rows = 3.6, ends 6.55 ✓
    for i, (title, body) in enumerate(rules):
        y = col_y + i*row_h
        add_line(s, col_x, y, col_x + col_w, y, color=BEIGE, weight=0.5)
        add_rect(s, col_x, y + Inches(0.3), Inches(0.11), Inches(0.11), CORAL, corner=0.5)
        add_text(s, col_x + Inches(0.3), y + Inches(0.2), Inches(6.3), Inches(0.32),
                 title, font=DISPLAY, size=16.5, bold=True, color=NAVY)
        add_text(s, col_x + Inches(0.3), y + Inches(0.54), Inches(6.3), Inches(0.35),
                 body, font=BODY, size=10.5, color=MUTED, spacing=1.45)
    add_line(s, col_x, col_y + len(rules)*row_h, col_x + col_w,
             col_y + len(rules)*row_h, color=BEIGE, weight=0.5)

    im_w, im_h = _img_px(f"{SCREENS}/insights.png")
    shot_h = Inches(4.45)
    shot_w = int(shot_h * im_w / im_h)
    shot_x = SW - MARGIN - shot_w - Inches(0.35)
    shot_y = SAFE_BOTTOM - shot_h           # = 2.10
    add_rounded_pic(s, f"{SCREENS}/insights.png", shot_x, shot_y, shot_w, shot_h)

    add_foot_num(s, 5, TOTAL)


# =========================================================
# SLIDE 6 — KEY FEATURES
# =========================================================
def slide_features():
    s = add_slide()
    slide_header(s, "06  ·  KEY FEATURES", "Four features, ", "one workflow.",
                 "Each feature maps to a moment in the user's health cycle — daily, weekly, pre-visit, post-visit.")

    # 2x2 grid — precisely fitted to end at SAFE_BOTTOM
    card_h = Inches(1.7)
    gap = Inches(0.22)
    grid_h = card_h*2 + gap                 # 3.62
    grid_y = SAFE_BOTTOM - grid_h           # 2.93
    grid_x = MARGIN
    card_w = Inches(3.6)

    feats = [
        ("01", "Daily tracking",        "Mood, energy, symptoms, notes — in under a minute.", CORAL),
        ("02", "Pattern recognition",   "Cycle phase, recurring symptoms, trends over time.",  ORANGE),
        ("03", "Pre-appointment brief", "Auto-drafted summary of the last 30–90 days.",        YELLOW),
        ("04", "Post-visit explainer",  "Plain-language recap of what was said and what's next.", BROWN),
    ]
    for i, (num, title, body, accent) in enumerate(feats):
        r = i // 2; c = i % 2
        cx = grid_x + c*(card_w + gap)
        cy = grid_y + r*(card_h + gap)
        card = add_rect(s, cx, cy, card_w, card_h, OFFWHT)
        card.line.color.rgb = BEIGE; card.line.width = Pt(0.5)
        add_rect(s, cx, cy, Inches(0.06), card_h, accent)
        add_text(s, cx + Inches(0.32), cy + Inches(0.2), Inches(0.8), Inches(0.3),
                 num, font=DISPLAY, size=11, italic=True, color=accent)
        add_text(s, cx + Inches(0.32), cy + Inches(0.46), card_w - Inches(0.5), Inches(0.4),
                 title, font=DISPLAY, size=15.5, bold=True, color=NAVY)
        add_text(s, cx + Inches(0.32), cy + Inches(0.88), card_w - Inches(0.5), Inches(0.75),
                 body, font=BODY, size=10.5, color=MUTED, spacing=1.5)

    im_w, im_h = _img_px(f"{SCREENS}/appointment.png")
    shot_h = Inches(4.45)
    shot_w = int(shot_h * im_w / im_h)
    shot_x = SW - MARGIN - shot_w - Inches(0.35)
    shot_y = SAFE_BOTTOM - shot_h           # 2.10
    add_rounded_pic(s, f"{SCREENS}/appointment.png", shot_x, shot_y, shot_w, shot_h)

    add_foot_num(s, 6, TOTAL)


# =========================================================
# SLIDE 7 — USER FLOW
# =========================================================
def slide_user_flow():
    s = add_slide()
    slide_header(s, "07  ·  USER FLOW", "From onboarding to ", "handoff.",
                 "The daily loop (track → insight) feeds into the visit loop (brief → visit → share). AI assists at the insight and brief stages.",
                 head_size=36)

    steps = [
        ("home.png",        "Home",            "Daily dashboard"),
        ("quick-log.png",   "Quick Log",       "Track in a minute"),
        ("appointment.png", "Pre-Appointment", "AI-drafted brief"),
        ("share.png",       "Share",           "Hand off to provider"),
    ]
    n = len(steps)
    im_w, im_h = _img_px(f"{SCREENS}/home.png")
    # caption block = 0.94", so shot_h = SAFE_BOTTOM - shot_y - 0.94
    shot_h = Inches(2.75)
    shot_w = int(shot_h * im_w / im_h)
    arrow_w = Inches(0.55)
    total_w = shot_w*n + arrow_w*(n-1)
    start_x = (SW - total_w) // 2
    cap_block_h = Inches(0.95)
    content_h = shot_h + cap_block_h        # = 3.70
    shot_y = SAFE_BOTTOM - content_h        # = 2.85

    for i, (file, cap, sub) in enumerate(steps):
        x = start_x + i*(shot_w + arrow_w)
        add_rounded_pic(s, f"{SCREENS}/{file}", x, shot_y, shot_w, shot_h)
        add_text(s, x - Inches(0.3), shot_y + shot_h + Inches(0.14),
                 shot_w + Inches(0.6), Inches(0.22),
                 f"STEP {i+1:02d}", font=BODY, size=8.5, bold=True, color=CORAL,
                 tracking=2.2, align=PP_ALIGN.CENTER)
        add_text(s, x - Inches(0.3), shot_y + shot_h + Inches(0.38),
                 shot_w + Inches(0.6), Inches(0.3),
                 cap, font=DISPLAY, size=14, bold=True, color=NAVY, align=PP_ALIGN.CENTER)
        add_text(s, x - Inches(0.3), shot_y + shot_h + Inches(0.68),
                 shot_w + Inches(0.6), Inches(0.24),
                 sub, font=BODY, size=10, color=MUTED, align=PP_ALIGN.CENTER)
        if i < n - 1:
            ax = x + shot_w
            ay = shot_y + shot_h//2
            a = s.shapes.add_shape(MSO_SHAPE.RIGHT_ARROW,
                                   ax + Inches(0.08), ay - Inches(0.1),
                                   arrow_w - Inches(0.16), Inches(0.2))
            a.fill.solid(); a.fill.fore_color.rgb = CORAL
            a.line.fill.background()

    add_foot_num(s, 7, TOTAL)


# =========================================================
# SLIDE 8 — DESIGN DECISIONS
# =========================================================
def slide_design_decisions():
    s = add_slide()
    slide_header(s, "08  ·  DESIGN DECISIONS", "Warm, editorial, ", "not clinical.",
                 "Four tone-defining choices that pushed the product away from the default medical-app aesthetic.")

    # LEFT — hero Home screen, aligned bottom to SAFE_BOTTOM
    im_w, im_h = _img_px(f"{SCREENS}/home.png")
    hero_h = Inches(3.6)
    hero_w = int(hero_h * im_w / im_h)
    hero_x = MARGIN + Inches(1.0)
    hero_y = SAFE_BOTTOM - hero_h           # = 2.95
    add_rounded_pic(s, f"{SCREENS}/home.png", hero_x, hero_y, hero_w, hero_h)

    # RIGHT — numbered decision list, aligned to same vertical range
    right_x = Inches(7.6)
    right_w = SW - MARGIN - right_x
    decisions = [
        ("Companion voice",
         '"Nura noticed…" instead of alerts. Observations, not diagnoses.'),
        ("One active color",
         "Coral drives every interactive state — chips, pills, sliders, CTAs."),
        ("Editorial type pairing",
         "Fraunces headlines for warmth, Inter body for legibility."),
        ("Celebration beat",
         '1.4-second "Logged ✦" moment — rewards without interruption.'),
    ]
    row_h = Inches(0.9)
    col_y = SAFE_BOTTOM - row_h*len(decisions)  # = 2.95
    for i, (title, body) in enumerate(decisions):
        y = col_y + i*row_h
        add_line(s, right_x, y, right_x + right_w, y, color=BEIGE, weight=0.5)
        add_text(s, right_x, y + Inches(0.2), Inches(0.5), Inches(0.3),
                 f"{i+1:02d}", font=DISPLAY, size=13, italic=True, color=CORAL)
        add_text(s, right_x + Inches(0.55), y + Inches(0.16), right_w - Inches(0.6), Inches(0.32),
                 title, font=DISPLAY, size=16, bold=True, color=NAVY)
        add_text(s, right_x + Inches(0.55), y + Inches(0.5), right_w - Inches(0.6), Inches(0.4),
                 body, font=BODY, size=10.5, color=MUTED, spacing=1.45)
    add_line(s, right_x, col_y + len(decisions)*row_h, right_x + right_w,
             col_y + len(decisions)*row_h, color=BEIGE, weight=0.5)

    add_foot_num(s, 8, TOTAL)


# =========================================================
# SLIDE 9 — PERSONA
# =========================================================
def slide_persona():
    s = add_slide()
    slide_header(s, "09  ·  PERSONA", "Meet ", "Maya.",
                 "A representative user for Nura's core use case — tracking to advocate, not tracking to self-diagnose.")

    # LEFT — persona card, aligned to SAFE_BOTTOM
    card_h = Inches(3.55)
    card_y = SAFE_BOTTOM - card_h           # = 3.00
    card_x = MARGIN
    card_w = Inches(5.6)
    card = add_rect(s, card_x, card_y, card_w, card_h, OFFWHT)
    card.line.color.rgb = BEIGE; card.line.width = Pt(0.5)
    add_rect(s, card_x, card_y, Inches(0.08), card_h, CORAL)

    av_r = Inches(0.55)
    av_x = card_x + Inches(0.5)
    av_y = card_y + Inches(0.5)
    av = s.shapes.add_shape(MSO_SHAPE.OVAL, av_x, av_y, av_r*2, av_r*2)
    set_gradient_fill(av, [(0, CORAL), (100, YELLOW)], angle_deg=135)
    av.line.fill.background()
    add_text(s, av_x, av_y + Inches(0.22), av_r*2, av_r*1.6,
             "M", font=DISPLAY, size=30, bold=True, color=CREAM, align=PP_ALIGN.CENTER)

    add_text(s, av_x + av_r*2 + Inches(0.3), av_y + Inches(0.03),
             Inches(3.5), Inches(0.4),
             "Maya Chen", font=DISPLAY, size=19, bold=True, color=NAVY)
    add_text(s, av_x + av_r*2 + Inches(0.3), av_y + Inches(0.48),
             Inches(3.5), Inches(0.3),
             "29  ·  Product Manager  ·  San Francisco",
             font=BODY, size=10.5, color=MUTED, tracking=0.6)

    add_runs(s, card_x + Inches(0.55), card_y + Inches(1.9),
             card_w - Inches(1.1), Inches(1.5),
             [
                {"text": '"', "font": DISPLAY, "size": 26, "italic": True, "color": CORAL},
                {"text": "I feel things before my appointments that I can't put into words in 15 minutes. ",
                  "font": DISPLAY, "size": 14, "italic": True, "color": NAVY},
                {"text": "I need something that remembers for me.", "font": DISPLAY, "size": 14,
                  "italic": True, "bold": True, "color": NAVY},
                {"text": '"', "font": DISPLAY, "size": 26, "italic": True, "color": CORAL},
             ],
             spacing=1.5)

    # RIGHT — attributes aligned to same vertical range
    attrs_x = MARGIN + card_w + Inches(0.5)
    attrs_w = SW - MARGIN - attrs_x
    attrs = [
        ("GOALS",
         "Walk into her annual visit with specifics, not vibes."),
        ("FRUSTRATIONS",
         "Tracker apps focus on conception. Notes apps lose context."),
        ("BEHAVIORS",
         "Logs symptoms in Notes. Googles symptoms but distrusts results."),
        ("WHAT NURA GIVES HER",
         "A single place to log, a 30-second doctor summary, and a post-visit recap."),
    ]
    # Align to same vertical range as persona card (3.00 → 6.55)
    attrs_y = Inches(3.00)
    avail_h = SAFE_BOTTOM - attrs_y           # 3.55
    row_h = avail_h / len(attrs)              # ≈ 0.89
    for i, (lab, body) in enumerate(attrs):
        y = attrs_y + i*row_h
        add_line(s, attrs_x, y, attrs_x + attrs_w, y, color=BEIGE, weight=0.5)
        add_text(s, attrs_x, y + Inches(0.14), Inches(2.5), Inches(0.28),
                 lab, font=BODY, size=9, bold=True, color=CORAL, tracking=2.4)
        add_text(s, attrs_x, y + Inches(0.38), attrs_w, Inches(0.4),
                 body, font=BODY, size=10.5, color=NAVY, spacing=1.45)
    add_line(s, attrs_x, attrs_y + len(attrs)*row_h, attrs_x + attrs_w,
             attrs_y + len(attrs)*row_h, color=BEIGE, weight=0.5)

    add_foot_num(s, 9, TOTAL)


# =========================================================
# SLIDE 10 — BUSINESS OBJECTIVE (pulled up, rebalanced)
# =========================================================
def slide_business():
    s = add_slide()
    slide_header(s, "10  ·  BUSINESS OBJECTIVE", "Build trust, ", "then scale the loop.",
                 "Nura earns its place by owning the handoff between the user and their provider — not by replacing either.",
                 sub_w=8.5)

    # LEFT column
    left_x = MARGIN
    left_w = Inches(6.4)
    col_y = CONTENT_TOP                     # = 2.95

    add_text(s, left_x, col_y, Inches(4), Inches(0.26),
             "PRIMARY OBJECTIVE", font=BODY, size=9, bold=True, color=CORAL, tracking=2.4)
    add_text(s, left_x, col_y + Inches(0.3), left_w, Inches(1.0),
             "Become the default pre- and post-appointment layer for women's health.",
             font=DISPLAY, size=19, bold=True, color=NAVY, spacing=1.2)

    add_line(s, left_x, col_y + Inches(1.45), left_x + left_w,
             col_y + Inches(1.45), color=BEIGE, weight=0.5)

    add_text(s, left_x, col_y + Inches(1.62), Inches(4), Inches(0.26),
             "WHY IT MATTERS", font=BODY, size=9, bold=True, color=CORAL, tracking=2.4)

    why_rows = [
        ("Dismissal",   "Women report being dismissed in clinical settings more often than men."),
        ("Evidence",    "A shared, time-stamped record shifts memory into evidence."),
        ("Compounding", "The product grows stickier the more the record grows."),
    ]
    why_start = col_y + Inches(2.0)         # = 4.95
    row_h = Inches(0.52)                    # 3 rows = 1.56, ends 6.51 ✓
    for i, (lab, body) in enumerate(why_rows):
        y = why_start + i*row_h
        add_text(s, left_x, y, Inches(1.6), Inches(0.26),
                 lab, font=DISPLAY, size=12.5, bold=True, color=NAVY)
        add_text(s, left_x + Inches(1.7), y + Inches(0.02), left_w - Inches(1.75), Inches(0.45),
                 body, font=BODY, size=10, color=MUTED, spacing=1.4)

    # RIGHT column — model cards end at SAFE_BOTTOM
    right_x = MARGIN + left_w + Inches(0.5)
    right_w = SW - MARGIN - right_x
    add_text(s, right_x, col_y, Inches(4), Inches(0.26),
             "BUSINESS MODEL", font=BODY, size=9, bold=True, color=CORAL, tracking=2.4)
    model = [
        ("Freemium",              "Core tracking + basic summaries. Unlocks the audience."),
        ("Nura Plus",             "Extended history, full AI explainers, export."),
        ("Provider integrations", "HIPAA-compliant share link — future phase."),
    ]
    # Align first card to the primary-objective title top (y = 3.25)
    card_start = Inches(3.25)
    gap = Inches(0.075)
    avail = SAFE_BOTTOM - card_start        # 3.30
    card_h = (avail - gap*2) / 3            # ≈ 1.05
    for i, (k, v) in enumerate(model):
        cy = card_start + i*(card_h + gap)
        card = add_rect(s, right_x, cy, right_w, card_h, OFFWHT)
        card.line.color.rgb = BEIGE; card.line.width = Pt(0.5)
        add_rect(s, right_x, cy, Inches(0.06), card_h, [CORAL, ORANGE, YELLOW][i])
        add_text(s, right_x + Inches(0.3), cy + Inches(0.17), right_w - Inches(0.5), Inches(0.32),
                 k, font=DISPLAY, size=14.5, bold=True, color=NAVY)
        add_text(s, right_x + Inches(0.3), cy + Inches(0.53), right_w - Inches(0.5), Inches(0.42),
                 v, font=BODY, size=10, color=MUTED, spacing=1.4)

    add_foot_num(s, 10, TOTAL)


# =========================================================
# SLIDE 11 — SUCCESS METRICS
# =========================================================
def slide_metrics():
    s = add_slide()
    slide_header(s, "11  ·  SUCCESS METRICS", "How we'll know ", "it works.",
                 "Metrics split into product health (is the loop running?) and outcome health (is the user actually better served?).")

    card_h = Inches(1.65)
    gap = Inches(0.2)
    grid_h = card_h*2 + gap                 # = 3.50
    grid_y = SAFE_BOTTOM - grid_h           # = 3.05
    grid_x = MARGIN
    card_w = (CONTENT_W - gap) / 2

    metrics = [
        ("04.", "Daily log completion", "≥ 60%",
         "Active users who log at least once per day over 30 days.", CORAL),
        ("05.", "Pre-visit brief generated", "≥ 70%",
         "Tracked appointments with a brief produced before the visit.", ORANGE),
        ("06.", "Post-visit re-open rate", "≥ 40%",
         "Users who return to the explainer within 7 days.", YELLOW),
        ("07.", "Self-reported advocacy lift", "+25%",
         '"I felt heard during my appointment." Paired opt-in survey.', BROWN),
    ]
    for i, (num, name, target, body, accent) in enumerate(metrics):
        r = i // 2; c = i % 2
        cx = grid_x + c*(card_w + gap)
        cy = grid_y + r*(card_h + gap)
        card = add_rect(s, cx, cy, card_w, card_h, OFFWHT)
        card.line.color.rgb = BEIGE; card.line.width = Pt(0.5)
        add_rect(s, cx, cy, Inches(0.06), card_h, accent)
        add_text(s, cx + Inches(0.32), cy + Inches(0.2), Inches(1), Inches(0.3),
                 num, font=DISPLAY, size=11, italic=True, color=accent)
        add_text(s, cx + Inches(0.32), cy + Inches(0.46), Inches(3.8), Inches(0.4),
                 name, font=DISPLAY, size=15.5, bold=True, color=NAVY)
        add_text(s, cx + card_w - Inches(1.7), cy + Inches(0.32),
                 Inches(1.5), Inches(0.6),
                 target, font=DISPLAY, size=22, bold=True, color=accent,
                 align=PP_ALIGN.RIGHT)
        add_text(s, cx + Inches(0.32), cy + Inches(0.98), card_w - Inches(0.5), Inches(0.6),
                 body, font=BODY, size=10, color=MUTED, spacing=1.45)

    add_foot_num(s, 11, TOTAL)


# =========================================================
# SLIDE 12 — ETHICAL + ACCESSIBLE  (reduced density)
# =========================================================
def slide_ethics():
    s = add_slide()
    slide_header(s, "12  ·  ETHICAL + ACCESSIBLE DESIGN", "Held to the standard ", "health data deserves.",
                 "Both pillars shaped concrete choices in the Nura prototype — not aspirational language in a footer.",
                 head_size=32)

    col_h = Inches(3.55)
    col_y = SAFE_BOTTOM - col_h             # = 3.00
    gap = Inches(0.25)
    col_w = (CONTENT_W - gap) / 2
    left_x = MARGIN
    right_x = left_x + col_w + gap

    # LEFT
    e = add_rect(s, left_x, col_y, col_w, col_h, OFFWHT)
    e.line.color.rgb = BEIGE; e.line.width = Pt(0.5)
    add_rect(s, left_x, col_y, Inches(0.08), col_h, CORAL)
    add_text(s, left_x + Inches(0.5), col_y + Inches(0.3),
             col_w - Inches(0.6), Inches(0.3),
             "ETHICAL DESIGN", font=BODY, size=9, bold=True, color=CORAL, tracking=2.4)
    add_text(s, left_x + Inches(0.5), col_y + Inches(0.58),
             col_w - Inches(0.6), Inches(0.4),
             "Nura never diagnoses.", font=DISPLAY, size=17, bold=True, color=NAVY)

    ethics = [
        "AI scoped to pattern recognition, summarization, and plain-language explanation — never diagnosis.",
        "Every AI summary is labeled as a draft and stays fully editable before sharing.",
        "Prototype used mock data only — no real user inputs were ever submitted to any AI tool.",
        "Reproductive data treated as highest-sensitivity: local-first, explicit shares, no background sync.",
    ]
    ty = col_y + Inches(1.15)
    ROW = Inches(0.52)
    for line in ethics:
        add_rect(s, left_x + Inches(0.5), ty + Inches(0.07),
                 Inches(0.07), Inches(0.07), CORAL, corner=0.5)
        add_text(s, left_x + Inches(0.72), ty, col_w - Inches(0.85), Inches(0.5),
                 line, font=BODY, size=9, color=NAVY, spacing=1.4)
        ty += ROW

    # RIGHT
    a = add_rect(s, right_x, col_y, col_w, col_h, OFFWHT)
    a.line.color.rgb = BEIGE; a.line.width = Pt(0.5)
    add_rect(s, right_x, col_y, Inches(0.08), col_h, ORANGE)
    add_text(s, right_x + Inches(0.5), col_y + Inches(0.3),
             col_w - Inches(0.6), Inches(0.3),
             "ACCESSIBLE DESIGN", font=BODY, size=9, bold=True, color=ORANGE, tracking=2.4)
    add_text(s, right_x + Inches(0.5), col_y + Inches(0.58),
             col_w - Inches(0.6), Inches(0.4),
             "Usable on the worst day.", font=DISPLAY, size=17, bold=True, color=NAVY)

    access = [
        "Coral-on-cream pairs meet WCAG AA at 14pt+; navy body copy exceeds AA at all sizes.",
        "Every interactive state has a non-color affordance — fill, weight, or checkmark.",
        "Touch targets on Quick Log ≥ 44px; symptom pills wrap rather than truncate.",
        "Plain language first; clinical terms appear only in the provider brief with tooltips.",
    ]
    ty = col_y + Inches(1.15)
    for line in access:
        add_rect(s, right_x + Inches(0.5), ty + Inches(0.07),
                 Inches(0.07), Inches(0.07), ORANGE, corner=0.5)
        add_text(s, right_x + Inches(0.72), ty, col_w - Inches(0.85), Inches(0.5),
                 line, font=BODY, size=9, color=NAVY, spacing=1.4)
        ty += ROW

    add_foot_num(s, 12, TOTAL)


# =========================================================
# SLIDE 13 — REFLECTION (smaller body + interior padding)
# =========================================================
def slide_reflection():
    s = add_slide()
    slide_header(s, "13  ·  REFLECTION ON AI WORKFLOW", "What the ", "sketch → prompt → refine loop taught me.",
                 "Three honest observations from designing Nura with Claude Code and Figma AI.",
                 head_size=28, sub_w=9.5)

    n = 3
    gap = Inches(0.28)
    card_w = (CONTENT_W - gap*(n-1)) / n
    card_h = Inches(3.55)
    grid_y = SAFE_BOTTOM - card_h           # = 3.00
    grid_x = MARGIN
    pad = Inches(0.5)

    cards = [
        ("AI EARNED", "Fast, complete scaffolding.",
         "Claude Code translated the Dashboard 2.0 sketch faithfully on the first pass — orchid, insight card, focus checklist, reminders, bottom nav. State coverage, semantics, and responsive behavior were correct without being asked.",
         CORAL),
        ("AI MISSED", "Brand specificity and tone.",
         "Even with the full Nura brand tile, first passes defaulted to cool blues, hard shadows, and bell-icon notifications. The coral rail, the serif eyebrow, the \"Nura noticed\" voice — all required explicit, repeated direction.",
         ORANGE),
        ("I KEPT", "The judgment calls.",
         "Every decision that made Nura feel like Nura was mine: the 1.4-second pause, the companion phrasing, the editable brief, the choice never to diagnose. My job shifted from drawing pixels to specifying intent.",
         YELLOW),
    ]
    for i, (tag, title, body, accent) in enumerate(cards):
        x = grid_x + i*(card_w + gap)
        card = add_rect(s, x, grid_y, card_w, card_h, OFFWHT)
        card.line.color.rgb = BEIGE; card.line.width = Pt(0.5)
        add_rect(s, x, grid_y, Inches(0.08), card_h, accent)
        add_text(s, x + pad, grid_y + pad, card_w - pad*2, Inches(0.26),
                 tag, font=BODY, size=9, bold=True, color=accent, tracking=2.4)
        add_text(s, x + pad, grid_y + pad + Inches(0.36), card_w - pad*2, Inches(0.85),
                 title, font=DISPLAY, size=16, bold=True, color=NAVY, spacing=1.1)
        add_text(s, x + pad, grid_y + pad + Inches(1.2), card_w - pad*2, card_h - pad*2 - Inches(1.2),
                 body, font=BODY, size=9, color=MUTED, spacing=1.5)

    add_foot_num(s, 13, TOTAL)


# =========================================================
# Build
# =========================================================
slide_title()
slide_problem()
slide_opportunity()
slide_solution()
slide_role_of_ai()
slide_features()
slide_user_flow()
slide_design_decisions()
slide_persona()
slide_business()
slide_metrics()
slide_ethics()
slide_reflection()

prs.save(OUT)
print(f"Saved: {OUT}")
print(f"Slides: {len(prs.slides)}")
