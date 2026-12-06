/** Builds the custom menu. Only one onOpen is allowed per Apps Script project. */
function onOpen() {
  const ui = SpreadsheetApp.getUi();
  ui.createMenu("Planowanie")
    .addSubMenu(ui.createMenu("Arkusz szczegółowy")
      .addItem("Dodaj plan na kolejny rok", "add_planning_year"))
    .addToUi();
}
