# CLAUDE.md — Everpeace Companionship / Adopt a Muslim Senior
## Permanent Project Memory — Read This Before Every Coding Session

---

## 0. 🔒 SECURITY RULES (24 Nov 2026) — READ FIRST, NEVER BREAK

Everpeace is legally responsible for volunteers' and seniors' personal information. This repo **and** the GitHub Pages site are **public**: anything committed here can be read by anyone, forever (git history).

- **Never** put in this repo: the Baserow token, any password/PIN, emails, phone numbers, addresses, dates of birth, notes about a person, or lists of real names (baselines, former volunteers). Use made-up names ("Jane Doe") in comments and examples.
- The pages **never** call Baserow directly. All data goes through the **secure server** `calendar-bridge.gs` (Google Apps Script, runs as coordinator@everpeacecompanionship.org) via `api(action, data)` in each page.
- Secrets live in Apps Script → Project Settings → **Script Properties**: `BASEROW_TOKEN`, `ADMIN_PASSWORD`, optional `COORDINATOR_PASSWORD`, `EXTRA_CALENDAR_IDS`, `SESSION_SECRET` (auto-created).
- Personal lists (visit baselines, former volunteers) live in the Apps Script file **`private-data.gs`** (NOT in this repo — `private-data.example.gs` is the empty template; `.gitignore` blocks the real one).
- The server enforces who sees what: a volunteer gets only their own record (no password hash), own visits, own calendar events (no descriptions), senior **names**, and their assigned senior's card; only an availability column of their own row can be written; logged visits are forced to their own name and can't be "Upcoming". The coordinator password unlocks full tables. Public = two numbers (`?all=1&since=`).
- Passwords: same SHA-256 scheme as before, but computed **on the server**; 5 wrong tries → 15-min lock (dashboard: 10). Sessions are signed tokens kept in page memory only (12 h volunteer, 8 h coordinator) and stop working when the password changes or the person is added to the former list.
- When adding a feature that needs new data: add a server action with the narrowest possible access, never a generic "read any table" for volunteers.

---

## 1. PROJECT PURPOSE

**Adopt a Muslim Senior** is a volunteer companionship program run by **Everpeace Companionship** (Ottawa, Ontario), affiliated with Islamic Care Center Ottawa and Muslim Family Services of Ottawa. The program matches Muslim volunteers with Muslim seniors for regular companionship visits.

The coordinator is **Nadouche** (Founder & Executive Director). She manages volunteers, assigns visits, and tracks everything through this system.

This system has two components:
- **Volunteer Portal** — used by volunteers to see their assigned visit, submit availability, log visits, and complete training
- **Admin Dashboard** — used only by Nadouche to see all volunteer availability, manage seniors, match volunteers with seniors, and track total visits

---

## 2. LIVE URLS & FILES

| File | URL | Who uses it |
|------|-----|-------------|
| `volunteer-app_14.html` | `everpeacecompanionship.github.io/VolunteerApp/volunteer-app_14.html` (linked from the website — keep this filename) | All volunteers |
| `admin-dashboard_7.html` (or latest) | `everpeacecompanionship.github.io/VolunteerApp/admin-dashboard_7.html` | Nadouche only |
| `calendar-bridge.gs` | Deployed at Google Apps Script (see Section 7) | Server-side bridge |
| `visit-counts.js` | loaded by both pages | Per-volunteer visit baselines + live-count formula |

**GitHub Repo:** `github.com/EverpeaceCompanionship/VolunteerApp` (public)

> ⚠️ File names change on every download due to browser incrementing (e.g. `_14_1`, `_14_2`). Always work from the uploaded file, never from memory of a previous version.

---

## 3. ARCHITECTURE

```
Volunteer's Browser
    │
    ├── volunteer-app_14.html (single HTML file, all CSS + JS inline)
    │       │
    │       ├── Baserow API (database) ──► Tables: Volunteers, Seniors, Visits
    │       │
    │       └── Google Apps Script URL ──► calendar-bridge.gs ──► Nadouche's Google Calendar
    │
Nadouche's Browser
    │
    └── admin-dashboard.html (single HTML file, all CSS + JS inline)
            │
            └── Baserow API (same tables)
```

Pages are **static HTML** on **GitHub Pages**; all data goes through the **secure server** (`calendar-bridge.gs`, Google Apps Script) — see Section 0. The diagram above shows the old direct-Baserow layout: today every Baserow arrow goes through the Apps Script server.

---

## 4. CONFIG VALUES (NEVER CHANGE THESE WITHOUT NADOUCHE'S APPROVAL)

```javascript
// Baserow
// Baserow token: ONLY in Apps Script Script Properties (BASEROW_TOKEN) — never here
API_URL          = same URL as CALENDAR_SCRIPT_URL below (the secure server)
VOLUNTEERS_TABLE = 988315   // "Volunteers" table
SENIORS_TABLE    = 917379   // "Seniors List for visits" table
VISITS_TABLE     = 917197   // "Calls and Visits Follow-up" table
BASE_URL         = 'https://api.baserow.io/api'

// Google Calendar Bridge
CALENDAR_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxc52C0-arbpnF4sx3Ejs0LRRK-H1xgNgVZ4fmmyZ6xH9it8B0vYBqxW-dN3npxscot/exec'

// EmailJS: REMOVED (Nov 2026) — verification codes are emailed by the secure server (MailApp, coordinator@)
```

