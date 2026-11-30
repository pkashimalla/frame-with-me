"""Generate filled Kwinstara offer letter PDF for Chandra Mahesh Thota."""

from pathlib import Path

from PIL import Image
from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER, TA_JUSTIFY, TA_LEFT, TA_RIGHT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import inch, mm
from reportlab.platypus import (
    BaseDocTemplate,
    Frame,
    KeepTogether,
    ListFlowable,
    ListItem,
    PageTemplate,
    Paragraph,
    Spacer,
    Table,
    TableStyle,
    PageBreak,
)
from reportlab.platypus.flowables import HRFlowable, Image as RLImage

OUT = Path(r"C:\Users\prave\Downloads\Offer_Letter_Chandra_Mahesh_Thota_Kwinstara.pdf")
LOGO_SRC = Path(r"C:\Users\prave\Downloads\Kwinstara_Logo.png")
LOGO_OUT = Path(__file__).with_name("kwinstara_logo_transparent.png")
SIGN_SRC = Path(r"C:\Users\prave\Downloads\santhi _signature.png")
SIGN_OUT = Path(__file__).with_name("santhi_signature_transparent.png")

COMPANY = "Kwinstara Technology Practice Pvt. Ltd."
COMPANY_SHORT = "Kwinstara"
SIGNATORY_NAME = "Santhi Flora Pitta"
SIGNATORY_TITLE = "Authorized Signatory / Director"
FOOTER_LINE = (
    "Registered Office: H.No-11-6-168/3, Nehru Nagar, Khammam, Telangana, 507001  |  "
    "CIN: U62090TS2026PTC209654  |  Email: hr@kwinstara.com  |  Web: www.kwinstara.com"
)

# Candidate
FIRST = "Chandra Mahesh"
LAST = "Thota"
FULL_NAME = f"{FIRST} {LAST}"
EMAIL = "chandramaheshnaidu2003@gmail.com"
DESIGNATION = "Software Engineer Trainee"
DEPARTMENT = "Engineering"
DOJ = "06-Nov-2026"
LOCATION = "Hyderabad"
OFFER_DATE = "05-Nov-2026"
OFFER_REF = "KW/OL/2026/001"
CTC = 200_000

# Compensation — CTC = 2,00,000 (no PF / no VPF; startup structure)
# Benefits / other CTC components:
#   Health Insurance: ₹2,000/month × 6 months = ₹12,000
#   AI Tools / Agents Access: ₹12,000 per annum
#   Performance Bonus (one-time, year-end / March, performance-linked): ₹20,000
#   Gratuity ≈ 4.81% of Basic (rounded)
# Basic = 50% of CTC; HRA = 40% of Basic; Special = balancing figure
BASIC_A = 100_000
HRA_A = 40_000
HEALTH_A = 12_000  # ₹2,000 × 6 months
AI_TOOLS_A = 12_000
PERF_BONUS_A = 20_000  # one-time; paid with March salary if performance criteria met
GRAT_A = 4_800
BENEFITS_A = HEALTH_A + AI_TOOLS_A + PERF_BONUS_A + GRAT_A  # 48,800
GROSS_A = CTC - BENEFITS_A  # 151,200
SPECIAL_A = GROSS_A - BASIC_A - HRA_A  # 11,200
# Monthly take-home ≈ Gross only (bonus is not monthly)
NET_A = GROSS_A

BASIC_M = round(BASIC_A / 12)  # 8,333
HRA_M = round(HRA_A / 12)  # 3,333
SPECIAL_M = round(SPECIAL_A / 12)  # 933
GROSS_M = BASIC_M + HRA_M + SPECIAL_M  # 12,599
# Monthly column uses annualized monthly equivalent so rows add cleanly.
HEALTH_M = round(HEALTH_A / 12)  # 1,000
AI_TOOLS_M = round(AI_TOOLS_A / 12)  # 1,000
PERF_BONUS_M = round(PERF_BONUS_A / 12)  # 1,667 annualized (actual payout is one-time)
GRAT_M = round(GRAT_A / 12)  # 400
BENEFITS_M = HEALTH_M + AI_TOOLS_M + PERF_BONUS_M + GRAT_M  # 4,067
CTC_M = GROSS_M + BENEFITS_M  # ~16,666
NET_M = GROSS_M  # regular monthly take-home; excludes performance bonus

