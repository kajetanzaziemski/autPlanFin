/**
 * Reads the formatting of a cell/range and returns it as text in the cell
 * where the formula is used.
 *
 * Output (format "text", default): one block per cell, `key: value` per line,
 * easy to read and easy to parse (split on "\n", then on the first ": ").
 *
 *   [A1]
 *   background: #ffff00
 *   fontColor: #000000
 *   fontFamily: Arial
 *   fontSize: 10
 *   ...
 *
 * With format "json" the result is a JSON string: an object keyed by A1 address.
 *
 * Custom functions receive VALUES, not references, so the target must be passed
 * as text (A1 notation, optionally with sheet name):
 *
 *   =FORMAT_INFO("A1")
 *   =FORMAT_INFO("Sheet2!B2:C3")
 *   =FORMAT_INFO("A1"; "json")
 *   =FORMAT_INFO(ADDRESS(ROW(B5); COLUMN(B5)))    // follows row/column changes
 *
 * Limits:
 *  - Google Sheets does not recalculate custom functions when only formatting
 *    changes. Change the argument or edit any cell the formula depends on to refresh.
 *  - Borders are not exposed by SpreadsheetApp; they are read through the
 *    advanced Sheets service (Services > Google Sheets API), which Google blocks
 *    inside custom functions. There they appear as "unavailable". Run
 *    format_info_(ref) from the script editor (or a menu/trigger) to get them.
 *  - Ranges are capped at FORMAT_INFO_MAX_CELLS cells.
 *
 * @param {string} ref Target in A1 notation, e.g. "Sheet1!A1:B2".
 * @param {string} [format] "text" (default) or "json".
 * @return {string} Formatting description.
 * @customfunction
 */
function FORMAT_INFO(ref, format) {
  return format_info_(ref, format);
}

const FORMAT_INFO_MAX_CELLS = 100;

function format_info_(ref, format, maxCells) {
  if (!ref || typeof ref !== "string") {
    throw new Error('Pass the target as text, e.g. FORMAT_INFO("A1").');
  }
  const asJson = String(format || "text").toLowerCase() === "json";
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  let range;
  try {
    range = ref.indexOf("!") >= 0 ? ss.getRange(ref) : ss.getActiveSheet().getRange(ref);
  } catch (e) {
    throw new Error("Invalid reference: " + ref);
  }
  const sheet = range.getSheet();
  const numRows = range.getNumRows();
  const numCols = range.getNumColumns();
  const limit = maxCells || FORMAT_INFO_MAX_CELLS;
  if (numRows * numCols > limit) {
    throw new Error("Range too large (max " + limit + " cells).");
  }

  // Batch reads (one call per property for the whole range).
  const p = {
    value: range.getDisplayValues(),
    formula: range.getFormulas(),
    background: range.getBackgrounds(),
    fontColor: range.getFontColorObjects().map(r => r.map(color_to_string_)),
    fontFamily: range.getFontFamilies(),
    fontSize: range.getFontSizes(),
    bold: range.getFontWeights(),
    italic: range.getFontStyles(),
    underlineStrike: range.getFontLines(),
    hAlign: range.getHorizontalAlignments(),
    vAlign: range.getVerticalAlignments(),
    wrap: range.getWrapStrategies(),
    rotation: range.getTextRotations(),
    numberFormat: range.getNumberFormats(),
    note: range.getNotes(),
  };

  // Merges: map each covered cell address -> merged range A1.
  const mergedByCell = {};
  range.getMergedRanges().forEach(m => {
    for (let r = m.getRow(); r < m.getRow() + m.getNumRows(); r++) {
      for (let c = m.getColumn(); c < m.getColumn() + m.getNumColumns(); c++) {
        mergedByCell[r + "," + c] = m;
      }
    }
  });

  const borders = read_borders_(sheet, range);

  const out = {};
  for (let i = 0; i < numRows; i++) {
    for (let j = 0; j < numCols; j++) {
      const row = range.getRow() + i;
      const col = range.getColumn() + j;
      const addr = sheet.getRange(row, col).getA1Notation();
      const merged = mergedByCell[row + "," + col];
      const lines = p.formula[i][j] ? p.formula[i][j] : "";

      out[addr] = {
        value: p.value[i][j],
        formula: lines || null,
        background: p.background[i][j],
        fontColor: p.fontColor[i][j],
        fontFamily: p.fontFamily[i][j],
        fontSize: p.fontSize[i][j],
        bold: p.bold[i][j] === "bold",
        italic: p.italic[i][j] === "italic",
        underline: p.underlineStrike[i][j] === "underline",
        strikethrough: p.underlineStrike[i][j] === "line-through",
        horizontalAlignment: p.hAlign[i][j] || "general",
        verticalAlignment: p.vAlign[i][j],
        wrap: String(p.wrap[i][j]),
        textRotation: rotation_to_string_(p.rotation[i][j]),
        numberFormat: p.numberFormat[i][j],
        merged: merged ? merged.getA1Notation() : null,
        mergedAnchor: merged ? merged.getCell(1, 1).getA1Notation() === addr : null,
        borders: borders ? (borders[i] && borders[i][j]) || null : "unavailable",
        note: p.note[i][j] || null,
      };
    }
  }

  return asJson ? JSON.stringify(out) : to_text_(out);
}

