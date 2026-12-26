# Test Report

**Project:** The Virtual Museum · Where History Walks With You  
**Dates:** 25–26 December 2026 (local time)  
**Status of this report:** Verified local results plus live checks against the GitHub repository, the v1.0.0 release asset and the Vercel production site at https://virtual-museum-pk.vercel.app/ (see *Deployment status*).

## Environment

| Item | Detail |
|---|---|
| Repository | `ImranMZ/Virtual-Museum-PK`, branch `launch/polish-and-readiness` → `main` |
| Local hosting model | Static site served by `python -m http.server 8765` from the repository root (same files Vercel serves) |
| Production site | https://virtual-museum-pk.vercel.app/ (Vercel static hosting over HTTPS) |
| Browser engine | Chromium 159 via Playwright, headless |
| Desktop viewports | 1440×900, 1280×720 |
| Mobile/touch emulation | 390×844, 360×740, 320×640 (portrait) and 844×390 (landscape); `isMobile`, `hasTouch`, DPR 2, coarse pointer, CDP touch events |
| Reduced motion | `prefers-reduced-motion: reduce` emulation |
| Offline checks | `file://` on the editable source and on the standalone `Museum_Offline.html`; standalone loaded with browser network set offline |
| Static checks | `node --check` on every file in `src/` and `vendor/`; `python build_portable.py` rebuild verification |
| Artifacts inspected | Downloaded certificate PDF (header, page count, EOF), exported save JSON, captured photos, JPEG/PNG screenshots reviewed by eye |

Not covered: physical iOS/Android devices, Safari/Firefox engines, and screen readers.

## 1. Functional audit (baseline experience)

Executed against the launch branch before the polish edits. All journeys below passed unless marked.