GRAY = colors.Color(0.82, 0.82, 0.82)  # clearly visible gray band
GRAY_DARK = colors.Color(0.30, 0.30, 0.30)
HEADER_H = 24 * mm
FOOTER_H = 20 * mm
PAGE_W, PAGE_H = A4


def inr(n: int) -> str:
    """Indian-style thousand grouping for integers."""
    s = f"{n:,}"
    # Convert 183,200 style western to Indian for lakhs when helpful
    s = str(n)
    if len(s) <= 3:
        return s
    last3 = s[-3:]
    rest = s[:-3]
    parts = []
    while rest:
        parts.append(rest[-2:])
        rest = rest[:-2]
    return ",".join(reversed(parts)) + "," + last3 if parts else last3


def _make_transparent(src: Path, dest: Path, threshold: int = 235):
    img = Image.open(src).convert("RGBA")
    datas = img.getdata()
    new = []
    for r, g, b, a in datas:
        # light paper / near-white -> transparent
        if r > threshold and g > threshold and b > threshold:
            new.append((r, g, b, 0))
        else:
            new.append((r, g, b, a))
    img.putdata(new)
    bbox = img.getbbox()
    if bbox:
        img = img.crop(bbox)
    img.save(dest)
    return dest


def prepare_logo():
    return _make_transparent(LOGO_SRC, LOGO_OUT, threshold=245)


def prepare_signature():
    return _make_transparent(SIGN_SRC, SIGN_OUT, threshold=220)


def draw_header_footer(canvas, doc):
    canvas.saveState()
    # Header gray band
    canvas.setFillColor(GRAY)
    canvas.rect(0, PAGE_H - HEADER_H, PAGE_W, HEADER_H, fill=1, stroke=0)

    # Logo
    if LOGO_OUT.exists():
        canvas.drawImage(
            str(LOGO_OUT),
            18 * mm,
            PAGE_H - HEADER_H + 4 * mm,
            width=38 * mm,
            height=14 * mm,
            mask="auto",
            preserveAspectRatio=True,
            anchor="sw",
        )

    # Company name on right of header
    canvas.setFillColor(colors.black)
    canvas.setFont("Helvetica-Bold", 9)
    canvas.drawRightString(PAGE_W - 18 * mm, PAGE_H - 10 * mm, COMPANY)
    canvas.setFont("Helvetica", 7.5)
    canvas.setFillColor(GRAY_DARK)
    canvas.drawRightString(PAGE_W - 18 * mm, PAGE_H - 15 * mm, "Offer of Employment")

    # Footer gray band
    canvas.setFillColor(GRAY)
    canvas.rect(0, 0, PAGE_W, FOOTER_H, fill=1, stroke=0)
    canvas.setFillColor(GRAY_DARK)
    canvas.setFont("Helvetica-Bold", 7)
    canvas.drawCentredString(PAGE_W / 2, 11 * mm, COMPANY)
    canvas.setFont("Helvetica", 6.2)
    # wrap footer manually into 2 lines if needed
    canvas.drawCentredString(
        PAGE_W / 2,
        6.5 * mm,
        "Registered Office: H.No-11-6-168/3, Nehru Nagar, Khammam, Telangana, 507001",
    )
    canvas.drawCentredString(
        PAGE_W / 2,
        3.2 * mm,
        "CIN: U62090TS2026PTC209654  |  Email: hr@kwinstara.com  |  Web: www.kwinstara.com",
    )

    # Page number
    canvas.setFont("Helvetica", 7)
    canvas.drawRightString(PAGE_W - 12 * mm, 3.2 * mm, f"Page {doc.page}")
    canvas.restoreState()


