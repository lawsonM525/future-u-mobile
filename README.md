# Future U Mobile 📱

React Native (Expo) mobile app for Future U - AI-powered career planning platform.

## Features

- 🎯 **Strategy Dashboard** - View your personalized 5-year career roadmap
- 🚀 **Goals Tracking** - Set and track career goals by category
- ⚡ **Daily Quests** - Complete bite-sized tasks to progress toward your goals
- 👤 **Account Management** - Profile, settings, and subscription management
- 🔐 **Authentication** - Google OAuth and email sign-in

## Tech Stack

- **Framework**: Expo SDK 54+ with Expo Router
- **Language**: TypeScript
- **Styling**: NativeWind (Tailwind CSS for React Native)
- **Animations**: React Native Reanimated
- **State Management**: React Context API
- **Storage**: Expo SecureStore (auth tokens)
- **Navigation**: Expo Router (file-based routing)

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Expo Go app (for testing on physical device)
- Xcode (for iOS simulator) or Android Studio (for Android emulator)

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm start

# Run on iOS
npm run ios

# Run on Android
npm run android

# Run on web
npm run web
```

### Environment Variables

Create a `.env` file in the root:

```env
EXPO_PUBLIC_API_URL=https://future-u.vercel.app
```

## Project Structure

```
future-u-mobile/
├── app/                    # Expo Router pages
│   ├── (auth)/            # Auth screens (welcome, signin, signup)
│   ├── (tabs)/            # Main tab screens (strategy, goals, quests, account)
│   ├── _layout.tsx        # Root layout
│   └── modal.tsx          # Modal screens
├── components/
│   ├── dashboard/         # Dashboard-specific components
│   │   ├── StrategyCircle.tsx
│   │   └── DailyQuestCard.tsx
│   └── ui/                # Reusable UI components
│       ├── Button.tsx
│       └── GlowCard.tsx
├── contexts/
│   └── AuthContext.tsx    # Authentication state management
├── hooks/                 # Custom React hooks
├── services/
│   └── api.ts            # API service for backend communication
├── types/
│   └── index.ts          # TypeScript type definitions
├── assets/               # Images, fonts, etc.
├── app.json             # Expo configuration
├── tailwind.config.js   # NativeWind/Tailwind configuration
└── tsconfig.json        # TypeScript configuration
```

## Backend Integration

The app communicates with the Future U web backend API. Key endpoints:

- `GET /api/get-timeline` - Fetch user's career timeline
- `GET /api/get-report` - Fetch career assessment report
- `GET/POST /api/goals` - Manage goals
- `GET/PUT /api/quests` - Manage daily quests

## Design System

### Colors (Dark Theme)

- **Background**: `#0a0a0f` (night)
- **Card**: `#18181b`
- **Accent**: `#a855f7` (purple)
- **Foreground**: `#fafafa`
- **Muted**: `#71717a`
- **Border**: `#27272a`

### Components

- **GlowCard** - Elevated card with subtle glow effect
- **Button** - Variants: default, outline, ghost, destructive

## Building for Production

```bash
# Build for iOS
eas build --platform ios

# Build for Android
eas build --platform android

# Build for both
eas build --platform all
```

## TODO

- [ ] Add real Google OAuth integration
- [ ] Implement quiz flow screens
- [ ] Add push notifications
- [ ] Implement offline support with AsyncStorage
- [ ] Add haptic feedback
- [ ] Implement avatar customization
- [ ] Add coach chat feature
- [ ] Implement friends/social features

## Contributing

This is a companion app to the [Future U web app](https://github.com/lawsonM525/future-u).

---

Built with 💜 by Dave for Mia
