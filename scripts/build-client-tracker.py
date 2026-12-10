"""Builds public/downloads/personal-trainer-client-tracker.xlsx (the free resource on
/guides/personal-trainer-client-tracker).

Run from the repo root:  python3 scripts/build-client-tracker.py   (needs openpyxl)
Only functions that work the same in Excel and Google Sheets: SUMIFS, COUNTIFS,
AVERAGEIFS, MAXIFS, MINIFS, IFERROR, TODAY, WEEKDAY, ROUND. No macros, no Excel tables.
Sample rows use dates relative to TODAY() so the example always looks current.
"""
from openpyxl import Workbook
from openpyxl.formatting.rule import FormulaRule
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.worksheet.datavalidation import DataValidation

OUT = "public/downloads/personal-trainer-client-tracker.xlsx"
ROWS = 300  # rows prefilled with formulas on the log tabs
CLIENT_ROWS = 50

ORANGE = "F97316"
INK = "111113"
GREY = "6B6B73"
HEAD = PatternFill("solid", fgColor="111113")
INPUT = PatternFill("solid", fgColor="FFFFFF")
CALC = PatternFill("solid", fgColor="F4F4F6")
LINE = Side(style="thin", color="E4E4E8")
BOX = Border(bottom=LINE)
WHITE_BOLD = Font(name="Arial", bold=True, color="FFFFFF", size=11)
BODY = Font(name="Arial", size=11, color=INK)
MUTED = Font(name="Arial", size=10, color=GREY, italic=True)
TITLE = Font(name="Arial", size=20, bold=True, color=INK)
H2 = Font(name="Arial", size=13, bold=True, color=INK)

MON = "TODAY()-WEEKDAY(TODAY(),2)+1"  # Monday of this week


def day(weeks_ago, plus_days=0):
    return f"={MON}-{7 * weeks_ago}+{plus_days}"


def header(ws, cols, widths, calc_from=None):
    """cols: header labels. Columns from calc_from (1-based) on are calculated (grey)."""
    for i, (label, w) in enumerate(zip(cols, widths), start=1):
        c = ws.cell(row=1, column=i, value=label)
        c.font = WHITE_BOLD
        c.fill = PatternFill("solid", fgColor="3F3F46") if calc_from and i >= calc_from else HEAD
        c.alignment = Alignment(wrap_text=True, vertical="center")
        ws.column_dimensions[c.column_letter].width = w
    ws.row_dimensions[1].height = 34
    ws.freeze_panes = "B2"


def style_rows(ws, ncols, nrows, calc_from=None, fmt=None):
    for r in range(2, nrows + 2):
        for col in range(1, ncols + 1):
            c = ws.cell(row=r, column=col)
            c.font = BODY
            c.border = BOX
            c.fill = CALC if calc_from and col >= calc_from else INPUT
            if fmt and col in fmt:
                c.number_format = fmt[col]


def rng(sheet, col, rows=ROWS):
    return f"{sheet}!${col}$2:${col}${rows + 1}"


wb = Workbook()

# ---------------------------------------------------------------- Start here
ws = wb.active
ws.title = "Start here"
ws.sheet_view.showGridLines = False
ws.column_dimensions["A"].width = 3
ws.column_dimensions["B"].width = 110
lines = [
    ("Personal trainer client tracker", TITLE),
    ("Free from FitLens AI. Works in Excel and Google Sheets. Yours to copy, change and keep.", MUTED),
    ("", BODY),
    ("How it works", H2),
    ("1. Clients: one row per client, with their goal, training days and check-in day.", BODY),
    ("2. Targets: add a row each time you set or change a client's calories and macros. The latest one counts, and the old ones stay as history.", BODY),
    ("3. Check-ins: one row per client per weekly check-in. Adherence and weight change work themselves out.", BODY),
    ("4. Workouts: log key lifts. Estimated 1RM and personal records work themselves out.", BODY),
    ("5. Dashboard: one line per client, with who needs you this week. Nothing to type here.", BODY),
    ("White cells are for typing. Grey cells and dark grey headings are formulas: leave them alone.", BODY),
    ("", BODY),
    ("Your 15-minute weekly routine", H2),
    ("Monday: open the Dashboard. Message everyone not marked On track first.", BODY),
    ("On each client's check-in day: add one row to Check-ins (about 2 minutes per client).", BODY),
    ("When a client's progress stalls for 2 to 3 weeks: change one thing, and add a new row to Targets with the reason.", BODY),
    ("", BODY),
    ("Before you start", H2),
    ("The rows marked (sample) are fictional clients that show how it works. Delete their rows on every tab when you add your own.", BODY),
    ("To add a client, type their name on the next empty row of Clients (up to 50). The Dashboard picks them up; set Status to Active.", BODY),
    ("Use one unit for weight throughout (kg or lb). Client names must match exactly across tabs: pick them from the drop-down.", BODY),
    ("Adjust what counts as \"needs attention\" on the Settings tab.", BODY),
    ("Google Sheets: in Google Drive, choose New, then File upload, then open the file with Google Sheets.", BODY),
    ("", BODY),
    ("Privacy", H2),
    ("This file holds personal information about your clients. Keep it in your own private storage, share it with no one else, and don't record medical details here.", BODY),
    ("", BODY),
    ("When the spreadsheet gets too much", H2),
    ("FitLens AI fills in the nutrition and workout columns for you: clients log meals with a photo and workouts set by set, and its daily list of who needs you does this Dashboard's job. Free for up to 10 clients during the trainer pilot: usefitlens.com", BODY),
]
for i, (text, font) in enumerate(lines, start=2):
    c = ws.cell(row=i, column=2, value=text)
    c.font = font
    c.alignment = Alignment(wrap_text=True, vertical="top")