def styles():
    base = getSampleStyleSheet()
    s = {
        "title": ParagraphStyle(
            "title",
            parent=base["Heading1"],
            fontName="Helvetica-Bold",
            fontSize=13,
            spaceAfter=10,
            textColor=colors.black,
            alignment=TA_LEFT,
        ),
        "body": ParagraphStyle(
            "body",
            parent=base["Normal"],
            fontName="Helvetica",
            fontSize=9.5,
            leading=13,
            alignment=TA_JUSTIFY,
            spaceAfter=8,
        ),
        "body_left": ParagraphStyle(
            "body_left",
            parent=base["Normal"],
            fontName="Helvetica",
            fontSize=9.5,
            leading=13,
            alignment=TA_LEFT,
            spaceAfter=4,
        ),
        "bold": ParagraphStyle(
            "bold",
            parent=base["Normal"],
            fontName="Helvetica-Bold",
            fontSize=9.5,
            leading=13,
            spaceAfter=2,
        ),
        "term": ParagraphStyle(
            "term",
            parent=base["Normal"],
            fontName="Helvetica-Bold",
            fontSize=9.5,
            leading=12,
            spaceAfter=2,
        ),
        "small": ParagraphStyle(
            "small",
            parent=base["Normal"],
            fontName="Helvetica-Oblique",
            fontSize=8,
            leading=10,
            textColor=GRAY_DARK,
            spaceAfter=4,
        ),
        "h2": ParagraphStyle(
            "h2",
            parent=base["Heading2"],
            fontName="Helvetica-Bold",
            fontSize=12,
            spaceBefore=4,
            spaceAfter=6,
        ),
        "bullet": ParagraphStyle(
            "bullet",
            parent=base["Normal"],
            fontName="Helvetica",
            fontSize=9.5,
            leading=12,
            leftIndent=8,
        ),
    }
    return s


def money_cell(n):
    return Paragraph(inr(n), ParagraphStyle("m", fontName="Helvetica", fontSize=8, alignment=TA_RIGHT))


def label_cell(text, bold=False):
    return Paragraph(
        text,
        ParagraphStyle(
            "l",
            fontName="Helvetica-Bold" if bold else "Helvetica",
            fontSize=8,
            leading=10,
        ),
    )


