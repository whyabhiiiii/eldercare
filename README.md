# ElderCare

A mobile web prototype for older adults who want to manage appointments and medicines in English or Hindi. The home screen pairs large buttons with spoken prompts so users can choose how to navigate.

[View the project PDF](workflow_rishihood.pdf) · [Home screen](src/screens/HomeScreen.js) · [Voice commands](src/hooks/useVoiceRecognition.js)

> **Demo only.** This prototype cannot call an ambulance, reach a helpline or book a real appointment. Use sample information only.

## Try the interface

1. Open the home screen at phone width. Switch between English and Hindi.
2. Open the accessibility panel. Increase the text size, enable high contrast and compare the touch targets.
3. Choose **Book Appointment**, select a doctor and time, then review the sample confirmation.
4. Try the microphone with “medicine” or “दवाई” in a supported browser. The buttons also work without microphone access.

## Run locally

Use Node.js 20.19.4 or later and npm.

```sh
git clone https://github.com/whyabhiiiii/eldercare.git
cd eldercare
npm ci
npm run web
```

Open the address shown by Expo. For a static web build, run `npx expo export --platform web` and serve the contents of `dist/` from the site root.

## How it works

| Area | Implementation |
| --- | --- |
| Navigation | [React Navigation tabs](src/navigation/TabNavigator.js) and a separate reports screen |
| Language | [English and Hindi strings](src/i18n/) with a saved language preference |
| Accessibility | [Display settings](src/components/AccessibilityPanel.js) and [font scaling](src/hooks/useFontScale.js) |
| Voice | [Browser speech recognition](src/hooks/useVoiceRecognition.js) and Expo Speech for spoken responses |

The app uses Expo and React Native Web. Speech recognition and haptics depend on the browser and device.
