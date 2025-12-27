# Quick Start Guide - Running the App

## Prerequisites
✅ All dependencies installed
✅ Android SDK configured
✅ Emulator available (Pixel_5_API_31)

## Step 1: Build and Run the App

```bash
cd /Users/lucky/Documents/KarateCode/AndroidCode/DetoxApp
npm run android
```

**What happens:**
- Builds debug APK
- Installs on running emulator
- Launches the app
- Metro bundler starts on port 8081

**Expected Output:**
```
BUILD SUCCESSFUL
Installing APK...
Starting the app on "emulator-5554"...
```

## Step 2: Verify App is Running

Once the app opens on the emulator, you should see:
- **Header:** "Detox Test App"
- **Counter Section:** Shows "0" with three buttons (+, -, Reset)
- **Todo Section:** Input field with Add button, empty list message below

## Step 3: Test Features Manually

### Test Counter Functionality
1. Tap the **+** button (Increment)
   - Counter should change from 0 → 1
2. Tap the **+** button again
   - Counter should now show 2
3. Tap the **-** button (Decrement)
   - Counter should change from 2 → 1
4. Tap **Reset** button
   - Counter should go back to 0

### Test Todo Functionality
1. Type "Buy groceries" in the input field
2. Tap the **Add** button
   - Item should appear in the list below
   - Input field should clear
3. Type "Walk the dog"
4. Tap **Add** again
   - Second item should appear
5. Tap **Delete** on first item
   - "Buy groceries" should disappear
   - "Walk the dog" should remain
6. Tap **Delete** on remaining item
   - List should show "No todos yet. Add one above!"

## Step 4: View App Files

### Main Code
```bash
cat App.tsx
```
Shows the complete React Native component with Counter and Todo logic.

### Build Status
```bash
# Check if APKs exist
ls -la android/app/build/outputs/apk/debug/
ls -la android/app/build/outputs/apk/androidTest/debug/
```

## Step 5: Test Framework Status

The E2E test suite is created and ready at `e2e/starter.test.js`:

```bash
# View test file
cat e2e/starter.test.js

# Run tests (note: requires native Detox integration for full functionality)
npx detox test --configuration android.emu.debug
```

## Troubleshooting

### App doesn't launch
```bash
# Ensure emulator is running
adb devices

# If not, start it
emulator -avd Pixel_5_API_31 &

# Then try again
npm run android
```

### Metro bundler hanging
```bash
# Kill Metro and restart
npm start -- --reset-cache
```

### App shows blank screen
```bash
# Check device logs
adb logcat | grep -i detoxapp

# Kill and restart app
adb shell am force-stop com.detoxapp
npm run android
```

### Can't find emulator
```bash
# List available emulators
emulator -list-avds

# Create if needed or ensure Pixel_5_API_31 exists
```

## Project Structure

```
DetoxApp/
├── App.tsx                    # Main app component
├── package.json              # Dependencies
├── app.json                  # React Native config
├── .detoxrc.js               # Detox config
├── e2e/
│   ├── starter.test.js       # E2E tests
│   └── jest.config.js        # Jest config
├── android/
│   ├── app/
│   │   ├── build/            # Build outputs (APKs here)
│   │   ├── src/
│   │   │   └── main/
│   │   │       ├── AndroidManifest.xml
│   │   │       ├── java/
│   │   │       └── res/
│   │   └── build.gradle      # Android build config
│   └── ...
└── TESTING_SETUP.md          # Full testing documentation
```

## Key Testable Elements (TestIDs)

These IDs can be used to locate UI elements for testing:

**Counter:**
- `counterValue` - displays the current count
- `incrementButton` - the + button
- `decrementButton` - the - button  
- `resetButton` - the Reset button

**Todo:**
- `todoInput` - text input field
- `addButton` - Add button
- `item-0`, `item-1`, etc. - todo items
- `deleteButton-0`, `deleteButton-1`, etc. - delete buttons
- `emptyList` - empty state message

## What's Working ✅

- [x] React Native app builds successfully
- [x] App runs on Android emulator
- [x] Counter feature works
- [x] Todo list feature works  
- [x] All UI elements properly tagged
- [x] APKs generated
- [x] Detox framework installed
- [x] E2E test suite created
- [x] Build configuration includes test runner

## What Needs Native Integration

- [ ] `device.launchApp()` automation
- [ ] Element interaction queries
- [ ] Automated tap/typeText actions
- [ ] State synchronization

This requires adding native Detox modules to the app, which is a separate process.

---

**Last Updated:** December 26, 2025
**Ready for:** Manual Testing ✅ | Automated Testing (with native integration)