# ---------------------------------------------------------------- Settings
st = wb.create_sheet("Settings")
st.column_dimensions["A"].width = 52
st.column_dimensions["B"].width = 14
st.column_dimensions["C"].width = 60
st["A1"], st["B1"], st["C1"] = "Rule for \"needs attention\"", "Value", "What it means"
for c in ("A1", "B1", "C1"):
    st[c].font = WHITE_BOLD
    st[c].fill = HEAD
settings = [
    ("Check-in overdue after (days)", 9, "No check-in for this many days"),
    ("Nutrition adherence below", 0.6, "Share of days on calorie target, last 4 weeks"),
    ("Training adherence below", 0.75, "Sessions done out of planned, last 4 weeks"),
    ("Weight moving the wrong way by more than", 0.5, "Change over about 4 weeks, in your weight unit"),
]
for r, (a, b, c) in enumerate(settings, start=2):
    st.cell(row=r, column=1, value=a).font = BODY
    cell = st.cell(row=r, column=2, value=b)
    cell.font = Font(name="Arial", size=11, bold=True, color=INK)
    cell.number_format = "0%" if r in (3, 4) else "0.0" if r == 5 else "0"
    st.cell(row=r, column=3, value=c).font = MUTED

# ---------------------------------------------------------------- Clients
cl = wb.create_sheet("Clients")
header(cl, ["Client", "Status", "Start date", "Goal", "Weight goal", "Training days a week",
            "Check-in day", "Contact", "Injuries and limits", "Notes"],
       [24, 11, 13, 16, 13, 12, 12, 22, 26, 34])
style_rows(cl, 10, CLIENT_ROWS, fmt={3: "d mmm yyyy"})
samples = [
    ["Alex R. (sample)", "Active", day(10), "Fat loss", "Lose", 3, "Monday", "WhatsApp", "Old left knee strain: no deep lunges", "Prefers early sessions"],
    ["Priya K. (sample)", "Active", day(6), "Muscle gain", "Gain", 4, "Monday", "Email", "", "Vegetarian"],
    ["Sam T. (sample)", "Active", day(8), "General health", "Maintain", 2, "Monday", "Text", "", "Travels for work every other week"],
]
for r, row in enumerate(samples, start=2):
    for col, v in enumerate(row, start=1):
        cl.cell(row=r, column=col, value=v)
CLIENTS = f"Clients!$A$2:$A${CLIENT_ROWS + 1}"
for ws_, col, formula in [
    (cl, "B", '"Active,Paused,Left"'),
    (cl, "D", '"Fat loss,Muscle gain,Recomposition,Performance,General health"'),
    (cl, "E", '"Lose,Gain,Maintain"'),
    (cl, "G", '"Monday,Tuesday,Wednesday,Thursday,Friday,Saturday,Sunday"'),
]:
    dv = DataValidation(type="list", formula1=formula, allow_blank=True)
    ws_.add_data_validation(dv)
    dv.add(f"{col}2:{col}{CLIENT_ROWS + 1}")

