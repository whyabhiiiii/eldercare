# 🩺 ElderCare

> An accessible, voice-first healthcare companion app for elderly users — built with React Native & Expo.

[![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black?style=for-the-badge&logo=vercel)](https://dist-five-smoky-31.vercel.app)

---

## 🌍 Live Demo

**[👉 https://dist-five-smoky-31.vercel.app](https://dist-five-smoky-31.vercel.app)**

---

## 📱 Overview

**ElderCare** is a mobile application designed to simplify healthcare management for elderly individuals. It features a clean, large-touch UI, bilingual support (English & Hindi), voice navigation, and haptic feedback — making it usable for seniors regardless of technical experience.

---

## ✨ Features

| Feature | Description |
|---|---|
| 🏠 **Home Dashboard** | Quick access to all services with a friendly, card-based layout |
| 💊 **Medicine Tracker** | Schedule and track daily medications with reminders |
| 📅 **Appointments** | Book and manage doctor appointments |
| 📋 **Health Reports** | View and store health reports in one place |
| 👤 **Profile** | Manage personal and emergency contact information |
| 🎙️ **Voice FAB** | Floating voice assistant for hands-free navigation |
| ♿ **Accessibility Panel** | High contrast, large touch targets, and font scaling |
| 🌐 **Bilingual Support** | Full English & Hindi (i18n) translation |
| 📳 **Haptic Feedback** | Tactile responses for key interactions |
| 🚨 **Emergency Button** | One-tap emergency alert feature |

---

## 🗂️ Project Structure

```
eldercare/
├── src/
│   ├── screens/          # Main app screens
│   │   ├── HomeScreen.js
│   │   ├── AppointmentScreen.js
│   │   ├── MedicineScreen.js
│   │   ├── ReportsScreen.js
│   │   └── ProfileScreen.js
│   ├── components/       # Reusable UI components
│   │   ├── AccessibilityPanel.js
│   │   ├── BottomTabBar.js
│   │   ├── EmergencyButton.js
│   │   ├── FeatureCard.js
│   │   ├── MedicineCard.js
│   │   ├── ToastManager.js
│   │   ├── VoiceFAB.js
│   │   └── AppLoader.js
│   ├── hooks/            # Custom React hooks
│   │   ├── useAccessibility.js
│   │   ├── useAnimatedMount.js
│   │   ├── useFontScale.js
│   │   ├── useHaptic.js
│   │   └── useVoiceRecognition.js
│   ├── navigation/       # React Navigation setup
│   │   ├── RootNavigator.js
│   │   └── TabNavigator.js
│   ├── i18n/             # Localization
│   │   ├── en.js
│   │   ├── hi.js
│   │   └── index.js
│   └── theme/            # Design system
│       ├── colors.js
│       ├── spacing.js
│       └── typography.js
├── assets/               # Images and icons
├── App.js
├── index.js
└── app.json
```

---

## 🛠️ Tech Stack

- **Framework:** [React Native](https://reactnative.dev/) + [Expo](https://expo.dev/) `~54`
- **Navigation:** React Navigation v7 (Bottom Tabs + Native Stack)
- **Fonts:** Outfit (Latin), Noto Sans Devanagari (Hindi) via `@expo-google-fonts`
- **Animations:** React Native Reanimated v4
- **Storage:** AsyncStorage (settings persistence)
- **Localization:** i18n-js
- **Speech:** expo-speech
- **Haptics:** expo-haptics

---

## 🚀 Getting Started

### Prerequisites

- Node.js ≥ 18
- [Expo CLI](https://docs.expo.dev/get-started/installation/)
- iOS Simulator / Android Emulator **or** the [Expo Go](https://expo.dev/client) app on your phone

### Installation

```bash
# Clone the repo
git clone https://github.com/whyabhiiiii/eldercare.git
cd eldercare

# Install dependencies
npm install

# Start the dev server
npx expo start
```

Then scan the QR code in your terminal with the **Expo Go** app, or press `i` for iOS / `a` for Android simulator.

---

## ♿ Accessibility

ElderCare is built with seniors in mind:

- **Large touch targets** for easier tapping
- **High contrast mode** for low-vision users
- **Scalable fonts** — adjustable from the accessibility panel
- **Voice navigation** — navigate the app without touching the screen
- **Haptic feedback** for every key interaction

---

## 🌐 Localization

The app supports **English** and **Hindi**. Language can be toggled from the Profile screen. All UI strings are managed in `src/i18n/`.

---

## 📌 Changelog

| Version | Notes |
|---|---|
| `beta 1.0` | Core app foundation — navigation, screens, theming, and config |
| `beta 1.1` | Assets, full src directory — components, hooks, i18n, and workflow |

---

## 👨‍💻 Author

**Abhishek Kumar** — [@whyabhiiiii](https://github.com/whyabhiiiii)

---

## 📄 License

This project is for academic and demonstration purposes.
