# Sheet structure

Rows 1-16: header
Rows 17+: content

## Header structure

Unless otherwise specified background #c9daf8. 
Double border between header (row 16) and content (row 17).

Rows 1, 8, 12, 16: empty rows for visual spacing
Rows 2-7: auto-header, do not edit.
Rows 9-11: planing date bars
Rows 13-15: result date bars

### auto-haeder structure

Usually in cols B-AK, but may be wider. Apart from this, esp. everything to the right, standard header background (#c9daf8), no borders.

### date bars sections

Contain some special cells on the left (usually cols B-I) followed by date bars for (usually) consecutive calendar years.

# Date bar

A special structure (ie. cluster of cells), spanning 2 rows and 12-13 cols. Cells in the first row are merged, the second row contains dates for consecutive months of the year, always set to the 1st of the month, eg. 01-01-2025, 01-02-2025, 01-03-2025, etc. Thirteenth, optional cell contains year as a four digit number (eg. '2025').

Purpose of the date bar is to organize data below it. Cells below each month correspond to a value for this month. Year col usually contains the sum of all the months.

First row of the date bar contains a title with inline reference to the year (referenced by a formula pointing to the first month cell).

## Date bar formatting

value: 928-6 E- P- usługi 2027
formula: =IF($D$5="brak";"Plan";TEXTJOIN(" ";1;$D$5:$G$5))&" "&YEAR(AN10)
background: #dddddd
fontColor: #000000
fontFamily: Arial
fontSize: 9
bold: false
italic: false
underline: false
strikethrough: false
horizontalAlignment: center
verticalAlignment: bottom
wrap: WRAP
textRotation: 0
numberFormat: 0.###############
merged: AN9:AZ9
mergedAnchor: true
borders: unavailable
note: none

[AO9]
value: 
formula: none
background: #ffffff
fontColor: #ff000000
fontFamily: arial,sans,sans-serif
fontSize: 10
bold: false
italic: false
underline: false
strikethrough: false
horizontalAlignment: general
verticalAlignment: bottom
wrap: OVERFLOW
textRotation: 0
numberFormat: 0.###############
merged: AN9:AZ9
mergedAnchor: false
borders: unavailable
note: none

[AP9]
value: 
formula: none
background: #ffffff
fontColor: #ff000000
fontFamily: arial,sans,sans-serif
fontSize: 10
bold: false
italic: false
underline: false
strikethrough: false
horizontalAlignment: general
verticalAlignment: bottom
wrap: OVERFLOW
textRotation: 0
numberFormat: 0.###############
merged: AN9:AZ9
mergedAnchor: false
borders: unavailable
note: none

[AQ9]
value: 
formula: none
background: #ffffff
fontColor: #ff000000
fontFamily: arial,sans,sans-serif
fontSize: 10
bold: false
italic: false
underline: false
strikethrough: false
horizontalAlignment: general
verticalAlignment: bottom
wrap: OVERFLOW
textRotation: 0
numberFormat: 0.###############
merged: AN9:AZ9
mergedAnchor: false
borders: unavailable
note: none

[AR9]
value: 
formula: none
background: #ffffff
fontColor: #ff000000
fontFamily: arial,sans,sans-serif
fontSize: 10
bold: false
italic: false
underline: false
strikethrough: false
horizontalAlignment: general
verticalAlignment: bottom
wrap: OVERFLOW
textRotation: 0
numberFormat: 0.###############
merged: AN9:AZ9
mergedAnchor: false
borders: unavailable
note: none

[AS9]
value: 
formula: none
background: #ffffff
fontColor: #ff000000
fontFamily: arial,sans,sans-serif
fontSize: 10
bold: false
italic: false
underline: false
strikethrough: false
horizontalAlignment: general
verticalAlignment: bottom
wrap: OVERFLOW
textRotation: 0
numberFormat: 0.###############
merged: AN9:AZ9
mergedAnchor: false
borders: unavailable
note: none

[AT9]
value: 
formula: none
background: #ffffff
fontColor: #ff000000
fontFamily: arial,sans,sans-serif
fontSize: 10
bold: false
italic: false
underline: false
strikethrough: false
horizontalAlignment: general
verticalAlignment: bottom
wrap: OVERFLOW
textRotation: 0
numberFormat: 0.###############
merged: AN9:AZ9
mergedAnchor: false
borders: unavailable
note: none

[AU9]
value: 
formula: none
background: #ffffff
fontColor: #ff000000
fontFamily: arial,sans,sans-serif
fontSize: 10
bold: false
italic: false
underline: false
strikethrough: false
horizontalAlignment: general
verticalAlignment: bottom
wrap: OVERFLOW
textRotation: 0
numberFormat: 0.###############
merged: AN9:AZ9
mergedAnchor: false
borders: unavailable
note: none

[AV9]
value: 
formula: none
background: #ffffff
fontColor: #ff000000
fontFamily: arial,sans,sans-serif
fontSize: 10
bold: false
italic: false
underline: false
strikethrough: false
horizontalAlignment: general
verticalAlignment: bottom
wrap: OVERFLOW
textRotation: 0
numberFormat: 0.###############
merged: AN9:AZ9
mergedAnchor: false
borders: unavailable
note: none

[AW9]
value: 
formula: none
background: #ffffff
fontColor: #ff000000
fontFamily: arial,sans,sans-serif
fontSize: 10
bold: false
italic: false
underline: false
strikethrough: false
horizontalAlignment: general
verticalAlignment: bottom
wrap: OVERFLOW
textRotation: 0
numberFormat: 0.###############
merged: AN9:AZ9
mergedAnchor: false
borders: unavailable
note: none

[AX9]
value: 
formula: none
background: #ffffff
fontColor: #ff000000
fontFamily: arial,sans,sans-serif
fontSize: 10
bold: false
italic: false
underline: false
strikethrough: false
horizontalAlignment: general
verticalAlignment: bottom
wrap: OVERFLOW
textRotation: 0
numberFormat: 0.###############
merged: AN9:AZ9
mergedAnchor: false
borders: unavailable
note: none

[AY9]
value: 
formula: none
background: #ffffff
fontColor: #ff000000
fontFamily: arial,sans,sans-serif
fontSize: 10
bold: false
italic: false
underline: false
strikethrough: false
horizontalAlignment: general
verticalAlignment: bottom
wrap: OVERFLOW
textRotation: 0
numberFormat: 0.###############
merged: AN9:AZ9
mergedAnchor: false
borders: unavailable
note: none

[AZ9]
value: 
formula: none
background: #ffffff
fontColor: #ff000000
fontFamily: arial,sans,sans-serif
fontSize: 10
bold: false
italic: false
underline: false
strikethrough: false
horizontalAlignment: general
verticalAlignment: bottom
wrap: OVERFLOW
textRotation: 0
numberFormat: 0.###############
merged: AN9:AZ9
mergedAnchor: false
borders: unavailable
note: none

[AN11]
value: 
formula: none
background: #ffffff
fontColor: #000000
fontFamily: Arial
fontSize: 6
bold: false
italic: false
underline: false
strikethrough: false
horizontalAlignment: general
verticalAlignment: middle
wrap: WRAP
textRotation: 0
numberFormat: #,##0
merged: none
mergedAnchor: none
borders: unavailable
note: none

[AO11]
value: 
formula: none
background: #ffffff
fontColor: #000000
fontFamily: Arial
fontSize: 6
bold: false
italic: false
underline: false
strikethrough: false
horizontalAlignment: general
verticalAlignment: middle
wrap: WRAP
textRotation: 0
numberFormat: #,##0
merged: none
mergedAnchor: none
borders: unavailable
note: none

[AP11]
value: 
formula: none
background: #ffffff
fontColor: #000000
fontFamily: Arial
fontSize: 6
bold: false
italic: false
underline: false
strikethrough: false
horizontalAlignment: general
verticalAlignment: middle
wrap: WRAP
textRotation: 0
numberFormat: #,##0
merged: none
mergedAnchor: none
borders: unavailable
note: none

[AQ11]
value: 
formula: none
background: #ffffff
fontColor: #000000
fontFamily: Arial
fontSize: 6
bold: false
italic: false
underline: false
strikethrough: false
horizontalAlignment: general
verticalAlignment: middle
wrap: WRAP
textRotation: 0
numberFormat: #,##0
merged: none
mergedAnchor: none
borders: unavailable
note: none

[AR11]
value: 
formula: none
background: #ffffff
fontColor: #000000
fontFamily: Arial
fontSize: 6
bold: false
italic: false
underline: false
strikethrough: false
horizontalAlignment: general
verticalAlignment: middle
wrap: WRAP
textRotation: 0
numberFormat: #,##0
merged: none
mergedAnchor: none
borders: unavailable
note: none

[AS11]
value: 
formula: none
background: #ffffff
fontColor: #000000
fontFamily: Arial
fontSize: 6
bold: false
italic: false
underline: false
strikethrough: false
horizontalAlignment: general
verticalAlignment: middle
wrap: WRAP
textRotation: 0
numberFormat: #,##0
merged: none
mergedAnchor: none
borders: unavailable
note: none

[AT11]
value: 
formula: none
background: #ffffff
fontColor: #000000
fontFamily: Arial
fontSize: 6
bold: false
italic: false
underline: false
strikethrough: false
horizontalAlignment: general
verticalAlignment: middle
wrap: WRAP
textRotation: 0
numberFormat: #,##0
merged: none
mergedAnchor: none
borders: unavailable
note: none

[AU11]
value: 
formula: none
background: #ffffff
fontColor: #000000
fontFamily: Arial
fontSize: 6
bold: false
italic: false
underline: false
strikethrough: false
horizontalAlignment: general
verticalAlignment: middle
wrap: WRAP
textRotation: 0
numberFormat: #,##0
merged: none
mergedAnchor: none
borders: unavailable
note: none

[AV11]
value: 
formula: none
background: #ffffff
fontColor: #000000
fontFamily: Arial
fontSize: 6
bold: false
italic: false
underline: false
strikethrough: false
horizontalAlignment: general
verticalAlignment: middle
wrap: WRAP
textRotation: 0
numberFormat: #,##0
merged: none
mergedAnchor: none
borders: unavailable
note: none

[AW11]
value: 
formula: none
background: #ffffff
fontColor: #000000
fontFamily: Arial
fontSize: 6
bold: false
italic: false
underline: false
strikethrough: false
horizontalAlignment: general
verticalAlignment: middle
wrap: WRAP
textRotation: 0
numberFormat: #,##0
merged: none
mergedAnchor: none
borders: unavailable
note: none

[AX11]
value: 
formula: none
background: #ffffff
fontColor: #000000
fontFamily: Arial
fontSize: 6
bold: false
italic: false
underline: false
strikethrough: false
horizontalAlignment: general
verticalAlignment: middle
wrap: WRAP
textRotation: 0
numberFormat: #,##0
merged: none
mergedAnchor: none
borders: unavailable
note: none

[AY11]
value: 
formula: none
background: #ffffff
fontColor: #000000
fontFamily: Arial
fontSize: 6
bold: false
italic: false
underline: false
strikethrough: false
horizontalAlignment: general
verticalAlignment: middle
wrap: WRAP
textRotation: 0
numberFormat: #,##0
merged: none
mergedAnchor: none
borders: unavailable
note: none

[AZ11]
value: 0
formula: =SUM(AN11:AY11)
background: #ffff00
fontColor: #000000
fontFamily: Arial
fontSize: 6
bold: false
italic: false
underline: false
strikethrough: false
horizontalAlignment: general-right
verticalAlignment: middle
wrap: WRAP
textRotation: 0
numberFormat: #,##0
merged: none
mergedAnchor: none
borders: unavailable
note: none

# Task: add next year for planning

1. determine the last year planning is set for (ie. the latest year any date bar in planning section points to) - remember as LAST YEAR
2. determine customary date bar spacing for this sheet. Check what sits between LAST YEAR bar and the immediately previous date bar (in cols order). Copy this formating for new spacing
3. check type of LAST YEAR bar: 12 or 13 cols and copy its title and formatting.
4. insert new date bar: 
4. 1. add cells in the planning section (move to the right) after the LAST YEAR bar to make space for new spacing (ref. 2) and new date bar. Fill all newly created empty cells (ie. other than planning section) at the end of the sheet, in the header area with header background (#c9daf8). Extend double border at the bottom of header area.
4. 2. copy LAST YEAR date bar and relevant spacing and paste into newly created cells
4. 3. remove all values or formulas from value cells under month cells (row 11).
4. 4. correct year in the new bar to LAST YEAR + 1.
