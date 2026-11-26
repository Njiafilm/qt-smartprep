# QT SmartPrep — Android APK Project / Mradi wa APK

## 1. Kupata APK (bila kompyuta) / Get the APK (no PC needed)
**SW:** 1) Fungua akaunti ya GitHub, tengeneza repo mpya (mfano `qt-smartprep`). 2) Pakia (upload) yaliyomo yote ya folda hii, pamoja na `.github/`. 3) Nenda *Actions* → *Build APK* → subiri ~5 dakika. 4) Pakua `QT-SmartPrep-apk` kwenye *Artifacts*, toa zip, install `app-debug.apk` kwenye simu.
**EN:** 1) Create a GitHub repo (e.g. `qt-smartprep`). 2) Upload everything in this folder, including `.github/`. 3) Go to *Actions* → *Build APK* → wait ~5 min. 4) Download `QT-SmartPrep-apk` under *Artifacts*, unzip, install `app-debug.apk` on your phone.

## 2. Kupata APK kwa Android Studio / With Android Studio
**SW:** Fungua folda hii kwenye Android Studio → *Build* → *Build APK(s)*.
**EN:** Open this folder in Android Studio → *Build* → *Build APK(s)*.
Command line: `gradle assembleDebug` → `app/build/outputs/apk/debug/app-debug.apk`

## 3. Kubadilisha maudhui / Editing content
**SW:** Hariri `app/src/main/assets/www/data.js` pekee. Kila maelezo ni `T("Kiswahili", "English")`.
**EN:** Edit only `app/src/main/assets/www/data.js`. Each explanation is `T("Swahili", "English")`.

## 4. Muundo / Structure
- `app/src/main/assets/www/` — index.html, styles.css, data.js, app.js (programu ya wavuti / the web app)
- `app/src/main/java/.../MainActivity.java` — WebView inayofungua programu offline / WebView that opens the app offline
- `.github/workflows/build-apk.yml` — ujenzi wa APK wa wingu / cloud APK build

**Note / Tahadhari:** Hii ni debug APK (imesainiwa kwa debug key) — inafaa kusakinisha binafsi, si Play Store. / This is a debug APK — fine for personal install, not for Play Store.