| Area | Checks performed | Result |
|---|---|---|
| Startup | Entrance loads, canvas initializes, no fatal errors. Only the missing `/favicon.ico` 404 appeared (fixed later). | Pass (1 minor defect) |
| Registration & entry | Guest name "Audit Tester", coat choice, Grand Hall entry, HUD present, localStorage written | Pass with defect: choosing a coat colour threw `Cannot read properties of null (reading 'forEach')` because the inline handler's `all(...)` resolved to `document.all`; active ring did not move. Fixed with a `pickCoat()` helper. |
| Map & galleries | Map lists 4 galleries with stamp/discovery counts; Secret Archive disabled at 0/4 seals; entering Pakistani Heritage awards a stamp; gallery 1 renders 10 tags | Pass |
| Exhibit inspection | Minar-e-Pakistan opens; seen list +1; English text; Urdu toggle switches to RTL with Noto Naskh; magnifier toggles; bookmark toggles and persists; journal note persists to localStorage; journal lists the work | Pass |
| Keyboard walking | ArrowLeft for 0.9 s moved the visitor (x 800 → 613) | Pass |
| Guided tours | 6 routes listed; "Expo express" visited all 4 stops across the 4 galleries with narration playing; "Next stop"/"Finish tour" flow; 4th stamp awarded; "Tour complete" screen | Pass |
| Seals & Secret Archive | Collected all four gallery seals; map then enabled "Secret Archive · 4/4 seals"; archive entered (room 5); "National flag" exhibit opened with story content | Pass |
| Photo mode | "Save photo" downloaded `Museum-photo.jpg` (reviewed: Grand Hall with caption band); "Back" restored HUD; Esc closes | Pass |
| Escape / menu | Esc opens "Your visit" menu and closes it again | Pass |
| Activities (8) | Restore the landmark, Repair the mosaic, Rebuild the garden, Repair the instrument (puzzles); Find the paired prints; Repeat the star sequence; Balance the water channels; Set the gear ratios — each reached "Challenge complete" and registered in `v.games` (1–8 of 8) | Pass |
| Quick quiz | 5 questions answered; "Quiz complete"; best score saved | Pass |
| Final challenge | 8 questions answered; "Journey complete"; `v.final` recorded; score 100% in run | Pass |
| Certificate | "Download certificate" produced `Museum-Certificate.pdf`: 158,381 bytes, `%PDF-1.3`, 1 page, valid EOF | Pass |
| Passport & export | Passport shows stamps, counts and badges; "Export save" produced valid JSON (363 bytes, 23 keys, 8 games, 13 answers) | Pass |
| Persistence | "Save & exit" returns to entrance showing "Continue Visit"; reload restores state; "Continue Visit" resumes in the museum with saved progress | Pass |
| New visit | Confirm dialog → "Reset & start" clears the profile and returns to registration | Pass |
| Import save | Invalid JSON and >200 KB file rejected with "Please select an exported museum visit."; valid export confirmed and restored (name, 8 games, notes) | Pass |
| Timed quiz | 15-second countdown ticks; letting one question expire gives "Time's up · Court miniature"; remaining 4 correct → 4/5, 80% | Pass |
| Hands-on studies | All 16 "Try it" studies opened with their expected titles and non-empty canvases; sliders, drawing tools, highlights and gear selection updated readings with no errors; "Back to exhibit" returns to the object | Pass |
| Catalogue preview | 4 tabs with 10 tiles each (40 total), 16 "Try it" hints; opening a preview (Truck art) and its study does not mark items as seen or register the visitor | Pass |
| Mobile portrait (390×844) | No horizontal overflow; entrance, registration, hall, gallery, inspection and menu fit the viewport; touch joystick drag moved the visitor (x 800 → 1144) and released cleanly; tapping map → gallery and an exhibit label worked; menu reachable from the top bar | Pass |
| Mobile landscape (844×390) | Entrance and HUD fit with no overflow | Pass |
| Reduced motion | `prefers-reduced-motion` reduces animations; entering the hall and opening the map still worked | Pass |
| Audio | Howler context running; ambience looping; narration played (seek advanced, duration 10 s), paused/resumed, scrubbed to 5.5 s; narration unloaded on panel close; mute/unmute toggles Howler and the button label | Pass |
| Fullscreen | `F` entered fullscreen (`document.fullscreenElement = HTML`) and exited again | Pass |
| Editable copy via `file://` | Loaded from disk, registration + Grand Hall + Mughal gallery + Alamgiri Gate + photo capture worked with no failed requests | Pass |
| Standalone offline | `Museum_Offline.html` opened via `file://` with network disabled: loaded, registered, entered Science and Inventions, opened Telescope, narration played (10 s); no failed requests | Pass |

## 2. Hosted payload and packaging

| Check | Before | After |
|---|---|---|
| Hosted entrance transfer | ~11.25 MB in ~2.2 s locally — included 8.1 MB `src/media.js` embedding all artwork and audio | **6,633,365 bytes (~6.63 MB)** in ~1.35 s locally; `src/media.js` is not requested on http(s) |
| Breakdown after | — | vendor 1.62 MB, fonts loaded at entrance 1.11 MB (Cormorant regular + italic, DM Sans regular/bold), hall 648 KB, gallery 324 KB, 36 work illustrations 2.76 MB, app scripts/styles ~120 KB |
| Audio on demand | All 41 MP3s were inside `media.js` | Audio is fetched only when needed (`atmos.mp3` on entry, narration per object) |
| Media.js on `file://` | Loaded | Still loaded automatically; `window.embedded` has 79 entries |
| Standalone build | 11.87 MB, 79 embedded media, all scripts/styles inlined | Rebuilt at 11.33 MB; conditional loader swapped for embedded script; stylesheet, fonts, favicon data URI, scripts and license notices inlined; `src/media.js` regenerated byte-identically |
| Console / network | 1 × favicon 404 | Zero console errors, zero failed requests, zero HTTP ≥ 400 on hosted startup |

## 3. Post-polish verification (final commit)

Re-verified after the final source edits:

