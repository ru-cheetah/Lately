# LATELY - Setup Guide

Complete instructions to get LATELY running locally and deployed to Firebase.

## 🔧 Prerequisites

Before you begin, ensure you have:

- **Node.js** 14+ installed
- **npm** or **yarn** package manager
- **Expo CLI**: `npm install -g expo-cli`
- A **Firebase account** (free tier works)
- **Git** (optional, for version control)

## 📦 Installation

### Step 1: Install Project Dependencies

```bash
cd c:\Ruchitha\Me\2026\Lately\tryy-1
npm install
```

This installs:
- React Native & Expo
- Firebase SDK
- React Navigation
- Image picker libraries

### Step 2: Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Click "Create a new project"
3. Name it "LATELY" (or your choice)
4. Disable Google Analytics (optional)
5. Wait for project to initialize

### Step 3: Configure Firebase

#### A. Get Firebase Config

1. In Firebase Console, go to **Project Settings**
2. Find **Your apps** section
3. Register a **Web App** (click the `</>` icon)
4. Copy the config object

You'll get something like:
```javascript
{
  apiKey: "AIzaSyD...",
  authDomain: "lately-abc123.firebaseapp.com",
  projectId: "lately-abc123",
  storageBucket: "lately-abc123.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abc123def456"
}
```

#### B. Update Firebase Config File

Edit `src/config/firebase.js`:

```javascript
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: 'YOUR_API_KEY',           // ← Paste your API Key
  authDomain: 'YOUR_AUTH_DOMAIN',   // ← Paste your Auth Domain
  projectId: 'YOUR_PROJECT_ID',     // ← Paste your Project ID
  storageBucket: 'YOUR_STORAGE_BUCKET', // ← Paste your Storage Bucket
  messagingSenderId: 'YOUR_MESSAGING_SENDER_ID', // ← Paste Messaging Sender ID
  appId: 'YOUR_APP_ID',             // ← Paste your App ID
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;
```

### Step 4: Enable Authentication

1. In Firebase Console, go to **Authentication**
2. Click **"Get started"**
3. Select **"Email/Password"** provider
4. Toggle **"Enable"** and click **Save**

### Step 5: Create Firestore Database

1. In Firebase Console, go to **Firestore Database**
2. Click **"Create database"**
3. Choose **"Start in test mode"** (for development)
4. Select a region (closest to you)
5. Click **"Enable"**

### Step 6: Deploy Security Rules

1. In Firestore, go to **Rules** tab
2. Clear the default rules
3. Paste the contents of `firestore.rules`:

```javascript
rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth.uid == userId;
      
      match /eras/{eraId} {
        allow read, write: if request.auth.uid == userId;
        
        match /moments/{momentId} {
          allow read, write: if request.auth.uid == userId;
        }
      }
    }
    
    match /{document=**} {
      allow read, write: if false;
    }
  }
}
```

4. Click **"Publish"**

### Step 7: Set Up Firebase Storage

1. In Firebase Console, go to **Storage**
2. Click **"Get started"**
3. Choose **"Start in test mode"**
4. Select same region as Firestore
5. Click **"Done"**

The storage rules are pre-configured to allow authenticated uploads.

## 🚀 Running the App Locally

### Start the Dev Server

```bash
npm start
# or
expo start
```

You'll see output like:
```
To run the app with live reloading, choose one of the following:

› Press i │ open iOS simulator
› Press a │ open Android emulator
› Press w │ open web
› Press r │ reload app
› Press m │ toggle menu
```

### Test on Emulator

**For Android:**
```bash
npm run android
# or press 'a' in the terminal
```

**For iOS (macOS only):**
```bash
npm run ios
# or press 'i' in the terminal
```

### Test on Physical Device

1. Install **Expo Go** app:
   - [iOS App Store](https://apps.apple.com/us/app/expo-go/id1198753519)
   - [Android Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)

2. In terminal, scan the QR code with Expo Go

## 🧪 Testing the App

### Test Flow

1. **Welcome Screen**: Tap "Begin"
2. **Signup**: Create account with email/password
3. **Onboarding**: 
   - Select phase (e.g., "Soft")
   - Select tone (e.g., "Gentle")
4. **Create Era**: Enter era title, tap "Start this era"
5. **Home Screen**: See empty era
6. **Add Moment**:
   - Tap "+" button
   - Upload photo OR write text
   - Tap "Save moment"
7. **Close Era**:
   - Tap "Close" button
   - Add optional reflection
   - Confirm closure

## 🔒 Security Checklist

### Before Production

1. **Update Firebase Rules** - Switch from test mode to production rules:
   ```javascript
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /users/{userId} {
         allow read, write: if request.auth.uid == userId;
         match /eras/{eraId} {
           allow read, write: if request.auth.uid == userId;
           match /moments/{momentId} {
             allow read, write: if request.auth.uid == userId;
           }
         }
       }
     }
   }
   ```

2. **Enable Storage Rules** - In Storage > Rules:
   ```javascript
   rules_version = '2';
   service firebase.storage {
     match /b/{bucket}/o {
       match /users/{userId}/{allPaths=**} {
         allow read, write: if request.auth.uid == userId;
       }
     }
   }
   ```

3. **Disable Anonymous Authentication** - In Firebase Console > Authentication

4. **Enable Email Verification** (optional) - In Firebase Console > Authentication > Email Templates

## 🌐 Deployment (Optional)

### Build APK (Android)

```bash
eas build --platform android
```

### Build IPA (iOS)

```bash
eas build --platform ios
```

Learn more: [Expo Build Service](https://docs.expo.dev/build/introduction/)

## 📱 App Distribution

### iOS App Store

1. Create Apple Developer account
2. Use Expo's app building tool
3. Follow Apple submission guidelines

### Google Play Store

1. Create Google Play Developer account
2. Build APK with Expo
3. Upload and submit for review

## 🐛 Troubleshooting

### Firebase Connection Issues

**Problem**: "Firebase initialization error"
**Solution**: Verify `src/config/firebase.js` has correct credentials

### Image Upload Fails

**Problem**: Images don't save
**Solution**: 
- Check Storage bucket is created
- Verify permissions in Firebase Console
- Check device storage permissions

### Auth Errors

**Problem**: "User creation failed"
**Solution**:
- Ensure Email/Password auth is enabled
- Check email format is valid
- Try with different email address

### App Won't Start

**Problem**: Metro bundler errors
**Solution**:
```bash
npm install # Reinstall dependencies
npm start   # Clear cache and restart
```

## 📚 Useful Resources

- [Expo Documentation](https://docs.expo.dev)
- [Firebase Console](https://console.firebase.google.com)
- [React Navigation Docs](https://reactnavigation.org)
- [Firebase JavaScript SDK](https://firebase.google.com/docs/web)

## 💡 Development Tips

1. **Use Firebase Emulator** for offline development
2. **Enable Firestore offline persistence** for better UX
3. **Test security rules** before production
4. **Use Firebase Console to monitor usage**

## 🎯 Next Steps

1. ✅ Install dependencies
2. ✅ Create Firebase project
3. ✅ Configure Firebase credentials
4. ✅ Deploy Firestore rules
5. ✅ Run locally and test
6. ⬜ Deploy to app stores (when ready)

---

**Need help?** Check Firebase docs or open an issue on your repository.
