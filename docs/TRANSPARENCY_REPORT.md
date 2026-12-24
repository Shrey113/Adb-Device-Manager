# Transparency Report

> ADB Device Manager: libraries, connections and stored data

---

## 1. Summary

| Question | Answer |
|----------|--------|
| Does the app use servers of ours? | No |
| Do we receive your messages, contacts or files? | No |
| Does the desktop app contain analytics? | No |
| Does the companion app contain analytics? | Yes, the Firebase Analytics library from Google, see section 2 |
| Are there ads? | No |
| Do I need an account? | You do not have to sign in. The companion app makes an anonymous account by itself, see section 2 |
| Is there a paid version? | No |

---

## 2. Google Libraries in the Companion App

The companion app contains these libraries from Google:

- **Firebase Analytics**: our code does not send events of its own. The library can collect standard data by itself, such as the first start of the app, the device model, the country and the advertising ID, and send it to Google. See [Firebase privacy](https://firebase.google.com/support/privacy)
- **ML Kit**: reads the QR code on the phone. The library can send diagnostic data to Google. See the [ML Kit terms](https://developers.google.com/ml-kit/terms)
- **Firebase Authentication**: makes an anonymous account with a random ID by itself at the first start, so the app needs the internet once. You type no name, email or password
- **Google or GitHub sign-in**: optional. You can sign in with Google or GitHub to show your name and picture. The app works without it

The desktop app contains no analytics library.

---

## 3. Internet Connections

| Connection | When |
|------------|------|
| Your phone, over USB or your local network | While the phone is connected |
| `github.com` | When you download Android Dex or set up Hyper-V Android |
| `dl.google.com` | When you download the Google Android Emulator |
| Stores and Google services inside Hyper-V Android | When you install or use them |
| Firebase Authentication in the phone app | At the first start, for the anonymous account |
| Google or GitHub sign-in on the phone | Only if you sign in |
| Firebase Analytics and ML Kit in the phone app | See the note on Google libraries |

The app does not check for its own updates.

---

## 4. Stored Data

| Data | On the PC | How to remove it |
|------|-----------|------------------|
| App settings and shortcuts | Yes | Reset the app or delete its data folder |
| Device profile (name, model, last IP address, last connection) | Yes | Remove the phone in the app |
| Google or GitHub account name, email and picture, only if you sign in on the phone | Yes, with the device profile | Remove the phone in the app |
| Contacts, so that the list opens faster | Yes | Remove the phone in the app |
| App list with icons, and the wallpaper of the phone | Yes | **Device Storage** page in the app |
| Files, photos and messages that you save yourself | Yes, in the folder you choose | Delete the files |
| SMS, call history and notifications | No, only while the app shows them | |

---

## 5. Permissions of the Companion App

| Permission | What it is for |
|------------|----------------|
| **Notification access** | Shows your notifications on the PC and controls the media player |
| **Contacts** | Shows names and pictures, and lets you look up contacts on the PC |
| **SMS** | Shows your messages on the PC and sends the ones you write there |
| **Call log and phone** | Shows the call history and incoming calls. Starts, answers and ends calls |
| **Files, photos, videos and audio** | File manager and photo gallery on the PC |
| **Microphone and screen capture** | Android Streaming. Android asks each time you start a screen capture |
| **Camera** | Scans the QR code that connects the phone to the PC |
| **Accessibility service** | Control in Android Streaming. Off until you turn it on |
| **Network, Wi-Fi and nearby devices** | Finds your PC and connects to it |
| **List of installed apps** | Shows your apps and their icons on the PC |
| **Foreground service and battery settings** | Keeps the connection alive while the app is in the background |

---

## 6. Third-Party Components

| Component | Used for |
|-----------|----------|
| **ADB (Android Debug Bridge)** | Connection to the phone in ADB Mode |
| **scrcpy** | Screen, sound, input, camera and app windows |
| **Flutter** | The desktop app |
| **Electron** | Panels over the desktop, such as notifications and the media player |
| **Kotlin and Jetpack Compose** | The companion app |
| **Android-Dex** | The desktop environment in Android Dex, downloaded when you open it |
| **Android Emulator** | Google Android Emulator, downloaded when you set it up |

---

## 7. Check It Yourself

You can watch the connections of the app with a network tool such as [Wireshark](https://www.wireshark.org/). You should see your phone in the local network, and the addresses from section 3 when you use those features.

Scan reports of older versions are on the [VirusTotal page](https://shrey113.github.io/Adb-Device-Manager/pages/security_pages/virustotal_reports.html). You can also upload a file to VirusTotal yourself.

---

## Document Information

| | |
|---|---|
| **Last updated** | December 2026 |
| **Applies to** | ADB Device Manager 2.0 and 2.1, desktop app and companion app |

---

*For data and privacy, see [PRIVACY_POLICY.md](PRIVACY_POLICY.md). For technical details, see [SECURITY_MODEL.md](SECURITY_MODEL.md).*
