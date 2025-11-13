# Cloud Kitchen Mobile App

React Native mobile application built with Expo for the Cloud Kitchen platform.

## Features

- User authentication (login/register with 15-day free trial)
- Browse food items from all kitchens
- Search functionality
- User profile with subscription details
- Cross-platform (iOS, Android, Web)

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- Expo Go app on your mobile device (for testing)

## Installation

```bash
npm install
```

## Running the Application

```bash
# Start Expo development server
npm start

# Run on iOS
npm run ios

# Run on Android
npm run android

# Run on Web
npm run web
```

## API Configuration

Update the API URL in `src/services/api.ts`:

```typescript
const API_URL = 'http://your-backend-ip:3000';
```

For Android emulator, use `http://10.0.2.2:3000`
For iOS simulator, use `http://localhost:3000`
For physical device, use your computer's IP address

## App Structure

```
mobile/
├── src/
│   ├── screens/         # Screen components
│   ├── navigation/      # Navigation setup
│   ├── contexts/        # React contexts
│   ├── services/        # API services
│   ├── types/           # TypeScript types
│   └── components/      # Reusable components
├── App.tsx             # Main app component
└── package.json        # Dependencies
```

## Features Overview

### Authentication
- Login screen with email/password
- Registration with role selection (Customer/Kitchen Owner)
- Automatic 15-day free trial on registration
- Persistent authentication with AsyncStorage

### Home Screen
- Display all available food items
- Search functionality
- Food item cards with images, prices, and details
- Add to cart functionality

### Profile Screen
- User information display
- Subscription status and details
- Days remaining indicator
- Logout functionality

## Technologies

- React Native with Expo
- TypeScript
- React Navigation
- Axios
- AsyncStorage
- Expo Image Picker

## Notes

- Make sure the backend API is running before starting the mobile app
- Update the API_URL to point to your backend server
- For testing on physical devices, ensure your device is on the same network as your backend server
