# Cockroach Library Payment (Android App)

Offline Android app for tracking library memberships, payment screenshots, smart stacked renewals, and expiry reminders—saved directly to your phone's local storage.

## How to Build the APK on GitHub (No Android Studio Needed)

1. Create a new repository on GitHub (e.g. `cockroach-library-payment`).
2. Extract this zip and push all files (including the hidden `.github/workflows/build-apk.yml` folder) to the `main` branch.
3. Open the **Actions** tab on your GitHub repository.
4. Click the **Build Android APK** workflow run (takes ~2–3 minutes).
5. Scroll to **Artifacts** at the bottom and download **Cockroach-Library-Payment-APK**.
6. Extract the downloaded zip on your phone and install `app-debug.apk`.
7. On first open, allow **Storage** and **Notifications** permissions—all member data and payment screenshots will be stored locally on your device (`Documents/CockroachLibraryPayment/`).
