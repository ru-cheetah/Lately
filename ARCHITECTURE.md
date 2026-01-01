# LATELY Project Structure & Architecture

## 📂 Complete File Structure

```
LATELY/
├── src/
│   ├── config/
│   │   └── firebase.js                 # Firebase SDK initialization
│   │
│   ├── screens/
│   │   ├── WelcomeScreen.js            # Intro screen
│   │   ├── LoginScreen.js              # User login
│   │   ├── SignupScreen.js             # User registration
│   │   ├── OnboardingScreen.js         # Phase + tone selection
│   │   ├── CreateEraScreen.js          # Create new era
│   │   ├── HomeScreen.js               # View active era & moments
│   │   ├── AddMomentScreen.js          # Add photo or text
│   │   └── CloseEraScreen.js           # Close era & reflection
│   │
│   ├── services/
│   │   ├── authService.js              # Authentication (login, signup, logout)
│   │   ├── firestoreService.js         # Firestore CRUD operations
│   │   └── storageService.js           # Firebase Storage uploads
│   │
│   ├── context/
│   │   └── AuthContext.js              # Global auth & user state
│   │
│   ├── constants/
│   │   ├── colors.js                   # Color palette
│   │   ├── typography.js               # Font sizes & weights
│   │   └── themes.js                   # Phase & tone options
│   │
│   └── navigation/
│       └── RootNavigator.js            # Stack navigation setup
│
├── App.js                              # App entry point
├── app.json                            # Expo configuration
├── package.json                        # Dependencies
├── .env                                # Firebase credentials (local)
├── .env.example                        # Firebase credentials template
├── .gitignore                          # Git ignore rules
├── firestore.rules                     # Firestore security rules
├── README.md                           # Main documentation
├── SETUP.md                            # Setup & deployment guide
└── IMPLEMENTATION.md                   # Detailed API documentation
```

## 🏗 Architecture Overview

### Layer 1: Entry Point
```
App.js
  └── Wraps AuthProvider
      └── Provides RootNavigator
```

### Layer 2: Context (State Management)
```
AuthContext.js
  - user: Firebase User object
  - userProfile: Firestore user document
  - loading: Initial load state
```

### Layer 3: Navigation
```
RootNavigator.js
  ├── AuthStack (not logged in)
  │   ├── Welcome
  │   ├── Login
  │   └── Signup
  ├── EraSetupStack (logged in, no active era)
  │   ├── Onboarding
  │   └── CreateEra
  └── AppStack (logged in with active era)
      ├── Home
      ├── AddMoment
      └── CloseEra
```

### Layer 4: Screens (UI Components)
```
Each screen:
  - Uses hooks (useState, useContext, useEffect)
  - Calls services for data operations
  - Displays UI with React Native components
  - Handles user interactions
```

### Layer 5: Services (Business Logic)
```
authService.js
  └── Firebase Auth SDK

firestoreService.js
  └── Firestore SDK

storageService.js
  └── Firebase Storage SDK
```

### Layer 6: External Services
```
Firebase (Backend)
  ├── Authentication
  ├── Firestore Database
  └── Storage
```

## 🔄 Data Flow Patterns

### Pattern 1: Authentication Flow
```
AuthContext (on mount)
  ↓ subscribes to onAuthStateChange
Firebase Auth
  ↓ emits user changes
AuthContext updates
  ↓ user & loading state
RootNavigator checks state
  ↓ navigates to appropriate stack
```

### Pattern 2: Create Data Flow
```
Screen (user action)
  ↓ calls service method
Service
  ↓ calls Firebase SDK
Firebase
  ↓ writes to database/storage
Service returns result
  ↓ screen updates UI
  ↓ navigation changes (if needed)
```

### Pattern 3: Read Data Flow
```
Screen (on mount)
  ↓ calls useEffect
Service
  ↓ queries Firebase
Firebase returns data
  ↓ service returns data
Screen sets state
  ↓ UI re-renders
```

## 🗂 File Responsibilities

### src/config/firebase.js
- Initialize Firebase app
- Export auth, db, storage instances
- Contains Firebase credentials

### src/screens/*.js
- React component for one screen
- Local state management (useState)
- User interactions (onPress, onChange)
- Calls services for data operations
- Handles loading and errors

### src/services/authService.js
- Wrapper around Firebase Auth SDK
- Exported functions (login, signup, logout)
- Error handling and validation
- Returns promises

### src/services/firestoreService.js
- Wrapper around Firestore SDK
- CRUD operations for users, eras, moments
- Query operations (getActiveEra, etc)
- Automatic timestamps with serverTimestamp()
- Error handling and validation

### src/services/storageService.js
- Wrapper around Firebase Storage SDK
- Image upload and retrieval
- URL generation for Firestore links
- Error handling for network issues

### src/context/AuthContext.js
- Global state provider (Context API)
- Listens to Firebase Auth changes
- Manages user and profile data
- Used by screens via useContext hook

### src/constants/colors.js
- Color palette for consistent styling
- Used throughout all screens