---

## 5. BASEROW DATA STRUCTURE

### Volunteers Table (988315)
| Baserow Column | Purpose |
|---------------|---------|
| `Full Legal Name` | Volunteer's full name |
| `Email` | Login identifier + used by calendar bridge |
| `Phone` (various names) | Login identifier + used by calendar bridge |
| `Active` | Boolean — shows ✓ in status widget |
| `Password_Hash` | SHA-256 hex of their password (set by volunteer on first login) |
| `Availability Schedule` | Plain text of submitted availability slots |
| `Matched_Senior` or `Assigned Senior` | Fallback assignment if no calendar/Upcoming row |

### Seniors Table (917379) — "Seniors List for visits"
| Baserow Column | Purpose |
|---------------|---------|
| `Name` | Senior's full name (**exact column name confirmed by Nadouche**) |
| `Address` | Physical address (**exact**) |
| `Phone number` | Contact phone (**exact**) |
| `Email` | Contact email |
| `Visit availability` | When senior is available (**exact**) |
| `Language spoken` | Language preferences |
| `What time they want` | Preferred visit time |
| `Participation & Visit Preferences` | Special notes/accommodations |

### Visits Table (917197) — "Calls and Visits Follow-up"
| Baserow Column | Purpose |
|---------------|---------|
| `Volunteer` | Volunteer's name |
| `Senior` | Senior's name |
| `Date` | Visit date |
| `Duration` | Visit duration |
| `Senior Mood` | How senior seemed |
| `Notes` | Visit notes OR JSON (see below) |
| `Follow-up needed` | Follow-up flag |
| `Status` | `'Completed'` = logged visit, `'Upcoming'` = admin-assigned match |

> ⚠️ **CRITICAL — Notes field dual use:**
> - For **volunteer-logged visits** (Status: Completed): Notes = plain text
> - For **admin-assigned matches** (Status: Upcoming): Notes = JSON string:
>   ```json
>   {"seniorName":"...", "address":"...", "date":"2026-08-08", "time":"14:00 – 15:30", "duration":"1.5h", "coordinatorNotes":"..."}
>   ```
>   The volunteer app parses this JSON to display the visit details. This is the ONLY reliable way to pass all visit info.

---

## 6. VOLUNTEER APP — FULL FEATURE LIST

### Authentication (2-Step Login)
1. **Step 1:** Enter email OR phone → `findVolunteer()` searches Volunteers table
2. **Step 2a:** Volunteer has a password → `verifyPassword()` checks SHA-256 hash
3. **Step 2b:** First login → server emails a 6-digit code to the email **on the Baserow record** (`requestCode`) → `verifyOTPCode()` (`checkCode`) → `createPassword()` (server re-checks the code). Phone-only volunteers with no email on file are told to contact the coordinator.
4. **Step 2c:** Forgot password → same code flow (`requestCode` purpose `reset`) → `resetPassword` → new session; old sessions signed out, wrong-password lock lifted
   - Codes: 10 min, single use, 5 wrong tries cancel it, max 3 emails per volunteer per 15 min, stored only as an HMAC in Apps Script cache. Sent from coordinator@ (MailApp, bilingual EN/FR, branded).
5. **Change Password:** Accessible from footer on main screen
6. Password strength meter on creation screen
7. Eye toggle on all password fields

> To reset a volunteer manually (e.g. no email on file): clear their `Password_Hash` cell in Baserow — next sign-in starts the first-login flow.

### Stats Bar
- **Total Visits — LIVE COUNTER (`visit-counts.js`, shared with the dashboard):**
  - Volunteer listed in `VISIT_BASELINES` (now `EC_VISIT_BASELINES` in Apps Script `private-data.gs`; the server sends a volunteer only their own entry, the dashboard the whole list) → **baseline + max(calendar confirmed visits after `BASELINE_DATE`, portal-logged visits dated after `BASELINE_DATE`)**. Max (not sum) so a visit in both sources counts once.
  - Not listed → previous behaviour: highest of calendar total / Baserow logged / record field
  - Calendar "since" count needs the updated `calendar-bridge.gs` (`?since=YYYY-MM-DD` → `completedSince`). Old bridge → portal logs only for the "since" part.
  - To change a baseline: edit `EC_VISIT_BASELINES` in Apps Script `private-data.gs`, then Deploy → Manage deployments → Edit → New version (no GitHub change needed). `BASELINE_DATE` / `ORG_VISITS_BASELINE` stay in `visit-counts.js` (bump `?v=` in both HTML files).
- **Status:** ✓ or – from `Active` field in Baserow

### Tab: My Visit
- Reads from Google Calendar first (if `CALENDAR_SCRIPT_URL` is set)
- Shows: Senior Name (big), 🏠 Address + Google Maps link, 📅 Date (formatted), 🕐 Time, ⏱️ Duration, 📝 Coordinator Notes
- "No special instructions" shown if coordinator notes empty
- Falls back to Baserow Visits table for 'Upcoming' rows if calendar fails
- Falls back to `Matched_Senior` field on volunteer record as last resort
- `looksLikeAddress()` detects when old records stored address in name field

