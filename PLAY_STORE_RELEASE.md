# Google Play Release Preparation

Console answers and listing files: [store/PLAY_CONSOLE.md](store/PLAY_CONSOLE.md), `fastlane/metadata/android/`. Privacy policy: [PRIVACY.md](PRIVACY.md).

## Android application identity

- App name: Holmogon
- Application ID (package name): `com.pvul.holmogon.webview`
- Current version: 1.0.13
- Current versionCode: 14
- Minimum Android version: Android 7.0 (API 24)
- Target / compile SDK: Android 16 (API 36)
- Play upload format: Android App Bundle (`.aab`)
- Publisher branding: PVUL

The application ID is the permanent Play Store identity. Do not change it after the first Play Console upload.

## Build outputs

GitHub Actions builds:
- Debug APK for direct device testing.
- Release AAB for Google Play.

The AAB is only accepted by Google Play when it is signed with the app's upload key. If signing secrets are absent, CI deliberately creates an unsigned AAB for build validation and labels it as not uploadable.

## Configure the upload key (required before Play upload)

1. Generate a dedicated upload keystore on a trusted local computer. Keep a secure offline backup. Never commit the keystore to Git:
   `keytool -genkeypair -v -keystore holmogon-upload.jks -keyalg RSA -keysize 2048 -validity 10000 -alias holmogon-upload`
2. Encode the keystore as one Base64 line:
   - Linux: `base64 -w 0 holmogon-upload.jks`
   - macOS: `base64 holmogon-upload.jks | tr -d '\n'`
3. In GitHub repository Settings → Secrets and variables → Actions, create these repository secrets:
   - `ANDROID_UPLOAD_KEYSTORE_BASE64`: Base64 output from the keystore.
   - `ANDROID_UPLOAD_KEYSTORE_PASSWORD`: keystore password.
   - `ANDROID_UPLOAD_KEY_ALIAS`: `holmogon-upload` (or the alias chosen during key generation).
   - `ANDROID_UPLOAD_KEY_PASSWORD`: key password.
   Alternatively, paste the whole `upload-secrets.txt` (each name on its own line, followed by its value) into `ANDROID_UPLOAD_KEYSTORE_BASE64` alone.
4. Rerun the GitHub Actions workflow. The release AAB will then be signed using this upload key.

Do not share passwords or keystore contents in chat, issues, commits, or logs. If Play App Signing is enabled in Play Console, Google manages the app-signing key and this private key remains the upload key.

## Google Play Console tasks still required

- Create the app entry and confirm the package name `com.pvul.holmogon.webview`.
- Enroll in Play App Signing when prompted.
- Upload the signed AAB to an internal testing track first.
- Complete store listing: app name, short/full description, screenshots, feature graphic, app icon, category, contact details, and privacy policy URL.
- Complete App content declarations, Data safety, content rating, target audience, ads declaration, and app access instructions as applicable.
- Test the release on real devices and resolve all Play Console pre-launch or policy warnings before production rollout.

## Important

Building a valid AAB does not by itself mean the app is ready for public release. The Play Console declarations, store assets, privacy disclosures, signing setup, and real-device QA must also be completed. The current CI workflow does not automatically publish to Play Console.

## Stable key for test APKs

Debug APKs are signed with the keystore in the GitHub secret `ANDROID_TEST_KEYSTORE_BASE64` (PKCS12, alias `androiddebugkey`, password `android`), so new test builds install over old ones and keep progress. If the secret is missing, every CI build gets a random key. This key is for testing only and is separate from the Google Play upload key. Never commit it; keep a backup.