def build():
    prepare_logo()
    prepare_signature()
    s = styles()

    doc = BaseDocTemplate(
        str(OUT),
        pagesize=A4,
        leftMargin=18 * mm,
        rightMargin=18 * mm,
        topMargin=HEADER_H + 8 * mm,
        bottomMargin=FOOTER_H + 8 * mm,
        title=f"Offer Letter - {FULL_NAME}",
        author=COMPANY,
    )
    frame = Frame(doc.leftMargin, doc.bottomMargin, doc.width, doc.height, id="normal")
    doc.addPageTemplates([PageTemplate(id="main", frames=frame, onPage=draw_header_footer)])

    story = []

    story.append(Paragraph("Offer of Employment", s["title"]))
    story.append(Paragraph(OFFER_DATE, s["body_left"]))
    story.append(Spacer(1, 4))
    story.append(Paragraph(FULL_NAME, s["bold"]))
    story.append(Paragraph(EMAIL, s["body_left"]))
    story.append(Paragraph(f"Offer Reference: {OFFER_REF}", s["body_left"]))
    story.append(Spacer(1, 6))
    story.append(Paragraph(f"Dear {FULL_NAME},", s["body_left"]))
    story.append(Spacer(1, 4))

    story.append(
        Paragraph(
            f"With reference to your application and subsequent interviews for employment in our organisation, "
            f"we are pleased to formalize our offer of employment (the “Offer”) to you in "
            f"<b>{COMPANY}</b> (the “Company”). Your initial place of work will be remote / Work from Home (WFH), "
            f"associated with our <b>{LOCATION}</b> operations. Your total annual Cost to Company (CTC) will be "
            f"<b>INR {inr(CTC)}/- (Indian Rupees Two Lakhs Only)</b>. For salary components, refer to Annexure A.",
            s["body"],
        )
    )
    story.append(Paragraph("Please refer to the employment terms mentioned below.", s["body"]))

    terms = [
        ("Designation", DESIGNATION),
        ("Department", DEPARTMENT),
        ("Date of Joining", DOJ),
        ("Job Location", f"{LOCATION} (Work Mode: Remote / Work from Home)"),
        ("Offer Reference", OFFER_REF),
    ]
    for label, value in terms:
        story.append(Paragraph(f"<b>{label}:</b>&nbsp;&nbsp;-&nbsp;&nbsp;{value}", s["term"]))
    story.append(Spacer(1, 6))

    story.append(
        Paragraph(
            "Your probation period will be for <b>6 (six) months</b> from the date of joining. Upon successful "
            "completion of your probationary period and assessment of your performance, your services will be "
            "confirmed in writing as a regular, full-time employee, unless you receive communication otherwise. "
            "The Company reserves the right to extend the probation period if your performance does not meet "
            "required benchmarks.",
            s["body"],
        )
    )
    story.append(
        Paragraph(
            "By accepting this Offer, you agree to a mandatory minimum service commitment of "
            "<b>one (1) year</b> from your formal date of joining. You acknowledge that the Company invests "
            "substantial resources into your training, onboarding, and remote infrastructure deployment. "
            "A premature exit within this period will result in liability on your part to indemnify the Company "
            "for standard onboarding and operational costs, as applicable under company policy.",
            s["body"],
        )
    )
    story.append(
        Paragraph(
            "This is a Work from Home (remote) role. You are required to maintain a secure, stable, and "
            "functional home workspace. You must be available and fully operational for <b>8 working hours</b> "
            "a day during regular operating timings from <b>9:30 AM to 6:00 PM IST, Monday to Friday</b>. "
            "The Company reserves the right to modify operational timings or introduce shifts based on business "
            "demands, and you agree to comply with such changes. In case of business exigencies, you may be "
            "required to render services on weekends; such occurrences will qualify for Compensatory Off "
            "(Comp Off), subject to management pre-approval.",
            s["body"],
        )
    )
    story.append(
        Paragraph(
            f"Your Total Cost to Company (CTC) of <b>INR {inr(CTC)}/- per annum</b> includes Basic Salary, "
            "House Rent Allowance (HRA), Special Allowances, Statutory Gratuity provision, "
            "<b>Health Insurance cover of INR 2,000 per month for the first six (6) months</b> "
            f"(INR {inr(HEALTH_A)}/- total), <b>AI Tools / Agents access of INR {inr(AI_TOOLS_A)}/- per annum</b>, "
            f"and a <b>one-time Performance Bonus of INR {inr(PERF_BONUS_A)}/-</b>. "
            "A detailed financial allocation is attached as Annexure A. As a startup, statutory Provident Fund "
            "is <b>not</b> applicable under this Offer. Any future Voluntary Provident Fund (VPF) election, "
            "if introduced by the Company, will be communicated separately and is <b>not</b> calculated in this letter.",
            s["body"],
        )
    )
    story.append(
        Paragraph(
            "Health Insurance support of INR 2,000 per month is included in your CTC for the first six (6) months "
            "from the date of joining. Continuity or revision of health cover beyond this period will be as per "
            "prevailing company policy at that time. AI Tools / Agents access is provisioned to support your "
            "role and is part of your CTC benefit structure.",
            s["body"],
        )
    )
    story.append(
        Paragraph(
            f"You will be eligible for a <b>one-time Performance Bonus of INR {inr(PERF_BONUS_A)}/-</b>, payable "
            "with the <b>March salary</b> at year-end, subject to satisfactory performance as assessed by the "
            "Company. This bonus is discretionary / performance-linked, forms part of your overall CTC, and is "
            "<b>not</b> part of your regular monthly take-home pay.",
            s["body"],
        )
    )
    story.append(
        Paragraph(
            "The Company will provision essential computing resources (such as a laptop, keyboard, mouse, and "
            "allied network components) to facilitate remote delivery. You are required to exercise due care "
            "regarding these company resources. In the event of damage, destruction, or loss arising from "
            "personal negligence or lack of due care, financial liability for repair or replacement rests with you.",
            s["body"],
        )
    )
    story.append(
        Paragraph(
            "You are required to exercise the highest level of care and ethical caution with all company "
            "resources, documentation, and proprietary software. You are strictly prohibited from copying, "
            "cloning, distributing, extracting, altering, or re-using the Company’s source code, proprietary "
            "algorithms, software frameworks, or architectural documentation for any personal use, external "
            "project, or unauthorized third-party purpose. Ownership of source code and work product created "
            "during your tenure rests exclusively with the Company. Unauthorized handling or misappropriation "
            "of code or company data constitutes a breach of employment and may attract civil and criminal "
            "action under applicable laws, including the Information Technology Act, 2000, the Bharatiya Nyaya "
            "Sanhita (BNS), and Indian Copyright laws. The Company reserves the right to initiate summary "
            "termination without notice and claim damages where warranted.",
            s["body"],
        )
    )
    story.append(
        Paragraph(
            "Your annualized leave entitlement (pro-rated from your date of joining) is: "
            "<b>Casual Leaves (CL) — 7 days</b> per calendar year; <b>Sick Leaves (SL) — 8 days</b> per "
            "calendar year; and <b>Public Holidays — 10</b> designated Annual Corporate / Public Holidays as "
            "specified by the HR calendar.",
            s["body"],
        )
    )
    story.append(
        Paragraph(
            "This appointment is subject to, and based on, the information provided by you during your interview "
            "process and the successful completion of background verification. If it is found at any time that "
            "any information provided by you is false or any vital information was not disclosed, the Company "
            "reserves the right to revoke the Offer or terminate the employment. Along with acceptance of the "
            "Offer, please provide the documents mentioned in Annexure B.",
            s["body"],
        )
    )
    story.append(
        Paragraph(
            "This Offer is valid for a duration of <b>3 (three) business days</b> from the date of the Offer. "
            "If no formal acceptance is received by us during such time period, this Offer shall be deemed to "
            "have expired / revoked, with no further obligation on either party.",
            s["body"],
        )
    )
    story.append(
        Paragraph(
            "Additional details regarding your employment will be mentioned in the Appointment Letter and "
            "Employee Handbook issued upon joining. The Offer, along with the Appointment Letter and Employee "
            "Handbook, will represent the entire agreement between you and the Company, and will supersede any "
            "prior representations or agreements, whether written or oral.",
            s["body"],
        )
    )
    story.append(
        Paragraph(
            "Please note that the terms and conditions of your employment, including all elements of your "
            "compensation package, are confidential and are not to be disclosed to or discussed with anybody "
            "except your legal counsel, without appropriate authorization of the Company’s management.",
            s["body"],
        )
    )
    story.append(
        Paragraph(
            f"For more details about {COMPANY_SHORT}, please refer to Annexure C. "
            f"We look forward to having you at {COMPANY_SHORT}.",
            s["body"],
        )
    )
    story.append(
        Paragraph(
            "Your signature below will acknowledge that you have read, understood, and agreed to the terms and "
            "conditions of the Offer.",
            s["body"],
        )
    )
    story.append(Spacer(1, 12))

    with Image.open(SIGN_OUT) as _sig:
        sig_w, sig_h = _sig.size
    target_w = 48 * mm
    target_h = target_w * (sig_h / sig_w)
    # Cap height so signature block stays compact
    if target_h > 22 * mm:
        target_h = 22 * mm
        target_w = target_h * (sig_w / sig_h)
    sign_img = RLImage(str(SIGN_OUT), width=target_w, height=target_h)
    company_sig_cell = [
        sign_img,
        Spacer(1, 2),
        Paragraph(f"<b>{SIGNATORY_NAME}</b>", s["body_left"]),
        Paragraph(f"<b>{SIGNATORY_TITLE}</b>", s["body_left"]),
        Paragraph(COMPANY, s["body_left"]),
    ]
    candidate_sig_cell = [
        Paragraph("_______________________________", s["body_left"]),
        Spacer(1, 8),
        Paragraph(f"<b>{FULL_NAME}</b>", s["body_left"]),
        Paragraph("Candidate Acceptance", s["body_left"]),
        Paragraph("Date: ____ / ____ / ________", s["body_left"]),
    ]
    sig_data = [[company_sig_cell, candidate_sig_cell]]
    sig = Table(sig_data, colWidths=[doc.width / 2 - 4, doc.width / 2 - 4])
    sig.setStyle(
        TableStyle(
            [
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
                ("LEFTPADDING", (0, 0), (-1, -1), 0),
                ("RIGHTPADDING", (0, 0), (-1, -1), 8),
            ]
        )
    )
    story.append(sig)

    # Annexure A
    story.append(PageBreak())
    story.append(Paragraph("Annexure A", s["h2"]))
    story.append(Paragraph("SALARY &amp; BENEFITS", s["bold"]))
    story.append(Spacer(1, 4))
    story.append(
        Paragraph(
            f"<b>Employee Name:</b> {FULL_NAME}&nbsp;&nbsp;|&nbsp;&nbsp;"
            f"<b>Role:</b> {DESIGNATION}&nbsp;&nbsp;|&nbsp;&nbsp;"
            f"<b>Department:</b> {DEPARTMENT}",
            s["body_left"],
        )
    )
    story.append(
        Paragraph(
            f"<b>Total Cost to Company (CTC):</b> INR {inr(CTC)}/- per annum",
            s["body_left"],
        )
    )
    story.append(
        Paragraph(
            "All figures in INR (Indian Rupees). Statutory PF and VPF are not included in this structure.",
            s["small"],
        )
    )

    header_style = ParagraphStyle("th", fontName="Helvetica-Bold", fontSize=8, leading=10, textColor=colors.black)
    table_data = [
        [
            Paragraph("Component of Pay", header_style),
            Paragraph("Label", header_style),
            Paragraph("Monthly (INR)", header_style),
            Paragraph("Annualized (INR)", header_style),
        ],
        [label_cell("A. Direct Fixed Earnings (Gross Pay)", True), "", "", ""],
        [label_cell("Basic Salary (50% of CTC)"), "A", money_cell(BASIC_M), money_cell(BASIC_A)],
        [label_cell("House Rent Allowance (HRA – 40% of Basic)"), "B", money_cell(HRA_M), money_cell(HRA_A)],
        [label_cell("Special / Flexible Allowance"), "C", money_cell(SPECIAL_M), money_cell(SPECIAL_A)],
        [label_cell("Gross Salary (A)", True), "D = A+B+C", money_cell(GROSS_M), money_cell(GROSS_A)],
        [label_cell("B. Benefits & Other CTC Components (No PF)", True), "", "", ""],
        [
            label_cell("Health Insurance (₹2,000/mo × 6 months; shown annualized)"),
            "E",
            money_cell(HEALTH_M),
            money_cell(HEALTH_A),
        ],
        [label_cell("AI Tools / Agents Access"), "F", money_cell(AI_TOOLS_M), money_cell(AI_TOOLS_A)],
        [
            label_cell("Performance Bonus (one-time; year-end / March; performance-linked)"),
            "G",
            money_cell(PERF_BONUS_M),
            money_cell(PERF_BONUS_A),
        ],
        [label_cell("Gratuity Provision (≈4.81% of Basic)"), "H", money_cell(GRAT_M), money_cell(GRAT_A)],
        [label_cell("Total Benefits (B)", True), "I = E+F+G+H", money_cell(BENEFITS_M), money_cell(BENEFITS_A)],
        [label_cell("Total Cost to Company / CTC (A + B)", True), "J = D+I", money_cell(CTC_M), money_cell(CTC)],
        [label_cell("C. Estimated Monthly Take-Home (excludes Performance Bonus) *", True), "", "", ""],
        [
            label_cell("Estimated Monthly Take-Home Pay (Approx. Pre-tax) *", True),
            "K",
            money_cell(NET_M),
            money_cell(NET_A),
        ],
    ]

    col_w = [doc.width * 0.48, doc.width * 0.14, doc.width * 0.19, doc.width * 0.19]
    t = Table(table_data, colWidths=col_w, repeatRows=1)
    style_cmds = [
        ("BACKGROUND", (0, 0), (-1, 0), colors.Color(0.85, 0.89, 0.95)),
        ("GRID", (0, 0), (-1, -1), 0.4, colors.Color(0.7, 0.7, 0.7)),
        ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
        ("LEFTPADDING", (0, 0), (-1, -1), 4),
        ("RIGHTPADDING", (0, 0), (-1, -1), 4),
        ("TOPPADDING", (0, 0), (-1, -1), 4),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 4),
        ("ALIGN", (1, 1), (-1, -1), "CENTER"),
    ]
    group_rows = [1, 6, 13]
    for r in group_rows:
        style_cmds.append(("BACKGROUND", (0, r), (-1, r), colors.Color(0.94, 0.94, 0.94)))
        style_cmds.append(("SPAN", (0, r), (-1, r)))
    # highlight CTC row (index 12 after adding performance bonus row)
    style_cmds.append(("BACKGROUND", (0, 12), (-1, 12), colors.Color(0.90, 0.93, 0.88)))
    t.setStyle(TableStyle(style_cmds))
    story.append(t)
    story.append(Spacer(1, 8))
    story.append(
        Paragraph(
            "* Estimated monthly take-home equals Gross Salary only (no PF / VPF deduction). It excludes the "
            f"one-time Performance Bonus of INR {inr(PERF_BONUS_A)}/-, which is payable with March salary subject "
            "to performance. Amounts are before Professional Tax / TDS (if applicable). Health Insurance is "
            "INR 2,000/month for the first 6 months (INR 12,000 in CTC). AI Tools access is INR 12,000 per annum. "
            "Performance Bonus monthly column is an annualized view only; actual payout is one-time.",
            s["small"],
        )
    )
    story.append(Spacer(1, 8))
    story.append(Paragraph("Notes on benefits within CTC", s["bold"]))
    bullets = [
        "Health Insurance: INR 2,000 per month for the first 6 months (INR 12,000 within CTC).",
        "AI Tools / Agents Access: INR 12,000 per annum within CTC.",
        "Performance Bonus: INR 20,000 one-time, performance-linked, payable with March (year-end) salary.",
        "Leave entitlements as stated in the Offer (7 CL, 8 SL, 10 Public Holidays — pro-rated).",
        "Gratuity provision as applicable under the Payment of Gratuity Act, 1972.",
        "Company-provisioned remote work assets, subject to the asset care terms in the Offer.",
        "Statutory PF is not part of this offer; future VPF (if any) will not be calculated here.",
    ]
    for b in bullets:
        story.append(Paragraph(f"• {b}", s["bullet"]))

    # Annexure B
    story.append(Spacer(1, 14))
    story.append(Paragraph("Annexure B", s["h2"]))
    story.append(Paragraph("List of documents required for background verification / onboarding.", s["body"]))
    docs = [
        "Previous company relieving / experience letters (as applicable).",
        "ID proof – PAN / Voter ID / Driving Licence (PAN preferable).",
        "Address proof – Aadhaar / Passport / Voter ID / Driving Licence.",
        "Educational certificates – 10th, 12th, Graduation / PG – Degree & Mark sheets.",
        "Passport-size photograph and cancelled cheque / bank account proof for payroll setup.",
        "Any additional documents requested by HR during onboarding.",
    ]
    for b in docs:
        story.append(Paragraph(f"• {b}", s["bullet"]))

    # Annexure C
    story.append(Spacer(1, 14))
    story.append(Paragraph("Annexure C", s["h2"]))
    story.append(Paragraph(f"ABOUT {COMPANY_SHORT}:", s["bold"]))
    story.append(
        Paragraph(
            f"{COMPANY} is focused on building and delivering next-generation software products and technology "
            "practices. We invest in people who take ownership, ship quality work, and grow with the team. "
            f"We look forward to welcoming {FULL_NAME} to the Engineering team.",
            s["body"],
        )
    )

    doc.build(story)
    print(f"Wrote {OUT}")
    print("CTC check:", GROSS_A, "+", BENEFITS_A, "=", GROSS_A + BENEFITS_A)
    print("Monthly gross/take-home:", GROSS_M, NET_M, "CTC monthly approx:", CTC_M)


if __name__ == "__main__":
    build()