### Tab: Availability
- 2-week calendar grid (14 days from today)
- Each day: AM / Afternoon / Evening time pills
- Frequency selector: 1 / 2-3 / Flexible visits
- Saves to `Availability Schedule` field in Volunteers table via PATCH
- Uses `findBestField()` to find the right column name

### Tab: Log Visit
- **ONE form (Nov 2026):** visit details + the 4 regular-feedback questions (+ optional moment). On submit: Baserow Visits row (Notes gets a `[Feedback] …` summary line) AND a background POST to the "Post visit - Regular volunteer feedback" Google Form (`REGULAR_FORM_POST`, `REGULAR_FORM_ENTRIES`; email from the volunteer record). If the form questions change in Google Forms, update the entry ids.
- "This was my first visit" → feedback questions hidden; after saving, the first-visit survey link card appears (unchanged Google Form).
- Senior Visited = dropdown of clean names from the Seniors table (+ "Other — type the name"); pre-selected from the calendar title (e.g. "Grandpa Adam …" → Adam Doe) via `matchSeniorName()`.
- 2-step indicator: **1. Visit & feedback → 2. Done / First-visit survey**
- "This was my first visit" checkbox — pre-ticked automatically when no previous visit is known (calendar + Baserow), volunteer can override
- After saving, the matching Google Form is highlighted ("Your next step"):
  - First visit → `FORM_FIRST_VISIT` https://forms.gle/45G7G84wNERoETx9A (first-visit long form, 20 Dec 2026; replaced the old xUmDwYpviEaCuQvp8 survey). After a first visit is saved, a POP-UP (`#fv-modal`, `openFirstVisitModal()`) opens with a real link to this form (a link, not window.open, so phones/pop-up blockers can't stop it); the feedback card below stays as a fallback.
  - Every other visit → `FORM_REGULAR_VISIT` https://forms.gle/PXTvC8NX9MUT8WbVA (regular feedback)
  - Pending/opened state kept in localStorage `ep_feedback_{email|phone}`
