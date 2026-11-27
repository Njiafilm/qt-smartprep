# SmartPrep TZ (QT + Kidato cha Nne) — Android APK Project / Mradi wa APK

## 1. Kupata APK (bila kompyuta) / Get the APK (no PC needed)
**SW:** 1) Fungua akaunti ya GitHub, tengeneza repo mpya (mfano `qt-smartprep`). 2) Pakia (upload) yaliyomo yote ya folda hii, pamoja na `.github/`. 3) Nenda *Actions* → *Build APK* → subiri ~5 dakika. 4) Pakua `QT-SmartPrep-apk` kwenye *Artifacts*, toa zip, install `app-debug.apk` kwenye simu.
**EN:** 1) Create a GitHub repo (e.g. `qt-smartprep`). 2) Upload everything in this folder, including `.github/`. 3) Go to *Actions* → *Build APK* → wait ~5 min. 4) Download `QT-SmartPrep-apk` under *Artifacts*, unzip, install `app-debug.apk` on your phone.

## 2. Kupata APK kwa Android Studio / With Android Studio
**SW:** Fungua folda hii kwenye Android Studio → *Build* → *Build APK(s)*.
**EN:** Open this folder in Android Studio → *Build* → *Build APK(s)*.
Command line: `gradle assembleDebug` → `app/build/outputs/apk/debug/app-debug.apk`

## 3. Kubadilisha maudhui / Editing content
**SW:** Hariri `data.js` (QT) au `data_f4.js` (Kidato cha Nne) kwenye `app/src/main/assets/www/`. Kila maelezo ni `T("Kiswahili", "English")`.
**EN:** Edit only `app/src/main/assets/www/data.js`. Each explanation is `T("Swahili", "English")`.

## 4. Muundo / Structure
- `app/src/main/assets/www/` — index.html, styles.css, data.js, app.js (programu ya wavuti / the web app)
- `app/src/main/java/.../MainActivity.java` — WebView inayofungua programu offline / WebView that opens the app offline
- `.github/workflows/build-apk.yml` — ujenzi wa APK wa wingu / cloud APK build

**Note / Tahadhari:** Hii ni debug APK (imesainiwa kwa debug key) — inafaa kusakinisha binafsi, si Play Store. / This is a debug APK — fine for personal install, not for Play Store.

## 5. Mapya v2.0 / What's new
- **Kidato cha Nne (CSEE):** masomo 11 (Mathematics, English, Kiswahili, Biology, Physics, Chemistry, Geography, History, Civics, Book-Keeping, Commerce), mada 38, maswali 23 ya mfano na majibu, maswali 55 ya mazoezi.
- **Mock Exam:** mtihani wenye saa, daraja la NECTA (A–F), mapitio ya majibu, rekodi bora.
- **AI Solver (offline):** hatua kwa hatua kwa Algebra, Quadratic, Simultaneous, Interest, Statistics, Pythagoras, Ohm, Moles n.k. + Answer Finder.
- Logo mpya, kubadili kati ya QT na Form Four kwa kitufe kimoja.
