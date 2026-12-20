# Amoveri Day 2027 — website prototype (v4)

Static, English-language prototype of the Amoveri Day site, an event by Amoveri Farma. It is for review only and has **not** been published, even though the intended domain is [amoveriday.com](https://amoveriday.com/). The page still carries `noindex` until it goes live.

Open `index.html` with a local web server (needed for the registration script, which is an ES module):

```bash
python3 -m http.server 4173
```

Then visit `http://localhost:4173/`.

## Event (confirmed in the source documents)

- **Programme dates:** 18–19 January 2027, New Delhi, India.
- **18 January 2027 — Amoveri Bharat 2027:** official appointment and inaugural ceremony of the CEO of Amoveri Group Asia.
- **19 January 2027 — Amoveri Day 2027:** Brazil — market access, regulatory affairs and strategic opportunities.  
  Tagline: Connecting India & Brazil, Transforming Regulatory Pathways, Unlocking Healthcare Opportunities.
- **Registration:** free of charge, with limited places. Early registration is encouraged. Public registration is only for Amoveri Day 2027 on 19 January. The 18 January Amoveri Bharat 2027 programme remains on the site.
- Contact: Mr Lemos Carvalho, WhatsApp +55 16 99449 3113, lemos@amoveriday.com.
- Contact: Dr. Paulo Eliandro, WhatsApp +55 16 99449 3113, paulo.eliandro@amoverifarma.com.

## Still to be announced

These items are shown publicly as “to be announced”, not as filler chips:

- Venue name and street address in New Delhi
- Chief Guest
- Representative of a Brazilian Public Laboratory
- Representative of the Brazilian Ministry of Health
- Individual names of the key leadership members introduced at Amoveri Bharat 2027 on 18 January

Speakers and presenters are listed on the site by institutional role only. Individual speaker names are not published.

The registration Privacy Notice is on `privacy.html` (linked from the form consent text and the footer). `noindex` remains in place until launch.

Speaker photographs and partner/supporter logos are not used: speaker cards are text-only and role-based, and there is no partners section.

Publish preparation (not applied): `.do/app.yaml` is a draft App Platform spec for a static site in Frankfurt; `apps-script/` holds the Google Apps Script that will later write submissions to the registrations spreadsheet. `APPS_SCRIPT_URL` in `js/register.js` stays empty until that script is deployed.

## Brand

- Event name: **Amoveri Day**
- Organiser: **Amoveri Farma**
- Primary colour: `#585194`
- Logo files are in `assets/logos/`. Use `amoveri-day-logo-dark.svg` on dark backgrounds and `amoveri-day-logo-light.svg` on light backgrounds. Compact lockups are used in the header and footer.

## Registration form

The form validates on the page and, in this prototype, shows a local success message. It does not send data anywhere. Registration is only for Amoveri Day 2027 on 19 January. Participant category is a multi-select, and at least one category is required. To connect it later to a Google Sheet, set `APPS_SCRIPT_URL` in `js/register.js` to the Apps Script `/exec` URL.
