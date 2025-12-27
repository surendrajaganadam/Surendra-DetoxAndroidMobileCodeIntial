# React Native Android App

A clean, simple React Native Android application with a counter and todo list features.

## Features

- ✅ Counter functionality (increment, decrement, reset)
- ✅ Todo list (add and delete items)
- ✅ Real-time state management
- ✅ Clean UI with scroll view
- ✅ Android-only (no iOS)

## Quick Start

### Prerequisites

- **Node.js** v20 or higher
- **Java JDK** 11 or higher
- **Android SDK** (API level 28+)
- **Android Emulator** or **Real Device**

### Installation Steps

#### 1. Install Dependencies
```bash
npm install
```

#### 2. Start Metro Bundler (Terminal 1)
```bash
npm start
```

#### 3. Run the App (Terminal 2)
```bash
npm run android
```

The app will build and launch automatically on your connected device or emulator.

## Available Commands

```bash
npm start              # Start Metro bundler
npm run android        # Build and run app
npm run lint          # Run ESLint
```

## How to Use the App

### Counter Section
- Tap **+** to increment
- Tap **-** to decrement
- Tap **Reset** to set to 0

### Todo List Section
- Enter text in the input field
- Tap **Add** to create a new item
- Tap **✕** on an item to delete it

## Troubleshooting

### Metro bundler port in use
```bash
pkill -f "react-native start"
npm start
```

### Device not found
```bash
adb kill-server
adb start-server
adb devices
```

### Build fails
```bash
cd android && ./gradlew clean && cd ..
npm run android
```

### App won't start on device
```bash
adb logcat | grep -i error
```

## Project Files

- **App.tsx** - Main app component (all UI and logic)
- **index.js** - App entry point
- **android/** - Android native code
- **package.json** - Dependencies and scripts
- **app.json** - App configuration

## Making Changes

1. Edit **App.tsx** for UI or logic changes
2. Press **R** twice in Metro terminal to reload
3. App updates automatically

## Environment Setup (For New Users)

### macOS
```bash
# Install Homebrew packages
brew install node@20 openjdk@17

# Install Android Studio
# https://developer.android.com/studio

# Set ANDROID_HOME
export ANDROID_HOME=$HOME/Library/Android/sdk
export PATH=$PATH:$ANDROID_HOME/tools:$ANDROID_HOME/platform-tools
```

### Linux (Ubuntu/Debian)
```bash
# Install Node and Java
sudo apt-get install nodejs openjdk-17-jdk

# Install Android Studio
# https://developer.android.com/studio

# Set ANDROID_HOME
export ANDROID_HOME=$HOME/Android/Sdk
export PATH=$PATH:$ANDROID_HOME/tools:$ANDROID_HOME/platform-tools
```

### Windows
- Download Node.js from https://nodejs.org/
- Download JDK 17 from https://adoptium.net/
- Download Android Studio from https://developer.android.com/studio/
- Set ANDROID_HOME in Environment Variables

## Resources

- [React Native Documentation](https://reactnative.dev)
- [Android Developer Guide](https://developer.android.com/docs)
- [React Native Android Setup](https://reactnative.dev/docs/android-native-modules)

## Notes

- Android-only application (no iOS support)
- Requires Android API 28 or higher
- Uses React Native 0.83.1
- Written in TypeScript