- **Startup & entry:** entrance shows 4 links (Collections, My passport, Settings, Watch trailer) and the note "Four galleries · 40 objects · Your visit stays on this device"; hosted load uses `assets/` directly; registration opens; Grand Hall entry works.
- **Coat selector fix:** desktop and touch — choosing Blue or Red moves `.active` and `aria-pressed`, stores `coat` 2 / 1, with no page error.
- **Trailer:** no video request before play; poster (1280×720) shown with "Watch the 40-second trailer"; clicking or keyboard Enter fetched `museum-trailer.mp4` as media, `readyState 4`, `currentTime` advancing, 1280×720, 40.58 s, playing; Esc closed the dialog and removed the video element; reopening shows the poster again; aborting the MP4 request showed the fallback message and direct link.
- **Trailer encoding:** H.264 High, 1280×720, yuv420p, 24 fps + AAC stereo 96 kb/s; 8,913,912 bytes (8.50 MB) vs 53,091,127 bytes original (≈84% smaller); 40.58 s; `moov` before `mdat` (fast start); full decode with ffmpeg 9.1 reported 0 errors; poster 288 KB (frame at 2.5 s); OG image 1,200×630, 168 KB.
- **Visitor guide:** contains description, controls for keyboard/mouse/touch, local-storage/privacy explanation, interpretive-artwork disclaimer, offline-edition link, and buttons for Credits & reading, Watch trailer and Close.
- **Credits & reading:** all six external anchors present with correct hrefs, `target="_blank"`, `rel="noopener noreferrer"`; rendered inside the museum.
- **Keyboard focus:** Tab through the entrance showed a 2 px solid focus outline on Visitor guide, Mute, Fullscreen, Enter Museum, Guided Tour, Collections, My passport, Settings and Watch trailer; Enter opened the trailer.
- **Responsive entrance:** 1440×900, 1280×720, 768×1024, 390×844, 360×740, 320×640, 844×390 — no horizontal/vertical overflow; the four links sat on one row at every tested width; at 320×640 the note wraps to two lines within the viewport.
- **Touch-aware copy:** at 390×844 with coarse pointer, registration hint reads "Drag the lower-left stick or tap a destination to move…", entry toast reads "Drag the lower-left stick or tap a destination to walk", and the near prompt omits the `E` keycap ("Nearest gallery").
- **Trailer dialog & guide on mobile (390×844):** dialog rect 12–378 × 218–626, no internal scrolling; guide scrolls inside the dialog.
- **Offline artifacts:** rebuilt `Museum_Offline.html` loaded offline over `file://` — embedded media present, registration with coat choice, gallery entry, Minar-e-Pakistan inspection with data-URI image, no page errors; editable `index.html` over `file://` loaded 79 embedded entries. (After the final favicon inline in the standalone build, the build was re-run successfully and the data-URI icon verified in the output; the browser check above was done immediately before that one-line favicon change.) The final build (commit `3e5b73b`, 11,881,801 bytes) was then checked offline again: 79 embedded entries, trailer dialog shows the online-preview notice with no video/image request, zero page errors and zero failed requests; the same bytes were published as the v1.0.0 asset and re-downloaded anonymously (hash matched).

## 4. Defects found and fixed

| # | Severity | Finding | Fix |
|---|---|---|---|
| 1 | Medium | Inline coat-colour handler resolved `all` to `document.all`, throwing a `TypeError` and leaving the selected ring on the previous coat | Added `pickCoat(i)` in `src/visit.js`; buttons now update active state, `aria-pressed` and the saved coat |
| 2 | Low | `/favicon.ico` returned 404 | Added `favicon.ico`, `assets/favicon.svg`, PNG icons and `<link rel="icon">` tags; also inlined into standalone |
| 3 | Low | Hosted page downloaded 8.1 MB `src/media.js` (including every MP3) before starting | Conditional loader: `media.js` only on `file:`; hosted pages use cacheable `assets/` files |
| 4 | Low | Entrance lacked project description, privacy note, trailer, linked references and offline-edition link | Added entrance note, trait links, expanded Visitor guide, clickable credits, optional trailer dialog |
| 5 | Low | Keyboard hints (WASD / E) shown to touch-only visitors | Coarse-pointer-aware registration hint, entry toast and near prompt |
| 6 | Low | Focus-visible styling only covered buttons and inputs | Extended to select, textarea, links and the magnifier; verified with Tab |
| 7 | Low | Missing page description, theme colour, social preview and fallback guidance if startup stalls | Added meta/OG/Twitter tags, OG image, noscript panel, 15 s loading hint, improved error fallback with offline-edition link |
| 8 | Info | Dialog receives focus itself on open; focus stays within the dialog for Tab order | Left as-is (native `<dialog>` pattern); Tab order verified |

