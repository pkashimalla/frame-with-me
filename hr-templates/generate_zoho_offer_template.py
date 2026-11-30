"""
Generate a Zoho People–uploadable Offer Letter template (.docx).
Content: company offer guidelines
Style: clean corporate offer letter (reference layout)
Merge fields: Zoho {{Field Name}} syntax
"""

from pathlib import Path

from docx import Document
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.enum.text import WD_ALIGN_PARAGRAPH, WD_LINE_SPACING
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Inches, Pt, RGBColor, Twips

OUT = Path(__file__).with_name("Zoho_People_Offer_Letter_Template.docx")
LOGO_PATH = Path(r"C:\Users\prave\Downloads\Kwinstara_Logo.png")

# Edit these once for your company (static across all candidates)
COMPANY_NAME = "Kwinstara"
COMPANY_ADDRESS = "[Registered Office Address Line 1], [City, State, PIN]"
COMPANY_EMAIL = "[hr@kwinstara.com]"
COMPANY_WEB = "[www.kwinstara.com]"
COMPANY_CIN = "[CIN]"
ABOUT_COMPANY = (
    f"{COMPANY_NAME} is building next-generation software products and services. "
    "We invest in people who take ownership, ship quality work, and grow with the team. "
    "Update this Annexure C text with your official company description before uploading."
)


def set_run_font(run, size=10, bold=False, name="Arial", color=None):
    run.bold = bold
    run.font.size = Pt(size)
    run.font.name = name
    r = run._element
    rPr = r.get_or_add_rPr()
    rFonts = rPr.get_or_add_rFonts()
    rFonts.set(qn("w:ascii"), name)
    rFonts.set(qn("w:hAnsi"), name)
    rFonts.set(qn("w:eastAsia"), name)
    rFonts.set(qn("w:cs"), name)
    if color is not None:
        run.font.color.rgb = color


def add_para(
    doc,
    text="",
    *,
    size=10,
    bold=False,
    space_after=6,
    space_before=0,
    align=WD_ALIGN_PARAGRAPH.LEFT,
    italic=False,
):
    p = doc.add_paragraph()
    p.alignment = align
    pf = p.paragraph_format
    pf.space_after = Pt(space_after)
    pf.space_before = Pt(space_before)
    pf.line_spacing_rule = WD_LINE_SPACING.SINGLE
    if text:
        run = p.add_run(text)
        set_run_font(run, size=size, bold=bold)
        run.italic = italic
    return p


def add_mixed_para(doc, parts, *, space_after=6, space_before=0, align=WD_ALIGN_PARAGRAPH.LEFT):
    """parts: list of (text, bold)"""
    p = doc.add_paragraph()
    p.alignment = align
    pf = p.paragraph_format
    pf.space_after = Pt(space_after)
    pf.space_before = Pt(space_before)
    pf.line_spacing_rule = WD_LINE_SPACING.SINGLE
    for text, bold in parts:
        run = p.add_run(text)
        set_run_font(run, size=10, bold=bold)
    return p


def add_term_line(doc, label, value):
    p = doc.add_paragraph()
    pf = p.paragraph_format
    pf.space_after = Pt(2)
    pf.space_before = Pt(0)
    r1 = p.add_run(f"{label}:\t- ")
    set_run_font(r1, size=10, bold=True)
    r2 = p.add_run(value)
    set_run_font(r2, size=10, bold=True)
    return p


def set_cell_shading(cell, hex_color):
    tcPr = cell._tc.get_or_add_tcPr()
    # Remove existing shading if present
    for child in list(tcPr):
        if child.tag == qn("w:shd"):
            tcPr.remove(child)
    shd = OxmlElement("w:shd")
    shd.set(qn("w:fill"), hex_color)
    shd.set(qn("w:val"), "clear")
    tcPr.append(shd)


