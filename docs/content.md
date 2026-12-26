# Content

## Landing page

`src/pages/[lang]/index.astro`. Texts are the `home.*` keys in
`src/i18n/ui.ts`. The homepage is short: the intro with the planning clip,
the beta band, six feature cards (`highlights`: the feature pages it shows,
in order), the Android app with the watch, the AI assistant in one row and
open data in one paragraph. Details belong to the feature pages.

## Guide

One Markdown file per page and language in `src/content/guide/<lang>/`.
Front matter: `title`, `description`, `order` (reading order). The same file
name in every language is the same page. The guide uses the Czech names of
buttons from the app (`trasio/apps/web/src/i18n/cs.json`); the English guide
adds a translation in brackets, because the app is Czech only for now.

The page `location` ("Poloha v aplikaci") and the privacy policy say what
the Android app uses the location for. Every change of such a purpose in the
app changes both (ADR 005 of `trasio-android`). Google Play links
`/en/legal/privacy/`.

## Feature pages

One Markdown file per feature and language in `src/content/features/<lang>/`
(`/<lang>/features/<slug>/`, list at `/<lang>/features/`). A feature page
says why and what, with big images; the guide says how. Do not copy the
guide steps into a feature page; link them with `guide` instead.

Front matter: `title`, `eyebrow`, `description`, `order`, `hero` (path to
an image in `src/assets/screens/`), `heroAlt`, `guide` (slug of the guide
page with the steps). The template is
`src/pages/[lang]/features/[slug].astro`; the cards come from
`src/components/FeatureCards.astro`.

## Legal pages

Every version of a legal text is its own file and its own page
([ADR 002](decisions/002-versioned-legal-texts.md)):

