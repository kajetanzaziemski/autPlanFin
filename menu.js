/** Builds the custom menu. Only one onOpen is allowed per Apps Script project. */
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu("Planowanie")
    .addItem("Dodaj plan na kolejny rok", "add_planning_year")
    .addToUi();
}