# ---------------------------------------------------------------- Targets
tg = wb.create_sheet("Targets")
header(tg, ["Client", "Date set", "Calories", "Protein (g)", "Carbs (g)", "Fat (g)", "Daily steps",
            "Reason for the change", "Calories from macros", "Macros vs calories"],
       [24, 13, 11, 11, 11, 10, 12, 40, 13, 13], calc_from=9)
style_rows(tg, 10, ROWS, calc_from=9, fmt={2: "d mmm yyyy", 3: "#,##0", 7: "#,##0", 9: "#,##0", 10: "0%"})
tsamples = [
    ["Alex R. (sample)", day(10), 2300, 170, 230, 75, 8000, "Starting targets"],
    ["Alex R. (sample)", day(3), 2150, 170, 200, 70, 9000, "Weight flat for 2 weeks: 150 kcal less, steps up"],
    ["Priya K. (sample)", day(6), 2100, 120, 250, 65, 7000, "Starting targets"],
    ["Sam T. (sample)", day(8), 2400, 130, 280, 80, 8000, "Starting targets"],
]
for r, row in enumerate(tsamples, start=2):
    for col, v in enumerate(row, start=1):
        tg.cell(row=r, column=col, value=v)
for r in range(2, ROWS + 2):
    tg[f"I{r}"] = f'=IF(OR(D{r}="",E{r}="",F{r}=""),"",D{r}*4+E{r}*4+F{r}*9)'
    tg[f"J{r}"] = f'=IF(OR(I{r}="",C{r}=""),"",I{r}/C{r}-1)'

# ---------------------------------------------------------------- Check-ins
ci = wb.create_sheet("Check-ins")
header(ci, ["Client", "Check-in date", "Average weight", "Days on calorie target (0-7)",
            "Days protein target hit (0-7)", "Sessions done", "Sessions planned", "Energy (1-5)",
            "Sleep (1-5)", "Stress (1-5)", "Win this week", "Struggle this week", "Your action for next week",
            "Nutrition adherence", "Training adherence", "Weight change since last check-in"],
       [24, 13, 11, 13, 13, 10, 10, 9, 9, 9, 28, 28, 32, 12, 12, 14], calc_from=14)
style_rows(ci, 16, ROWS, calc_from=14, fmt={2: "d mmm yyyy", 3: "0.0", 14: "0%", 15: "0%", 16: "0.0"})
cisamples = [
    # Alex: on track
    ["Alex R. (sample)", day(3), 88.4, 5, 6, 3, 3, 4, 3, 2, "Hit protein 6 days", "Weekend takeaways", "Plan Saturday dinner ahead"],
    ["Alex R. (sample)", day(2), 88.1, 6, 6, 3, 3, 4, 4, 2, "New squat best", "Late work nights", "Keep the same targets"],
    ["Alex R. (sample)", day(1), 87.6, 6, 5, 3, 3, 4, 4, 3, "Logged every meal", "Low on sleep Thursday", "Add a 20-minute walk after lunch"],
    ["Alex R. (sample)", day(0), 87.3, 6, 6, 3, 3, 5, 4, 2, "Down 1.1 in 3 weeks", "None", "Same plan next week"],
    # Priya: low nutrition adherence
    ["Priya K. (sample)", day(3), 58.2, 3, 2, 4, 4, 3, 3, 3, "All 4 sessions", "Hard to eat enough protein", "Add a protein snack after training"],
    ["Priya K. (sample)", day(2), 58.3, 2, 2, 4, 4, 3, 3, 4, "Bench press up", "Busy week, skipped lunches", "Prep lunches on Sunday"],
    ["Priya K. (sample)", day(1), 58.1, 3, 3, 3, 4, 3, 2, 4, "Tried the new plan", "Missed one session", "Move Friday session to Saturday"],
    ["Priya K. (sample)", day(0), 58.0, 4, 3, 4, 4, 3, 3, 3, "Protein snack most days", "Weight not moving", "Check portion sizes together"],
    # Sam: check-in overdue
    ["Sam T. (sample)", day(4), 81.0, 5, 4, 2, 2, 4, 4, 2, "Both sessions done", "Travel next week", "Hotel gym plan sent"],
    ["Sam T. (sample)", day(3), 81.4, 4, 3, 1, 2, 3, 3, 3, "Kept walking on the trip", "Restaurant meals", "Pick one protein-first meal a day"],
]
for r, row in enumerate(cisamples, start=2):
    for col, v in enumerate(row, start=1):
        ci.cell(row=r, column=col, value=v)
