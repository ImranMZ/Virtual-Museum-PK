# The Virtual Museum · Where History Walks With You

A free, self-guided, browser-based heritage experience created at **Multan University of Science and Technology** (BS Computer Science, Semester 5, Section A). Walk through four galleries, examine 40 objects, listen to narration, read Urdu labels, take guided tours, play eight activities and 16 hands-on studies, unlock the Secret Archive and earn a curator certificate.

The museum is a purely client-side static site (Phaser 3 + GSAP + Howler + jsPDF). It needs no server code, database, account or API key.

- **Live website:** https://virtual-museum-pk.vercel.app/
- **Source repository:** https://github.com/ImranMZ/Virtual-Museum-PK
- **Offline edition:** download `Museum_Offline.html` from the [latest GitHub release](https://github.com/ImranMZ/Virtual-Museum-PK/releases/latest) (single self-contained file, ~11 MB).

## Screenshots

All screenshots are taken from the live site at [virtual-museum-pk.vercel.app](https://virtual-museum-pk.vercel.app/).

![The Virtual Museum entrance: four glowing gallery arches beneath the title, with Enter Museum and Guided Tour buttons](docs/screenshots/01-entrance.jpg)

| Grand Hall | Pakistani Heritage gallery |
|:---:|:---:|
| [![Grand Hall with four gallery entrances and a visitor in a blue coat](docs/screenshots/04-grand-hall.jpg)](docs/screenshots/04-grand-hall.jpg) | [![Pakistani Heritage gallery with framed exhibits and a passport stamp notification](docs/screenshots/05-gallery.jpg)](docs/screenshots/05-gallery.jpg) |

| Exhibit inspection (English) | Exhibit inspection (Urdu) |
|:---:|:---:|
| [![Minar-e-Pakistan exhibit panel with illustration, English label, narration control and journal note](docs/screenshots/06-exhibit.jpg)](docs/screenshots/06-exhibit.jpg) | [![The same exhibit panel with the label switched to right-to-left Urdu](docs/screenshots/07-exhibit-urdu.jpg)](docs/screenshots/07-exhibit-urdu.jpg) |

| Museum trailer | Visitor guide |
|:---:|:---:|
| [![Museum trailer dialog showing the Grand Hall poster and a Watch the 40-second trailer button](docs/screenshots/02-trailer.jpg)](docs/screenshots/02-trailer.jpg) | [![Visitor guide dialog explaining controls, local-only storage and the interpretive-artwork note](docs/screenshots/03-visitor-guide.jpg)](docs/screenshots/03-visitor-guide.jpg) |

<p align="center">
  <img src="docs/screenshots/08-mobile-entrance.jpg" width="270" alt="The Virtual Museum entrance on a phone at 390 px width">
  <br><sub>Mobile entrance (390 px wide)</sub>
</p>

## What is inside

- Four exhibition galleries — Pakistani Heritage, Islamic Art and Calligraphy, Mughal Art, Science and Inventions — plus the Grand Hall and the hidden Secret Archive.
- 40 collection records, each with a title, place or category, English label, Urdu label (written summary) and a clue. Each tenth object is an original code-drawn diagram.
- 41 bundled MP3s: one English narration per object (Piper `en_US-lessac-medium`) and ambient hall sound.
- Six guided tours, free exploration, passport stamps, journal notes, bookmarks, photo mode and a souvenir photo download.
- Eight activity-studio games (four restoration puzzles and four challenges) and 16 "Try it" hands-on studies.
- A quick quiz, a timed quiz and an eight-question final curator challenge that unlocks a PDF certificate.
- Four hidden floor seals that unlock the Secret Archive.
- Local visitor passport with JSON export/import, plus an optional 40-second museum trailer.

## Quick start

**Visit the hosted site:** <https://virtual-museum-pk.vercel.app/>.

**Run locally from this repository:**

```powershell
python -m http.server 8765
# open http://127.0.0.1:8765/index.html
```

**Play without a server:** open `index.html` directly from disk. When opened via `file://` it automatically loads `src/media.js` (embedded copies of all artwork and audio) so local file restrictions do not block it. The same standalone experience is built as `Museum_Offline.html` and published as a GitHub Release asset.

## Controls

| Input | Action |
|---|---|
| WASD / arrow keys | Walk |
| Shift | Walk faster |
| E | Approach or examine the nearest highlight |
| Click a frame or doorway | Walk there |
| M / J / P / G | Map / Journal / Passport / Guided tours |
| F | Toggle fullscreen |
| Esc | Close a panel, or open the menu |
| Touch | Drag the lower-left stick, tap a destination, or tap an exhibit label; tap the top-bar buttons for map, journal, passport and menu |

Selecting the gallery title returns to the Grand Hall. The map opens the Secret Archive once all four seals are collected.

## Repository layout

```text
index.html            entrance, HUD and script order (meta, Open Graph, favicon links)
style.css             visual theme, responsive layout, focus styles, reduced-motion rules
src/core.js           visitor profile, local save, narration, audio, modals, transitions
src/stage.js          Phaser canvas scene, galleries, walker, particles, navigation
src/visit.js          registration, tours, map, menu, visitor guide, credits, trailer, photo mode, input
src/activities.js     catalogue, inspection, passport, certificate, quiz, activity studio
src/lab.js            16 hands-on studies
src/collection.js     the 40 collection records
src/media.js          generated embedded artwork/audio for file:// and the standalone build
assets/               38 WebP illustrations, 41 MP3s, 5 fonts, favicon set
vendor/               Phaser 3.90, GSAP, Howler 2.2.4, jsPDF 2.5.2
licenses/             third-party notices (keep with any redistribution)
media/                web trailer (museum-trailer.mp4), poster and social preview image
docs/                 launch plan, content & credits, test report, screenshots
build_portable.py     regenerates src/media.js and Museum_Offline.html (Python 3 standard library)
favicon.ico           legacy icon
```

## Editing and rebuilding

- Edit `index.html`, `style.css` and `src/*.js` directly. For local editing without a server, keep `src/media.js` in place; `file://` picks it up automatically.
- The hosted page does **not** load `src/media.js`. It fetches `assets/*.webp` and `assets/*.mp3` directly, which keeps the initial download around 6.6 MB instead of ~11.3 MB and lets the browser cache each asset.
- If you replace or add artwork/audio in `assets/`, run `python build_portable.py`. It regenerates `src/media.js` and the standalone `Museum_Offline.html` (asserting 38 images + 41 sounds), inlines the stylesheet, fonts, favicon and all scripts, and appends the license notices. Copy the result to `dist/Museum_Offline.html` or attach it to a GitHub release. Both `Museum_Offline.html` and `dist/` are git-ignored.
- To update the offline edition: `python build_portable.py`, then upload the generated `Museum_Offline.html` to a new GitHub release.

## Trailer

`media/museum-trailer.mp4` is a 1280×720, 24 fps H.264 (High, yuv420p) / AAC stereo web rendition of the supplied 53 MB 1080p trailer: 40.6 s, 8.5 MB, fast-start enabled. `media/trailer-poster.jpg` (1280×720, frame at 2.5 s) and `media/og-image.jpg` (1200×630) are stills from the same production.

The trailer is an **optional entrance preview**: "Watch trailer" opens a poster card and the MP4 is requested only after the visitor presses play. It is never autoplayed and never blocks museum startup. If the video cannot load, the dialog offers a direct link to the file.

## Data, privacy and limits

- One local visitor profile per browser storage context, saved under the `tvm2026v1` key. Progress follows the file location and browser; private browsing or blocked storage can prevent persistence (the app warns and suggests exporting).
- Visitor names, notes and progress are stored **locally only, in plain text**. There are no accounts, authentication, analytics, remote logging, multiplayer, database or online AI. The curator is scripted.
- Export the JSON save from Settings before switching computers, and import it on the other device.
- Artwork is AI-generated interpretive imagery, not archival photographs or historical documentation. Decorative inscriptions and coins are illustrative. Urdu labels are written summaries; the interface and quizzes are in English. Narration is synthesized speech.
- The walkable world is a bounded 2D room set with a moving illustrated visitor, not a 3D environment.

## Credits

The Virtual Museum · Multan University of Science and Technology · BS Computer Science, Semester 5, Section A. Created by Muhammad Imran (2024CSF056). Presented to Professor Taimoor.

Built with Phaser 3, GSAP, Howler, jsPDF, Cormorant Garamond, DM Sans and Noto Naskh Arabic. Third-party notices are in [`licenses/`](licenses). More detail is in [docs/CONTENT_AND_CREDITS.md](docs/CONTENT_AND_CREDITS.md).

## Further reading

- UNESCO World Heritage Centre — [Archaeological Ruins at Moenjodaro](https://whc.unesco.org/en/list/138/) · [Fort and Shalamar Gardens in Lahore](https://whc.unesco.org/en/list/171/) · [Taj Mahal](https://whc.unesco.org/en/list/252/)
- The Metropolitan Museum of Art — [Geometric Patterns in Islamic Art](https://www.metmuseum.org/essays/geometric-patterns-in-islamic-art) · [Vegetal Patterns in Islamic Art](https://www.metmuseum.org/essays/vegetal-patterns-in-islamic-art)
- Science Museum Group Collection — [Astrolabe](https://collection.sciencemuseumgroup.org.uk/objects/co8558060/astrolabe)
