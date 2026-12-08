/**
 * Rubytes: save contact-form enquiries to this Google Sheet.
 *
 * Setup (about 5 minutes): see README → "Saving enquiries to Google Sheets".
 * 1. In your Google Sheet: Extensions → Apps Script. Delete what's there and paste this whole file.
 * 2. Change SECRET below to a long random phrase. Use the same value for GOOGLE_SHEET_SECRET in Vercel.
 * 3. Deploy → New deployment → type "Web app" → Execute as: Me → Who has access: Anyone → Deploy.
 * 4. Copy the Web app URL (ends in /exec) into GOOGLE_SHEET_WEBHOOK_URL in Vercel, then redeploy the site.
 */

const SECRET = "change-me-to-a-long-random-phrase";
const SHEET_NAME = "Enquiries";
const HEADERS = ["Received (IST)", "Name", "Email", "Phone", "Company", "Service", "Message", "Page"];

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    if (data.secret !== SECRET) return reply({ ok: false, error: "unauthorised" });

    const sheet = getSheet();
    sheet.appendRow([
      Utilities.formatDate(new Date(), "Asia/Kolkata", "yyyy-MM-dd HH:mm"),
      clean(data.name),
      clean(data.email),
      clean(data.phone),
      clean(data.company),
      clean(data.service),
      clean(data.message),
      clean(data.page),
    ]);
    return reply({ ok: true });
  } catch (err) {
    return reply({ ok: false, error: String(err) });
  }
}

function getSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
    sheet.setFrozenRows(1);
  }
  return sheet;
}

/** Text only: stops values like "=HYPERLINK(...)" from running as formulas. */
function clean(value) {
  const s = value == null ? "" : String(value).slice(0, 5000);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