def style_cell(cell, text, *, bold=False, size=9, center=False):
    cell.text = ""
    p = cell.paragraphs[0]
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER if center else WD_ALIGN_PARAGRAPH.LEFT
    pf = p.paragraph_format
    pf.space_after = Pt(2)
    pf.space_before = Pt(2)
    run = p.add_run(text)
    set_run_font(run, size=size, bold=bold)


def add_footer(section):
    footer = section.footer
    footer.is_linked_to_previous = False
    p = footer.paragraphs[0]
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    # clear existing
    p.clear()
    r1 = p.add_run(COMPANY_NAME)
    set_run_font(r1, size=8, bold=True, color=RGBColor(0x33, 0x33, 0x33))
    p2 = footer.add_paragraph()
    p2.alignment = WD_ALIGN_PARAGRAPH.CENTER
    r2 = p2.add_run(
        f"Registered Office: {COMPANY_ADDRESS}  |  CIN: {COMPANY_CIN}  |  "
        f"Email: {COMPANY_EMAIL}  |  Web: {COMPANY_WEB}"
    )
    set_run_font(r2, size=7, color=RGBColor(0x55, 0x55, 0x55))


def add_header(section):
    header = section.header
    header.is_linked_to_previous = False
    p = header.paragraphs[0]
    p.alignment = WD_ALIGN_PARAGRAPH.LEFT
    p.clear()
    if LOGO_PATH.exists():
        run = p.add_run()
        run.add_picture(str(LOGO_PATH), width=Inches(1.6))
    else:
        r = p.add_run(COMPANY_NAME)
        set_run_font(r, size=14, bold=True, color=RGBColor(0x1A, 0x1A, 0x1A))


