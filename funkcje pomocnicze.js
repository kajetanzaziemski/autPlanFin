function remove_invalid_named_ranges() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  spreadsheet.getNamedRanges().forEach(namedRange => {
    if(namedRange.getRange().getA1Notation()=="#REF!"){ 
      Logger.log(namedRange.getName());
      namedRange.remove();
    }
  });
}

function list_named_ranges() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  let res = [];
  spreadsheet.getNamedRanges().forEach(namedRange => {
    res.push([namedRange.getName(),namedRange.getRange().getA1Notation()]);
  })
  Logger.log(res);
  return res;
}

function przesun_skopiowane() {
  
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  let sheetList = spreadsheet.getSheets().filter(sheet => /Kopia/.test(sheet.getName()));
  sheetList.forEach((sheet,i) => {
    sheet.activate();
    //sheet.setName(sheet.get);
    sheet.setName(sheet.getName().replace("Kopia arkusza ",""));
    spreadsheet.moveActiveSheet(i+1);
  });
  return;
  // Gets the "first" sheet and activates it.
  const sheet = spreadsheet.getSheetByName('first').activate();

  // Logs 'Current index of sheet: 1'
  console.log('Current index of sheet: %s', sheet.getIndex());

  spreadsheet.moveActiveSheet(2);
}

function licz_arkusze(){
  return SpreadsheetApp.getActiveSpreadsheet().getSheets().length;
}