## 5. Deployment status

### GitHub — published and verified (26 December 2026, local time)

- **Repository:** https://github.com/ImranMZ/Virtual-Museum-PK — public. `main` was at `3e5b73b` when verified; anonymous request to the repository page returned HTTP 200, raw README returned HTTP 200, `git ls-remote` matched the local `main` commit.
- **Release:** https://github.com/ImranMZ/Virtual-Museum-PK/releases/tag/v1.0.0 — published (not draft, not prerelease). `https://github.com/ImranMZ/Virtual-Museum-PK/releases/latest` returned HTTP 302 redirecting to the `v1.0.0` tag page (HTTP 200).
- **Offline asset:** `Museum_Offline.html`, 11,881,801 bytes, downloaded anonymously from the public asset URL: HTTP 200, SHA-256 `B593E2117FA801BCEE0220A84F352299E1BF35D8DB3674C9E755133A9F8B5596`, identical to the local rebuilt file. In a browser with networking disabled the downloaded build's logic (same file) loaded via `file://`, exposed 79 embedded media entries, showed the offline notice from the trailer button (no video/image element, no failed requests) and produced no page errors.
- **Source state:** `launch/polish-and-readiness` at `63a63a3`; merge commit `40773eb`; follow-up `3e5b73b` (offline trailer notice).
- **Public-content pre-check before making the repository public:** tracked-file list reviewed (no build outputs, browser-audit scratch, secrets, exports, archives or environment files; `.playwright-mcp/`, `dist/`, `Museum_Offline.html` confirmed ignored); text scan of tracked non-vendor/non-license files for credential-like assignments returned no matches; third-party notices present in `licenses/` and inlined in the offline build.

### Vercel — live and verified (26 December 2026, local time)

