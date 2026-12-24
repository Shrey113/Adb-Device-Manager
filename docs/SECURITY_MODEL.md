# Security Model

> ADB Device Manager: how the connection works and what it protects

---

## 1. Overview

The app works between your PC and your phone, over USB or your local network. We run no servers for it.

- **Direct connection** between the PC and the phone
- **No sign-in** needed for the app
- **ADB Mode** uses the Android Debug Bridge, which you have to allow on the phone
- **App Mode** uses the companion app and is not encrypted, so use it only in networks you trust

---

## 2. Architecture Summary

```
┌─────────────────────┐                     ┌──────────────────┐
│                     │  USB / local network │                  │
│  Desktop app        │◄───────────────────►│  Android phone   │
│  Windows, Linux,    │                     │  ADB, and the    │
│  macOS              │                     │  companion app   │
└─────────────────────┘                     └──────────────────┘
```

---

## 3. Communication Channels

### ADB Mode

| Aspect | Description |
|--------|-------------|
| **Connection** | USB cable, or wireless debugging (Android 11 or newer) |
| **Permission** | You allow the PC on the phone once |
| **Screen, sound and camera** | scrcpy over the ADB connection |
| **Contacts, calls and SMS** | A small helper that runs on the phone while the app is connected |
| **Encryption** | Wireless debugging is encrypted by Android. The older ADB over TCP/IP (port 5555) is not |

### App Mode

| Aspect | Description |
|--------|-------------|
| **Connection** | The same local network, Wi-Fi or hotspot |
| **Protocol** | HTTP, WebSocket and TCP |
| **Finding the PC** | mDNS or a QR code |
| **Encryption** | None. Someone in the same network could read the data |

The desktop app and the companion app open ports for each other in the local network:

| Port | Side | Used for |
|------|------|----------|
| 4567 | Phone | Requests of the PC: apps, files, photos, contacts, calls and SMS |
| 4568 | Phone | Android Streaming |
| 6501 | Phone | Media files |
| 5000 | PC | Requests of the phone |
| 5002 | PC | Connection with the phone (WebSocket) |
| 5003 | PC | Calls |
| 9632 | PC | Media player |
| 9633 | PC | Notifications |

Do not forward these ports in your router.

---

## 4. Data Handling

| Data | On the PC | How to remove it |
|------|-----------|------------------|
| App settings and shortcuts | Yes | Reset the app or delete its data folder |
| Device profile (name, model, last IP address, last connection) | Yes | Remove the phone in the app |
| Google or GitHub account name, email and picture, only if you sign in on the phone | Yes, with the device profile | Remove the phone in the app |
| Contacts, so that the list opens faster | Yes | Remove the phone in the app |
| App list with icons, and the wallpaper of the phone | Yes | **Device Storage** page in the app |
| Files, photos and messages that you save yourself | Yes, in the folder you choose | Delete the files |
| SMS, call history and notifications | No, only while the app shows them | |

The data stays in the user folder of your PC account. The app does not encrypt it.

---

## 5. Permissions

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

## 6. Hyper-V Android

- Android runs in a virtual machine of Windows, apart from your files. It sees only the Windows folders that you share
- The first start of the setup needs administrator rights to turn on Windows features
- The tools and Android images come from our [GitHub releases](https://github.com/Shrey113/android-distribution/releases)
- Backups are encrypted. Keep the recovery key, because nobody can open the backup without it

---

## 7. Threat Model

### What the Design Protects

| Risk | Why |
|------|-----|
| **Leak from a cloud server** | Your messages, contacts and files are on no server of ours |
| **Access without your permission** | ADB and Android ask you before the PC or the app gets access |

### What It Does Not Protect

| Risk | What to know |
|------|--------------|
| **Networks you do not trust** | App Mode is not encrypted. Use a USB cable with ADB Mode there |
| **Malware on the PC or the phone** | It can read what the app reads |
| **Someone at your unlocked PC** | They can use the app and see the stored data |
| **USB debugging** | A PC that you allowed has wide access to the phone |

### Recommendations

- Turn USB debugging off when you do not use it
- Allow only your own PCs for USB debugging
- Do not use App Mode in public Wi-Fi
- Keep the app, the PC and the phone up to date

---

## 8. Download Safety

- Download the app only from the [release page](https://github.com/Shrey113/Adb-Device-Manager/releases) or the Microsoft Store
- GitHub shows a SHA-256 checksum for every file. Compare it with your download if you want to be sure
- The setup file for Windows is not signed, so Windows SmartScreen can show a warning
- The macOS app is not notarized by Apple, so macOS asks before the first start

---

## Document Information

| | |
|---|---|
| **Last updated** | December 2026 |
| **Applies to** | ADB Device Manager 2.0 and 2.1, desktop app and companion app |

---

*For data and privacy, see [PRIVACY_POLICY.md](PRIVACY_POLICY.md). For libraries and connections, see [TRANSPARENCY_REPORT.md](TRANSPARENCY_REPORT.md).*