- File: `src/content/legal/<lang>/<doc>/<valid-from>.md` (`doc` is `terms`,
  `privacy` or `cookies`). Front matter: `title`, `description`, `validFrom`
  (the same day as the file name), `draft`, `changes` (a short list of what
  is new against the version before; for the first version "První
  zveřejněná verze.").
- `/<lang>/legal/<doc>/` shows the newest published version;
  `/<lang>/legal/<doc>/<valid-from>/` shows one version for good. Every
  page lists all versions.
- A published version (`draft: false` on `main`) never changes. Every
  change, also a typo, is a new file. A draft may change and may be renamed
  to its real date until it is published. `npm run check` checks this.
- Links inside the text are absolute (`/cs/legal/privacy/`).
- What is still open is marked with `TODO` comments (`<!-- TODO: … -->` in
  Markdown), never in the visible text. The Czech text is the binding one.
- After new terms of use are published, the operator registers the
  permanent address of the version in the app admin, and every user accepts
  it again.

## Licenses

`src/data/licenses.ts`: data sources, software, fonts and icons. Keep it in
line with the attribution in the app and the sources in
`trasio/docs/reference/` and `CzechTouristMap/README.md`.

## Images

`src/assets/screens/`:

| File | Source |
|---|---|
| `guide-*.jpg` | Screenshots of the stage app (trasio-stage.pandasoft.cz) with the test account, Playwright, 1280×800 at 2× scale (the trip list at 1440×900; the map in `guide-map.jpg` without sign-in). The example trip is "Pernštejn z Nedvědice". The journey, stop and vehicle screenshots show live data, so take them again at a time when trains and trams run. |
| `guide-itinerary*.jpg`, `cut-itinerary-sheets.png` | Stage app without sign-in, the public trip "Vranov, smyčka – Česká, železniční stanice", Czech UI (`localStorage.i18nextLng = 'cs'`), 1440×900 at 2×. The sheets are the first two pages of `/itinerary/print`, put side by side. |
| `cut-watch-*.png` | Screens of the Garmin watch app in the Connect IQ simulator (Venu 4 45 mm, release build, Czech, metric, 24 h) in our own watch body, see below. |
| `cut-android-map.png` | The poster of the clip `android-offline` (emulator) in a plain phone body with a transparent background. |

A file named `cut-*.png` is a cut-out with a transparent background. Pages
show it without a frame (`.prose img[src*='/cut-']`).

### Clips

Feature pages show short looping clips of the app: `public/clips/<name>.mp4`
with a poster `<name>.jpg`. A page uses one with `clip:` in its front matter
(`clipPhone: true` for a portrait clip of the Android app), or in its text
with `<video class="clip" src="/clips/<name>.mp4" poster="/clips/<name>.jpg"
muted loop playsinline preload="none"></video>`. A clip plays only while it
is on screen; with reduced motion it waits for the viewer.

Web clips (system Chrome, the stage, Czech UI, ffmpeg on PATH):

```bash
node scripts/clips/record.mjs --list
node scripts/clips/record.mjs journeys stops
```

What each clip does is in `scripts/clips/scenarios.mjs`. A clip is recorded
2× and cut to `crop` (CSS pixels), or, with `camera: true`, edited by
`scripts/clips/edit.py`: the scenario tells the camera where to look
(`cam.focus(locator or [x, y, w, h], { zoom })`, `cam.wide()`) and where to
fast forward (`cam.speed(8)` … `cam.speed(1)`), and the camera moves there
smoothly. A clip in a page is about 700 px wide, so zoom to what the clip is
about: a whole window is not readable at that size.

Rules for a good edited clip:

- **One story.** Start wide (where we are), go close to each step, end wide
  on the result. The end fades into the first frame, so the loop has no jump.
- **Slow, smooth camera.** A move takes 0.8–1.6 s of the clip, longer for a
  bigger change, with soft start and stop; zoom changes at an even pace.
  Fast forward does not make a move faster: moves use the clip's time.
- **Still before acting.** After `cam.focus` wait until the move is done
  (about 1.5 s) before the next click or move. `edit.py` warns when a move is
  cut by the next one; then wait longer in the scenario.
- **The click is in the shot.** Focus on a box that holds both the thing to
  read and the button the pointer goes to.
- **Time to read.** Hold about 2 s on a result; fast forward only the
  waiting (search, loading), not what the viewer should see.
- **Short.** About 15–25 s; drop a shot that only repeats the one before.

A clip with
`signIn: true` needs a signed-in session in `scripts/clips/.auth.json`
(git-ignored):

```bash
cmdkey /generic:trasio-stage-test /user:<login name> /pass   # once
node scripts/clips/sign-in.mjs                               # or --manual
```

`sign-in.mjs` reads the test user from Windows Credential Manager with
`scripts/clips/credential.py` (Python `keyring`). The e-mail of the account is
hidden in the clips. A scenario that changes the test account undoes it in
`cleanup` (a new share link, a new trip).

Android clips (emulator `Trasio_Test` with the beta app, adb, ffmpeg):

```bash
python scripts/clips/android.py share-journey android-offline
```

The offline clip needs the map of Czechia downloaded in the app and the
emulator location near Babí lom (`adb emu geo fix 16.5761 49.3051`). Record
the stop and vehicle clips in the day, when more lines run.

### Sample PDFs

`public/samples/itinerar-a4.pdf` and `itinerar-a5.pdf` are the printed
itinerary of the public stage trip "Vranov, smyčka – Česká":
`node scripts/clips/sample-pdf.mjs`.

### Zoom

Pictures in texts, at the top of a page and on the homepage, and the clips,
open big on a click (`src/components/Zoom.astro`, PhotoSwipe). A picture
inside a link stays a link.

### Watch images

1. In `trasio-garmin`, build the release variant for the simulator:
   `monkeyc -f "app/release.jungle;app/sim.jungle" -d venu445mm …` and run
   it with `monkeydo`. Run `tools/phone_mock/phone_mock.py` with the data
   you want on the screens (the images use stops and lines from Brno).
2. In the simulator set Settings › Language › Czech, Units › Metric and
   Time › 24 Hour, then open the screens.
3. Cut the round screen (454 × 454 px) into
   `scripts/watch-frame/screens/<name>.png` with transparent corners.
4. Serve `scripts/watch-frame/` and open
   `frame.html?screens=trips,journey,dep&zoom=1.6`. Save `#stage` as a PNG
   with a transparent background (Playwright `omitBackground: true`) to
   `src/assets/screens/cut-watch-<name>.png`.

The map screen (`screens/map.png`) is not from the simulator, whose phone
mock draws plain OpenStreetMap tiles. It is our hiking map: a part of the
map page of a printed itinerary (`sources/map-babi-lom.png`), with the
controls of the watch app drawn on it by `map-screen.py` (zoom band, the
position dot, the scale).

The watch body in `frame.html` is our own drawing, with no brand on it.

The screenshots show the Czech app, also on the English pages. Replace them
when the app has an English version.

Brand files in `src/assets/brand/` are copies of `trasio/docs/brand/`.
