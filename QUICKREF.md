# LATELY - Quick Reference Guide

A quick reference for developers working on LATELY.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Update Firebase credentials in .env
# (Copy from Firebase Console)

# Start development server
npm start

# Press 'a' for Android or 'i' for iOS
```

## 📁 Key Files at a Glance

| File | Purpose |
|------|---------|
| `App.js` | Entry point, wraps context + navigation |
| `src/config/firebase.js` | Firebase initialization |
| `src/screens/*.js` | All UI screens (8 files) |
| `src/services/*.js` | Firebase API wrappers (3 files) |
| `src/context/AuthContext.js` | Global auth state |
| `src/constants/*.js` | Colors, typography, options |
| `firestore.rules` | Database security rules |
| `README.md` | Full documentation |
| `SETUP.md` | Setup & deployment guide |
| `IMPLEMENTATION.md` | Detailed API reference |
| `ARCHITECTURE.md` | Architecture & design decisions |

## 🎯 The 7 Screens

```
Welcome Screen
  ↓ "Begin"
Login/Signup Screen
  ↓ Create account
Onboarding Screen (Phase + Tone)
  ↓ Select options
Create Era Screen
  ↓ Name era
Home Screen (View era + moments)
  ↓ "+" button
Add Moment Screen (Photo or text)
  ↓ Save
  ↓ "Close" button
Close Era Screen (Reflection)
  ↓ Confirm
Back to Onboarding (New era)
```

## 🔗 Common Code Patterns

### Using Context (Auth)
```javascript
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

export const MyScreen = () => {
  const { user, userProfile } = useContext(AuthContext);
  // Now have access to user & profile
};
```

### Firestore Operations
```javascript
// Create
const eraId = await firestoreService.createEra(user.uid, {
  title: 'Era name',
  phase: 'soft',
  tone: 'gentle'
});

// Read
const moments = await firestoreService.getMoments(user.uid, eraId);

// Update
await firestoreService.updateEra(user.uid, eraId, { title: 'New title' });

// Delete
await firestoreService.deleteMoment(user.uid, eraId, momentId);
```

### Image Upload
```javascript
import { storageService } from '../services/storageService';

const imageUrl = await storageService.uploadImage(
  user.uid,
  eraId,
  momentId,
  imageUri // From image picker
);
```

### Loading States
```javascript
const [loading, setLoading] = useState(false);

const handleSave = async () => {
  setLoading(true);
  try {
    await someAsyncFn();
  } catch (error) {
    Alert.alert('Error', error.message);
  } finally {
    setLoading(false);
  }
};

<TouchableOpacity disabled={loading} onPress={handleSave}>
  <Text>{loading ? 'Saving...' : 'Save'}</Text>
</TouchableOpacity>
```

## 🎨 Design System

### Colors
```javascript
colors.background     // #FEFDFB (warm white)
colors.accent         // #D4A574 (warm tan)
colors.text           // #3C3C38 (dark gray)
colors.textLight      // #8A8A84 (light gray)
colors.offWhite       // #F8F8F6
colors.lightGray      // #E8E8E6
colors.error          // #C85C5C
colors.success        // #8DB88D
```

### Typography
```javascript
typography.sizes.xs    // 12
typography.sizes.sm    // 14
typography.sizes.base  // 16
typography.sizes.lg    // 18
typography.sizes.xl    // 24
typography.sizes.xxl   // 32

typography.weights.light      // 300
typography.weights.regular    // 400
typography.weights.medium     // 500
typography.weights.semibold   // 600
typography.weights.bold       // 700
```

### Common Styles
```javascript
StyleSheet.create({
  button: {
    backgroundColor: colors.accent,
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center'
  },
  input: {
    backgroundColor: colors.offWhite,
    borderWidth: 1,
    borderColor: colors.lightGray,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 14
  }
});
```

## 📊 Data Model Quick Reference

### User Profile
```javascript
{
  email: string,
  displayName: string,
  currentEraId: string | null,
  createdAt: timestamp,
  updatedAt: timestamp
}
```

### Era
```javascript
{
  title: string,
  phase: 'soft' | 'reset' | 'exploring' | 'healing' | 'playful',
  tone: 'gentle' | 'playful',
  isActive: boolean,
  reflection: string,
  createdAt: timestamp,
  closedAt: timestamp,
  updatedAt: timestamp
}
```

### Moment
```javascript
{
  text: string,
  imageUrl: string,
  createdAt: timestamp
}
```

## 🐛 Common Errors & Fixes

| Error | Cause | Fix |
|-------|-------|-----|
| `Firebase initialization failed` | Missing/wrong credentials | Check `.env` file |
| `Permission denied` | Security rules | Check Firestore rules in Console |
| `Image upload failed` | No storage permissions | Check Firebase Storage rules |
| `User not found` | Wrong email on login | Check user exists in Firebase |
| `Metro bundler error` | Dependency issue | Run `npm install` |

## 🔍 Debugging Tips

### Check Firebase Connection
```javascript
import { getAuth } from 'firebase/auth';
const auth = getAuth();
console.log('Current user:', auth.currentUser);
```

### Check Firestore Data
```javascript
// In Firebase Console → Firestore → Documents
// View all data in real-time
```

### Check Storage
```javascript
// In Firebase Console → Storage
// See all uploaded images
```

### Enable Logging
```javascript
import { getAuth } from 'firebase/auth';
getAuth().languageCode = 'en';
```

## 📱 Testing Checklist

- [ ] Signup → New user created in Firebase
- [ ] Login → Can log in with credentials
- [ ] Onboarding → Both questions save
- [ ] Create Era → Era appears in Firestore
- [ ] Add Moment (photo) → Image uploads to Storage
- [ ] Add Moment (text) → Text saves to Firestore
- [ ] Close Era → isActive becomes false
- [ ] New Era → Can create another era
- [ ] Images Load → Previous images appear on reload
- [ ] Logout → Clears auth state

## 📦 Installing New Packages

```bash
# Install new npm package
npm install package-name

# For React Native only packages
npm install react-native-package-name

# After installing, restart dev server
npm start
```

## 🚀 Deployment Steps

1. **Prepare Firebase**
   - Create production Firebase project
   - Update credentials in `.env`
   - Deploy security rules

2. **Build Android APK**
   ```bash
   eas build --platform android
   ```

3. **Build iOS IPA**
   ```bash
   eas build --platform ios
   ```

4. **Submit to Stores**
   - Google Play Store (for Android)
   - Apple App Store (for iOS)

## 📚 Documentation Files

| File | Read When |
|------|-----------|
| `README.md` | Overview of project |
| `SETUP.md` | Setting up locally & Firebase |
| `IMPLEMENTATION.md` | Understanding specific features |
| `ARCHITECTURE.md` | Wanting to know how it's designed |
| This file | Need quick reference |

## 🎓 Learning Resources

- [React Native Docs](https://reactnative.dev)
- [Expo Docs](https://docs.expo.dev)
- [Firebase JavaScript SDK](https://firebase.google.com/docs/web)
- [React Navigation](https://reactnavigation.org)
- [Firestore Security Rules](https://firebase.google.com/docs/rules)

## ⚡ Performance Tips

1. **Use React.memo** for expensive screens
2. **Lazy load images** with Firestore URLs
3. **Cache era data** to reduce queries
4. **Use pagination** for large moment lists
5. **Debounce text input** to reduce database queries

## 🔐 Security Reminders

- ✅ Never commit `.env` with real credentials
- ✅ Always use `request.auth.uid` in security rules
- ✅ Test rules before going to production
- ✅ Enable email verification for production
- ✅ Use HTTPS for all API calls (Firebase does this)

## 💬 Code Style Guide

```javascript
// Use arrow functions
const handleClick = () => { };

// Use const/let, avoid var
const data = 'value';

// Destructure imports
import { getAuth } from 'firebase/auth';

// Use meaningful variable names
const userProfile, not userObj
const isLoading, not load

// Add comments for complex logic
// Get active era for user, filtered by isActive = true

// Use consistent indentation (2 spaces)
// Keep lines under 80 characters when possible
```

## 🎯 Priority Fixes

If something breaks, fix in this order:
1. Firebase credentials (blocks everything)
2. Navigation setup (prevents screens from loading)
3. AuthContext (prevents user state from updating)
4. Individual screen bugs (affects one feature)
5. Styling issues (doesn't block functionality)

---

**Stuck?** Check IMPLEMENTATION.md for detailed API docs or SETUP.md for configuration help.
