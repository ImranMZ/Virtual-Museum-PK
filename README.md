# The Virtual Museum

A client-side Phaser 3 museum for the Multan University standee concept. The standalone edition is Museum_Offline.html. It includes the libraries, English audio, illustrations and fonts. Open it in a current Chrome or Edge tab. No login, API key, network connection or database is involved.

## Run the editable copy

Extract the ZIP first. Open index.html directly in Chrome or Edge. No server or browser permission changes are required. This file also works on a static web host. The top-level index.html in the ZIP is self-contained, so it can be copied on its own.

Open the Source folder in VS Code to edit the project. Source/index.html loads the editable JavaScript and styles and works from a local folder. All artwork and audio are bundled into src/media.js so local file restrictions do not block them. After replacing artwork or audio in assets, run python build_portable.py in the Source folder to regenerate both src/media.js and Museum_Offline.html. This uses only the Python 3 standard library.

## Expo walkthrough

1. Choose Guided Tour, create your guest passport and choose Expo express. The visitor walks to a landmark in the first gallery.
2. Try the magnifier, Urdu label and audio. Use Next stop for the remaining three rooms. A stamp is awarded on entering each room.
3. Complete the eight-question final challenge after collecting four stamps. The results page provides a PDF certificate. The best final score is retained in the passport.
4. In free exploration, walk right along each 10-work wall. Find one gold floor seal per gallery. The map opens the secret display after all four seals have been found.
5. Open the menu to try the eight activities. Four restoration puzzles use different gallery art. The other challenges cover paired prints, a star sequence, water flow and gear ratios.
6. Export your passport in Settings before using New visit for the next guest.

## Controls

WASD or arrows move, Shift speeds up, E approaches or examines. Click a frame or doorway to walk there. On touch devices drag the lower-left joystick. M opens the map, J the journal, P the passport, G guided tours, F fullscreen and Escape closes a panel or opens the menu. Select a gallery title to return to the hall.

## What lives where

- index.html and style.css contain the HUD, entrance, responsive layout and visual theme.
- src/core.js handles the guest profile, offline save data, narration, audio effects, modals and screen transitions.
- src/stage.js runs the Phaser scene and draws each gallery, depth-scaled articulated walker, reflections, particles, navigation and collision boundaries on a canvas texture.
- src/visit.js implements navigation, tour routes, visitor controls, touch input and souvenir photos.
- src/collection.js contains 40 records in gallery order. Each contains the title, location or category, English label, Urdu label and clue. The second question type matches a picture to an object.
- src/activities.js implements exhibit views, the quiz, passport and activity studio.
- src/lab.js implements the 16 hands-on studies. Look for the Try it label in Collections.
- assets contains locally bundled imagery, typefaces and audio. Each gallery uses nine individual WebP illustrations. Each tenth object is a geometric diagram rendered by code. Each n-numbered MP3 corresponds to the zero-based index of one work. Update its narration separately when a label changes.
- vendor and licenses contain the third-party runtimes and notices.

## Data, media and limits

One local visitor profile per browser storage context. Progress follows the file location and browser, and private browsing or storage restrictions can prevent persistence. Export the JSON save before switching computers. Notes and visitor names are stored locally in plain text. The app has no user accounts, remote analytics, authentication, online AI or multiplayer. The curator is scripted.

The standee supplied the title, theme, four worlds, feature list and project credits. Artwork is AI-generated interpretive imagery, not historical documentation. Script samples and coins are illustrative. Narration is generated using Piper en_US-lessac-medium. Urdu labels are written summaries. The interface and quizzes are English. Photo mode saves the current view. Story view uses a camera pan over a still illustration. This version uses bounded 2D rooms and a moving background visitor.

## Further reading

- https://whc.unesco.org/en/list/138/
- https://whc.unesco.org/en/list/171/
- https://whc.unesco.org/en/list/252/
- https://www.metmuseum.org/essays/vegetal-patterns-in-islamic-art
- https://www.metmuseum.org/essays/geometric-patterns-in-islamic-art
- https://collection.sciencemuseumgroup.org.uk/objects/co8558060/astrolabe