### src/constants/typography.js
- Font sizes and weights
- Used throughout all screens

### src/constants/themes.js
- Phase options (soft, reset, exploring, etc)
- Tone options (gentle, playful)
- Suggested era titles

### src/navigation/RootNavigator.js
- Sets up React Navigation
- Three stack navigators based on auth state
- Manages navigation between screens

## 🔐 Security Architecture

### Firebase Authentication
- Email/password authentication
- Firebase manages user sessions
- AuthContext listens to state changes

### Firestore Security Rules
- Per-user data isolation (`request.auth.uid == userId`)
- Read/write only own data
- Closed eras cannot be modified
- All collections require authentication

### Storage Security
- Images stored in `users/{userId}/eras/{eraId}/moments/{momentId}/`
- Only authenticated users can upload
- URLs generated on demand

## 📊 Database Schema

### Firestore Structure
```
users/
├── {userId}/
│   ├── email: string
│   ├── displayName: string
│   ├── currentEraId: string | null
│   ├── createdAt: timestamp
│   ├── updatedAt: timestamp
│   └── eras/
│       ├── {eraId}/
│       │   ├── title: string
│       │   ├── phase: string
│       │   ├── tone: string
│       │   ├── isActive: boolean
│       │   ├── reflection: string
│       │   ├── createdAt: timestamp
│       │   ├── closedAt: timestamp
│       │   ├── updatedAt: timestamp
│       │   └── moments/
│       │       └── {momentId}/
│       │           ├── text: string
│       │           ├── imageUrl: string
│       │           └── createdAt: timestamp
```

### Storage Structure
```
gs://bucket/
└── users/
    └── {userId}/
        └── eras/
            └── {eraId}/
                └── moments/
                    └── {momentId}/
                        └── image.jpg
```

## 🎯 Key Design Decisions

### 1. Context API for State Management
- Simple and built into React
- Avoids prop drilling
- AuthContext provides global auth state

### 2. Service Layer Pattern
- Separates business logic from UI
- Easier to test and maintain
- Easy to swap implementations

### 3. Stack-Based Navigation
- Simple and linear flow
- Matches app's mental model
- Clear auth state transitions

### 4. Subcollections for Eras & Moments
- Organized database structure
- Easier permission scoping
- Better for future pagination

### 5. Firestore for Real-Time Sync
- Simple authentication integration
- Built-in security rules
- No backend server needed

### 6. Firebase Storage for Images
- Scalable image hosting
- CDN delivery
- Integrated with Firestore

## 📦 Dependency Tree

```
App.js
  ├── AuthProvider (AuthContext.js)
  │   └── AuthContext value
  │       ├── authService.js
  │       ├── firestoreService.js
  │       └── Firebase SDK
  └── RootNavigator (navigation/RootNavigator.js)
      ├── AuthStack (LoginScreen, SignupScreen, etc)
      ├── EraSetupStack (OnboardingScreen, CreateEraScreen)
      └── AppStack (HomeScreen, AddMomentScreen, CloseEraScreen)
          └── Services (authService, firestoreService, storageService)
              └── Firebase SDK
```

## 🔧 Development Workflow

### To Add a New Feature

1. **Create Screen** → `src/screens/NewScreen.js`
2. **Add Service Methods** → `src/services/*.js`
3. **Update Navigation** → `src/navigation/RootNavigator.js`
4. **Add Constants** (if needed) → `src/constants/*.js`
5. **Test Flow** → Run and test complete user flow
6. **Update Docs** → Update README or IMPLEMENTATION.md

### To Modify Data Structure

1. **Update Firestore** → Change document structure in service
2. **Update Rules** → Update `firestore.rules`
3. **Update Services** → Change methods in `firestoreService.js`
4. **Update Screens** → Update screens that use the data

### To Change Styling

1. **Update Colors** → `src/constants/colors.js`
2. **Update Typography** → `src/constants/typography.js`
3. **Update Screens** → Modify StyleSheet in relevant screens

## 🚀 Deployment Checklist

- [ ] Update Firebase credentials in `.env`
- [ ] Deploy Firestore security rules
- [ ] Enable Email/Password authentication
- [ ] Create Firebase Storage bucket
- [ ] Test complete user flow
- [ ] Test on iOS and Android
- [ ] Build and submit to app stores

## 📚 Key Technologies

| Technology | Purpose |
|-----------|---------|
| React Native | Mobile UI framework |
| Expo | Development & build platform |
| Firebase Auth | User authentication |
| Firestore | Database |
| Firebase Storage | Image hosting |
| React Navigation | Screen navigation |
| Context API | State management |

---

This architecture is designed for:
- **Simplicity** - Easy to understand and modify
- **Scalability** - Can add features without major refactoring
- **Security** - Firebase rules enforce per-user privacy
- **Maintainability** - Clear separation of concerns
- **Performance** - Minimal re-renders and efficient queries

The MVP is intentionally simple and focused. As the app grows, you may consider:
- Redux for more complex state
- React Query for data fetching
- TypeScript for type safety
- Modularized components library
