# V.O.I.C.E. — Community Translation Portal

**Volunteer · Ownership · Impact · Community · Engagement**

A production-ready prototype for whole-of-government community translation engagement. Government agencies post draft translations of public notices; verified Citizen Translators review, edit, rate, and comment; agencies act on aggregated insight; the community builds skill and recognition along the way.

---

## Quick start

This prototype runs entirely in the browser with **no build step** — React and Babel are loaded via CDN so the portal works by simply opening the HTML file.

```bash
# Option 1: Open directly
open index.html        # macOS
xdg-open index.html    # Linux
start index.html       # Windows

# Option 2: Serve locally (recommended — avoids any file:// quirks)
python3 -m http.server 8000
# then visit http://localhost:8000
```

That's it. No `npm install`, no bundler, no API server. The full demo, including all seeded data, runs client-side.

---

## Architecture summary

```
voice-portal/
├── index.html      # Entry point — loads fonts, CSS, seed data, React app
├── styles.css      # Full design system (CSS variables, components, layouts)
├── data.js         # Seeded users, tasks, ~25 feedback/task, badges, quiz, dashboard metrics
├── app.jsx         # Full React application (components + routing + state)
└── README.md
```

**Stack**
- React 18 (UMD build, loaded via unpkg CDN)
- Babel Standalone for in-browser JSX compilation
- Vanilla CSS with custom properties — no Tailwind, no UI library
- Hash-free SPA routing via React state (no `react-router` needed at this scope)
- Mock authentication via in-memory user switcher in the top-right

**State management**
- Single `AppContext` exposes `currentUser`, `route`, `tasks`, `feedback`, `acceptedTasks`, `quizHistory` plus mutators. New tasks, feedback submissions, accepted tasks, and quiz results all live in React state and persist for the session.

**Design system**
- Typography: *Fraunces* (display serif) paired with *Plus Jakarta Sans* (body)
- Script-aware fonts: *Noto Serif SC* for Chinese, *Noto Sans Tamil* for Tamil — applied automatically via `txt-cn` / `txt-ta` utility classes wherever translated text is shown or edited
- Palette: deep navy ink + warm cream paper + terracotta accent + supporting teal, gold, sage
- Subtle paper-grain texture overlay via inline SVG `feTurbulence`

**Pages** (all implemented)
1. **Home** — Hero, KPIs, "How it works", open task preview
2. **View Translation Tasks** — Card grid with filters (open/closed, language)
3. **My Posted Tasks** (WOG only) — Same listing scoped to the current agency user
4. **Task Detail** — Side-by-side source/translation, edit-in-place, three-dimension rating + comments
5. **Review Result** (WOG only, after task end date) — Submission counts, language breakdown, average ratings, per-dimension comments modal, CSV export
6. **CT Profile** — Earned + locked badges, completed task table with ratings given
7. **View CT Contribution** — Public listing of closed tasks with description, publish date, word count, outreach, and contributor names
8. **TD Dashboard** — Quarter + community segment filters, 4 headline KPIs with quarter-over-quarter deltas, operational metrics (completion rate, repeat-contributor rate, turnaround), bar charts by language, badge distribution, donut chart of CT share
9. **Daily Quiz** — One quiz/day cap, 10 questions, English→Chinese/Malay/Tamil, multiple-choice with instant feedback, accuracy-by-language summary, history table

---

## Sample users (role switcher)

Click the user chip in the top-right to switch between any of these personas. The portal's navigation and permissions update instantly.

| Role | Name | Email | Notes |
|---|---|---|---|
| **Administrator** | Aisyah Rahman | aisyah.rahman@voice.gov.sg | Full access — can post tasks and view dashboard |
| **WOG / Agency** | Daniel Tan | daniel.tan@moh.gov.sg | Ministry of Health — owns 2 seeded tasks |
| **WOG / Agency** | Priya Sundaram | priya.s@lta.gov.sg | Land Transport Authority |
| **WOG / Agency** | Wei Ming Lee | wm.lee@hdb.gov.sg | Housing & Development Board |
| **WOG / Agency** | Nadia Binte Hassan | nadia.h@nea.gov.sg | National Environment Agency |
| **TD User** | Joseph Lim | joseph.lim@td.gov.sg | Access to Community Dashboard |
| **TD User** | Meera Krishnan | meera.k@td.gov.sg | Access to Community Dashboard |
| **Citizen Translator** | Lim Hui Min | huimin@gmail.com | English + Chinese, multiple completed tasks, badges earned |
| **Citizen Translator** | Rajesh Kumar | rajesh.k@gmail.com | English + Tamil |
| **Citizen Translator** | Siti Aminah | siti.aminah@gmail.com | English + Malay |
| **Citizen Translator** | Chen Wei Jie | weijie.chen@gmail.com | English + Chinese |
| **Citizen Translator** | Kavitha Selvam | kavitha.s@gmail.com | English + Tamil |
| **Citizen Translator** | Faridah Yusof | faridah.y@gmail.com | English + Malay |
| **Citizen Translator** | Tan Mei Ling | meiling@gmail.com | English + Chinese |
| **Citizen Translator** | Arun Pillai | arun.pillai@gmail.com | English + Tamil |

---

## Access model (enforced in `Router`)