A, B, C = (f"$A$2:$A${ROWS + 1}", f"$B$2:$B${ROWS + 1}", f"$C$2:$C${ROWS + 1}")
for r in range(2, ROWS + 2):
    ci[f"N{r}"] = f'=IF(OR(A{r}="",D{r}=""),"",D{r}/7)'
    ci[f"O{r}"] = f'=IF(OR(A{r}="",F{r}="",G{r}="",G{r}=0),"",F{r}/G{r})'
    ci[f"P{r}"] = (
        f'=IF(OR(A{r}="",C{r}=""),"",IF(COUNTIFS({A},A{r},{B},"<"&B{r})=0,"",'
        f'C{r}-SUMIFS({C},{A},A{r},{B},MAXIFS({B},{A},A{r},{B},"<"&B{r}))))'
    )
for col, lo, hi in [("D", 0, 7), ("E", 0, 7), ("H", 1, 5), ("I", 1, 5), ("J", 1, 5)]:
    dv = DataValidation(type="whole", operator="between", formula1=str(lo), formula2=str(hi), allow_blank=True)
    dv.error = f"Enter a whole number from {lo} to {hi}"
    ci.add_data_validation(dv)
    dv.add(f"{col}2:{col}{ROWS + 1}")

# ---------------------------------------------------------------- Workouts
wo = wb.create_sheet("Workouts")
header(wo, ["Client", "Date", "Exercise", "Weight", "Reps", "Sets", "Estimated 1RM", "Best so far", "Personal record"],
       [24, 13, 24, 9, 7, 7, 12, 12, 14], calc_from=7)
style_rows(wo, 9, ROWS, calc_from=7, fmt={2: "d mmm yyyy", 7: "0.0", 8: "0.0"})
wsamples = [
    ["Alex R. (sample)", day(3, 1), "Back squat", 80, 6, 3],
    ["Alex R. (sample)", day(2, 1), "Back squat", 82.5, 6, 3],
    ["Alex R. (sample)", day(1, 1), "Back squat", 82.5, 5, 3],
    ["Alex R. (sample)", day(0, 1), "Back squat", 85, 6, 3],
    ["Priya K. (sample)", day(3, 2), "Bench press", 40, 8, 3],
    ["Priya K. (sample)", day(2, 2), "Bench press", 42.5, 8, 3],
    ["Priya K. (sample)", day(1, 2), "Bench press", 42.5, 9, 3],
    ["Sam T. (sample)", day(4, 1), "Deadlift", 100, 5, 2],
]
for r, row in enumerate(wsamples, start=2):
    for col, v in enumerate(row, start=1):
        wo.cell(row=r, column=col, value=v)
WA, WB, WC, WG = (f"$A$2:$A${ROWS + 1}", f"$B$2:$B${ROWS + 1}", f"$C$2:$C${ROWS + 1}", f"$G$2:$G${ROWS + 1}")
for r in range(2, ROWS + 2):
    # Epley estimate, only for 1 to 12 reps where it's a fair guide
    wo[f"G{r}"] = f'=IF(OR(D{r}="",E{r}="",E{r}<1,E{r}>12),"",ROUND(D{r}*(1+E{r}/30),1))'
    wo[f"H{r}"] = f'=IF(G{r}="","",MAXIFS({WG},{WA},A{r},{WC},C{r},{WB},"<="&B{r}))'
    wo[f"I{r}"] = (
        f'=IF(G{r}="","",IF(COUNTIFS({WA},A{r},{WC},C{r},{WB},"<"&B{r})=0,"First log",'
        f'IF(G{r}>MAXIFS({WG},{WA},A{r},{WC},C{r},{WB},"<"&B{r}),"Personal record","")))'
    )

for ws_ in (tg, ci, wo):
    dv = DataValidation(type="list", formula1=CLIENTS, allow_blank=True)
    dv.error = "Pick a client from the Clients tab"
    ws_.add_data_validation(dv)
    dv.add(f"A2:A{ROWS + 1}")

# ---------------------------------------------------------------- Dashboard
db = wb.create_sheet("Dashboard", 1)
header(db, ["Client", "Status", "Last check-in", "Days since check-in", "Nutrition adherence, 4 weeks",
            "Training adherence, 4 weeks", "Latest weight", "Weight change, about 4 weeks", "Weight goal",
            "Calorie target", "Protein target (g)", "Needs attention?"],
       [24, 10, 13, 11, 13, 13, 10, 13, 10, 10, 10, 30], calc_from=1)
style_rows(db, 12, CLIENT_ROWS, calc_from=1,
           fmt={3: "d mmm yyyy", 5: "0%", 6: "0%", 7: "0.0", 8: "0.0", 10: "#,##0"})
