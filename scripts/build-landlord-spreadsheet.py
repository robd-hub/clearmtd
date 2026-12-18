"""Build the free MTD landlord income and expenses spreadsheet.

Run from the repository root:

    python3 scripts/build-landlord-spreadsheet.py

It reads HMRC's quarterly update categories from src/data/hmrc-categories.json
and the SA105 box for each one from src/data/sa105-boxes.json (the same files
the website pages use), and writes
public/downloads/mtdbadger-landlord-income-expenses.xlsx.
Needs openpyxl (pip install openpyxl). Re-run it whenever either file changes.
"""

import json
from datetime import date
from pathlib import Path

from openpyxl import Workbook
from openpyxl.formatting.rule import FormulaRule
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter
from openpyxl.workbook.defined_name import DefinedName
from openpyxl.worksheet.datavalidation import DataValidation

ROOT = Path(__file__).resolve().parent.parent
CATS = json.loads((ROOT / "src/data/hmrc-categories.json").read_text(encoding="utf-8"))
SA105 = json.loads((ROOT / "src/data/sa105-boxes.json").read_text(encoding="utf-8"))
OUT = ROOT / "public/downloads/mtdbadger-landlord-income-expenses.xlsx"

PROPERTY = CATS["ukProperty"]
BOX_FOR = {cat: entry["box"] for entry in SA105["boxes"] for cat in entry["categories"]}
missing = [c for c in PROPERTY["income"] + PROPERTY["expenses"] if c not in BOX_FOR]
if missing:
    raise SystemExit(f"No SA105 box for: {missing}. Update src/data/sa105-boxes.json.")

MAX_PROPERTIES = 10
RECORD_ROWS = 3000
FIRST = 2
LAST = FIRST + RECORD_ROWS - 1

BRAND = "1F4E3D"
PALE = "EAF2EE"
INPUT = "FFF7D6"
bold = Font(bold=True)
title_font = Font(bold=True, size=16, color=BRAND)
head_font = Font(bold=True, color="FFFFFF")
head_fill = PatternFill("solid", fgColor=BRAND)
pale_fill = PatternFill("solid", fgColor=PALE)
input_fill = PatternFill("solid", fgColor=INPUT)
warn_fill = PatternFill("solid", fgColor="F8D7DA")
thin = Side(style="thin", color="BFBFBF")
box = Border(left=thin, right=thin, top=thin, bottom=thin)
wrap = Alignment(wrap_text=True, vertical="top")
money = '£#,##0.00;-£#,##0.00;"–"'


def nice(iso: str) -> str:
    return date.fromisoformat(iso).strftime("%-d %B %Y")


def head_row(ws, row: int, values: list, first_col: int = 1):
    for offset, value in enumerate(values):
        cell = ws.cell(row=row, column=first_col + offset, value=value)
        cell.font = head_font
        cell.fill = head_fill
        cell.alignment = Alignment(wrap_text=True, vertical="center")


wb = Workbook()

# ---------------------------------------------------------------- Start here
start = wb.active
start.title = "Start here"
start.column_dimensions["A"].width = 34
start.column_dimensions["B"].width = 72
start["A1"] = "MTD landlord income and expenses spreadsheet"
start["A1"].font = title_font
start["A2"] = (
    "Free from MTDbadger (mtdbadger.co.uk/mtd-landlord-spreadsheet). "
    "General information, not tax advice."
)
start["A2"].alignment = wrap
start.merge_cells("A2:B2")
start.row_dimensions[2].height = 30

start["A4"] = "Your settings"
start["A4"].font = bold
start["A5"] = "Tax year starts in (year)"
start["B5"] = 2027
start["A6"] = "Update periods"
start["B6"] = "Standard (6 April to 5 April)"
start["A7"] = "Tax year"
start["B7"] = '=B5&" to "&(B5+1)'
start["A9"] = "Your properties (short names)"
start["A9"].font = bold
PROP_FIRST = 10
PROP_LAST = PROP_FIRST + MAX_PROPERTIES - 1
examples = ["Flat 1, Park Road", "12 High Street"]
for i in range(MAX_PROPERTIES):
    r = PROP_FIRST + i
    start.cell(row=r, column=1, value=f"Property {i + 1}")
    cell = start.cell(row=r, column=2, value=examples[i] if i < len(examples) else None)
    cell.fill = input_fill
    cell.border = box
for ref in ("B5", "B6"):
    start[ref].fill = input_fill
    start[ref].border = box
    start[ref].alignment = Alignment(horizontal="left")