function color_to_string_(colorObj) {
  if (!colorObj) return "";
  if (colorObj.getColorType() === SpreadsheetApp.ColorType.THEME) {
    return "theme:" + colorObj.asThemeColor().getThemeColorType();
  }
  return colorObj.asRgbColor().asHexString();
}

function rotation_to_string_(rot) {
  if (!rot) return "0";
  return rot.isVertical() ? "vertical" : String(rot.getDegrees());
}

/**
 * Borders through the advanced Sheets API. Returns null when the service is
 * not enabled or not permitted (e.g. inside a custom function).
 * Result: [row][col] -> "top=SOLID #000000; bottom=none; ..."
 */
function read_borders_(sheet, range) {
  try {
    if (typeof Sheets === "undefined") return null;
    const ssId = sheet.getParent().getId();
    const rangeA1 = "'" + sheet.getName().replace(/'/g, "''") + "'!" + range.getA1Notation();
    const res = Sheets.Spreadsheets.get(ssId, {
      ranges: [rangeA1],
      fields: "sheets(data(rowData(values(effectiveFormat(borders)))))",
    });
    const rowData = res.sheets[0].data[0].rowData || [];
    const result = [];
    for (let i = 0; i < range.getNumRows(); i++) {
      result.push([]);
      const values = (rowData[i] && rowData[i].values) || [];
      for (let j = 0; j < range.getNumColumns(); j++) {
        const b = (values[j] && values[j].effectiveFormat && values[j].effectiveFormat.borders) || {};
        result[i].push(["top", "bottom", "left", "right"].map(side => {
          const s = b[side];
          if (!s || s.style === "NONE") return side + "=none";
          const c = s.color || {};
          const hex = "#" + [c.red, c.green, c.blue]
            .map(v => ("0" + Math.round((v || 0) * 255).toString(16)).slice(-2)).join("");
          return side + "=" + s.style + " " + hex;
        }).join("; "));
      }
    }
    return result;
  } catch (e) {
    return null;
  }
}

function to_text_(data) {
  return Object.keys(data).map(addr => {
    const lines = ["[" + addr + "]"];
    Object.keys(data[addr]).forEach(key => {
      const v = data[addr][key];
      lines.push(key + ": " + (v === null || v === undefined ? "none" : String(v).replace(/\n/g, "\\n")));
    });
    return lines.join("\n");
  }).join("\n\n");
}

const FORMAT_INFO_MENU_MAX_CELLS = 2000;

/** Adds the "Format info" menu when the spreadsheet is opened. */
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu("Format info")
    .addItem("Dump selection formatting", "dump_selection_format")
    .addToUi();
}

/**
 * Writes the formatting of the current selection to the sheet "FormatInfo"
 * (cleared each time): header row + one row per cell, one column per property.
 * Borders are included when the advanced Sheets API service is enabled.
 */
function dump_selection_format() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const ui = SpreadsheetApp.getUi();
  const range = ss.getActiveRange();
  if (!range) {
    ui.alert("Select a range first.");
    return;
  }
  const ref = "'" + range.getSheet().getName().replace(/'/g, "''") + "'!" + range.getA1Notation();

  let data;
  try {
    data = JSON.parse(format_info_(ref, "json", FORMAT_INFO_MENU_MAX_CELLS));
  } catch (e) {
    ui.alert(String(e.message || e));
    return;
  }

  const addrs = Object.keys(data);
  const keys = Object.keys(data[addrs[0]]);
  const rows = addrs.map(a => [a].concat(keys.map(k => {
    const v = data[a][k];
    return v === null || v === undefined ? "none" : v;
  })));

  const out = ss.getSheetByName("FormatInfo") || ss.insertSheet("FormatInfo");
  out.clear();
  const table = [["cell"].concat(keys)].concat(rows);
  // Plain-text format so values like "#,##0.00" or "=SUM(A1)" are not interpreted.
  out.getRange(1, 1, table.length, table[0].length).setNumberFormat("@").setValues(table);
  out.getRange(1, 1, 1, table[0].length).setFontWeight("bold");
  out.setFrozenRows(1);
  out.activate();
}