CA, CB, CC, CF, CG, CN = (rng("'Check-ins'", x) for x in ("A", "B", "C", "F", "G", "N"))
TA, TB, TC, TD = (rng("Targets", x) for x in ("A", "B", "C", "D"))
for r in range(2, CLIENT_ROWS + 2):
    # INDEX by position, so deleting or inserting rows on Clients never leaves #REF! here
    n = r - 1
    db[f"A{r}"] = f'=IFERROR(INDEX({CLIENTS},{n})&"","")'
    db[f"B{r}"] = f'=IF(A{r}="","",IFERROR(INDEX(Clients!$B$2:$B${CLIENT_ROWS + 1},{n})&"",""))'
    db[f"C{r}"] = f'=IF(A{r}="","",IF(COUNTIFS({CA},A{r})=0,"",MAXIFS({CB},{CA},A{r})))'
    db[f"D{r}"] = f'=IF(OR(A{r}="",C{r}=""),"",TODAY()-C{r})'
    db[f"E{r}"] = f'=IF(A{r}="","",IFERROR(AVERAGEIFS({CN},{CA},A{r},{CB},">="&TODAY()-28),""))'
    db[f"F{r}"] = (f'=IF(A{r}="","",IFERROR(SUMIFS({CF},{CA},A{r},{CB},">="&TODAY()-28)/'
                   f'SUMIFS({CG},{CA},A{r},{CB},">="&TODAY()-28),""))')
    db[f"G{r}"] = f'=IF(C{r}="","",SUMIFS({CC},{CA},A{r},{CB},C{r}))'
    db[f"H{r}"] = (f'=IF(C{r}="","",IF(COUNTIFS({CA},A{r},{CB},">="&TODAY()-35)=0,"",'
                   f'G{r}-SUMIFS({CC},{CA},A{r},{CB},MINIFS({CB},{CA},A{r},{CB},">="&TODAY()-35))))')
    db[f"I{r}"] = f'=IF(A{r}="","",IFERROR(INDEX(Clients!$E$2:$E${CLIENT_ROWS + 1},{n})&"",""))'
    db[f"J{r}"] = f'=IF(A{r}="","",IF(COUNTIFS({TA},A{r})=0,"",SUMIFS({TC},{TA},A{r},{TB},MAXIFS({TB},{TA},A{r}))))'
    db[f"K{r}"] = f'=IF(A{r}="","",IF(COUNTIFS({TA},A{r})=0,"",SUMIFS({TD},{TA},A{r},{TB},MAXIFS({TB},{TA},A{r}))))'
    db[f"L{r}"] = (
        f'=IF(OR(A{r}="",B{r}<>"Active"),"",IF(C{r}="","No check-in yet",'
        f'IF(D{r}>Settings!$B$2,"Check-in overdue",'
        f'IF(AND(E{r}<>"",E{r}<Settings!$B$3),"Nutrition below target",'
        f'IF(AND(F{r}<>"",F{r}<Settings!$B$4),"Missing sessions",'
        f'IF(OR(AND(I{r}="Lose",H{r}<>"",H{r}>Settings!$B$5),AND(I{r}="Gain",H{r}<>"",H{r}<-Settings!$B$5)),'
        f'"Weight moving the wrong way","On track"))))))'
    )
last = CLIENT_ROWS + 1
db.conditional_formatting.add(f"L2:L{last}", FormulaRule(formula=['$L2="On track"'], fill=PatternFill("solid", fgColor="DCFCE7"), font=Font(color="166534", bold=True)))
db.conditional_formatting.add(f"L2:L{last}", FormulaRule(formula=['OR($L2="Check-in overdue",$L2="No check-in yet")'], fill=PatternFill("solid", fgColor="FEE2E2"), font=Font(color="991B1B", bold=True)))
db.conditional_formatting.add(f"L2:L{last}", FormulaRule(formula=['AND($L2<>"",$L2<>"On track",$L2<>"Check-in overdue",$L2<>"No check-in yet")'], fill=PatternFill("solid", fgColor="FFEDD5"), font=Font(color="9A3412", bold=True)))

for ws_ in wb.worksheets:
    ws_.sheet_properties.tabColor = ORANGE if ws_.title in ("Start here", "Dashboard") else "D4D4D8"
wb.properties.title = "Personal trainer client tracker"
wb.properties.creator = "FitLens AI"
wb.save(OUT)
