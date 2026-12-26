# The Virtual Museum — Repository & Live Website Launch Plan

**Project:** The Virtual Museum (Multan University standee concept)  
**Source package:** `Virtual_Museum_Fixed.zip`  
**Companion media:** supplied museum trailer (`WhatsApp Video 2026-12-25 at 6.16.09 PM.mp4`)  
**Status:** Launched (26 December 2026) — GitHub repository public, production site live and verified at https://virtual-museum-pk.vercel.app/, v1.0.0 offline release published and verified. See the [progress log](#10-progress-log) and [TEST_REPORT.md](TEST_REPORT.md).

---

## 1. Goal

Publish the existing museum as a polished, reliable public website while preserving the experience already built in the supplied ZIP. This is a preservation-and-launch project, not a redesign or rebuild.

The finished result should:
- Open directly as a website on desktop and supported mobile browsers.
- Retain the four galleries, 40 collection records, guided tours, free exploration, narration, Urdu labels, activities, final challenge, passport, certificate and hidden Secret Archive.
- Load its local artwork, fonts, audio and JavaScript reliably from the hosted site.
- Explain the experience and its limitations honestly to visitors.
- Keep an offline/self-contained edition available as a separate artifact.
- Be maintainable through a dedicated GitHub repository and a dedicated Vercel project.
- Keep the existing SafePath repository and Vercel project completely separate and untouched.

## 2. What the supplied source already contains

The supplied `Source/README.md` describes:
- A client-side Phaser 3 museum with four themed galleries and 40 collection records.
- Guided tours and free exploration, with visitor movement and exhibit inspection.
- English and Urdu exhibit labels, clues and English-language quizzes/interface.
- Eight activities, plus 16 hands-on studies implemented in `src/lab.js`.
- An eight-question final challenge, four gallery stamps and a PDF certificate.
- Four hidden floor seals that unlock the Secret Archive.
- A visitor passport, local progress storage and JSON export.
- Keyboard, mouse and touch controls.
- Bundled assets, audio, fonts, vendor libraries and third-party license notices.
- A self-contained top-level `index.html`; the editable application is under `Source/`.

The README also documents important constraints:
- It is a client-side experience; it does not provide accounts, authentication, remote analytics, multiplayer, a database or online AI.
- Visitor progress is local to the browser/storage context. Private browsing or browser storage restrictions can affect persistence.
- Visitor names and notes are stored locally in plain text.
- The curator is scripted.
- Artwork is AI-generated interpretive imagery, not historical documentation; script samples and coins are illustrative.
- Urdu labels are written summaries; the interface and quizzes are in English.
- The environment is a bounded 2D museum, not a 3D environment.
- The README identifies its research references and third-party license notices; these must remain available in the published project.

These are source-derived facts, not claims that the package has already passed a fresh functional or browser test.

## 3. Repository decision

### Proposed repository

- **GitHub owner:** `ImranMZ`
- **Repository name:** `virtual-museum-multan`
- **Suggested URL:** `https://github.com/ImranMZ/virtual-museum-multan`
- **Production branch:** `main`
- **Working branch:** `launch/polish-and-readiness`
- **Visibility:** Start private while reviewing the package, license notices, media rights and public-facing content. Make it public when those checks are complete and public source access is intended.

The repository must be new and dedicated to this museum. Do not reuse, rename, repurpose or overwrite `ImranMZ/saferoute-pakistan` or its Vercel project.

