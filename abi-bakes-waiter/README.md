# ABI BAKES Waiter — Android APK build

This project is configured to build an Android debug APK using GitHub Actions.

## Build the APK (no Android Studio required on your computer)

1. Create a new, empty repository on GitHub.
2. Extract this ZIP on your computer.
3. Open the `abi-bakes-waiter` folder and upload **the contents of that folder** to the root of your GitHub repository. Make sure `.github/workflows/build-apk.yml` is included.
4. Commit the files to the `main` branch.
5. In GitHub, open the repository's **Actions** tab and select **Build APK**.
6. Open the latest successful workflow run.
7. Under **Artifacts**, download `ABI-BAKES-Waiter-apk`.
8. Extract the downloaded artifact. It contains `app-debug.apk`.
9. Transfer `app-debug.apk` to your Android phone, open it, and approve installation from that source if Android asks.
10. Launch **ABI BAKES Waiter**.

## Build locally (optional)

Requirements: Node.js 20, JDK 17, and Android SDK configured.

From this project folder run:

```bash
npm install
npx cap add android
npm run apk
```

The APK is created at:

`android/app/build/outputs/apk/debug/app-debug.apk`

## Notes

- This workflow creates a **debug APK** for installation/testing, not a Play Store release.
- Android may ask you to allow installation from your file manager or browser.
- The app requests notification-related permissions through its Android manifest.
- Edit menu/pricing and preparation-time settings in `www/app.js` as described in the source.