- Visit type saved to a `Visit Type` column if one exists; otherwise Notes is prefixed with `[First visit]` (the dashboard reads either)
- Fields: Date (cannot be in the future), Senior Name (editable), Duration, Senior Mood, Notes, Follow-up needed
- Senior name auto-fills from My Visit if available
- Uses `buildVisitPayload()` with `getTableFields()` + `findBestField()` for smart field detection
- Saves to Visits table with Status: 'Completed'
- ⚠️ Does NOT increment a counter — visit count comes from calendar
- **Recent Visits (26 Nov 2026):** `loadVisitHistory()` fetches rows → `renderVisitHistory()` (re-runs on EN/FR switch). Senior shown with the FULL name from the Seniors list (`fullSeniorName`, e.g. "Adam" → full name). Old rows that have the mood in the Senior column ("Very happy" — pre-fix bug #8) never show the mood as a name: name recovered from the calendar visit on the same date, else from exactly one senior name found in the notes (`seniorFromNotes`), else "Senior visit / Visite à un(e) aîné(e)"; the mood becomes a badge. Dates "Nov 25, 2026", "[First visit]" → badge, "[Feedback] …" line hidden, long notes clamp to 3 lines with Read more / Show less.

### Tab: Training
- **Layout (17 Nov 2026, "steps that open and close"):** pinned navy card "How to apply… City of Ottawa LTC Homes" at the very top; then 3 collapsible sections, only one open at a time (`tsecToggle/tsecApply/tsecSummaries`): **Step 1 · Before your first visit** (open until all mandatory done) → **Step 2 · Keep learning** (auto-opens the moment Step 1 is completed) → **City of Ottawa LTC** (closed by default, "Only if you are applying…"). Each header shows an "x of y done" chip. The old global progress bar + filter pills are kept in the HTML but hidden (`.training-legacy-controls`, filter forced to 'all').
- **Mandatory policies (Nov 2026):** tr19 Agreement, tr20 Waiver, tr21 Code of Conduct + **tr22 Prevention of Abuse and Neglect, tr23 Pledge of Confidentiality and Privacy, tr24 Declaration of Offences and Misconduct** — Everpeace-branded PDFs (`volunteer-prevention-of-abuse.pdf`, `volunteer-confidentiality-pledge.pdf`, `volunteer-offence-declaration.pdf`), same design as the Code of Conduct, adapted from the City LTC forms; volunteers sign and return them to Everpeace. All six are in `POLICY_IDS`.
- **Two sections:** Section 1 "Mandatory Training" (items with `level: 'mandatory'` in `TRAINING_COURSES`) and Section 2 "Recommended Resources" (everything else). Each section has its own progress bar; Mandatory shows "x required items left" / "All mandatory training completed".
- Mandatory today: tr19 Agreement, tr20 Waiver, tr21 Code of Conduct, tr22 Abuse & Neglect, tr23 Confidentiality, tr24 Offence Declaration, tr1 Mental Health webinar, tr2 Do's & Don'ts webinar, tr6 slides, tr25 Legal Aspects of Volunteering coaching session (Fathom recording, Faiza Ahmed-Hassan, 26 Nov 2026) + tr26 its Google Slides, + coming soon tr7 (tr5 "How to Log a Visit" removed 6 Nov 2026; tr9 Age-Friendly Communication moved to Recommended 26 Nov 2026)
- Inside each section, items are grouped: Policies / Webinars / Videos / Documents / How-to Guides; filter pills apply to both sections
- **Section 3 "City of Ottawa Long-term Care Homes Documentations" (17 Nov 2026):** City LTC volunteer onboarding package — 5-step "how to complete your file" box (from the City checklist: AODA training, orientation, handbook, sign/witness/upload forms to MyImpactPage.com, email checklist to ann.hall@ottawa.ca) + 15 PDFs in `./ltc-docs/` (11–14 added 17 Nov: application requirements 2024, navigating Better Impact, Better Impact training modules, how to fill the online application form; group "Using Better Impact") (10-how-to-apply.pdf also shown as a PINNED navy card at the very top of the Training tab, `renderLtcPinned()`, with direct Better Impact links for Garry J. Armstrong, Champlain, Carleton Lodge, Peter D. Clark, and a "See all N City of Ottawa documents" button → `ltcShowAllDocs()` opens and scrolls to the City section) grouped Start here / Forms / Reference. Static list in `LTC_DOCS` + `renderLtcDocs()` (called from `renderTraining()`); titles in `T.en.ltcDocs` / `T.fr.ltcDocs`. Not counted in training progress. PDFs are the City's English originals. **2 Dec 2026:** `10-how-to-apply.pdf` replaced with the City's new version (adds Carleton Lodge + Peter D. Clark; both added to the pinned card's direct links; URL has `?v=20261202` cache-bust — bump it when replacing again). Added `15-spiritual-care-guidelines.pdf` (EN) + `15-spiritual-care-guidelines-fr.pdf` (FR) as one entry (key `spiritual`, group Start here); an `urlFr` field on an `LTC_DOCS` entry = file opened when the portal is in French.
- **2 Dec 2026 — 9 mandatory items only:** the 6 policies + 3 webinars. Policies have TWO buttons, **Done reading** (`trainingCompleted`) and **Signed** (`trainingSigned`, localStorage `ep_training_signed_{email}`); a policy counts only when read AND signed (`isCourseComplete`); banner `policyRule` under the Policies label ("must be read and signed before you can be matched"). Webinar + its slides = ONE card: `pair` on the webinar (tr2→tr6, tr25→tr26), `pairedInto` on the slides (hidden from lists/stats via `visibleCourses()`); either id in `trainingCompleted` completes it (`isReadDone`), undo clears both. tr7 (coming soon) is now Recommended. Signed state is self-declared on the volunteer's device — the dashboard does not see it yet.
- **2 Dec 2026 — coordinator is the ONLY City contact:** volunteers never email the City (Ann Hall) directly. Police-check (VSC) authorization letters, orientation registration and the final checklist all go to **coordinator@everpeacecompanionship.org**, who liaises with the City. `ltcSteps` (EN/FR, 8 steps) starts with "FIRST: read and sign the 6 Everpeace Companionship policies"; `ltcContactNote` banner under the steps; pinned card contact line = coordinator@, plus `ltcLead` line (Nadia Kebaier, nadia.kebaier@everpeacecompanionship.org = designated volunteer lead for EC volunteers at the 4 City homes), also shown in the City section. Rule: no City application and no visit before the 6 EC policies are read and signed (`policyRule`). Volunteer guide (Claude Docs artifact "Everpeace Companionship Volunteer Guide") says the same.
- **19 Dec 2026 — new RECOMMENDED webinar:** tr27 "Islamic Etiquette, Faith-Sensitive Presence" (Dr. Iman Hassan, Fathom recording) paired with tr28 (its Google Slides) = one card in Step 2.
- **19 Dec 2026 — 8 mandatory items now** (replaces the "9 mandatory" lines above): the 6 policies + 2 webinars (tr1 Mental Health, tr25 Legal Aspects + slides tr26). tr2 "Do's and Don'ts with Elders" + slides tr6 moved to RECOMMENDED at Nadouche's request.
- Red dot on the Training tab = a policy not yet opened OR mandatory items not marked done
- Progress tracked in **localStorage** scoped to volunteer's email: `ep_training_done_{email}`
- Filter by: All / Videos / Documents
- Progress bar + percentage
- "Mark as done / Undo" per module
- Content is hardcoded in `TRAINING_COURSES` array — edit there to add/change resources
- Currently available: tr1 (Mental Health webinar), tr2 (Do's and Don'ts webinar), tr6 (Slide deck)

### Ten messages of gratitude (27 Nov – 6 Dec 2026)
- `gratitude.js` (+ `images/logo-gold-champagne.png`) renders an ANIMATED BANNER (30 Nov): intro slide explaining the celebration (EN/FR, follows the portal toggle via `EPGratitude.render()` in `toggleLang`, website uses `<html lang>`), then message slides newest first; auto-advance 10 s, pause on hover/focus, prev/next/dots/pause buttons, swipe, reduced-motion = no autoplay; long messages clipped with "Read the full message". Portal: `<div id="ep-gratitude" data-mode="portal">` under the greeting on the main screen → cover + TODAY's message (message N on day N = Nov 26 + N; if missing, the latest earlier one). Website (everpeacecompanionship.github.io, index.html + fr.html, section `data-epg-wrap` before #about, loads this file by absolute URL) → cover + messages with `website: true` (Nadia's day 1; the general EC team message is added on Dec 5).
- Nadia sends each day's message: add `{ day, text, author, role }` (short quote card) or `{ day, opening, greeting, paragraphs[], closing, author, role }` (letter card) to `MESSAGES` (paragraph items can be `{ text, style: "arabic"|"italic", goldTail }`; optional `from: "HH:MM"` = release time that day, Ottawa time, e.g. Maghrib — the previous message stays until then), bump `gratitude.js?v=` in the portal and website. Everything hides itself after Dec 6 (Ottawa time).

### Ramadan 1448 countdown (7 Dec 2026 → Eid)
- `ramadan-countdown.js`: `<div id="ep-ramadan" data-mode="portal">` under the gratitude banner (portal, wide like the banner, follows the EN/FR toggle via `EPRamadan.render()` in `toggleLang`) and on the website (section `data-epr-wrap` before #about, by absolute URL, language from `<html lang>`). Hidden before 7 Dec 2026; live days/hours/minutes/seconds to Mon 8 Feb 2027 00:00 Ottawa (Umm al-Qura expected start); 8 Feb – 9 Mar 2027 shows "Ramadan Mubarak"; hides itself from 10 Mar 2027. Change the dates at the top of the file if the moon sighting moves the start.

### Bilingual (EN / FR)
- Toggle button in header switches all UI text
- All strings in `T.en` and `T.fr` translation objects
- Calendar availability days/months also translated

### Design Rules — "Midnight & Champagne" (thank-you card style, 6 Nov 2026)
Website, portal and dashboard all follow the Everpeace thank-you card (International Day of Older Persons). Nadouche chose this to look distinctive, not like template/AI-built sites.
- **Navy is #051635 — never change it.** Card golds are fixed too: champagne `#CDAE74` (on navy), antique gold `#86662E` (text on paper).
- CSS variable names are kept from earlier versions, with new values: `--green-dark: #051635` (navy), `--green: #0C2147`, `--green-deep: #030E24`, `--gold: #CDAE74`, `--gold-dark: #86662E`, `--cream: #FBF7EE` (paper), `--sand: #F4ECDD`, `--border: #E6DAC2`, `--charcoal: #1A2238` (ink), `--text-secondary: #474D5E`, `--mist: #C9CCD6`
- **Fonts:** EB Garamond (text, buttons), Cormorant Garamond italic (headings, numbers), Great Vibes (footer signature line only), Amiri (Bismillah)
- **Logos:** the card's monochrome gold emblems, base64 in CSS: antique gold on paper (`.brand-logo`), champagne on navy (`.hero-logo`)
- **Motifs:** thin double gold frame with four-point stars at the corners (hero, navy tiles, cards via outline), small gold diamond dividers, widely tracked small capitals. NO starry sky, NO crescent moon, NO pill buttons (buttons are squared, radius 4px, uppercase tracked)
- **Bismillah** in Arabic always at top of content area
- Portal container 560px (mobile-first); dashboard 1040px
- All styles live in the "BRAND REFRESH" + "CARD STYLE" blocks at the end of each `<style>` — restyle there, never in JS

---

## 7. GOOGLE CALENDAR BRIDGE (calendar-bridge.gs)

**Deployed Web App URL:**
`https://script.google.com/macros/s/AKfycbxc52C0-arbpnF4sx3Ejs0LRRK-H1xgNgVZ4fmmyZ6xH9it8B0vYBqxW-dN3npxscot/exec`

**How it works:**
- **24 Nov 2026: now also the secure Baserow proxy (Section 0).** The old public `GET ?email=...&phone=...` was closed (anyone could read a volunteer's visits); volunteers now call `POST {action:'myCalendar'}` with their session, the dashboard `adminCalendar`. Public GET keeps only `?all=1&since=` → `{orgCompletedSince, portalSince}`.
- Searches the **coordinator@ account's calendars** (see Owner line)
- **Owner (24 Nov 2026):** the bridge now runs in the role account **coordinator@everpeacecompanionship.org** (Execute as: Me, Access: Anyone), so a future coordinator never needs Nadouche's personal or pro Gmail. It reads that account's default calendar + **"Coordination - Visits Calendar"** (its ID is in the Script Property `EXTRA_CALENDAR_IDS`). Visits from 6 Nov 2026 onward were copied into that calendar; earlier visits are covered by the baselines in `visit-counts.js`. The old deployment in the first EC Gmail (`AKfycbwyR_…`, project "ADOPT A MUSLIM SENIOR") was **archived 24 Nov 2026**. The old Baserow token "Volunteer App" was **deleted 24 Nov 2026**; the only token is the limited one in Script Properties.
- Search window: **3 years back → 60 days ahead** (updated from 90 days to catch all historical visits)
- Matches events where volunteer's email OR phone digits appear **anywhere in the event description**
- Returns: `{ success, upcoming[], completedTotal, completedThisMonth, recentCompleted[] }`

**Senior visits only:** an event counts/shows only if its title contains "visit"/"visite" and none of the non-visit keywords (webinar, lecture, international day, event, meeting, training…), and it is not all-day. Same rule in `calendar-bridge.gs` (`isSeniorVisitTitle`) and `visit-counts.js` (`isSeniorVisitEvent`, used by the portal). Portal only trusts the bridge's `completedTotal` when the bridge returns `visitsOnly: true` (updated bridge).

**Cancellation logic:**
- Event deleted from calendar → not returned → not counted ✓
- Event title contains 'cancel', 'cancelled', 'annulé', 'annulée', 'annule' → excluded ✓

**Completion threshold:** 36 hours after event start = confirmed completed (the "day after" rule)

**How Nadouche formats calendar events:**
- Volunteer's email AND phone number are written in the event description
- The bridge searches for these to match events to volunteers
- Format is free-text — no strict template required

---

## 8. ADMIN DASHBOARD — FULL FEATURE LIST

### Authentication
- Password checked by the secure server (Script Properties `ADMIN_PASSWORD`, optional `COORDINATOR_PASSWORD` for the coordinator@ hire). Change it in Script Properties — no file upload needed; changing it signs that account out everywhere.
- The old `ADMIN_PIN` constant was removed (it was readable by anyone).

### Stats Strip (4 tiles)
1. **Volunteers** — count from Volunteers table
2. **Seniors** — count from Seniors table
3. **Submitted Availability** — count of volunteers with non-empty Availability Schedule
4. **Total Visits ✓** — EXACT organisation total of DISTINCT visits (a visit by 2 volunteers to the same senior counts once) = `ORG_VISITS_BASELINE` (133 as of 2026-11-05, in visit-counts.js) + max(calendar distinct visits since via bridge `?all=1&since=` → `orgCompletedSince`, portal-logged visits since deduped by senior+date). Must match the website's "Live counter". Old formula (non-Upcoming rows + `HISTORICAL_VISITS = 25`) kept only as fallback if visit-counts.js fails to load.
   - The per-volunteer table total (e.g. 162) is "volunteer-visits" and is bigger on purpose.
   - **Website sync:** the dashboard total is THE reference. `.github/workflows/visit-total.yml` runs `scripts/compute-visit-total.mjs` hourly (same formula, constants loaded from visit-counts.js) and commits `visit-total.json` (`everpeacecompanionship.github.io/VolunteerApp/visit-total.json`). A daily Claude scheduled task copies that number into the website artifact's "Live counter" (`visits: "…"` in project/Main.dc.html, EN + FR).

### Tab: Availability
- **Volunteer List** with filter (All / Has Availability / No Availability Yet) and search
- Availability chips color-coded: AM = yellow, PM = blue, Evening = purple
- **Availability Calendar** (interactive, sits ABOVE the list)
  - Month view: full grid, green chips = volunteers, gold chips = seniors
  - Week view: 7 columns × 3 time slots grid
  - Day view: detailed list of everyone available with their time slots
  - Click any day → zooms to Day view
  - ← → navigation by month/week/day
  - Seniors parsed with day-name fallback (e.g. "Mondays" → shows on every Monday for 60 days)

### Tab: Seniors
- Shows all seniors with: Name, 📍 Address, 📞 Phone (clickable tel: link), 📧 Email, 🗣️ Language, 📅 Availability, ⏰ Preferred time, 💡 Notes
- Search by name or address

### Tab: Visit Log & Feedback
- **Live Visit Counter — per Volunteer** table: Baseline / Calendar since / Portal since / Live total (same formula as the portal). Calls the calendar bridge per volunteer (4 at a time) when the tab opens; "Copy list for baselines" copies every volunteer in `visit-counts.js` format
- Connected Tools: Volunteer Portal, First-Visit survey, Regular feedback form, Website
- List of every Completed visit logged from the portal, newest first: volunteer, senior, date, duration, mood, follow-up flag (red), first/regular badge linking to the right form
- Filters: All / Follow-up needed / First visits + search

### Tab: Match Builder
- Select volunteer + senior from dropdowns
- Set date, start time, duration, language (English/French/Arabic/Bilingual + 28 other languages incl. Pashto, Urdu, Dari, Hindi, Farsi, Punjabi, Turkish, Somali, Hausa, Chinese, Bengali; "Other")
- Add coordinator notes (optional)
- "Generate Calendar Event →" → produces copy-ready Google Calendar event description
- **"📨 Send to Volunteer Portal"** → saves to Visits table as 'Upcoming' with JSON in Notes field
- Confirmation: "✓ Saved! The volunteer will see this in their My Visit tab"
- Session list of proposed matches (cleared on close; each line says Sent / Not sent to portal)
- **Matches Sent to the Volunteer Portal:** all `Upcoming` rows of the Visits table (next ones first, past ones folded)
- **Erase a mistaken entry — ADMIN ONLY (18 Dec 2026):** "Erase" button on session matches, portal matches and the Visit Log, with a confirmation box. Shown only when `adminLogin` returns `role: 'admin'` (ADMIN_PASSWORD); the server action `adminDeleteVisit` → `requireOwner_` refuses the coordinator account and volunteers. It re-checks volunteer + date before deleting. Needs the **delete** permission on the Visits table only for the Baserow token. Never widen this to the coordinator or to other tables. Does NOT touch Google Calendar: a visit that is also there must be deleted there too. Never replace erasing by a "Cancelled" status: every non-`Upcoming` row counts as a visit.

---

## 9. KEY HELPER FUNCTIONS (MUST PRESERVE)

### In Volunteer App
| Function | Purpose |
|----------|---------|
| `extractVal(val)` | Converts any Baserow field type (string/object/array) to plain string |
| `getVolunteerField(vol, candidates[])` | Finds field value using exact then fuzzy name matching |
| `getVolunteerEmail()` | Gets volunteer's email from Baserow row |
| `getVolunteerPhone()` | Gets volunteer's phone digits from Baserow row |
| `getVolunteerName()` | Gets volunteer's full name |
| `findBestField(fields, candidates[])` | Matches our expected field name against actual Baserow columns |
| `getTableFields(tableId)` | Fetches actual column names from Baserow table |
| `buildVisitPayload(fields, data)` | Builds Visits table row with smart field mapping |
| `looksLikeAddress(str)` | Detects if a string is an address not a name |
| `cleanPhone(p)` | Strips non-digits from phone |
| `extractVal()` | Must handle: string, number, boolean, array, {value:...} object |

### In Admin Dashboard
| Function | Purpose |
|----------|---------|
| `getVolField(row, candidates[])` | Same as getVolunteerField — handles all Baserow types |
| `extractVal(val)` | Same Baserow type handler |
| `getSeniorName/Address/Phone/Email/Avail/Lang/Time/Prefs(r)` | Senior field getters with correct exact column names |
| `findBestFieldAdmin(fields, candidates[])` | Field name fuzzy matcher for admin |
| `getTableFieldsAdmin(tableId)` | Gets Baserow column names |
| `buildCalAvailMap()` | Builds availability map for calendar rendering |
| `renderCalMonth/Week/Day()` | Calendar view renderers |

---

## 10. CRITICAL BUGS ALREADY FIXED — DO NOT REVERT

1. **Race condition in visit counter:** `loadVisitCount()` returns immediately if `CALENDAR_SCRIPT_URL` is set. Previously it ran simultaneously with `loadCalendarVisit()` and overwrote the correct calendar count with a wrong Baserow count.

2. **[object Object] display:** `extractVal()` properly handles Baserow linked records, select fields, and arrays that return objects instead of plain strings.

3. **Address shown as senior name:** `looksLikeAddress()` detects when old records stored the address in the 'Senior' field and re-routes it to the address section of the display.

4. **JSON in Notes field:** Admin saves match info as JSON to Notes field. Volunteer app tries `JSON.parse(rawNotes)` first; falls back to individual field lookup. This is the only reliable way to pass senior name, address, date, time, duration all together.

5. **Calendar bridge search window:** Changed from 90 days to 3 years back to capture all historical visits since project started.

6. **Senior field names:** After Nadouche confirmed exact column names, all admin dashboard getters use exact matches first: `'Name'`, `'Address'`, `'Phone number'`, `'Visit availability'`.

7. **(Nov 2026) Dates shifted to tomorrow after 7 pm:** every `toISOString().split('T')[0]` replaced by local-date helpers (`localDateKey()` in portal, `localISO()` in dashboard).

8. **(Nov 2026) Fuzzy field mapping overwrote columns:** word-level matching sent "Senior Mood" and "The senior housing facility" into the `Senior` column. Now exact → whole-phrase only, never two values in one column, unmatched values skipped (`mapToFields`, `findBestFieldAdmin(fields, c, used)`).

11. **(Nov 2026) Baserow pagination:** Baserow's `next` link comes back as `http://…`, which browsers block on the https site ("Failed to fetch") — every loop now rewrites it to `https:`. This is why "Total Visits ✓" showed "–" once the Visits table passed 200 rows.

12. **(2 Dec 2026) Accounts linked to the wrong volunteer (emergency contacts):** two active volunteers listed as each other's emergency contact → the login lookup matched the email/phone typed in ANY column containing "mail"/"phone" (incl. "Emergency Contact Phone/Email") and returned the first such row = the partner's account. Fix: `OTHER_PERSON_COL` regex (emergency/urgence/guardian/parent/reference/witness/spouse/kin…) — these columns are NEVER used to identify a person, in `calendar-bridge.gs` (`findVolunteerByLogin_` now scores own columns only: main Email/Phone column > other own column > active row; `fieldVal_`, `pickField_`), the portal (`getVolunteerField`) and the dashboard (`getVolField`). `requireVolunteer_` rejects a session whose sign-in email/phone is not the row's own (signs out anyone already linked wrongly). Calendar matching uses whole emails / whole phone numbers (`textEmails_`, `textPhones_`), not substrings. **Never reintroduce "any column containing phone/mail" matching.**

9. **(Nov 2026) Send to Volunteer Portal saved plain notes:** dashboard now writes the JSON Notes format again. Button re-enables for each new match.

10. **(Nov 2026) Portal:** visit counter = max of calendar/Baserow/record counts (deterministic); Recent Visits loads after the calendar; other volunteers with the same first name no longer appear (privacy); Baserow select/object values handled everywhere; French availability saved in the English format the dashboard parses (Feb was garbage); all Baserow text HTML-escaped; Enter key on all login steps; password-strength listener attached once; logout clears the previous volunteer's data; error handler no longer references a missing button.

---

## 11. BUSINESS RULES (MUST PRESERVE IN ALL FUTURE CODE)

- **Official visits are in Google Calendar only** — Baserow visits table is secondary record-keeping
- **Cancelled = deleted from calendar OR 'CANCELLED' in event title** — never count these
- **Visit confirmed after 36 hours** (day-after rule) — events < 36h ago = upcoming, not completed
- **Coordinator submits availability deadline: Wednesday** — volunteers must submit by then
- **Assignments given by Friday** — volunteers expect this
- **Historical visits offset: 25** — added to admin total because visits pre-date the app
- **Volunteer privacy:** Each volunteer sees ONLY their own visits — calendar bridge filters by their email/phone
- **Password stored as SHA-256 hex in Baserow** — never store plain text passwords
- **Training progress stored in localStorage** — scoped to volunteer email so shared devices work

---

## 12. KNOWN LIMITATIONS & PENDING ITEMS

| Item | Status |
|------|--------|
| Forgot password / first sign-in verification | ✅ Nov 2026 — emailed code from the secure server |
| Calendar bridge: only 1 calendar | ⚠️ Reads Nadouche's default calendar only |
| Admin PIN in JS | ✅ Fixed 24 Nov 2026 — password checked by the secure server |
| Training courses tr3-tr5, tr7-tr8 | ⏳ Marked "Coming Soon" — URLs to be added when ready |
| Volunteer portal file naming | ⚠️ Gets _1, _2 etc. appended on each download — update live URL accordingly |

---

## 13. THINGS THAT MUST NEVER BE REMOVED OR SIMPLIFIED

- The **2-step login flow** (find volunteer → password step) — do not collapse into 1 step
- The **Training tab** with all 8 modules and localStorage progress tracking
- The **bilingual EN/FR** translation system — all new strings must be added to both `T.en` and `T.fr`
- The **Bismillah Arabic text** at top of volunteer portal
- The **Everpeace Companionship logo** (website logo) embedded as base64 in both page headers
- The **Bismillah + larger moon** in the admin dashboard (added intentionally)
- The **Google Maps link** on the address in My Visit display
- The **"Send to Volunteer Portal" button** in Match Builder
- The **HISTORICAL_VISITS = 25** offset in admin total visits counter
- The **JSON Notes field format** for Upcoming visits — changing this breaks My Visit display
- The **two post-visit Google Forms** in Log Visit and the **Mandatory / Recommended** split in Training
- The **Visit Log & Feedback** panel in the dashboard
- The **live visit counter** (`visit-counts.js`) — portal and dashboard must use the same formula
- The **former-volunteer block**: `EC_FORMER_VOLUNTEERS` in `private-data.gs` (Apps Script, private; was `FORMER_VOLUNTEERS` in visit-counts.js) (4 former volunteers + 19 inactive ones blocked "for now" on 5 Nov 2026 — delete a line to unblock) — cannot log in to the portal; their past visits still count. Nadouche keeps them in Baserow (do not delete rows).
- **Baserow name format:** the name column is "Full Legal Name and DOB" with a visit-count prefix and notes, e.g. `6V-Doe Jane OUT note (1970/01/01)`. Codes seen: `C-`, `V-`, `6V-`, `0V-`, `0-V`, plus notes like `The form was not completed-`, `(DOB)`, `OUT …`, `: note`, `and Malik …`. Use `cleanVolunteerName()` (visit-counts.js) for display AND for the name written to the Visits table / Google Form (portal greeting shows the full clean name); name matching ignores the prefix, brackets and word order.

---

## 14. WORKFLOW: HOW A VISIT IS CREATED AND SEEN

```
1. Volunteers submit availability → Baserow Volunteers table (Availability Schedule field)
2. Nadouche sees availability in Admin Dashboard calendar
3. Nadouche creates match in Match Builder → clicks "Send to Volunteer Portal"
   → Saves to Visits table: Status=Upcoming, Notes=JSON with all details
4. Nadouche ALSO creates a Google Calendar event with volunteer email+phone in description
5. Volunteer logs in → My Visit tab:
   a. Tries Google Calendar first → shows upcoming confirmed events
   b. Falls back to Visits table Upcoming row → shows match from admin dashboard
6. After visit: volunteer clicks Log Visit tab → fills in form → saves to Visits table
7. Visit counter: calendar bridge counts past events for that volunteer (completedTotal)
8. Admin sees total in dashboard (Visits table non-Upcoming rows + 25 historical offset)
```

---

## 15. WHEN ADDING NEW FEATURES — CHECKLIST

- [ ] Read the current uploaded file first — never assume it matches a previous version
- [ ] Add new translation strings to BOTH `T.en` and `T.fr`
- [ ] New Baserow fields: use `findBestField()` for flexible matching
- [ ] Never hardcode Baserow field names — always use the smart field detection helpers
- [ ] Test that the Training tab still renders after changes
- [ ] Test that the login flow (all 3 steps) still works
- [ ] Verify the visit counter race condition fix is still intact (loadVisitCount returns early)
- [ ] Do not change the Notes field JSON format for Upcoming visits
- [ ] Preserve the `extractVal()` function — it handles all Baserow field types
