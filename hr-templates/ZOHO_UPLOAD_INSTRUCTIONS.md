# Zoho People Offer Letter Template — Upload Guide

**File to upload:** `Zoho_People_Offer_Letter_Template.docx`  
(Also copied to your Downloads folder.)

## What this template is

- **Content** from your company offer guidelines (`offer_letter_template`)
- **Layout / styling** aligned to your reference generated offer letter (title, date, candidate block, designation/DOJ/location lines, signature block, Annexures A/B/C, footer)
- **Merge fields** in Zoho format: `{{Field Name}}`

## Upload steps

1. Open Zoho People → **Settings → Onboarding → Configuration → Preference** and enable **Offer Letter**.
2. Go to **Settings → Onboarding → Configuration → Offer Letter Templates**.
3. **Add Template** → **Import Template** (or create new and upload).
4. Upload `Zoho_People_Offer_Letter_Template.docx`.
5. Template name example: `Standard Offer Letter – WFH`
6. Document name example: `Offer_Letter_{{Candidate Name}}`
7. Open the template in **Zoho Writer**.
8. **Critical:** For each `{{...}}` placeholder, delete the typed text and re-insert the field via **Fields → Dynamic Fields → Merge Fields** so Zoho binds it.
9. Insert your **company logo** in the header; replace `[COMPANY NAME]`, address, CIN, email, website.
10. Remove the italic “ZOHO PEOPLE SETUP NOTE” paragraph at the end of Annexure C before going live.
11. Optional: configure **Setup E-Sign** for candidate / HR signatures.
12. Test: **Operations → Onboarding → Offer Letter → Generate Offer Letter** → preview.

## Merge field checklist

| Template field | Map to in Zoho |
|---|---|
| `{{Offer Date}}` | Offer / current date |
| `{{Candidate Name}}` | Candidate full name |
| `{{Candidate Address}}` | Candidate address |
| `{{Offered Designation}}` | Offered designation |
| `{{Date of Joining}}` | Date of joining |
| `{{Job Location}}` | Job location (e.g. Remote / city) |
| `{{Offer Reference}}` | Offer / candidate reference ID |
| `{{Offered Salary}}` | Offered CTC (annual) |
| `{{VPF Amount}}` | VPF monthly (e.g. 1000) |
| `{{HR Signatory Name}}` | HR signer name |
| Annexure A monthly/annual component fields | Salary package / custom compensation fields |

If a salary component field does not exist yet, add custom fields on the Candidate / Offer form or use Salary Package components, then map them in Writer.

## Company static text to replace once

In the generator script or directly in the Word file, replace:

- `[COMPANY NAME]`
- `[Registered Office Address Line 1], [City, State, PIN]`
- `[hr@company.com]`
- `[www.company.com]`
- `[CIN]`
- Annexure C “About” paragraph

To regenerate after editing company constants, update values at the top of `generate_zoho_offer_template.py` and run:

```bash
python hr-templates/generate_zoho_offer_template.py
```
