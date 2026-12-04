"""Build the free MTD quarterly totals spreadsheet.

Run from the repository root:

    python3 scripts/build-quarterly-template.py

It reads HMRC's categories from src/data/hmrc-categories.json (the same file
the website page uses) and writes public/downloads/mtdbadger-quarterly-totals.xlsx.
Needs openpyxl (pip install openpyxl). Re-run it whenever the categories change.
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
DATA = json.loads((ROOT / "src/data/hmrc-categories.json").read_text(encoding="utf-8"))
OUT = ROOT / "public/downloads/mtdbadger-quarterly-totals.xlsx"

RECORD_ROWS = 2000  # rows ready for records on each records sheet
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
thin = Side(style="thin", color="BFBFBF")
box = Border(left=thin, right=thin, top=thin, bottom=thin)
wrap = Alignment(wrap_text=True, vertical="top")
money = '£#,##0.00;-£#,##0.00;"–"'

wb = Workbook()

# ---------------------------------------------------------------- Start here
start = wb.active
start.title = "Start here"
start.column_dimensions["A"].width = 34
start.column_dimensions["B"].width = 70
start["A1"] = "MTD quarterly totals template"
start["A1"].font = title_font
start["A2"] = "Free from MTDbadger (mtdbadger.co.uk). Independent guide, not HMRC or GOV.UK. General information, not tax advice."
start["A2"].alignment = wrap
start.merge_cells("A2:B2")
start.row_dimensions[2].height = 30

start["A4"] = "Your settings"
start["A4"].font = bold
start["A5"] = "Tax year starts in (year)"
start["B5"] = 2026
start["A6"] = "Update periods"
start["B6"] = "Standard (6 April to 5 April)"
for cell in ("B5", "B6"):
    start[cell].fill = input_fill
    start[cell].border = box
    start[cell].alignment = Alignment(horizontal="left")
start["A7"] = "Tax year"
start["B7"] = '=B5&" to "&(B5+1)'

year_dv = DataValidation(type="whole", operator="between", formula1="2026", formula2="2040", allow_blank=False)
year_dv.error = "Enter the year the tax year starts, for example 2026 for the 2026 to 2027 tax year."
year_dv.errorTitle = "Tax year"
start.add_data_validation(year_dv)
year_dv.add("B5")

lines = [
    ("How to use it", None),
    ("1. Settings", "Type the year your tax year starts in cell B5 (2026 means 6 April 2026 to 5 April 2027). Leave update periods on Standard unless you have chosen calendar update periods with HMRC or your software."),
    ("2. Record as you go", "Add each sale, rent payment or expense to the 'Sole trade records' or 'Property records' sheet: the date, a short description, the HMRC category from the drop-down, and the amount in pounds. Enter every amount as a positive number. The category says whether it is income or an expense."),
    ("3. Read your totals", "The 'Quarterly totals' sheet adds up each HMRC category for each update. Each column runs from the start of the tax year to the end of that update period, because HMRC's quarterly updates are cumulative."),
    ("4. Send them", "This spreadsheet cannot send anything to HMRC. Use HMRC-recognised software to send each update. Bridging software can read totals from a spreadsheet like this one."),
    ("Checks", "The totals sheet counts rows with an amount but no category, and rows dated outside the tax year. Both should be 0 before you send an update."),
    ("Simpler records", "GOV.UK says that if turnover from a self-employment, or your UK property turnover, is under £90,000, you can categorise in less detail: a sole trader only needs to record whether each item is income or an expense. Landlords with UK residential property must still record restricted finance costs. Check GOV.UK before relying on this."),
    ("Several businesses", "Use one copy of this file for each self-employment. UK property is one business for MTD, so all your UK lets go on one property sheet. Foreign property is not covered."),
    ("Jointly owned property", "If you let property jointly, GOV.UK has extra rules on what to include in quarterly updates. Read MTDbadger's guide on joint property or GOV.UK first."),
    ("Categories", "The drop-down categories are HMRC's quarterly update categories, copied word for word from HMRC's quarterly update direction. Checked " + date.fromisoformat(DATA["checked"]).strftime("%-d %B %Y") + "."),
]
row = 9
for label, text in lines:
    start.cell(row=row, column=1, value=label).font = bold
    if text:
        cell = start.cell(row=row, column=2, value=text)
        cell.alignment = wrap
        start.row_dimensions[row].height = max(30, 15 * (len(text) // 80 + 1))
    start.cell(row=row, column=1).alignment = wrap
    row += 1

row += 1
start.cell(row=row, column=1, value="Sources").font = bold
row += 1
for source in DATA["sources"]:
    cell = start.cell(row=row, column=1, value=source["label"])
    cell.alignment = wrap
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

def category_list(column: int, header: str, groups: dict) -> str:
    lists.cell(row=1, column=column, value=header)
    r = 2
    for kind in ("income", "expenses"):
        for name in groups[kind]:
            lists.cell(row=r, column=column, value=name)
            r += 1
    letter = get_column_letter(column)
    return f"Lists!${letter}$2:${letter}${r - 1}"

se_range = category_list(2, "Sole trade categories", DATA["selfEmployment"])
prop_range = category_list(3, "Property categories", DATA["ukProperty"])
wb.defined_names["SoleTradeCategories"] = DefinedName("SoleTradeCategories", attr_text=se_range)
wb.defined_names["PropertyCategories"] = DefinedName("PropertyCategories", attr_text=prop_range)

period_dv = DataValidation(type="list", formula1="=Lists!$A$2:$A$3", allow_blank=False)
start.add_data_validation(period_dv)
period_dv.add("B6")

# ------------------------------------------------------------------ Records
def records_sheet(name: str, list_name: str):
    ws = wb.create_sheet(name)
    headers = ["Date", "Description", "HMRC category", "Amount (£)", "Notes"]
    widths = [13, 36, 48, 14, 30]
    for col, (header, width) in enumerate(zip(headers, widths), start=1):
        cell = ws.cell(row=1, column=col, value=header)
        cell.font = head_font
        cell.fill = head_fill
        ws.column_dimensions[get_column_letter(col)].width = width
    ws.freeze_panes = "A2"
    for r in range(FIRST, LAST + 1):
        ws.cell(row=r, column=1).number_format = "DD/MM/YYYY"
        ws.cell(row=r, column=4).number_format = money
    cat_dv = DataValidation(type="list", formula1=f"={list_name}", allow_blank=True)
    cat_dv.error = "Pick a category from the list. They are HMRC's own quarterly update categories."
    cat_dv.errorTitle = "HMRC category"
    ws.add_data_validation(cat_dv)
    cat_dv.add(f"C{FIRST}:C{LAST}")
    date_dv = DataValidation(type="date", operator="greaterThan", formula1="DATE(2000,1,1)", allow_blank=True)
    date_dv.error = "Enter a date, for example 14/05/2026."
    ws.add_data_validation(date_dv)
    date_dv.add(f"A{FIRST}:A{LAST}")
    amount_dv = DataValidation(type="decimal", operator="greaterThanOrEqual", formula1="0", allow_blank=True)
    amount_dv.error = "Enter the amount as a positive number. The category says whether it is income or an expense."
    ws.add_data_validation(amount_dv)
    amount_dv.add(f"D{FIRST}:D{LAST}")
    # Highlight an amount with no category.
    ws.conditional_formatting.add(
        f"C{FIRST}:C{LAST}",
        FormulaRule(formula=[f'AND($D{FIRST}<>"",$C{FIRST}="")'], fill=PatternFill("solid", fgColor="F8D7DA")),
    )
    return ws

se_ws = records_sheet("Sole trade records", "SoleTradeCategories")
prop_ws = records_sheet("Property records", "PropertyCategories")

# ----------------------------------------------------------- Quarterly totals
tot = wb.create_sheet("Quarterly totals", 1)
tot.column_dimensions["A"].width = 52
for col in "BCDE":
    tot.column_dimensions[col].width = 17
tot["A1"] = "Quarterly totals to send to HMRC"
tot["A1"].font = title_font
tot["A2"] = '="Tax year "&\'Start here\'!B7&". Each column is the running total from the start of the tax year, which is what each quarterly update covers."'
tot["A2"].alignment = wrap
tot.merge_cells("A2:E2")
tot.row_dimensions[2].height = 30

Y = "'Start here'!$B$5"
CAL = "LEFT('Start here'!$B$6,8)=\"Calendar\""

# Rows 4-7: period table.
tot["A4"] = "Update"
tot["A5"] = "Period starts"
tot["A6"] = "Period ends"
tot["A7"] = "Deadline to send"
ends_standard = [f"DATE({Y},7,5)", f"DATE({Y},10,5)", f"DATE({Y}+1,1,5)", f"DATE({Y}+1,4,5)"]
ends_calendar = [f"DATE({Y},6,30)", f"DATE({Y},9,30)", f"DATE({Y},12,31)", f"DATE({Y}+1,3,31)"]
deadlines = [f"DATE({Y},8,7)", f"DATE({Y},11,7)", f"DATE({Y}+1,2,7)", f"DATE({Y}+1,5,7)"]
for i in range(4):
    col = get_column_letter(i + 2)
    tot[f"{col}4"] = f"Update {i + 1}"
    tot[f"{col}5"] = f"=IF({CAL},DATE({Y},4,1),DATE({Y},4,6))"
    tot[f"{col}6"] = f"=IF({CAL},{ends_calendar[i]},{ends_standard[i]})"
    tot[f"{col}7"] = f"={deadlines[i]}"
    for r in (5, 6, 7):
        tot[f"{col}{r}"].number_format = "D MMM YYYY"
for r in range(4, 8):
    for c in range(1, 6):
        cell = tot.cell(row=r, column=c)
        cell.border = box
        if r == 4:
            cell.font = head_font
            cell.fill = head_fill
        elif c == 1:
            cell.font = bold

def block(start_row: int, heading: str, sheet: str, groups: dict) -> int:
    """Write one category block and return the next free row."""
    ref = f"'{sheet}'"
    dates = f"{ref}!$A${FIRST}:$A${LAST}"
    cats = f"{ref}!$C${FIRST}:$C${LAST}"
    amounts = f"{ref}!$D${FIRST}:$D${LAST}"
    r = start_row
    tot.cell(row=r, column=1, value=heading).font = Font(bold=True, size=13, color=BRAND)
    r += 1
    sum_rows = {}
    for kind, label in (("income", "Income"), ("expenses", "Expenses")):
        cell = tot.cell(row=r, column=1, value=label)
        cell.font = head_font
        cell.fill = head_fill
        for c in range(2, 6):
            tot.cell(row=r, column=c).fill = head_fill
        r += 1
        first = r
        for name in groups[kind]:
            tot.cell(row=r, column=1, value=name).border = box
            for i in range(4):
                col = get_column_letter(i + 2)
                cell = tot.cell(
                    row=r,
                    column=i + 2,
                    value=(
                        f'=SUMIFS({amounts},{cats},$A{r},{dates},">="&{col}$5,{dates},"<="&{col}$6)'
                    ),
                )
                cell.number_format = money
                cell.border = box
            r += 1
        last = r - 1
        total = tot.cell(row=r, column=1, value=f"Total {label.lower()}")
        total.font = bold
        total.fill = pale_fill
        for i in range(4):
            col = get_column_letter(i + 2)
            cell = tot.cell(row=r, column=i + 2, value=f"=SUM({col}{first}:{col}{last})")
            cell.number_format = money
            cell.font = bold
            cell.fill = pale_fill
            cell.border = box
        sum_rows[kind] = r
        r += 1
    profit = tot.cell(row=r, column=1, value="Income minus expenses (a guide, not your taxable profit)")
    profit.font = bold
    profit.alignment = wrap
    for i in range(4):
        col = get_column_letter(i + 2)
        cell = tot.cell(row=r, column=i + 2, value=f"={col}{sum_rows['income']}-{col}{sum_rows['expenses']}")
        cell.number_format = money
        cell.font = bold
        cell.border = box
    r += 1
    # Checks
    tot.cell(row=r, column=1, value="Check: rows with an amount but no category")
    tot.cell(row=r, column=2, value=f'=COUNTIFS({amounts},"<>",{cats},"")')
    r += 1
    tot.cell(row=r, column=1, value="Check: rows dated outside this tax year")
    tot.cell(
        row=r,
        column=2,
        value=f'=COUNTIFS({amounts},"<>",{dates},"<"&$B$5)+COUNTIFS({amounts},"<>",{dates},">"&$E$6)',
    )
    r += 1
    tot.cell(row=r, column=1, value="Check: rows with an amount but no date")
    tot.cell(row=r, column=2, value=f'=COUNTIFS({amounts},"<>",{dates},"")')
    for check_row in (r - 2, r - 1, r):
        tot.cell(row=check_row, column=1).font = Font(italic=True)
        tot.conditional_formatting.add(
            f"B{check_row}",
            FormulaRule(formula=[f"B{check_row}>0"], fill=PatternFill("solid", fgColor="F8D7DA")),
        )
    return r + 2

next_row = block(9, "Sole trade (self-employment)", "Sole trade records", DATA["selfEmployment"])
block(next_row, "UK property", "Property records", DATA["ukProperty"])
tot.freeze_panes = "B5"

tot.sheet_properties.tabColor = BRAND
start.sheet_properties.tabColor = BRAND
for ws in (start, tot, se_ws, prop_ws):
    ws.sheet_view.showGridLines = ws is not start and ws is not tot

wb.properties.title = "MTD quarterly totals template"
wb.properties.creator = "MTDbadger"
OUT.parent.mkdir(parents=True, exist_ok=True)
wb.save(OUT)
print(f"Wrote {OUT.relative_to(ROOT)}")