| Action / Page | Public | CT | WOG | TD | Admin |
|---|:---:|:---:|:---:|:---:|:---:|
| View Home, Task Listing, CT Contributions | ✅ | ✅ | ✅ | ✅ | ✅ |
| View Task Detail | ✅ | ✅ | ✅ | ✅ | ✅ |
| Accept Task, Edit Translation, Submit Feedback | – | ✅ | – | – | – |
| View Badges & Profile | – | ✅ | – | – | – |
| Take Daily Quiz | – | ✅ | – | – | – |
| Post a Translation Task | – | – | ✅ | – | ✅ |
| View "My Posted Tasks" | – | – | ✅ | – | – |
| Review Result + Export CSV | – | – | ✅ (own tasks) | – | – |
| TD Dashboard | – | – | – | ✅ | ✅ |

Routes that don't match the current role fall back to the home page silently.

---

## Demo walkthrough (recommended path)

1. **Open the portal as Lim Hui Min (CT, Chinese).** Browse tasks → open *"Recycling Awareness Campaign — Chinese Translation"* → Accept Task → make a small edit to the translated text → rate all three dimensions → submit. Toast confirms; the new feedback joins the dataset.
2. **Switch to Daniel Tan (WOG, MOH).** Visit *My Posted Tasks* → open *"Dengue Prevention Public Notice — Chinese Translation"* (already past end date) → click *Open review* → view the 25-ish seeded submissions, language breakdown, and average ratings → click *View comments* on any dimension to open the modal → click *Export CSV* to download.
3. **Switch to Joseph Lim (TD).** TD Dashboard → toggle between *Q2 2026 / Q1 2026 / Q4 2025 / Q3 2025* and *All / Chinese / Malay / Tamil* — every metric and chart updates, including quarter-over-quarter deltas with green/red arrows.
4. **Back to Lim Hui Min.** Open *Daily Quiz* → pick Chinese → answer 10 questions → see instant correct/wrong highlighting and the final score screen. Quiz is locked for the rest of the day.
5. **Profile.** Open *My Profile* to see earned badges, the locked ladder, and the table of completed tasks with the ratings you gave.

---

## Translation content

Each seeded task includes a realistic Singapore-government source text (dengue advisory, MRT service update, HDB renovation guidelines, CDC vouchers, Healthier SG enrolment, recycling campaign, etc.) along with a hand-written translation in the appropriate target language. Scripts are rendered with Noto Serif SC for Chinese and Noto Sans Tamil for Tamil so all glyphs display correctly.

The 10 seeded tasks cover all three target languages roughly evenly. Each expired task carries 22–28 seeded feedback entries; each open task carries 4–8. Comments are dimension-specific (separate banks for accuracy, fluency, tone, per language) so the modal feels substantive rather than recycled.

---

## Assumptions made

1. **Demo persistence is session-only.** Because the prototype runs without a backend, all changes (new tasks, accepted tasks, submitted feedback, quiz results) live in React state. Refreshing resets to the seeded baseline — appropriate for a demo, easy to swap for an API later.
2. **Mock authentication via role switcher.** A real deployment would integrate with Singpass / Corppass. The current chip-with-dropdown lets reviewers experience every persona instantly.
3. **Agency logos are placeholder text** (e.g. `MOH`, `LTA`, `HDB`). A production implementation would accept image uploads bound to the agency record.
4. **CSV export is a real client-side download** using a Blob and `<a download>` — opens cleanly in Excel/Numbers/Google Sheets. Fields are escaped with double-quotes; commas/quotes inside comments are handled.
5. **Today's date is fixed at 14 May 2026** to match the seeded data (so the four expired tasks read as genuinely closed). This is set in one place (`new Date('2026-05-14')` inside `isTaskExpired`) and easy to swap for `new Date()` once live.
6. **"Language breakdown" on Review Result** counts CTs by the languages they declared on their profile, not by what they "self-identify as" per submission. The breakdown therefore answers "which language communities engaged with this task?", which matches the prompt's intent.
7. **Quiz cap.** The 10-question / 1-quiz-per-day cap is enforced via `quizDoneToday` state. A real deployment would key this off the server-side UTC date.
8. **Dashboard delta logic** treats the next quarter back as the comparison (e.g. Q2 2026 vs Q1 2026). For *average turnaround time*, an increase is shown in red (lower is better) — handled via an `invertDelta` flag on the metric.
9. **Badges are computed**, not stored. The `computeBadgesForUser` function looks at completed-task count, average rating given, and language coverage to derive earned badges deterministically.
10. **Accessibility considerations.** All interactive elements are real `<button>` or `<a>` elements; focus states use a soft terracotta ring; sufficient contrast in the navy/cream palette; Tamil and Chinese scripts use their dedicated webfonts with line-height tuned for legibility.

---

## What's intentionally out of scope

- Real backend / database persistence
- Real OAuth or Singpass integration
- Image upload for agency logos (placeholder text used instead)
- Push / email notifications when a task is accepted or completed
- Server-side CSV / Excel export with formatting (client-side CSV is implemented)
- Mobile-app shell (the web portal is fully responsive down to ~380px)
- Multi-tenant agency admin tooling (Administrator currently inherits WOG + TD capabilities)

Each of these is a clean extension point: state lives in one context, components consume it via the `useApp()` hook, and replacing state mutations with `fetch()` calls is a small, surgical change.

---

## Credits & licensing

Demo prototype only. All content is illustrative — the agency names (MOH, LTA, HDB, NEA, MOM, PA, CDC, MOE, PUB) are real Singapore government bodies but the notices reproduced here are fictional drafts written for the prototype. Logos shown are placeholder text codes, not real marks.