year_dv = DataValidation(type="whole", operator="between", formula1="2026", formula2="2040", allow_blank=False)
year_dv.error = "Enter the year the tax year starts, for example 2027 for the 2027 to 2028 tax year."
year_dv.errorTitle = "Tax year"
start.add_data_validation(year_dv)
year_dv.add("B5")

lines = [
    ("How to use it", None),
    ("1. Settings", "Type the year your tax year starts in cell B5 (2027 means 6 April 2027 to 5 April 2028). Replace the example property names with your own. Leave update periods on Standard unless you chose calendar update periods with HMRC or your software."),
    ("2. Record as you go", "Add each rent payment and bill on the 'Records' sheet: the date, the property, a short description, the HMRC category from the drop-down and the amount in pounds. Enter every amount as a positive number. The SA105 box fills in by itself."),
    ("3. Quarterly updates", "The 'Quarterly totals' sheet adds up each HMRC category for each update. Each column runs from the start of the tax year to the end of that update period, because quarterly updates are cumulative."),
    ("4. Year end", "The 'Tax return boxes' sheet adds the whole year up under the SA105 UK property boxes. The 'By property' sheet shows each property's own totals."),
    ("Sending to HMRC", "This spreadsheet cannot send anything to HMRC. Use HMRC-recognised software. Bridging software can read totals from a spreadsheet like this one: point it at the cells on the 'Quarterly totals' sheet."),
    ("Checks", "The totals sheet counts rows with an amount but no category, no property, or a date outside the tax year. All should be 0 before you send an update."),
    ("Mortgage interest", "Residential finance costs, such as mortgage interest on a buy-to-let home, are kept apart. They get tax relief in a different way from other costs, so they have their own category and their own box (44)."),
    ("Simpler records", "GOV.UK says that if your UK property turnover is under £90,000 you can categorise in less detail, but you must still record residential finance costs separately. Check GOV.UK before relying on this."),
    ("What it does not cover", "Foreign property, capital allowances, private use adjustments, losses, the property income allowance and tax taken off. Work those out at the year end, or ask an accountant."),
    ("Jointly owned property", "Record only your share. GOV.UK has extra rules for jointly let property in quarterly updates."),
    ("Categories", "The drop-down categories are HMRC's quarterly update categories for UK property, word for word. Checked " + nice(CATS["checked"]) + "."),
    ("SA105 boxes", "Box numbers are from HMRC's SA105 UK property pages for " + SA105["formYear"] + ". Checked " + nice(SA105["checked"]) + ". HMRC can renumber boxes from year to year."),
]
row = PROP_LAST + 2
for label, text in lines:
    start.cell(row=row, column=1, value=label).font = bold
    start.cell(row=row, column=1).alignment = wrap
    if text:
        cell = start.cell(row=row, column=2, value=text)
        cell.alignment = wrap
        start.row_dimensions[row].height = max(30, 15 * (len(text) // 80 + 1))
    row += 1

row += 1
start.cell(row=row, column=1, value="Sources").font = bold
row += 1
for source in CATS["sources"] + SA105["sources"]:
    start.cell(row=row, column=1, value=source["label"]).alignment = wrap
    link = start.cell(row=row, column=2, value=source["url"])
    link.hyperlink = source["url"]
    link.font = Font(color="0563C1", underline="single")
    start.row_dimensions[row].height = 30
    row += 1

# --------------------------------------------------------------------- Lists
lists = wb.create_sheet("Lists")
lists.sheet_state = "hidden"
lists["A1"] = "Update periods"
lists["A2"] = "Standard (6 April to 5 April)"
lists["A3"] = "Calendar (1 April to 31 March)"
lists["B1"] = "HMRC category"
lists["C1"] = "SA105 box"
lists["D1"] = "Income or expense"
r = 2
for kind, label in (("income", "Income"), ("expenses", "Expense")):
    for name in PROPERTY[kind]:
        lists.cell(row=r, column=2, value=name)
        lists.cell(row=r, column=3, value=BOX_FOR[name])
        lists.cell(row=r, column=4, value=label)
        r += 1
CAT_LAST = r - 1
wb.defined_names["PropertyCategories"] = DefinedName("PropertyCategories", attr_text=f"Lists!$B$2:$B${CAT_LAST}")
wb.defined_names["CategoryBoxes"] = DefinedName("CategoryBoxes", attr_text=f"Lists!$B$2:$D${CAT_LAST}")
wb.defined_names["Properties"] = DefinedName(
    "Properties", attr_text=f"'Start here'!$B${PROP_FIRST}:$B${PROP_LAST}"
)

period_dv = DataValidation(type="list", formula1="=Lists!$A$2:$A$3", allow_blank=False)
start.add_data_validation(period_dv)
period_dv.add("B6")

# ------------------------------------------------------------------- Records
rec = wb.create_sheet("Records")
headers = ["Date", "Property", "Description", "HMRC category", "Amount (£)", "SA105 box", "Income or expense", "Notes"]
widths = [13, 24, 34, 44, 14, 11, 12, 30]
head_row(rec, 1, headers)
for col, width in enumerate(widths, start=1):
    rec.column_dimensions[get_column_letter(col)].width = width
rec.freeze_panes = "A2"
for r in range(FIRST, LAST + 1):
    rec.cell(row=r, column=1).number_format = "DD/MM/YYYY"
    rec.cell(row=r, column=5).number_format = money
    rec.cell(row=r, column=6, value=f'=IF($D{r}="","",IFERROR(VLOOKUP($D{r},CategoryBoxes,2,FALSE),""))')
    rec.cell(row=r, column=7, value=f'=IF($D{r}="","",IFERROR(VLOOKUP($D{r},CategoryBoxes,3,FALSE),""))')
    rec.cell(row=r, column=6).alignment = Alignment(horizontal="center")

cat_dv = DataValidation(type="list", formula1="=PropertyCategories", allow_blank=True)
cat_dv.error = "Pick a category from the list. They are HMRC's own quarterly update categories."
cat_dv.errorTitle = "HMRC category"
prop_dv = DataValidation(type="list", formula1="=Properties", allow_blank=True)
prop_dv.error = "Pick a property from the list. Add property names on the 'Start here' sheet."
prop_dv.errorTitle = "Property"
date_dv = DataValidation(type="date", operator="greaterThan", formula1="DATE(2000,1,1)", allow_blank=True)
date_dv.error = "Enter a date, for example 14/05/2027."
amount_dv = DataValidation(type="decimal", operator="greaterThanOrEqual", formula1="0", allow_blank=True)
amount_dv.error = "Enter the amount as a positive number. The category says whether it is income or an expense."
for dv, rng in (
    (date_dv, f"A{FIRST}:A{LAST}"),
    (prop_dv, f"B{FIRST}:B{LAST}"),
    (cat_dv, f"D{FIRST}:D{LAST}"),
    (amount_dv, f"E{FIRST}:E{LAST}"),
):
    rec.add_data_validation(dv)
    dv.add(rng)
rec.conditional_formatting.add(
    f"D{FIRST}:D{LAST}", FormulaRule(formula=[f'AND($E{FIRST}<>"",$D{FIRST}="")'], fill=warn_fill)
)
rec.conditional_formatting.add(
    f"B{FIRST}:B{LAST}", FormulaRule(formula=[f'AND($E{FIRST}<>"",$B{FIRST}="")'], fill=warn_fill)
)

REF = "Records"
DATES = f"{REF}!$A${FIRST}:$A${LAST}"
PROPS = f"{REF}!$B${FIRST}:$B${LAST}"
CATS_RANGE = f"{REF}!$D${FIRST}:$D${LAST}"
AMOUNTS = f"{REF}!$E${FIRST}:$E${LAST}"
BOXES = f"{REF}!$F${FIRST}:$F${LAST}"

Y = "'Start here'!$B$5"
CAL = "LEFT('Start here'!$B$6,8)=\"Calendar\""
YEAR_START = f"IF({CAL},DATE({Y},4,1),DATE({Y},4,6))"
YEAR_END = f"IF({CAL},DATE({Y}+1,3,31),DATE({Y}+1,4,5))"

# ----------------------------------------------------------- Quarterly totals
tot = wb.create_sheet("Quarterly totals", 1)
tot.column_dimensions["A"].width = 46
tot.column_dimensions["B"].width = 10
for col in "CDEF":
    tot.column_dimensions[col].width = 16
tot["A1"] = "Quarterly totals to send to HMRC"
tot["A1"].font = title_font
tot["A2"] = (
    '="Tax year "&\'Start here\'!B7&". UK property. Each column is the running total from the start '
    'of the tax year, which is what each quarterly update covers."'
)
tot["A2"].alignment = wrap
tot.merge_cells("A2:F2")
tot.row_dimensions[2].height = 30

tot["A4"] = "Update"
tot["B4"] = "SA105 box"
tot["A5"] = "Period starts"
tot["A6"] = "Period ends"
tot["A7"] = "Deadline to send"
ends_standard = [f"DATE({Y},7,5)", f"DATE({Y},10,5)", f"DATE({Y}+1,1,5)", f"DATE({Y}+1,4,5)"]
ends_calendar = [f"DATE({Y},6,30)", f"DATE({Y},9,30)", f"DATE({Y},12,31)", f"DATE({Y}+1,3,31)"]
deadlines = [f"DATE({Y},8,7)", f"DATE({Y},11,7)", f"DATE({Y}+1,2,7)", f"DATE({Y}+1,5,7)"]
for i in range(4):
    col = get_column_letter(i + 3)
    tot[f"{col}4"] = f"Update {i + 1}"
    tot[f"{col}5"] = f"={YEAR_START}"
    tot[f"{col}6"] = f"=IF({CAL},{ends_calendar[i]},{ends_standard[i]})"
    tot[f"{col}7"] = f"={deadlines[i]}"
    for rr in (5, 6, 7):
        tot[f"{col}{rr}"].number_format = "D MMM YYYY"
for rr in range(4, 8):
    for c in range(1, 7):
        cell = tot.cell(row=rr, column=c)
        cell.border = box
        if rr == 4:
            cell.font = head_font
            cell.fill = head_fill
        elif c == 1:
            cell.font = bold

r = 9
sum_rows = {}
for kind, label in (("income", "Income"), ("expenses", "Expenses")):
    head_row(tot, r, [label, "", "", "", "", ""])
    r += 1
    first = r
    for name in PROPERTY[kind]:
        tot.cell(row=r, column=1, value=name).border = box
        b = tot.cell(row=r, column=2, value=BOX_FOR[name])
        b.border = box
        b.alignment = Alignment(horizontal="center")
        for i in range(4):
            col = get_column_letter(i + 3)
            cell = tot.cell(
                row=r,
                column=i + 3,
                value=f'=SUMIFS({AMOUNTS},{CATS_RANGE},$A{r},{DATES},">="&{col}$5,{DATES},"<="&{col}$6)',
            )
            cell.number_format = money
            cell.border = box
        r += 1
    last = r - 1
    total = tot.cell(row=r, column=1, value=f"Total {label.lower()}")
    total.font = bold
    total.fill = pale_fill
    tot.cell(row=r, column=2).fill = pale_fill
    for i in range(4):
        col = get_column_letter(i + 3)
        cell = tot.cell(row=r, column=i + 3, value=f"=SUM({col}{first}:{col}{last})")
        cell.number_format = money
        cell.font = bold
        cell.fill = pale_fill
        cell.border = box
    sum_rows[kind] = r
    r += 1

profit = tot.cell(row=r, column=1, value="Income minus expenses (a guide only, not your taxable profit)")
profit.font = bold
profit.alignment = wrap
tot.row_dimensions[r].height = 30
for i in range(4):
    col = get_column_letter(i + 3)
    cell = tot.cell(row=r, column=i + 3, value=f"={col}{sum_rows['income']}-{col}{sum_rows['expenses']}")
    cell.number_format = money
    cell.font = bold
    cell.border = box
r += 2
checks = [
    ("Check: rows with an amount but no category", f'=COUNTIFS({AMOUNTS},"<>",{CATS_RANGE},"")'),
    (
        "Check: rows with a category that is not on HMRC's list",
        f'=COUNTIFS({AMOUNTS},"<>",{CATS_RANGE},"<>",{BOXES},"")',
    ),
    ("Check: rows with an amount but no property", f'=COUNTIFS({AMOUNTS},"<>",{PROPS},"")'),
    (
        "Check: rows dated outside this tax year",
        f'=COUNTIFS({AMOUNTS},"<>",{DATES},"<"&$C$5)+COUNTIFS({AMOUNTS},"<>",{DATES},">"&$F$6)',
    ),
    ("Check: rows with an amount but no date", f'=COUNTIFS({AMOUNTS},"<>",{DATES},"")'),
]
for label, formula in checks:
    tot.cell(row=r, column=1, value=label).font = Font(italic=True)
    tot.cell(row=r, column=3, value=formula)
    tot.conditional_formatting.add(f"C{r}", FormulaRule(formula=[f"C{r}>0"], fill=warn_fill))
    r += 1
tot.freeze_panes = "C5"

# ---------------------------------------------------------- Tax return boxes
ret = wb.create_sheet("Tax return boxes", 2)
ret.column_dimensions["A"].width = 10
ret.column_dimensions["B"].width = 52
ret.column_dimensions["C"].width = 18
ret.column_dimensions["D"].width = 60
ret["A1"] = "Year totals for the SA105 UK property boxes"
ret["A1"].font = title_font
ret["A2"] = (
    '="Tax year "&\'Start here\'!B7&". Box numbers from HMRC\'s SA105 for '
    + SA105["formYear"]
    + '. Your MTD software asks for the same headings at the year end."'
)
ret["A2"].alignment = wrap
ret.merge_cells("A2:D2")
ret.row_dimensions[2].height = 30
head_row(ret, 4, ["Box", "SA105 heading", "Year total", "Note"])
r = 5
for entry in SA105["boxes"]:
    ret.cell(row=r, column=1, value=entry["box"]).alignment = Alignment(horizontal="center")
    ret.cell(row=r, column=2, value=entry["label"]).alignment = wrap
    cell = ret.cell(
        row=r,
        column=3,
        value=(
            f'=SUMIFS({AMOUNTS},{BOXES},$A{r},{DATES},">="&{YEAR_START},{DATES},"<="&{YEAR_END})'
        ),
    )
    cell.number_format = money
    cell.font = bold
    note = entry.get("note") or ("From: " + ", ".join(entry["categories"]) if len(entry["categories"]) > 1 else "")
    ret.cell(row=r, column=4, value=note).alignment = wrap
    if note:
        ret.row_dimensions[r].height = max(15, 15 * (len(note) // 60 + 1))
    for c in range(1, 5):
        ret.cell(row=r, column=c).border = box
    r += 1
r += 1
ret.cell(row=r, column=1, value="Not covered here").font = bold
r += 1
ret.cell(
    row=r,
    column=1,
    value=(
        "Tax taken off (box 21), the property income allowance, private use, balancing charges, capital "
        "allowances, replacing domestic items, Rent a Room relief and losses. Work these out at the year end, "
        "or ask an accountant."
    ),
).alignment = wrap
ret.merge_cells(start_row=r, start_column=1, end_row=r, end_column=4)
ret.row_dimensions[r].height = 45

# --------------------------------------------------------------- By property
byp = wb.create_sheet("By property", 3)
byp.column_dimensions["A"].width = 44
byp.column_dimensions["B"].width = 10
byp["A1"] = "Year totals for each property"
byp["A1"].font = title_font
byp["A2"] = '="Tax year "&\'Start here\'!B7&". Property names come from the Start here sheet."'
head_row(byp, 4, ["HMRC category", "SA105 box"] + [None] * MAX_PROPERTIES)
for i in range(MAX_PROPERTIES):
    col = get_column_letter(i + 3)
    byp.column_dimensions[col].width = 16
    cell = byp[f"{col}4"]
    cell.value = f"=IF('Start here'!$B${PROP_FIRST + i}=\"\",\"Property {i + 1}\",'Start here'!$B${PROP_FIRST + i})"
r = 5
total_rows = {}
for kind, label in (("income", "Income"), ("expenses", "Expenses")):
    byp.cell(row=r, column=1, value=label).font = Font(bold=True, color=BRAND)
    r += 1
    first = r
    for name in PROPERTY[kind]:
        byp.cell(row=r, column=1, value=name).border = box
        byp.cell(row=r, column=2, value=BOX_FOR[name]).alignment = Alignment(horizontal="center")
        for i in range(MAX_PROPERTIES):
            col = get_column_letter(i + 3)
            cell = byp.cell(
                row=r,
                column=i + 3,
                value=(
                    f"=IF('Start here'!$B${PROP_FIRST + i}=\"\",\"\","
                    f"SUMIFS({AMOUNTS},{CATS_RANGE},$A{r},{PROPS},'Start here'!$B${PROP_FIRST + i},"
                    f'{DATES},">="&{YEAR_START},{DATES},"<="&{YEAR_END}))'
                ),
            )
            cell.number_format = money
            cell.border = box
        r += 1
    byp.cell(row=r, column=1, value=f"Total {label.lower()}").font = bold
    for i in range(MAX_PROPERTIES):
        col = get_column_letter(i + 3)
        cell = byp.cell(
            row=r,
            column=i + 3,
            value=f"=IF('Start here'!$B${PROP_FIRST + i}=\"\",\"\",SUM({col}{first}:{col}{r - 1}))",
        )
        cell.number_format = money
        cell.font = bold
        cell.fill = pale_fill
    byp.cell(row=r, column=1).fill = pale_fill
    byp.cell(row=r, column=2).fill = pale_fill
    total_rows[kind] = r
    r += 2
byp.freeze_panes = "C5"

for ws in (start, tot, ret, byp):
    ws.sheet_properties.tabColor = BRAND
    ws.sheet_view.showGridLines = False

wb.properties.title = "MTD landlord income and expenses spreadsheet"
wb.properties.creator = "MTDbadger"
OUT.parent.mkdir(parents=True, exist_ok=True)
wb.save(OUT)
print(f"Wrote {OUT.relative_to(ROOT)}")