def build():
    doc = Document()

    # Page setup close to reference offer letter
    section = doc.sections[0]
    section.page_width = Inches(8.27)  # A4
    section.page_height = Inches(11.69)
    section.top_margin = Inches(0.9)
    section.bottom_margin = Inches(1.0)
    section.left_margin = Inches(0.85)
    section.right_margin = Inches(0.75)

    add_header(section)
    add_footer(section)

    # Title
    add_para(doc, "Offer of Employment", size=12, bold=True, space_after=12, space_before=6)

    # Date
    add_para(doc, "{{Offer Date}}", space_after=10)

    # Candidate block
    add_para(doc, "{{Candidate Name}}", bold=True, space_after=2)
    add_para(doc, "{{Candidate Address}}", space_after=10)

    # Salutation
    add_para(doc, "Dear {{Candidate Name}},", space_after=8)

    # Opening — company guidelines + reference structure
    add_mixed_para(
        doc,
        [
            (
                "With reference to your application and subsequent interviews for employment in our organisation, "
                "we are pleased to formalize our offer of employment (the “Offer”) to you in ",
                False,
            ),
            (COMPANY_NAME, True),
            (" (the “Company”). ", False),
            (
                "Your initial place of work will be remote / Work from Home (WFH). "
                "Your total annual Cost to Company (CTC) will be ",
                False,
            ),
            ("INR {{Offered Salary}}/-", True),
            (". For salary components, refer to Annexure A.", False),
        ],
        space_after=8,
    )

    add_para(doc, "Please refer to the employment terms mentioned below.", space_after=8)

    add_term_line(doc, "Designation", "{{Offered Designation}}")
    add_term_line(doc, "Date of Joining", "{{Date of Joining}}")
    add_term_line(doc, "Job Location", "{{Job Location}}")
    add_term_line(doc, "Work Mode", "Remote / Work from Home (WFH)")
    add_term_line(doc, "Offer Reference", "{{Offer Reference}}")

    add_para(doc, "", space_after=4)

    # Probation
    add_para(
        doc,
        "Your probation period will be for 6 (six) months from the date of joining. Upon successful "
        "completion of your probationary period and assessment of your performance, your services will be "
        "confirmed in writing as a regular, full-time employee, unless you receive communication otherwise. "
        "The Company reserves the right to extend the probation period if your performance does not meet "
        "required benchmarks.",
        space_after=8,
    )

    # Service commitment
    add_para(
        doc,
        "By accepting this Offer, you agree to a mandatory minimum service commitment of one (1) year "
        "from your formal date of joining. You acknowledge that the Company invests substantial resources "
        "into your training, onboarding, and remote infrastructure deployment. A premature exit within this "
        "period will result in liability on your part to indemnify the Company for standard onboarding and "
        "operational costs, as applicable under company policy.",
        space_after=8,
    )

    # Remote / hours
    add_para(
        doc,
        "This is a Work from Home (remote) role. You are required to maintain a secure, stable, and "
        "functional home workspace. You must be available and fully operational for 8 working hours a day "
        "during regular operating timings from 9:30 AM to 6:00 PM IST, Monday to Friday. The Company "
        "reserves the right to modify operational timings or introduce shifts based on business demands, "
        "and you agree to comply with such changes. In case of business exigencies, you may be required to "
        "render services on weekends; such occurrences will qualify for Compensatory Off (Comp Off), "
        "subject to management pre-approval.",
        space_after=8,
    )

    # Compensation summary
    add_para(
        doc,
        "Your Gross Total Cost to Company (CTC) comprehensively includes Basic Salary, House Rent Allowance "
        "(HRA), Special Allowances, Statutory Gratuity provisions, and Employer Provident Fund contributions. "
        "Where elected, a Voluntary Provident Fund (VPF) contribution of INR {{VPF Amount}} per month will "
        "be deducted from your gross pay. A detailed financial allocation is attached as Annexure A.",
        space_after=8,
    )

    # Health insurance
    add_para(
        doc,
        "You will be onboarded into the Organisation’s Corporate Health Insurance Policy immediately after "
        "six (6) months of continuous service, subject to successful completion and sign-off of your "
        "probation period.",
        space_after=8,
    )

    # Assets
    add_para(
        doc,
        "The Company will provision essential computing resources (such as a laptop, keyboard, mouse, and "
        "allied network components) to facilitate remote delivery. You are required to exercise due care "
        "regarding these company resources. In the event of damage, destruction, or loss arising from "
        "personal negligence or lack of due care, financial liability for repair or replacement rests with you.",
        space_after=8,
    )

    # IP / data
    add_para(
        doc,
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
        space_after=8,
    )

    # Leaves
    add_para(
        doc,
        "Your annualized leave entitlement (pro-rated from your date of joining) is: Casual Leaves (CL) — "
        "7 days per calendar year; Sick Leaves (SL) — 8 days per calendar year; and Public Holidays — "
        "10 designated Annual Corporate / Public Holidays as specified by the HR calendar.",
        space_after=8,
    )

    # BGV / accuracy
    add_para(
        doc,
        "This appointment is subject to, and based on, the information provided by you during your interview "
        "process and the successful completion of background verification. If it is found at any time that "
        "any information provided by you is false or any vital information was not disclosed, the Company "
        "reserves the right to revoke the Offer or terminate the employment. Along with acceptance of the "
        "Offer, please provide the documents mentioned in Annexure B (upload via Zoho People Self-Service / "
        "Onboarding Portal where applicable).",
        space_after=8,
    )

    # Validity — guidelines say 3 business days
    add_para(
        doc,
        "This Offer is valid for a duration of 3 (three) business days from the date of the Offer. If no "
        "formal acceptance is received by us during such time period, this Offer shall be deemed to have "
        "expired / revoked, with no further obligation on either party.",
        space_after=8,
    )

    # Appointment letter / handbook
    add_para(
        doc,
        "Additional details regarding your employment will be mentioned in the Appointment Letter and "
        "Employee Handbook issued upon joining. The Offer, along with the Appointment Letter and Employee "
        "Handbook, will represent the entire agreement between you and the Company, and will supersede any "
        "prior representations or agreements, whether written or oral. The Offer may not be modified except "
        "by a written agreement signed by you and the Company.",
        space_after=8,
    )

    # Confidentiality of offer
    add_para(
        doc,
        "Please note that the terms and conditions of your employment, including all elements of your "
        "compensation package, are confidential and are not to be disclosed to or discussed with anybody "
        "except your legal counsel, without appropriate authorization of the Company’s management.",
        space_after=8,
    )

    add_para(
        doc,
        f"For more details about {COMPANY_NAME}, please refer to Annexure C.",
        space_after=8,
    )

    add_para(
        doc,
        f"We look forward to having you at {COMPANY_NAME}.",
        space_after=8,
    )

    add_para(
        doc,
        "Your signature below will acknowledge that you have read, understood, and agreed to the terms and "
        "conditions of the Offer. You may also accept digitally via the Zoho People Onboarding Portal when "
        "this letter is issued through Zoho People.",
        space_after=18,
    )

    # Signature table
    sig = doc.add_table(rows=4, cols=2)
    sig.autofit = True
    style_cell(sig.cell(0, 0), "_______________________________", size=10)
    style_cell(sig.cell(0, 1), "_______________________________", size=10)
    style_cell(sig.cell(1, 0), "{{HR Signatory Name}}", bold=True, size=10)
    style_cell(sig.cell(1, 1), "{{Candidate Name}}", bold=True, size=10)
    style_cell(sig.cell(2, 0), "Authorized Signatory – Human Resources", size=9)
    style_cell(sig.cell(2, 1), "Candidate Acceptance", size=9)
    style_cell(sig.cell(3, 0), COMPANY_NAME, size=9)
    style_cell(sig.cell(3, 1), "Date: ________ / ________ / ________", size=9)

    # Page break — Annexure A
    doc.add_page_break()
    add_para(doc, "Annexure A", size=12, bold=True, space_after=4)
    add_para(doc, "SALARY & BENEFITS", size=11, bold=True, space_after=8)
    add_mixed_para(
        doc,
        [
            ("Employee Name: ", True),
            ("{{Candidate Name}}", False),
            ("    |    Role: ", True),
            ("{{Offered Designation}}", False),
        ],
        space_after=4,
    )
    add_mixed_para(
        doc,
        [
            ("Total Cost to Company (CTC): ", True),
            ("INR {{Offered Salary}}/- per annum", False),
        ],
        space_after=8,
    )
    add_para(doc, "All figures in INR (Indian Rupees).", italic=True, space_after=6)

    table = doc.add_table(rows=1, cols=4)
    table.style = "Table Grid"
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    headers = ["Component of Pay", "Label / Calculation", "Monthly (INR)", "Annualized (INR)"]
    for i, h in enumerate(headers):
        style_cell(table.rows[0].cells[i], h, bold=True, size=9, center=True)
        set_cell_shading(table.rows[0].cells[i], "D9E2F3")

    rows = [
        ("A. Direct Fixed Earnings (Gross Pay)", "", "", ""),
        ("Basic Salary (50% of CTC)", "A", "{{Basic Monthly}}", "{{Basic Annual}}"),
        ("House Rent Allowance (HRA – 40% of Basic)", "B", "{{HRA Monthly}}", "{{HRA Annual}}"),
        ("Special / Flexible Allowance", "C", "{{Special Allowance Monthly}}", "{{Special Allowance Annual}}"),
        ("Gross Salary (A)", "D = A + B + C", "{{Gross Monthly}}", "{{Gross Annual}}"),
        ("B. Statutory & Retiral Contributions (Employer Share)", "", "", ""),
        ("Employer Contribution to Provident Fund (12% of Basic)", "E", "{{Employer PF Monthly}}", "{{Employer PF Annual}}"),
        ("Gratuity Provision (4.81% of Basic)", "F", "{{Gratuity Monthly}}", "{{Gratuity Annual}}"),
        ("Total Retirals (B)", "G = E + F", "{{Retirals Monthly}}", "{{Retirals Annual}}"),
        ("Total Cost to Company / CTC (A + B)", "H = D + G", "{{CTC Monthly}}", "{{Offered Salary}}"),
        ("C. Employee Deductions & Allocations *", "", "", ""),
        ("Employee Statutory PF Contribution", "I", "{{Employee PF Monthly}}", "{{Employee PF Annual}}"),
        ("Voluntary Provident Fund (VPF – As elected)", "J", "{{VPF Amount}}", "{{VPF Annual}}"),
        ("Estimated Net Take-Home Pay (Approx. Pre-tax) **", "K", "{{Net Take Home Monthly}}", "{{Net Take Home Annual}}"),
    ]

    for label, calc, monthly, annual in rows:
        row = table.add_row()
        is_group = calc == "" and annual == ""
        style_cell(row.cells[0], label, bold=is_group, size=9)
        style_cell(row.cells[1], calc, bold=is_group, size=9, center=True)
        style_cell(row.cells[2], monthly, bold=is_group, size=9, center=True)
        style_cell(row.cells[3], annual, bold=is_group, size=9, center=True)
        if is_group:
            for c in row.cells:
                set_cell_shading(c, "F2F2F2")

    add_para(doc, "", space_after=6)
    add_para(
        doc,
        "* Note: Employee deductions (Provident Fund and requested Voluntary PF) are recovered directly "
        "out of the Gross Salary pool on a monthly basis.",
        size=8,
        italic=True,
        space_after=4,
    )
    add_para(
        doc,
        "** Net Take-Home Pay estimation is calculated subject to standard statutory changes and any "
        "professional tax / TDS obligations applicable at the operational location.",
        size=8,
        italic=True,
        space_after=10,
    )

    add_para(doc, "Benefits in addition to CTC", bold=True, space_after=4)
    for bullet in [
        "Corporate Health Insurance eligibility after successful completion of the 6-month probation period.",
        "Leave entitlements as stated in the Offer (7 CL, 8 SL, 10 Public Holidays — pro-rated).",
        "Employees are covered under the Payment of Gratuity Act, 1972, as applicable.",
        "Company-provisioned remote work assets, subject to the asset care terms in the Offer.",
    ]:
        p = doc.add_paragraph(style="List Bullet")
        p.clear()
        run = p.add_run(bullet)
        set_run_font(run, size=10)
        p.paragraph_format.space_after = Pt(2)

    # Annexure B
    doc.add_page_break()
    add_para(doc, "Annexure B", size=12, bold=True, space_after=4)
    add_para(doc, "List of documents required for background verification / onboarding.", space_after=8)
    for bullet in [
        "Previous company relieving / experience letters (as applicable).",
        "ID proof – PAN / Voter ID / Driving Licence (PAN preferable).",
        "Address proof – Aadhaar / Passport / Voter ID / Driving Licence.",
        "Educational certificates – 10th, 12th, Graduation / PG – Degree & Mark sheets.",
        "Passport-size photograph and cancelled cheque / bank account proof for payroll setup.",
        "Any additional documents requested via the Zoho People Onboarding Portal.",
    ]:
        p = doc.add_paragraph(style="List Bullet")
        p.clear()
        run = p.add_run(bullet)
        set_run_font(run, size=10)
        p.paragraph_format.space_after = Pt(2)

    # Annexure C
    add_para(doc, "", space_after=12)
    add_para(doc, "Annexure C", size=12, bold=True, space_after=4)
    add_para(doc, f"ABOUT {COMPANY_NAME}:", bold=True, space_after=6)
    add_para(doc, ABOUT_COMPANY, space_after=12)

    add_para(
        doc,
        "INTERNAL SETUP NOTE — DELETE THIS PARAGRAPH BEFORE GOING LIVE: Typed {{text}} is NOT a merge "
        "field. In Zoho Writer, select each {{...}} placeholder, delete it, then insert the real field from "
        "Fields → Dynamic Fields → Merge Fields (or Automate → Manage Fields). Bound fields usually look "
        "highlighted/grey, not like plain curly braces. Then click Done and Regenerate Letter.",
        size=8,
        italic=True,
        space_after=6,
    )

    doc.save(OUT)
    print(f"Wrote {OUT}")


if __name__ == "__main__":
    build()
