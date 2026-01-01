# LATELY - Mobile-First MVP

A private, gentle place to capture life moments without pressure. LATELY is an emotionally safe space for reflecting on life phases ("eras") and preserving memories.

## 🎯 Core Principles

- **Private by default** - All data is user-private, encrypted at rest
- **One active "era" at a time** - Focus on one life phase
- **Gentle language** - Warm, non-judgmental communication
- **Calm UX** - Slow, minimal, and safe interactions

## 🛠 Tech Stack

- **Frontend**: React Native (Expo)
- **Backend**: Firebase (Authentication, Firestore, Storage)
- **Platform**: Mobile-first (Android & iOS)

## 📁 Project Structure

```
src/
├── config/          # Firebase configuration
├── screens/         # All app screens (7 screens)
├── services/        # Firebase & storage services
├── context/         # Auth state management
├── navigation/      # Navigation setup
└── constants/       # Colors, typography, themes
```

## 🚀 Getting Started

### Prerequisites

- Node.js 14+
- Expo CLI: `npm install -g expo-cli`
- Firebase project set up

### Installation

```bash
cd tryy-1
npm install
```

### Firebase Setup

1. Create a Firebase project at https://console.firebase.google.com
2. Update `src/config/firebase.js` with your credentials:

```javascript
const firebaseConfig = {
  apiKey: 'YOUR_API_KEY',
  authDomain: 'YOUR_AUTH_DOMAIN',
  projectId: 'YOUR_PROJECT_ID',
  storageBucket: 'YOUR_STORAGE_BUCKET',
  messagingSenderId: 'YOUR_MESSAGING_SENDER_ID',
  appId: 'YOUR_APP_ID',
};
```

3. Deploy Firestore security rules from `firestore.rules`
4. Enable Email/Password authentication in Firebase Console

### Run the App

```bash
npm start
# or
expo start
```

Then:
- Press `i` for iOS simulator
- Press `a` for Android emulator
- Scan QR code with Expo Go app on device

## 📱 Core Screens

### 1. Welcome Screen
- Emotional framing: "A place to hold your life — gently"
- Single "Begin" button

### 2. Onboarding Flow
- **Question 1**: What phase are you in? (Soft, Reset, Exploring, Healing, Playful)
- **Question 2**: How should this feel? (Gentle, Playful)
- Results prefill era creation

### 3. Create Era Screen
- Title input with suggested placeholders
- Display selected phase and tone
- "Start this era" button

### 4. Home Screen
- Era title and moment count
- Minimal moment grid (Pinterest-style, 2-column)
- Floating "+" button to add moments
- "Close" button for era closure

### 5. Add Moment Flow
- **Step 1**: Photo upload (camera or gallery)
- **Step 2**: Text input (optional)
- Memory prompt: "What did you want to remember?"

### 6. Close Era Screen
- Confirmation with gentle language
- Optional reflection input
- Era becomes read-only after closing
- Prompts to create new era

### 7. Login/Signup Screens
- Email and password authentication
- Gentle error handling

## 🗄 Data Model (Firestore)

```
users/
├── {userId}/
│   ├── email: string
│   ├── displayName: string
│   ├── currentEraId: string (null when no active era)
│   ├── createdAt: timestamp
│   ├── updatedAt: timestamp
│   └── eras/
│       ├── {eraId}/
│       │   ├── title: string
│       │   ├── phase: string (soft, reset, exploring, healing, playful)
│       │   ├── tone: string (gentle, playful)
│       │   ├── isActive: boolean (only ONE per user = true)
│       │   ├── reflection: string (set when closing)
│       │   ├── createdAt: timestamp
│       │   ├── closedAt: timestamp (when era closes)
│       │   ├── updatedAt: timestamp
│       │   └── moments/
│       │       └── {momentId}/
│       │           ├── text: string
│       │           ├── imageUrl: string (Firebase Storage URL)
│       │           ├── createdAt: timestamp
```

## 🔐 Security Rules

- **Authentication**: Required for all operations
- **Per-user isolation**: Users can only access their own data
- **Read-only closed eras**: Cannot modify eras with `isActive = false`
- **Image storage**: Organized by userId/eraId/momentId

See `firestore.rules` for complete security rules.

## 📸 Image Handling

- Upload to Firebase Storage
- Path structure: `users/{userId}/eras/{eraId}/moments/{momentId}/image.jpg`
- No image editing or filters required
- Automatic URL storage in Firestore

## 🎨 UI/UX Design

### Colors
- Background: `#FEFDFB` (warm white)
- Accent: `#D4A574` (warm tan)
- Text: `#3C3C38` (dark gray)
- Soft grays for non-intrusive UI

### Typography
- **Sizes**: xs(12), sm(14), base(16), lg(18), xl(24), xxl(32)
- **Weights**: Light, Regular, Medium, Semibold, Bold
- **Tone**: Calm, human, warm

### Components
- Soft rounded corners (8px)
- Plenty of white space
- No animations beyond subtle transitions
- Gentle shadows only

## 🔗 Services

### `authService.js`
- `signup(email, password)` - Create account
- `login(email, password)` - Login
- `logout()` - Logout
- `onAuthStateChange(callback)` - Listen to auth changes

### `firestoreService.js`
- User profile management
- Era CRUD operations (create, read, update, close)
- Moment CRUD operations
- Automatic timestamps

### `storageService.js`
- `uploadImage(userId, eraId, momentId, imageUri)` - Upload to Firebase Storage
- `getImageDownloadUrl(userId, eraId, momentId)` - Get public URL

## 🧩 Context API

### `AuthContext`
- Manages current user and auth state
- Provides userProfile with currentEraId
- Automatic user profile creation on signup

## 📋 Key Flows

### User Signup to First Era
1. Signup screen → Create account
2. Auto-create user profile
3. Onboarding (phase + tone)
4. Create era screen
5. Home screen with active era

### Adding a Moment
1. Home screen → Tap "+"
2. Choose photo OR write text
3. Save to Firestore + Storage
4. Refresh moment grid

### Closing an Era
1. Home screen → Tap "Close"
2. Optional reflection input
3. Confirmation dialog
4. Set `isActive = false`
5. Return to Onboarding for new era

## 🚧 Development Notes

- All screens use `SafeAreaView` for safe zone handling
- Error handling with `Alert` dialogs
- Loading states with `ActivityIndicator`
- Images loaded from Firebase Storage URLs
- Moment grid responsive (2-column on mobile)

## 🔄 Navigation Stack

```
Auth Stack (when not logged in)
├── Welcome
├── Login
└── Signup

Era Setup Stack (when logged in but no active era)
├── Onboarding
└── CreateEra

App Stack (when logged in with active era)
├── Home
├── AddMoment
└── CloseEra
```

## 📦 Dependencies

- `firebase` - Backend services
- `@react-navigation/native` - Navigation
- `@react-navigation/stack` - Stack navigation
- `react-native-screens` - Navigation performance
- `react-native-safe-area-context` - Safe zone handling
- `react-native-image-picker` - Image selection
- `expo-image-picker` - Camera/gallery access

## 🛡 Privacy & Security

- No data is shared or sold
- All user data is private by default
- Firebase security rules enforce per-user access
- Images stored securely in Firebase Storage
- Authentication tokens managed by Firebase

## 🎓 Philosophy

LATELY is designed to be:
- **Guilt-free**: No performance pressure
- **Reflective**: Focused on memory and meaning
- **Gentle**: Warm, encouraging language
- **Personal**: Completely private
- **Minimal**: No dashboards, charts, or social features

This is a **place**, not a **product**.

---

For issues or questions, refer to Firebase documentation or check your Firebase console logs.
