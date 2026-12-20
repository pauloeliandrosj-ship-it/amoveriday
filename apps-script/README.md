# Registration Apps Script (not deployed yet)

This folder holds the Google Apps Script that will append form submissions to the sheet [Amoveri Day 2027 - Registrations](https://docs.google.com/spreadsheets/d/1ItSv7brXbPyS677irblmTDfym7gkfo9hFYjqR5MXgPQ/edit), tab `Registrations`.

Do not deploy this until Paulo approves publishing. After deployment, set `APPS_SCRIPT_URL` in `js/register.js` to the web app `/exec` URL (leave it empty until then).

Expected columns in row 1 (A–J): Timestamp, Full name, Email, Phone, Organisation, Job title, Country, Category, Description, Consent.

Public registration is only for Amoveri Day 2027 on 19 January. The form does not collect an event-day choice. Category may contain more than one selected value, separated by `; `.

The public form does not currently include a description field; the script writes an empty Description cell unless one is sent.

## Deploy as a web app (Google UI)

1. Open the spreadsheet above, signed in to the same Google account that owns it.
2. Go to **Extensions → Apps Script**.
3. If the project opens with a default `Code.gs`, replace its contents with the file in this folder. Otherwise create a script file named `Code.gs` and paste the same code. Save the project (for example, name it “Amoveri Day 2027 Registrations”).
4. Click **Deploy → New deployment**.
5. Click the gear next to “Select type” and choose **Web app**.
6. Fill in:
   - Description: `Amoveri Day 2027 registrations`
   - Execute as: **Me** (the account that owns the sheet)
   - Who has access: **Anyone**
7. Click **Deploy**. The first time, click **Authorize access**, choose the Google account, review the permissions (the script needs to edit the spreadsheet), and allow them.
8. Copy the **Web app URL**. It must end in `/exec`.
9. In the site, set `APPS_SCRIPT_URL` in `js/register.js` to that URL, commit, and deploy the site. Then submit one test registration and confirm a new row appears in the sheet.
10. If you later edit `Code.gs`, use **Deploy → Manage deployments → Edit (pencil) → Version: New version → Deploy**, so the same `/exec` URL keeps working.
