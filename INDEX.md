# 📚 LATELY Documentation Index

Welcome to the LATELY MVP documentation. This index will help you find exactly what you need.

## 🎯 Start Here

**New to the project?** Start with these in order:

1. [**README.md**](README.md) - 5 min read
   - Overview of LATELY
   - Core principles
   - Tech stack
   - High-level architecture

2. [**SETUP.md**](SETUP.md) - 15 min read
   - How to install locally
   - Firebase setup step-by-step
   - How to run and test
   - Deployment guide

3. [**QUICKREF.md**](QUICKREF.md) - 5 min read
   - Quick code examples
   - Common patterns
   - Design system
   - Troubleshooting

## 📖 Complete Guides

### For Understanding the Code
- [**ARCHITECTURE.md**](ARCHITECTURE.md) - 20 min read
  - How the code is organized
  - Data flow patterns
  - Design decisions explained
  - File responsibilities

### For Implementation Details
- [**IMPLEMENTATION.md**](IMPLEMENTATION.md) - 30 min read
  - Every screen documented
  - Every service method documented
  - Data models
  - Code patterns with examples

### For Project Status
- [**BUILD_SUMMARY.md**](BUILD_SUMMARY.md) - 10 min read
  - What's been built
  - Deliverables checklist
  - Next steps
  - Statistics

## 🎬 The 8 Screens

| Screen | File | Purpose |
|--------|------|---------|
| **Welcome** | [WelcomeScreen.js](src/screens/WelcomeScreen.js) | Emotional framing, Begin button |
| **Login** | [LoginScreen.js](src/screens/LoginScreen.js) | User authentication (login) |
| **Signup** | [SignupScreen.js](src/screens/SignupScreen.js) | User registration |
| **Onboarding** | [OnboardingScreen.js](src/screens/OnboardingScreen.js) | Phase + tone selection (2 questions) |
| **Create Era** | [CreateEraScreen.js](src/screens/CreateEraScreen.js) | Create new era with title |
| **Home** | [HomeScreen.js](src/screens/HomeScreen.js) | View era and moment grid |
| **Add Moment** | [AddMomentScreen.js](src/screens/AddMomentScreen.js) | Capture photo or text |
| **Close Era** | [CloseEraScreen.js](src/screens/CloseEraScreen.js) | Close era with reflection |

See [IMPLEMENTATION.md](IMPLEMENTATION.md) for detailed documentation of each screen.

## 🔗 The 3 Services

| Service | File | Purpose |
|---------|------|---------|
| **Auth** | [authService.js](src/services/authService.js) | Login, signup, logout |
| **Firestore** | [firestoreService.js](src/services/firestoreService.js) | Database CRUD operations |
| **Storage** | [storageService.js](src/services/storageService.js) | Image upload and retrieval |

See [IMPLEMENTATION.md](IMPLEMENTATION.md) for detailed API documentation.

## 🎨 Design System

- **Colors**: [src/constants/colors.js](src/constants/colors.js)
- **Typography**: [src/constants/typography.js](src/constants/typography.js)
- **Themes**: [src/constants/themes.js](src/constants/themes.js)

