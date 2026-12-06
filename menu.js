/** Builds the custom menus. Only one onOpen is allowed per Apps Script project. */
function onOpen() {
  const ui = SpreadsheetApp.getUi();
  ui.createMenu("Format info")
    .addItem("Dump selection formatting", "dump_selection_format")
    .addToUi();
  ui.createMenu("Planning")
    .addItem("Add next year (date bar)", "add_planning_year")
    .addToUi();
}
