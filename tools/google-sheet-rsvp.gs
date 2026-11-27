/**
 * RSVP -> Google Sheet   (free, 3 minutes to set up)
 *
 *  1. Go to sheets.google.com and create a new, empty spreadsheet (name it "Wedding RSVP").
 *  2. Menu: Extensions -> Apps Script. Delete the sample code and paste ALL of this file. Save (disk icon).
 *  3. Click Deploy -> New deployment -> gear icon -> "Web app".
 *       Execute as:      Me
 *       Who has access:  Anyone
 *     Click Deploy, allow the permissions (Advanced -> Go to project), then COPY the "Web app" URL.
 *  4. Open js/main.js and paste the URL here:   rsvpEndpoint: 'https://script.google.com/macros/s/.../exec',
 *  5. Test: open the URL in a browser tab — it should say "RSVP endpoint is running".
 *     Then submit once from your invitation: a new row appears in the sheet.
 *
 *  If you change this code later: Deploy -> Manage deployments -> edit -> Version: New version -> Deploy.
 */

function safe(v, max) {                         // trims text and blocks spreadsheet-formula tricks (=, +, -, @)
  v = String(v == null ? '' : v).slice(0, max || 400);
  return /^[=+\-@]/.test(v) ? "'" + v : v;
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var d = JSON.parse(e.postData.contents);
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(['Received', 'Name', 'Attending', 'Guests', 'Message']);
      sheet.getRange(1, 1, 1, 5).setFontWeight('bold');
      sheet.setFrozenRows(1);
    }
    sheet.appendRow([new Date(), safe(d.name, 80), safe(d.attending, 40), Number(d.guests) || 1, safe(d.message, 400)]);
    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return ContentService.createTextOutput('RSVP endpoint is running');
}
