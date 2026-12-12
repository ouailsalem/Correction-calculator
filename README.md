# Correction Calculator (Capacitor)

Offline HTML/CSS/JavaScript grading calculator packaged for Android with Capacitor.

## Build an APK from your phone using GitHub Actions

1. Create a GitHub account if needed and create a new **public or private** repository.
2. Upload all files and folders from this project to the repository (keep `.github/workflows/build-android.yml`).
3. Open the repository's **Actions** tab. If prompted, enable GitHub Actions.
4. Choose **Build Android APK** in the workflow list and tap **Run workflow**.
5. Wait for the workflow to finish successfully. Open the completed run and download the `correction-calculator-apk` artifact.
6. Extract the downloaded artifact ZIP and install `app-debug.apk` on your Android phone. Android may ask you to allow installation from that browser/file manager.

## Local build (optional)

```bash
npm install
npx cap add android
npx cap sync android
cd android
./gradlew assembleDebug
```

The debug APK is at `android/app/build/outputs/apk/debug/app-debug.apk`.
