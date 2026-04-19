# NTabby — Setup Guide

## 1. Install dependencies
```bash
npm install
```

## 2. Create a Firebase project
1. Go to https://console.firebase.google.com
2. Click **Add project** → name it (e.g. `ntabby`)
3. Disable Google Analytics (optional) → **Create project**

## 3. Set up Firestore
1. In your Firebase project, go to **Build → Firestore Database**
2. Click **Create database** → choose **Start in test mode** → select a region → **Done**

## 4. Register a Web App
1. Go to **Project Settings** (gear icon) → **Your apps** → click the Web (`</>`) icon
2. Register the app (name it `ntabby`)
3. Copy the `firebaseConfig` values shown

## 5. Create your .env file
```bash
cp .env.example .env
```
Fill in `.env` with your Firebase config values:
```
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
```

## 6. Run locally
```bash
npm run dev
```
Open http://localhost:5173 in your browser.

## 7. Deploy to Firebase Hosting
```bash
# Install Firebase CLI (once)
npm install -g firebase-tools

# Login
firebase login

# Update .firebaserc with your project ID
# (replace "your-firebase-project-id" with your actual project ID)

# Build and deploy
npm run build
firebase deploy
```
After deploy, Firebase gives you a URL like `https://ntabby-xxxxx.web.app` — share this with your family!

## 8. Create boards
- Click **Create New Board** on the home page
- Name it (e.g. "Family", "Friends")
- Copy the board URL from the share bar and send to family

## Firestore Security (optional)
The default "test mode" rules allow all reads/writes for 30 days.
For long-term use, update your Firestore rules to:
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if true;
    }
  }
}
```
This keeps the app open (no login required) permanently.
