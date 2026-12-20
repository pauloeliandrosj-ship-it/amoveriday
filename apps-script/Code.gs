/**
 * Amoveri Day 2027 registration endpoint.
 *
 * Bound (or opened by ID) to the Google Sheet
 * 1ItSv7brXbPyS677irblmTDfym7gkfo9hFYjqR5MXgPQ, tab "Registrations".
 *
 * The website posts JSON as text/plain (no CORS preflight). If the honeypot
 * field is filled, the script returns success and does not append a row.
 *
 * Deploy as a web app only when publishing (see README.md in this folder).
 * Do not paste the /exec URL into the site until that URL exists.
 */
const SHEET_ID = "1ItSv7brXbPyS677irblmTDfym7gkfo9hFYjqR5MXgPQ";
const SHEET_NAME = "Registrations";

function json_(body) {
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function clean_(value, max) {
  return String(value == null ? "" : value)
    .replace(/[\u0000-\u001F\u007F]/g, "")
    .trim()
    .slice(0, max);
}

function doPost(e) {
  try {
    const raw = e && e.postData && e.postData.contents ? e.postData.contents : "";
    const data = raw ? JSON.parse(raw) : {};

    if (clean_(data.hp_field || data.hp, 200)) {
      return json_({ ok: true });
    }

    const name = clean_(data.name, 120);
    const email = clean_(data.email, 254).toLowerCase();
    const phone = clean_(data.phone, 40);
    const organisation = clean_(data.organisation, 160);
    const title = clean_(data.title, 120);
    const country = clean_(data.country, 80);
    const category = clean_(data.category, 80);
    const eventDay = clean_(data.eventDay, 80);
    const description = clean_(data.description, 2000);
    const consent = data.consent === true || data.consent === "true" || data.consent === "Yes";
    const allowedDays = [
      "18 January 2027 — Amoveri Bharat 2027",
      "19 January 2027 — Amoveri Day 2027",
      "Both days (18 & 19 January 2027)",
    ];

    if (!name || !email || !phone || !organisation || !title || !country || !category || allowedDays.indexOf(eventDay) === -1 || !consent) {
      return json_({ ok: false, error: "validation" });
    }

    const sheet = SpreadsheetApp.openById(SHEET_ID).getSheetByName(SHEET_NAME);
    if (!sheet) {
      return json_({ ok: false, error: "server" });
    }

    sheet.appendRow([
      new Date(),
      name,
      email,
      phone,
      organisation,
      title,
      country,
      category,
      description,
      consent ? "Yes" : "No",
      eventDay,
    ]);

    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: "server" });
  }
}
