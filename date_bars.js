/**
 * Planning date bars (see instructions.md, "Task: add next year for planning").
 *
 * Layout assumptions (constants below):
 *  - single bar: spacing defaults to 1 col with header background
 *  - header = rows 1-16 (content starts in row 17), double border between them, header background #c9daf8
 *  - planning section = rows 9-11: row 9 title (merged), row 10 months (1st of month,
 *    optional 13th cell = year), row 11 values (optional 13th cell = sum)
 */
const DATE_BAR = {
  titleRow: 9,          // first row of the planning section
  rows: 3,              // title, months, values
  headerFirstRow: 1,
  headerLastRow: 16,
  contentFirstRow: 17,   // first row below the header; the header/content border may be stored on either side
  headerColor: "#c9daf8",
};

const DEFAULT_SPACING = 1;   // used when there is only one bar; filled with the header background

/** Menu entry: adds a date bar for (latest planned year + 1) to the planning section. */
function add_planning_year() {
  const ui = SpreadsheetApp.getUi();
  const sheet = SpreadsheetApp.getActiveSheet();
  try {
    const plan = plan_new_date_bar_(sheet);
    const answer = ui.alert(
      "Add planning year",
      "Last planned year: " + plan.last.year + " (" + col_letter_(plan.last.start) + "-" + col_letter_(plan.last.end) + ", " +
        plan.last.width + " cols).\n" +
        "New bar for " + plan.newYear + " will be inserted at " + col_letter_(plan.insertAt) +
        " (spacing: " + plan.spacing + " col(s)).\n\nContinue?",
      ui.ButtonSet.YES_NO
    );
    if (answer !== ui.Button.YES) return;
    insert_date_bar_(sheet, plan);
    sheet.getParent().toast("Added planning bar for " + plan.newYear + ".", "Planning", 5);
  } catch (e) {
    ui.alert("Cannot add planning year: " + (e.message || e));
  }
}

/** Finds all date bars in the planning section, ordered left to right. */
function find_date_bars_(sheet) {
  const maxCols = sheet.getMaxColumns();
  const monthRow = sheet.getRange(DATE_BAR.titleRow + 1, 1, 1, maxCols).getValues()[0];
  const bars = [];
  sheet.getRange(DATE_BAR.titleRow, 1, 1, maxCols).getMergedRanges().forEach(m => {
    if (m.getNumRows() !== 1) return;
    const start = m.getColumn();
    const first = monthRow[start - 1];
    if (!(first instanceof Date)) return;           // not a date bar (e.g. left-side special cells)
    let width = m.getNumColumns();
    if (width === 12) {                              // title may not cover the optional year cell
      const next = monthRow[start - 1 + 12];
      if (typeof next === "number" && next >= 1900 && next <= 2200) width = 13;
    }
    if (width !== 12 && width !== 13) {
      throw new Error("Unexpected date bar width " + width + " at " + col_letter_(start) + DATE_BAR.titleRow + ".");
    }
    bars.push({ start: start, width: width, end: start + width - 1, year: first.getFullYear() });
  });
  bars.sort((a, b) => a.start - b.start);
  return bars;
}

/** Steps 1-3 of the task: LAST YEAR bar, spacing, where to insert. */
function plan_new_date_bar_(sheet) {
  const bars = find_date_bars_(sheet);
  if (!bars.length) throw new Error("No date bars found in rows " + DATE_BAR.titleRow + "-" + (DATE_BAR.titleRow + 2) + ".");
  const maxYear = Math.max.apply(null, bars.map(b => b.year));
  const last = bars.filter(b => b.year === maxYear).pop();        // rightmost bar of the latest year
  const idx = bars.indexOf(last);
  const prev = idx > 0 ? bars[idx - 1] : null;
  const spacing = prev ? last.start - prev.end - 1 : DEFAULT_SPACING;   // single bar: 1 header-coloured col
  if (spacing < 0) throw new Error("Date bars overlap.");
  return {
    last: last,
    prev: prev,
    spacing: spacing,
    shift: spacing + last.width,
    insertAt: last.end + 1,
    newYear: last.year + 1,
  };
}