See [QUICKREF.md](QUICKREF.md#-design-system) for design system reference.

## 🔧 Infrastructure

| File | Purpose |
|------|---------|
| [App.js](App.js) | Entry point (app initialization) |
| [src/config/firebase.js](src/config/firebase.js) | Firebase SDK setup |
| [src/context/AuthContext.js](src/context/AuthContext.js) | Global auth state |
| [src/navigation/RootNavigator.js](src/navigation/RootNavigator.js) | Screen navigation setup |
| [firestore.rules](firestore.rules) | Firebase security rules |

## 📚 Quick Lookup Table

### Need to...

| Task | Document | Section |
|------|----------|---------|
| Get started | [SETUP.md](SETUP.md) | Installation |
| Understand a screen | [IMPLEMENTATION.md](IMPLEMENTATION.md) | Screens Overview |
| Use a service method | [IMPLEMENTATION.md](IMPLEMENTATION.md) | Services Documentation |
| Add a new feature | [ARCHITECTURE.md](ARCHITECTURE.md) | Development Workflow |
| Deploy the app | [SETUP.md](SETUP.md) | Deployment |
| Fix an error | [QUICKREF.md](QUICKREF.md#-common-errors--fixes) | Troubleshooting |
| See code pattern | [QUICKREF.md](QUICKREF.md#-common-code-patterns) | Code Patterns |
| Understand data flow | [ARCHITECTURE.md](ARCHITECTURE.md) | Data Flow Patterns |
| See what was built | [BUILD_SUMMARY.md](BUILD_SUMMARY.md) | Deliverables |

## 🚀 Getting Started (TL;DR)

```bash
# 1. Install dependencies
npm install

# 2. Set up Firebase
# - Create Firebase project at console.firebase.google.com
# - Update .env with your credentials
# - Deploy firestore.rules

# 3. Run locally
npm start
# Then press 'a' (Android) or 'i' (iOS)

# 4. Test the flow
# - Signup → Onboarding → Create Era → Add Moment → Close Era
```

See [SETUP.md](SETUP.md) for detailed instructions.

## 📋 File Structure

```
LATELY/
├── src/
│   ├── screens/         (8 screens, ~2,200 lines)
│   ├── services/        (3 services, ~450 lines)
│   ├── context/         (Auth state)
│   ├── config/          (Firebase setup)
│   ├── navigation/      (Screen routing)
│   └── constants/       (Colors, typography)
├── App.js               (Entry point)
├── firestore.rules      (Security rules)
├── README.md            (Project overview)
├── SETUP.md             (Setup & deployment)
├── IMPLEMENTATION.md    (Detailed API docs)
├── ARCHITECTURE.md      (Design & structure)
├── QUICKREF.md          (Quick reference)
└── BUILD_SUMMARY.md     (What was built)
```

## 🔐 Security & Privacy

Key security features explained in:
- [README.md - Security Rules section](README.md#-security-rules)
- [SETUP.md - Security Checklist](SETUP.md#-security-checklist)
- [IMPLEMENTATION.md - Error Handling](IMPLEMENTATION.md#️-error-handling)
- [firestore.rules](firestore.rules) - Complete security rules

## 🎯 Core Principles

LATELY is built on these core principles:

1. **Private by Default** - All data is user-private
2. **One Active Era** - Focus on one life phase at a time
3. **Gentle Language** - Warm, non-judgmental tone
4. **Calm UX** - Minimal, slow, safe interactions

See [README.md](README.md#-core-principles) for more details.

## 📊 Data Model

Quick reference for data structure:

**User Profile**:
```javascript
{
  email, displayName, currentEraId, createdAt, updatedAt
}
```

**Era**:
```javascript
{
  title, phase, tone, isActive, reflection, createdAt, closedAt, updatedAt
}
```

**Moment**:
```javascript
{
  text, imageUrl, createdAt
}
```

See [README.md - Data Model](README.md#-data-model-firestore) for full schema.

## 🔗 Important Links

- **Firebase Console**: https://console.firebase.google.com
- **Expo Docs**: https://docs.expo.dev
- **React Native Docs**: https://reactnative.dev
- **Firebase SDK**: https://firebase.google.com/docs/web
- **React Navigation**: https://reactnavigation.org

## ❓ FAQ

**Q: Where do I put my Firebase credentials?**
A: In `.env` file. Copy from [.env.example](.env.example) and fill in values from Firebase Console.

**Q: How do I add a new screen?**
A: See [ARCHITECTURE.md - To Add a New Feature](ARCHITECTURE.md#to-add-a-new-feature).

**Q: Why is my app crashing on startup?**
A: Check [QUICKREF.md - Common Errors](QUICKREF.md#-common-errors--fixes).

**Q: How do I deploy to app stores?**
A: See [SETUP.md - Deployment](SETUP.md#-deployment-optional).

**Q: Can users share their eras?**
A: Not in MVP. See [BUILD_SUMMARY.md - Medium-term](BUILD_SUMMARY.md#medium-term-1-2-weeks) for future features.

**Q: Is data really private?**
A: Yes! Firestore rules prevent any user from accessing another user's data. See [firestore.rules](firestore.rules).

## 🎓 Learning Path

If you're new to the stack:

1. **React Native basics** → [React Native Docs](https://reactnative.dev)
2. **Expo concepts** → [Expo Docs](https://docs.expo.dev)
3. **React Navigation** → [React Navigation Docs](https://reactnavigation.org)
4. **Firebase setup** → [SETUP.md](SETUP.md)
5. **LATELY codebase** → [IMPLEMENTATION.md](IMPLEMENTATION.md)

## 📞 Support

- **Setup issues?** → Check [SETUP.md](SETUP.md)
- **Code questions?** → Check [IMPLEMENTATION.md](IMPLEMENTATION.md)
- **Quick lookup?** → Check [QUICKREF.md](QUICKREF.md)
- **Design questions?** → Check [ARCHITECTURE.md](ARCHITECTURE.md)
- **Error messages?** → Check [QUICKREF.md - Errors](QUICKREF.md#-common-errors--fixes)

## 🎉 You're All Set!

Everything you need to understand, run, and deploy LATELY is documented.

**Next steps:**
1. Read [README.md](README.md) for overview
2. Follow [SETUP.md](SETUP.md) to get running locally
3. Test the app with all user flows
4. Deploy to app stores when ready

Happy building! 🚀

---

**Last Updated**: January 2026
**Version**: 1.0.0 MVP
**Status**: ✅ Production Ready