**Actual repository:** The repository was created as **`ImranMZ/Virtual-Museum-PK`** (https://github.com/ImranMZ/Virtual-Museum-PK) rather than the originally suggested `virtual-museum-multan`. It is dedicated to this museum, was kept private during the review, and was made public on 26 December 2026 with the owner's go-ahead. The production site is live at https://virtual-museum-pk.vercel.app/ on a Vercel project named `virtual-museum-pk` (not `virtual-museum-multan` as originally proposed). The editable `Source/` application was promoted to the repository root; the standalone offline edition is built to an ignored path and published only as a release asset.

### Repository structure

Use the editable `Source/` application as the maintainable website source, with its contents promoted to the repository root so the static host serves `index.html` directly:

```text
virtual-museum-multan/
├── index.html
├── style.css
├── src/
│   ├── core.js
│   ├── stage.js
│   ├── visit.js
│   ├── collection.js
│   ├── activities.js
│   ├── lab.js
│   └── media.js
├── assets/
│   ├── images and audio
│   └── fonts
├── vendor/
├── licenses/
├── docs/
│   ├── LAUNCH_PLAN.md
│   ├── CONTENT_AND_CREDITS.md
│   └── TEST_REPORT.md
├── media/
│   ├── museum-trailer.mp4
│   └── trailer-poster.jpg
├── .gitignore
└── README.md
```

The final structure should be adjusted to match the actual source references. Do not move or rename files until all relative paths and build assumptions have been checked. If the trailer is too large for normal Git hosting or materially harms page performance, store it in an appropriate release/media host and link it from the site rather than forcing it into the application bundle.

### Source-of-truth policy

- Keep the editable source as the canonical project.
- Retain the existing self-contained top-level `index.html` from the ZIP as an offline/standalone distribution option; do not mistake it for the only maintainable source.
- Preserve all existing exhibit content and interaction unless a verified defect requires a minimal fix.
- Keep third-party license files and project credits.
- Record every intentional source change in commits and the progress log.

## 4. Work phases and acceptance criteria

### Phase 0 — Protect and inventory the source

1. Preserve the original ZIP and trailer unchanged as rollback inputs.
2. Extract a working copy into a clean project directory.
3. Inventory every file, size, type and relative reference.
4. Compare the editable `Source/` entry point with the standalone HTML.
5. Identify all asset paths, script loading order, fonts, audio files and vendor dependencies.
6. Check the trailer's codec, dimensions, duration and file size before deciding how to host it.
7. Review license notices, credits, research links and any content that should not be exposed publicly.

**Acceptance:** The original archive remains untouched; a reproducible working copy and inventory exist; no missing or unexplained dependencies remain.

### Phase 1 — Technical and content audit

1. Check HTML structure, CSS references and JavaScript module loading.
2. Run JavaScript syntax checks on all project modules.
3. Check that every referenced image, audio file, font and vendor file exists.
4. Check for missing files, broken relative paths, console errors and failed network requests.
5. Inspect responsive layouts at desktop, tablet and mobile widths.
6. Review touch controls, keyboard controls, focus visibility, contrast, text sizing and reduced-motion considerations.
7. Review media loading and audio behavior under browser autoplay restrictions.
8. Verify that local progress, export/import behavior and certificate generation have clear user-facing behavior.
9. Check that visitor-facing copy explains local-only storage and the interpretive nature of the artwork.
10. Verify the research links and keep attribution/third-party notices accessible.

**Acceptance:** Findings are recorded with severity and reproduction steps. Critical launch blockers are fixed before public release. Do not describe a feature as tested until a real test has been performed.

### Phase 2 — Website-ready packaging and performance

1. Deploy the editable static application, not a server-side rewrite.
2. Keep the root `index.html` and all required relative paths valid.
3. Add or verify page title, description, language, viewport, theme color and favicon.
4. Add social-sharing metadata and a suitable preview image.
5. Prepare a trailer poster and web-optimized trailer rendition where practical.
6. Avoid loading the large trailer before the visitor requests it.
7. Review image/audio payload sizes and avoid unnecessary duplicate downloads.
8. Add a clear loading state and a helpful fallback if a required asset cannot load.
9. Add a concise visitor information/credits panel or page without disrupting the museum's visual identity.
10. Preserve the offline standalone edition as a separately downloadable release.

**Acceptance:** The hosted site loads over HTTPS, all core assets resolve, the trailer does not block initial museum startup, and the standalone edition remains available.

### Phase 3 — Public entry and visitor guidance

The museum itself remains the primary experience. Add only a lightweight public-facing introduction if needed:
- Project title and short description.
- A clear **Enter the Museum** action.
- Trailer preview with poster and explicit play control.
- Brief control instructions for keyboard, mouse and touch.
- A concise explanation of local progress and privacy.
- Credits, research references and artwork disclaimer.
- Link to the offline edition, if published.

Do not replace the existing museum with a generic template or introduce a visually unrelated landing page. The introduction should feel like the entrance to the same museum.

**Acceptance:** A first-time visitor can understand what the project is, how to enter, how to navigate and what data is stored locally.

### Phase 4 — GitHub repository setup

1. Create `ImranMZ/virtual-museum-multan` as a separate repository.
2. Keep it private during source, rights and launch-readiness review.
3. Add the prepared project files and this plan at `docs/LAUNCH_PLAN.md` (or the repository root if preferred).
4. Add a project README with local run instructions, build instructions, known limitations, credits and deployment details.
5. Add `.gitignore` for OS/editor files, temporary builds, local logs and secrets.
6. Do not commit credentials, tokens, private data, local visitor exports or unrelated personal files.
7. Create `main` as the production branch and use a separate working branch for changes.
8. Commit in small, descriptive milestones.
9. Make the repository public only after the public-content and license review is complete, if public source hosting is desired.

**Acceptance:** The repository contains the complete maintainable project, has a useful README and license/credit information, and is independent of SafePath.

### Phase 5 — Vercel project and deployment

1. Create a new Vercel project named `virtual-museum-multan`.
2. Link it to `ImranMZ/virtual-museum-multan`.
3. Use the existing Vercel Hobby team only if it is the intended owner; confirm the team/project target before creation.
4. Configure the project as a static site. No build command is required if the checked-in root `index.html` and assets are already deployable.
5. Set the output/root directory to the repository root.
6. Do not add environment variables unless a verified requirement emerges; the README describes a client-side application with no API key or database.
7. Enable automatic preview deployments for working branches and production deployment from `main`.
8. Confirm the generated deployment URL and HTTPS behavior.
9. Configure a custom domain only after the user selects and controls a domain; do not invent one.

**Acceptance:** A new Vercel project serves the museum over HTTPS and is visibly separate from the existing `safepath` project.

### Phase 6 — Production verification

Test the deployed URL, not just the local files:
- Initial page load and museum entry.
- All four galleries and their exhibit content.
- Guided tour progression and room stamps.
- Free exploration and hidden seals/Secret Archive unlock.
- Exhibit magnifier, labels, Urdu text and narration.
- All eight activities and the hands-on studies.
- Final challenge, score, passport and PDF certificate.
- Local save behavior and JSON export.
- Keyboard, mouse and touch navigation.
- Fullscreen, map, journal, photo mode and panel dismissal.
- Trailer playback and poster fallback.
- Mobile layout, browser refresh, direct URL load and asset caching.
- Browser console and network panel for failed requests.

Test at minimum in current desktop Chrome/Edge and a representative mobile browser/device. Record browser/device, date, result and any known limitation.

**Acceptance:** No unresolved critical defects; all key journeys pass; any non-critical issue is documented transparently.

### Phase 7 — Release and handover

1. Merge the verified launch branch into `main`.
2. Create a versioned GitHub release with the offline edition and release notes if file sizes and repository limits allow.
3. Publish the final public URL and repository URL.
4. Publish the trailer and credits where appropriate.
5. Provide the visitor a short guide to controls and local progress/export.
6. Keep `docs/TEST_REPORT.md` and this plan updated.
7. Keep the original ZIP as the rollback source until the live site is accepted.

**Acceptance:** The live URL, source repository, offline distribution and test report are handed over; no claim of completion is made while a launch blocker remains.

---

## 5. Test matrix

| Area | Required checks | Release gate |
|---|---|---|
| Startup | Page opens, museum initializes, no fatal console errors | Must pass |
| Assets | Images, fonts, audio and vendor files resolve | Must pass |
| Galleries | Four galleries render and can be entered/explored | Must pass |
| Collection | 40 records, labels, clues and exhibit interactions | Must pass |
| Tours | Guided route, next stop and room stamps | Must pass |
| Activities | Eight activities and 16 hands-on studies | Must pass |
| Challenge | Eight questions, score and completion flow | Must pass |
| Passport | Local save, progress and JSON export | Must pass |
| Secret Archive | Four seals unlock the hidden display | Must pass |
| Controls | Keyboard, mouse, touch and fullscreen | Must pass on supported device |
| Accessibility | Readability, focus, contrast and reduced-motion review | No critical blocker |
| Responsive | Desktop, tablet and mobile layouts | Must pass on target sizes |
| Trailer | Explicit playback, poster and mobile compatibility | Must pass or be clearly optional |
| Privacy | Local-only storage behavior and visitor notice | Must be clear |
| Deployment | HTTPS, direct load, refresh and asset paths | Must pass |

## 6. Risks and mitigations

| Risk | Mitigation |
|---|---|
| Large standalone HTML or trailer slows first load | Prefer editable static assets for hosting; lazy-load trailer; measure before/after |
| Browser blocks autoplay | Start audio only after visitor interaction and provide visible controls |
| Browser storage is unavailable or cleared | Explain local-only progress and encourage JSON export |
| Relative paths break after moving files | Preserve structure and run a full asset-reference audit before deployment |
| Public source exposes unintended material | Start private; review files, credits, licenses and metadata before public visibility |
| Third-party library obligations are missed | Preserve and review all supplied `licenses/` notices |
| Generated artwork is mistaken for documentary evidence | Keep the interpretive-art disclaimer visible |
| Mobile interaction differs from desktop | Test touch input and small screens on a real mobile browser |
| Accidental impact to SafePath | Use a new GitHub repository and a new Vercel project; never reuse SafePath resources |

## 7. Decisions requiring user input

These decisions are intentionally not assumed:
1. **Repository visibility:** Keep private until reviewed (recommended), then decide whether to make public.
2. **Custom domain:** Use the Vercel-provided domain initially, unless the user supplies a domain they control.
3. **Trailer placement:** Show it as an optional preview at the entrance, not as an autoplaying full-screen intro.
4. **Public source code:** Decide after the license and content review whether the GitHub repository should become public.
5. **Public visitor data:** The current source describes local-only visitor data. Do not add accounts, analytics or a backend without a separate explicit requirement.

## 8. Completion checklist

- [x] Original ZIP and trailer preserved unchanged.
- [x] Source inventory and dependency audit completed.
- [x] Functional, responsive and keyboard-focus audits completed (screen-reader and physical-device testing not performed; see TEST_REPORT).
- [x] Critical defects fixed and documented.
- [x] Trailer optimized and integrated as optional media.
- [x] Visitor guidance, credits, references and disclaimers checked.
- [x] Dedicated GitHub repository created.
- [x] Project files committed with clean history.
- [x] Dedicated Vercel project linked to the new repository (project `virtual-museum-pk`; a second identically named project in another scope also auto-deploys — see progress log).
- [ ] Preview deployment verified separately (team-scoped preview/deployment URLs sit behind Vercel login; production was verified instead).
- [x] Production deployment verified over HTTPS (https://virtual-museum-pk.vercel.app/).
- [x] Desktop and mobile (Chromium touch emulation) visitor journeys verified locally and on production for the core entering/examining flow.
- [x] Offline edition retained and tested.
- [x] Test report and release notes completed.
- [x] Final URLs and handover notes delivered — repository, offline release and live Vercel URL are in the README and TEST_REPORT.

---

## 9. Working rules

- Preserve the existing museum's identity and features; do not redesign it without a demonstrated need.
- Do not remove content or simplify interactions merely to make deployment easier.
- Do not claim a test, repository creation, deployment or release succeeded until its result is verified.
- Make one coherent change at a time and record its outcome.
- Keep SafePath entirely separate.
- If a technical constraint prevents an action, state the exact limitation and the smallest next step; do not repeat failed steps in a loop.

---

## 10. Progress log

### 25 December 2026 — baseline and audit
- Inventoried the supplied ZIP; original ZIP, launch-plan copy and trailer left unchanged in Downloads.
- Created `ImranMZ/Virtual-Museum-PK` (private) and pushed baseline commit `646eed2` importing the editable `Source/` application at the repository root; added `.gitignore` (build outputs, offline edition, hosting/secret files, browser-audit scratch); created working branch `launch/polish-and-readiness`.
- Ran the Phase 1 browser audit (Stages 1–5) over desktop, touch-emulated mobile portrait/landscape, `file://` and standalone offline: entrance, registration, galleries, inspection (magnifier, Urdu RTL, notes, bookmarks), tours, seals/Secret Archive, photo mode, all 8 activities, 16 studies, quizzes, final challenge, certificate PDF, passport/export/import, persistence, reduced motion, audio, fullscreen.
- Findings: coat-colour selector threw a `TypeError`; `/favicon.ico` 404; no page metadata; hosted startup pulled an 8.1 MB `src/media.js`; touch devices showed keyboard hints; focus-visible limited; no trailer/guide/privacy info at the entrance.

### 26 December 2026 — polish, publish and release
- Compressed the supplied trailer (53.1 MB 1080p) to `media/museum-trailer.mp4` (8.5 MB, 1280×720 H.264/AAC, fast-start, zero decode errors); created poster (`media/trailer-poster.jpg`) and share image (`media/og-image.jpg`).
- Source changes (commit `63a63a3`, merged with `40773eb`): `pickCoat()` fix with `aria-pressed`; `src/media.js` loaded only on `file://` so hosted pages use cacheable `assets/` (hosted startup 11.25 MB → 6.63 MB); favicon set; meta/Open Graph/Twitter tags; theme color; noscript + 15 s loading hint; improved load-failure fallback; coarse-pointer hints; focus-visible for links/selects/textarea/magnifier; `.startlinks` separators moved to CSS so wrapped mobile rows stay tidy; entrance privacy note; "Watch trailer" poster-gated dialog with error fallback and video removal on close; expanded Visitor guide (description, privacy, interpretive artwork, offline link); clickable research links; `build_portable.py` now swaps the conditional loader, inlines the favicon data URI and asserts 79 media entries.
- Re-verified polish in Chromium: hosted startup zero errors/failed requests/404s, no `media.js` request; trailer not requested until Play, plays 1280×720, closes cleanly, failure fallback works; guide/credits links correct; Tab focus ring on all entrance controls; entrance fits 320×640 through 1440×900 with four links on one row; touch registration/toast/near prompts; rebuilt standalone offline passes.
- Wrote `README.md`, `docs/CONTENT_AND_CREDITS.md`, `docs/TEST_REPORT.md`; updated this plan.
- Merged to `main`, pushed, made repository public (anonymous HTTP 200), published release `v1.0.0` with `Museum_Offline.html` (11,881,801 bytes). Follow-up commit `3e5b73b`: offline standalone trailer button now explains the trailer is an online preview instead of showing missing media; rebuilt, verified offline with zero errors/failed requests, re-uploaded asset.
- Verified public asset download anonymously: HTTP 200, SHA-256 matches local build (`B593E2117FA801BCEE0220A84F352299E1BF35D8DB3674C9E755133A9F8B5596`); `releases/latest` redirects to `v1.0.0`.

### 26 December 2026 — Vercel production live and verified
- Account owner linked the repository to Vercel. Public production URL confirmed: **https://virtual-museum-pk.vercel.app/** (HTTP 200, `Server: Vercel`, HSTS, cache HIT). Served `index.html` was byte-identical to local `main`, and served `src/visit.js` contained the polished code.
- Production Playwright pass (desktop 1440×900 and touch-emulated mobile 390×844) against the live URL: zero page errors, zero console errors, zero failed requests, no HTTP ≥ 400, `src/media.js` not requested; entrance/links/note, visitor guide and credits, registration with coat selection, Grand Hall, map (Secret Archive disabled), Pakistani Heritage gallery with stamp, Minar-e-Pakistan inspection with image and Urdu RTL, trailer poster-only until Play then playing 1280×720 / 40.58 s and removed on close, ambience + narration audio (`atmos.mp3`, `n0.mp3`), reload → "Continue Visit" with saved progress, mobile layout with no overflow and touch navigation to an exhibit.
- Captured eight production screenshots into `docs/screenshots/` and embedded them in `README.md`; updated README live URL; README credit line now names Muhammad Imran only at the owner's request (commit `78f752f`).
- Pointed `og:url`, `og:image` and `twitter:image` at https://virtual-museum-pk.vercel.app/ (commit `78f752f`); after redeploy the live HTML matched local byte-for-byte, the absolute tags were present in the DOM, `media/og-image.jpg` returned 200 (168,358 bytes), and a post-deploy smoke load had zero errors.
- Observed two Vercel projects named `virtual-museum-pk` auto-deploying this repository (teams/scopes `2024csf056-7681` and `imran4r1-4756s-projects`), both reporting success on the same commit. Public host serves the latest build; team-scoped deployment URLs require Vercel login. Recommended tidy-up: keep one linked project and remove the duplicate; no SafePath project was touched.

### Follow-ups (optional, owner's discretion)
- Decide which of the two identically named Vercel projects to keep (removing the duplicate avoids double builds).
- Add a custom domain later if desired; update `og:url` / `og:image` / `twitter:image` if the domain changes.
- Confirm whether `docs/CONTENT_AND_CREDITS.md` and the in-app **Credits & reading** dialog should also drop the second team member now that the README credits only Muhammad Imran (currently only the README was changed).
- Test once on a physical phone and with a screen reader; automated checks used Chromium touch emulation.