/** Step 4 of the task. */
function insert_date_bar_(sheet, plan) {
  const r0 = DATE_BAR.titleRow;
  const last = plan.last;
  const color = DATE_BAR.headerColor;
  const maxCols = sheet.getMaxColumns();

  // Right edge of the header area = last column of row 1 with the header background.
  const row1 = sheet.getRange(1, 1, 1, maxCols).getBackgrounds()[0];
  let headerEnd = 0;
  for (let c = maxCols; c >= 1; c--) {
    if (row1[c - 1].toLowerCase() === color) { headerEnd = c; break; }
  }

  // 4.1 make room: shift everything from the planning section down (rows 9+) to the right,
  // so the content below moves together with the bars and empty space opens under the new bar.
  const planEnd = r0 + DATE_BAR.rows - 1;
  const atEnd = plan.insertAt > maxCols;      // last bar ends in the very last column of the sheet
  if (atEnd) {
    // Nothing to shift: the new space is simply new columns after the last one. (Calling
    // insertCells on top of freshly added columns made Sheets add the columns a second time.)
    sheet.insertColumnsAfter(maxCols, plan.shift);
    const fresh = sheet.getRange(planEnd + 1, plan.insertAt, sheet.getMaxRows() - planEnd, plan.shift);
    fresh.clear();                            // new columns inherit the last column's format
    sheet.getRange(planEnd + 1, plan.insertAt, DATE_BAR.headerLastRow - planEnd, plan.shift).setBackground(color);
    // double border between header and content, only for these new columns
    sheet.getRange(DATE_BAR.headerLastRow, plan.insertAt, 1, plan.shift)
      .setBorder(null, null, true, null, null, null, "#000000", SpreadsheetApp.BorderStyle.DOUBLE);
  } else {
    // Don't add columns up front: Sheets grows the sheet itself when the shift needs room, and
    // adding columns beforehand as well made the sheet end up with extra empty columns.
    // Inserted cells keep the neighbouring formatting, header/content border included.
    const slot = sheet.getRange(r0, plan.insertAt, sheet.getMaxRows() - r0 + 1, plan.shift);
    try {
      slot.insertCells(SpreadsheetApp.Dimension.COLUMNS);
    } catch (e) {
      sheet.insertColumnsAfter(maxCols, plan.shift);      // fallback: only if Sheets refused to shift
      slot.insertCells(SpreadsheetApp.Dimension.COLUMNS);
    }
  }

  // 4.2 spacing format, then the bar itself
  const barStart = plan.insertAt + plan.spacing;
  if (plan.spacing > 0) {
    const spacingRange = sheet.getRange(r0, plan.insertAt, DATE_BAR.rows, plan.spacing);
    if (plan.prev) {
      sheet.getRange(r0, plan.prev.end + 1, DATE_BAR.rows, plan.spacing)
        .copyTo(spacingRange, SpreadsheetApp.CopyPasteType.PASTE_FORMAT, false);
    } else {
      spacingRange.clear().setBackground(color);     // no earlier bar: standard header background
    }
  }
  sheet.getRange(r0, last.start, DATE_BAR.rows, last.width)
    .copyTo(sheet.getRange(r0, barStart, DATE_BAR.rows, last.width));

  // 4.3 clear the value cells under the months (the optional 13th cell, usually a sum, stays)
  sheet.getRange(r0 + 2, barStart, 1, 12).clearContent();

  // 4.4 year: months/year cell typed as values are rewritten, formulas are kept
  const monthRange = sheet.getRange(r0 + 1, barStart, 1, last.width);
  const formulas = monthRange.getFormulas()[0];
  for (let i = 0; i < 12; i++) {
    if (!formulas[i]) {
      const mm = ("0" + (i + 1)).slice(-2);
      monthRange.getCell(1, i + 1).setValue(plan.newYear + "-" + mm + "-01");   // ISO string -> date
    }
  }
  if (last.width === 13 && !formulas[12]) monthRange.getCell(1, 13).setValue(plan.newYear);
  const title = sheet.getRange(r0, barStart);
  if (!title.getFormula()) {
    title.setValue(String(title.getValue()).replace(String(last.year), String(plan.newYear)));
  }

  // 4.1 (cont.) rows 1-8 were not shifted, so they end earlier than the rest of the header:
  // fill their missing cells at the right edge with the header background.
  const fillFrom = headerEnd + 1;
  const n = Math.max(headerEnd, last.end) + plan.shift - headerEnd;
  if (n > 0) {
    const missing = fillFrom + n - 1 - sheet.getMaxColumns();
    if (missing > 0) sheet.insertColumnsAfter(sheet.getMaxColumns(), missing);
    sheet.getRange(DATE_BAR.headerFirstRow, fillFrom, r0 - DATE_BAR.headerFirstRow, n).setBackground(color);
  }
  SpreadsheetApp.flush();
}

function col_letter_(col) {
  let s = "";
  while (col > 0) {
    const m = (col - 1) % 26;
    s = String.fromCharCode(65 + m) + s;
    col = Math.floor((col - 1) / 26);
  }
  return s;
}
