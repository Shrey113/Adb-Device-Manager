# Privacy Policy

> ADB Device Manager: what data the app uses, where it stays, and who can see it

---

## 1. Introduction

ADB Device Manager connects your phone to your PC directly, over USB or your local network. There is no server of ours in between.

- **Your messages, calls, contacts, notifications and files** go from your phone to your PC and nowhere else
- **We do not receive or sell your data**
- **No ads** in the desktop app or the companion app
- **The companion app contains libraries from Google**, see section 4

---

## 2. What Data the App Uses and Why

| Data | Why |
|------|-----|
| **Contacts** | To show names and pictures, and to look up contacts on the PC |
| **SMS** | To show your conversations and send messages from the PC |
| **Calls and call history** | To show who is calling and the calls of the past |
| **Notifications** | To show them on the PC, reply and dismiss |
| **Music and videos that play** | To show and control the player on the PC |
| **Files, photos and videos** | To browse, copy and manage them from the PC |
| **Installed apps** | To open, install and manage apps from the PC |
| **Device information** | To recognize the phone: name, model, Android version, battery and IP address |
| **Screen, sound and camera** | Only while you mirror the screen, play the sound or use the camera on the PC |

---

## 3. What the App Stores

| Data | On the PC | How to remove it |
|------|-----------|------------------|
| App settings and shortcuts | Yes | Reset the app or delete its data folder |
| Device profile (name, model, last IP address, last connection) | Yes | Remove the phone in the app |
| Google or GitHub account name, email and picture, only if you sign in on the phone | Yes, with the device profile | Remove the phone in the app |
| Contacts, so that the list opens faster | Yes | Remove the phone in the app |
| App list with icons, and the wallpaper of the phone | Yes | **Device Storage** page in the app |
| Files, photos and messages that you save yourself | Yes, in the folder you choose | Delete the files |
| SMS, call history and notifications | No, only while the app shows them | |

The data stays in the user folder of your PC account. The app does not encrypt it, so protect your PC account with a password.

In ADB Mode the tools of the app read contacts, calls and SMS over ADB. The same rules apply there.

---

## 4. Google Libraries in the Companion App

The companion app contains these libraries from Google:

- **Firebase Analytics**: our code does not send events of its own. The library can collect standard data by itself, such as the first start of the app, the device model, the country and the advertising ID, and send it to Google. See [Firebase privacy](https://firebase.google.com/support/privacy)
- **ML Kit**: reads the QR code on the phone. The library can send diagnostic data to Google. See the [ML Kit terms](https://developers.google.com/ml-kit/terms)
- **Firebase Authentication**: makes an anonymous account with a random ID by itself at the first start, so the app needs the internet once. You type no name, email or password
- **Google or GitHub sign-in**: optional. You can sign in with Google or GitHub to show your name and picture. The app works without it

The desktop app contains no analytics library.

---

## 5. Internet Connections

| Connection | When |
|------------|------|
| Your phone, over USB or your local network | While the phone is connected |
| `github.com` | When you download Android Dex or set up Hyper-V Android |
| `dl.google.com` | When you download the Google Android Emulator |
| Stores and Google services inside Hyper-V Android | When you install or use them |
| Firebase Authentication in the phone app | At the first start, for the anonymous account |
| Google or GitHub sign-in on the phone | Only if you sign in |
| Firebase Analytics and ML Kit in the phone app | See the note on Google libraries |

The app does not check for its own updates. You download new versions from the release page.

---

## 6. Permissions of the Companion App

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

You can take back every permission in the Android settings. The tool that needs it stops working and the rest goes on.

---

## 7. Your Control

- **Take back permissions** in the Android settings
- **Remove a phone** in the app. This deletes its settings and the copy of its contacts on the PC
- **Delete stored files** of a phone on the **Device Storage** page
- **Turn off USB debugging** when you do not use ADB Mode

---

## 8. Children's Privacy

This app is not intended for children under 13.

---

## 9. Changes to This Policy

We update this page when the app changes. The latest version is in the project repository and on the website.

---

## Document Information

| | |
|---|---|
| **Last updated** | December 2026 |
| **Applies to** | ADB Device Manager 2.0 and 2.1, desktop app and companion app |

---

*For technical details, see [SECURITY_MODEL.md](SECURITY_MODEL.md). For libraries and connections, see [TRANSPARENCY_REPORT.md](TRANSPARENCY_REPORT.md).*
