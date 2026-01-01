# LATELY - Implementation Guide

Detailed documentation of all screens, services, and features.

## 📋 Table of Contents

1. [Screens Overview](#screens-overview)
2. [Services Documentation](#services-documentation)
3. [Data Flows](#data-flows)
4. [Component Patterns](#component-patterns)
5. [Error Handling](#error-handling)

---

## 🎬 Screens Overview

### 1. WelcomeScreen

**Purpose**: Emotional framing and app introduction

**Location**: `src/screens/WelcomeScreen.js`

**Props**:
- `navigation` - React Navigation object

**Features**:
- Large, centered text: "A place to hold your life — gently."
- Subtitle: "No pressure. No performance. Just moments."
- Single "Begin" button
- Warm, minimalist design

**Navigation**: 
- "Begin" → `LoginScreen`

---

### 2. LoginScreen

**Purpose**: User authentication (login)

**Location**: `src/screens/LoginScreen.js`

**Props**:
- `navigation` - React Navigation object

**State**:
```javascript
{
  email: string,
  password: string,
  loading: boolean
}
```

**Features**:
- Email input (text field)
- Password input (secure)
- "Log in" button
- "Sign up" link at bottom
- Error alerts

**Logic**:
1. User enters email + password
2. Calls `authService.login(email, password)`
3. Firebase handles authentication
4. AuthContext updates `user` state
5. If `currentEraId` exists, goes to Home
6. If no `currentEraId`, goes to Onboarding

**Navigation**:
- "Log in" → Auto-navigate via AuthContext
- "Sign up" → `SignupScreen`

---

### 3. SignupScreen

**Purpose**: User registration

**Location**: `src/screens/SignupScreen.js`

**Props**:
- `navigation` - React Navigation object

**State**:
```javascript
{
  email: string,
  password: string,
  confirmPassword: string,
  loading: boolean
}
```

**Features**:
- Email input
- Password input (secure)
- Confirm password input
- Password validation (min 6 chars, must match)
- Error alerts

**Logic**:
1. User enters email + password (x2)
2. Validates password length and match
3. Calls `authService.signup(email, password)`
4. Calls `firestoreService.createUserProfile(userId, { email })`
5. Auto-navigates to Onboarding

**Navigation**:
- "Sign up" → `OnboardingScreen`
- "Log in" → `LoginScreen`

---

### 4. OnboardingScreen

**Purpose**: Collect phase and tone preferences

**Location**: `src/screens/OnboardingScreen.js`

**Props**:
- `navigation` - React Navigation object

**State**:
```javascript
{
  step: 1 | 2,
  phase: string | null,  // 'soft' | 'reset' | 'exploring' | 'healing' | 'playful'
  tone: string | null    // 'gentle' | 'playful'
}
```

**Step 1 - Phase Selection**:
- Title: "What kind of phase are you in right now?"
- Options: Soft, Reset, Exploring, Healing, Playful
- Selection highlighted with accent color + border

**Step 2 - Tone Selection**:
- Title: "How should this feel?"
- Options: Gentle, Playful
- Selection highlighted with accent color + border

**Features**:
- Two-step flow with visual progress
- "Next" button (disabled until selection)
- "Back" button on step 2
- Touch-enabled options

**Navigation**:
- Next → `CreateEraScreen` with `{ phase, tone }`

---

### 5. CreateEraScreen

**Purpose**: Create first active era

**Location**: `src/screens/CreateEraScreen.js`

**Props**:
- `navigation` - React Navigation object
- `route.params` - `{ phase, tone }`

**State**:
```javascript
{
  title: string,
  loading: boolean
}
```

**Features**:
- Text input for era title (multiline)
- 6 suggested placeholder titles (clickable)
- Display phase and tone from onboarding
- "Start this era" button

**Suggested Titles**:
```
- "A quiet beginning"
- "Finding my rhythm"
- "Learning to breathe again"
- "Unfolding slowly"
- "Gentle transitions"
- "Small moments matter"
```

**Logic**:
1. User enters or selects title
2. Calls `firestoreService.createEra(userId, { title, phase, tone })`
3. Sets `isActive = true` in Firestore
4. Calls `updateUserCurrentEra(userId, eraId)`
5. Updates AuthContext `userProfile.currentEraId`
6. Auto-navigates to Home

**Navigation**:
- "Start this era" → `HomeScreen`

---

### 6. HomeScreen

**Purpose**: Display active era and moments

**Location**: `src/screens/HomeScreen.js`

**Props**:
- `navigation` - React Navigation object

**State**:
```javascript
{
  era: {
    id: string,
    title: string,
    phase: string,
    tone: string,
    isActive: boolean
  } | null,
  moments: Array<{
    id: string,
    text: string,
    imageUrl: string,
    createdAt: timestamp
  }>,
  loading: boolean
}
```

**Features**:
- Era title (large, top)
- Moment count (e.g., "5 moments")
- Close button (subtle, top-right)
- 2-column moment grid (Pinterest-style)
- Each moment card shows:
  - Image (if exists)
  - Text snippet (if exists)
  - Rounded corners, soft shadow
- Floating action button (+) in bottom-right
- Empty state message if no moments

**Logic**:
1. On mount, load active era from Firestore
2. Load all moments for that era
3. Reverse order (newest first)
4. Real-time sync from AuthContext

**Navigation**:
- "+" button → `AddMomentScreen` with `{ eraId }`
- "Close" button → `CloseEraScreen` with `{ eraId }`

---

### 7. AddMomentScreen

**Purpose**: Capture photo or text moment

**Location**: `src/screens/AddMomentScreen.js`

**Props**:
- `navigation` - React Navigation object
- `route.params` - `{ eraId }`

**State**:
```javascript
{
  step: 1 | 2,
  image: string | null,     // Image URI
  text: string,
  loading: boolean
}
```

**Step 1 - Photo Selection**:
- Title: "What did you want to remember?"
- "📸 Add a photo" button
- Camera options: Camera or Gallery
- Image preview (if selected)
- "Remove" button (on preview)
- Divider with "or"
- "✍️ Write something" button

**Step 2 - Text Entry**:
- Multiline text input
- Placeholder: "Write your thoughts..."
- "Back to photo" button
- "Save moment" button

**Features**:
- Two-step flow (photo or text)
- Image preview with removal
- Both photo AND text can be saved together
- Camera/gallery integration
- Error handling for permissions

**Logic**:
1. User selects photo or skips to text
2. If photo:
   - Call `ImagePicker.launchCameraAsync()` or `launchImageLibraryAsync()`
   - Store URI in state
3. If text:
   - Call `firestoreService.createMoment(userId, eraId, { text })`
4. If both:
   - Create moment first
   - Upload image to Storage
   - Update moment with imageUrl
5. Navigate back to Home

**Navigation**:
- "Back" → `HomeScreen`
- "Save moment" → `HomeScreen` (after save)

---

### 8. CloseEraScreen

**Purpose**: Close active era with reflection

**Location**: `src/screens/CloseEraScreen.js`

**Props**:
- `navigation` - React Navigation object
- `route.params` - `{ eraId }`

**State**:
```javascript
{
  reflection: string,
  loading: boolean,
  showConfirm: boolean
}
```

**Step 1 - Reflection Input**:
- Title: "Close era?"
- Subtitle: "This era feels full. Would you like to close it?"
- Optional reflection text input
- Placeholder: "What changed for you during this era?"
- Note: "💭 This reflection will be saved with your era."
- "Close this era" button

**Step 2 - Confirmation**:
- Confirmation title: "Close this era?"
- Confirmation text (warning about read-only)
- "Keep it open" button
- "Yes, close it" button

**Logic**:
1. User enters optional reflection
2. Clicks "Close this era"
3. Shows confirmation dialog
4. On confirm:
   - Calls `firestoreService.closeEra(userId, eraId, reflection)`
   - Sets `isActive = false`
   - Saves reflection
   - Sets `currentEraId = null` in user profile
   - Auto-navigates to Onboarding

**Navigation**:
- "Back" (top) → `HomeScreen`
- "Not yet" (bottom) → `HomeScreen`
- "Yes, close it" → `OnboardingScreen`

---

## 🔗 Services Documentation

### authService.js

**Purpose**: Handle Firebase authentication

```javascript
// Sign up new user
authService.signup(email, password)
  → Promise<User>
  → Throws: FirebaseError

// Log in existing user
authService.login(email, password)
  → Promise<User>
  → Throws: FirebaseError

// Log out current user
authService.logout()
  → Promise<void>

// Listen to auth state changes
authService.onAuthStateChange(callback)
  → Function (unsubscribe)
  → callback(user: User | null)

// Get current logged-in user
authService.getCurrentUser()
  → User | null
```

**Example Usage**:
```javascript
// Sign up
try {
  const user = await authService.signup('user@example.com', 'password123');
  console.log('User created:', user.uid);
} catch (error) {
  console.error('Signup failed:', error.message);
}

// Listen to auth state
useEffect(() => {
  const unsubscribe = authService.onAuthStateChange((user) => {
    if (user) {
      console.log('User logged in:', user.uid);
    } else {
      console.log('User logged out');
    }
  });
  return unsubscribe; // Clean up listener
}, []);
```

---

### firestoreService.js

**Purpose**: Handle Firestore database operations

#### User Profile Operations

```javascript
// Create user profile
firestoreService.createUserProfile(userId, userData)
  → Promise<void>
  → userData: { email, displayName, ... }

// Get user profile
firestoreService.getUserProfile(userId)
  → Promise<UserProfile | null>
  → UserProfile: { email, displayName, currentEraId, ... }

// Update user's current era
firestoreService.updateUserCurrentEra(userId, eraId)
  → Promise<void>
```

#### Era Operations

```javascript
// Create new era
firestoreService.createEra(userId, eraData)
  → Promise<string> (eraId)
  → eraData: { title, phase, tone }

// Get active era
firestoreService.getActiveEra(userId)
  → Promise<Era | null>
  → Era: { id, title, phase, tone, isActive, createdAt, ... }

// Get all eras for user
firestoreService.getAllEras(userId)
  → Promise<Array<Era>>

// Update era (for any field)
firestoreService.updateEra(userId, eraId, data)
  → Promise<void>

// Close era (set isActive = false)
firestoreService.closeEra(userId, eraId, reflection)
  → Promise<void>
```

#### Moment Operations

```javascript
// Create moment
firestoreService.createMoment(userId, eraId, momentData)
  → Promise<string> (momentId)
  → momentData: { text, imageUrl }

// Get all moments for era
firestoreService.getMoments(userId, eraId)
  → Promise<Array<Moment>>
  → Moment: { id, text, imageUrl, createdAt }

// Delete moment
firestoreService.deleteMoment(userId, eraId, momentId)
  → Promise<void>
```

**Example Usage**:
```javascript
// Create era
const eraId = await firestoreService.createEra(user.uid, {
  title: 'A quiet beginning',
  phase: 'soft',
  tone: 'gentle'
});

// Get active era
const activeEra = await firestoreService.getActiveEra(user.uid);
console.log('Active era:', activeEra.title);

// Add moment
const momentId = await firestoreService.createMoment(user.uid, eraId, {
  text: 'Today was peaceful',
  imageUrl: ''
});

// Close era
await firestoreService.closeEra(user.uid, eraId, 'Learned a lot');
```

---

### storageService.js

**Purpose**: Handle Firebase Storage operations

```javascript
// Upload image to Firebase Storage
storageService.uploadImage(userId, eraId, momentId, imageUri)
  → Promise<string> (downloadURL)

// Get image download URL
storageService.getImageDownloadUrl(userId, eraId, momentId)
  → Promise<string | null>
```

**Storage Path Structure**:
```
gs://bucket/users/{userId}/eras/{eraId}/moments/{momentId}/image.jpg
```

**Example Usage**:
```javascript
// Upload image
const imageUrl = await storageService.uploadImage(
  user.uid,
  eraId,
  momentId,
  'file:///path/to/image.jpg'
);

// Use URL in Firestore
await firestoreService.updateMoment(user.uid, eraId, momentId, {
  imageUrl
});
```

---

## 🔄 Data Flows

### Flow 1: User Signup & First Era

```
SignupScreen
  ↓ (authService.signup)
Firebase Auth
  ↓ (firestoreService.createUserProfile)
Firestore: users/{userId}
  ↓ (auto-navigate via AuthContext)
OnboardingScreen
  ↓ (user selects phase + tone)
CreateEraScreen
  ↓ (firestoreService.createEra)
Firestore: users/{userId}/eras/{eraId}
  ↓ (firestoreService.updateUserCurrentEra)
Firestore: users/{userId}.currentEraId = eraId
  ↓
HomeScreen (via AuthContext change)
```

### Flow 2: Adding a Moment

```
HomeScreen (+button)
  ↓
AddMomentScreen
  ↓ (user selects photo)
ImagePicker.launchCameraAsync()
  ↓ (user writes optional text)
HomeScreen (user taps Save)
  ↓ (firestoreService.createMoment)
Firestore: users/{userId}/eras/{eraId}/moments/{momentId}
  ↓ (storageService.uploadImage)
Firebase Storage
  ↓ (firestoreService.updateMoment)
Firestore: moments/{momentId}.imageUrl = URL
  ↓
HomeScreen (reload moments)
```

### Flow 3: Closing an Era

```
HomeScreen (Close button)
  ↓
CloseEraScreen
  ↓ (user enters reflection)
  ↓ (user confirms)
  ↓ (firestoreService.closeEra)
Firestore: users/{userId}/eras/{eraId}.isActive = false
Firestore: users/{userId}/eras/{eraId}.reflection = ...
  ↓ (firestoreService.updateUserCurrentEra null)
Firestore: users/{userId}.currentEraId = null
  ↓ (AuthContext updates)
OnboardingScreen (ready for new era)
```

---

## 🧩 Component Patterns

### Pattern 1: Loading State

```javascript
const [loading, setLoading] = useState(false);

const handleAction = async () => {
  setLoading(true);
  try {
    // Do async operation
    await someAsyncFn();
  } catch (error) {
    Alert.alert('Error', error.message);
  } finally {
    setLoading(false);
  }
};

// In button:
<TouchableOpacity
  disabled={loading}
  style={[styles.button, loading && styles.buttonDisabled]}
  onPress={handleAction}
>
  {loading ? (
    <ActivityIndicator color="white" />
  ) : (
    <Text>Save</Text>
  )}
</TouchableOpacity>
```

### Pattern 2: Safe Area Wrapper

```javascript
<SafeAreaView style={styles.container}>
  <ScrollView contentContainerStyle={styles.scrollContent}>
    {/* Content */}
  </ScrollView>
  <View style={styles.footer}>
    {/* Fixed button at bottom */}
  </View>
</SafeAreaView>
```

### Pattern 3: Form Validation

```javascript
const [email, setEmail] = useState('');
const [errors, setErrors] = useState({});

const validateForm = () => {
  const newErrors = {};
  if (!email) newErrors.email = 'Email required';
  if (!email.includes('@')) newErrors.email = 'Invalid email';
  setErrors(newErrors);
  return Object.keys(newErrors).length === 0;
};

const handleSubmit = async () => {
  if (!validateForm()) return;
  // Continue with submission
};
```

### Pattern 4: Context Usage

```javascript
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

export const MyScreen = () => {
  const { user, userProfile, setUserProfile } = useContext(AuthContext);

  // Now can use user, userProfile, etc.
  if (!user) return <Text>Not logged in</Text>;

  return (
    <Text>Welcome {user.email}</Text>
  );
};
```

---

## ⚠️ Error Handling

### Firebase Errors

```javascript
try {
  await authService.login(email, password);
} catch (error) {
  // Firebase error codes
  if (error.code === 'auth/user-not-found') {
    Alert.alert('User not found');
  } else if (error.code === 'auth/wrong-password') {
    Alert.alert('Wrong password');
  } else if (error.code === 'auth/invalid-email') {
    Alert.alert('Invalid email format');
  } else {
    Alert.alert('Login failed', error.message);
  }
}
```

### Network Errors

```javascript
try {
  await firestoreService.getMoments(userId, eraId);
} catch (error) {
  if (error.code === 'PERMISSION_DENIED') {
    Alert.alert('No permission to access data');
  } else if (!navigator.onLine) {
    Alert.alert('No internet connection');
  } else {
    Alert.alert('Error', error.message);
  }
}
```

### Image Upload Errors

```javascript
try {
  const imageUrl = await storageService.uploadImage(
    user.uid,
    eraId,
    momentId,
    imageUri
  );
} catch (error) {
  if (error.code === 'storage/unknown') {
    Alert.alert('Image upload failed. Check your internet');
  } else {
    Alert.alert('Upload error', error.message);
  }
}
```

---

## 🎯 Key Rules

1. **One Active Era**: Only one era can have `isActive = true` per user
2. **Read-Only Closed Eras**: Cannot add moments to closed eras
3. **Private by Default**: All data filtered by `request.auth.uid`
4. **Automatic Timestamps**: All `createdAt`, `updatedAt` use `serverTimestamp()`
5. **Image Storage Path**: Must follow `users/{userId}/eras/{eraId}/moments/{momentId}/image.jpg`

---

This guide covers all implementation details needed to understand and extend LATELY.