- **Live URL:** https://virtual-museum-pk.vercel.app/ — HTTP 200, `Server: Vercel`, `X-Vercel-Cache: HIT`, HSTS header present. The public host is attached to a Vercel project named `virtual-museum-pk`, created/linked by the account owner after the local polish work.
- **Deployment is current:** the served `/` was byte-identical to the repository `index.html` on `main` at the time of testing (4,612 bytes, SHA-256 `E37BCA1747B6418231C2FCE2AFE076B8A15D2C2D92A8B3E95CE8ED0A1737AD37`), and the served `src/visit.js` contained `pickCoat()` and the offline trailer notice. Direct asset requests (`/favicon.ico`, `/assets/favicon.svg`, `/assets/work0.webp`) returned 200 with the expected content types; unknown paths returned 404.
- **Duplicate auto-deploy observation:** commit statuses showed two Vercel projects named `virtual-museum-pk` deploying this repository — one in team `2024csf056-7681` and one in team `imran4r1-4756s-projects` — and both reported `success` for the tested commit. The public host `virtual-museum-pk.vercel.app` served the latest build; the team-scoped deployment/branch URLs prompted for a Vercel login (deployment protection is on for those URLs). Because both projects deploy from the same `main`, production stayed current; unlinking the extra project is a recommended tidy-up. No existing SafePath project was changed.
- **Production desktop checks (Chromium 159, 1440×900, HTTPS, fresh storage):** ready in ~2.9 s with zero page errors, zero console errors, zero failed requests and no HTTP ≥ 400; `src/media.js` was not requested and `window.embedded` was undefined; the four entrance links and privacy note were present; Visitor guide and Credits & reading opened; registration with coat choice (Blue active with `aria-pressed`) entered the Grand Hall (`room 4`); the map listed galleries with Secret Archive disabled; Pakistani Heritage opened (`room 0`, 10 tags, passport stamp recorded); Minar-e-Pakistan opened with its illustration loaded, and the Urdu toggle set `#desc` to `dir="rtl"` with Noto Naskh; a page reload showed "Continue Visit" and resumed with saved name, coat and discovered progress.
- **Trailer on production:** while the poster dialog was open there was no `<video>` element and no `museum-trailer.mp4` request in the network log; clicking the poster requested the MP4 as media and played it — `readyState 4`, `currentTime` advancing, 40.58 s, 1280×720, `paused: false`, no media error. Escape closed the dialog and removed the video element.
- **Audio on production:** `atmos.mp3` ambience was playing on entry (`Howler.ctx.state = "running"`); inspecting Minar-e-Pakistan and choosing Listen fetched and played `n0.mp3` with the position advancing.
- **Production mobile checks (390×844, touch emulation, DPR 2):** the entrance fit the viewport with no horizontal or vertical overflow and all four links on one row; "Watch trailer" opened the poster dialog with no video element; registration showed the touch-specific hint; coat selection and entry worked; the hall's near prompt omitted the `E` keycap; map, gallery and exhibit opened by tap; the Pakistan Monument exhibit opened with its image loaded and no horizontal overflow.
- **Screenshots:** eight screenshots in `docs/screenshots/` were captured from the live URL during this production pass and are embedded in the README (entrance, trailer, visitor guide, Grand Hall, gallery, English/Urdu exhibit inspection, mobile entrance).
- **Social metadata:** follow-up commit `78f752f` sets `og:image` and `twitter:image` to `https://virtual-museum-pk.vercel.app/media/og-image.jpg` and adds `og:url`. After redeploy the served `index.html` was byte-identical to the local file (SHA-256 `D1A318F443138EB5BF58F176C3D6BB899B9C8C7A1E6D71D4C3217FC7F445B4D9`) and the live page's DOM exposed the absolute tags; `https://virtual-museum-pk.vercel.app/media/og-image.jpg` returned HTTP 200, `image/jpeg`, 168,358 bytes. A post-deploy browser smoke load showed zero errors and the trailer poster at 1280×720.
- **What was re-run where:** production checks covered startup, entrance, guide/credits, trailer, registration/coat, Grand Hall, map, gallery, exhibit inspection (image, Urdu, narration), ambience and reload persistence, on desktop and touch-mobile. The deeper gameplay paths (all 8 activities, 16 studies, quizzes, final challenge, certificate, passport export/import, photo mode, Secret Archive) were exercised in the local audit against the same code; they were not replayed step-by-step on the live host.

## 6. Known limitations and follow-ups

- Mobile results come from Chromium touch emulation, not a physical iOS or Android browser. The trailer is H.264/AAC MP4 and its playback was verified in desktop Chromium only; test once on a real phone.
- Automated screen-reader testing (NVDA/VoiceOver) was not performed; keyboard focus visibility and semantic labels were checked.
- The complete end-to-end journey suite was run on the launch baseline; after the polish edits, startup, registration/coat, entry, trailer, guide/credits, focus, responsive and offline artifact checks were re-run and passed. Gallery, activity and quiz code was not changed after the functional audit apart from the coat selector and trailer cleanup.
- The offline-edition link points to `https://github.com/ImranMZ/Virtual-Museum-PK/releases/latest`; it resolves for public visitors only when the repository is public and the release is published.
- Local server timing figures are from `python -m http.server` on the development machine; the production ready time (~2.9 s) was measured on the same development machine over HTTPS and will vary by visitor location and connection.
- Two Vercel projects (`2024csf056-7681/virtual-museum-pk` and `imran4r1-4756s-projects/virtual-museum-pk`) were both auto-deploying this repository at the time of testing; both built the same code, but only one should be kept to avoid duplicate builds.
- README credits were updated on the owner's request to name Muhammad Imran only; `docs/CONTENT_AND_CREDITS.md` and the in-app Credits & reading dialog still list the two-person project team as supplied. This is an intentional pending owner decision, not an oversight in the README.
