JARVIS PWA — ANDROID INSTALLATION

WHAT THIS STARTER DOES
- Futuristic JARVIS-style mobile interface
- Text chat interface
- Browser speech recognition (supported browsers only)
- Spoken replies using Android/browser text-to-speech
- Basic local commands: time, date, open YouTube, Google, WhatsApp
- PWA manifest and service worker for installation/offline app shell

IMPORTANT LIMITATION
This is a working starter interface, not yet a full ChatGPT-like AI. It does not include a private AI backend. Do not put an OpenAI/API secret key in index.html or any browser JavaScript. A secure backend/proxy is needed for full AI chat.

HOW TO INSTALL ON ANDROID
1. Upload the contents of this folder to a static HTTPS host (for example, a GitHub Pages site).
2. Open the published HTTPS website in Google Chrome on Android.
3. Open Chrome menu (⋮) and choose "Install app" or "Add to Home screen".
4. Confirm. Launch JARVIS from your home screen.
5. Allow microphone permission when Chrome asks.
6. For voice recognition, use Chrome and an internet connection. Availability depends on Android/browser speech services.

GITHUB PAGES QUICK ROUTE
1. Sign in to GitHub and create a new public repository named jarvis-pwa.
2. Upload index.html, manifest.webmanifest, sw.js, icon.svg.
3. Open repository Settings > Pages.
4. Under Build and deployment, choose Deploy from a branch, select main and /(root), then Save.
5. Wait for GitHub Pages to publish. Open the HTTPS URL on your Android phone.

LOCAL TEST
A PWA install requires HTTPS (or localhost). Opening index.html directly as a file will not enable installation or service worker.

NEXT DEVELOPMENT STEP
To enable full AI responses, deploy a small backend that keeps your API key server-side, then connect this front-end to that backend. Phone-level actions such as sending messages, reading private notifications, or controlling other apps require Android permissions/native integration and cannot be done by a normal PWA.
