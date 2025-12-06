# Streak Tracker App

A React Native Android app for tracking streak habits and visualizing progress.

## Features
- **Add Streaks**: Create new daily habits to track.
- **Track Progress**: Mark habits as done daily.
- **Visual Dashboard**: View streaks with Line Charts, Heatmaps, and Monthly Progress circles.
- **Gamification**: Earn badges (Bronze, Silver, Gold, Diamond) based on streak length.
- **Full CRUD**: Edit names, delete tasks, or reset streaks.

## Tech Stack
- **React Native (Expo)**
- **AsyncStorage** for local persistence
- **React Navigation** for routing
- **React Native Chart Kit** for visualizations

## Prerequisites
- Node.js installed
- npm or yarn

## How to Run

1. **Install Dependencies**
   Open a terminal in the project directory and run:
   ```bash
   npm install
   ```
   Or if using yarn:
   ```bash
   yarn install
   ```

2. **Start the App**
   Run the Expo development server:
   ```bash
   npx expo start
   ```

3. **Run on Android**
   - Press `a` in the terminal to open in Android Emulator.
   - Or scan the QR code with the Expo Go app on your Android device.

## File Structure
- `src/screens`: Application screens (Home, Add, Detail, Edit).
- `src/components`: Reusable UI components.
- `src/storage`: Local storage logic.
- `src/utils`: Helper functions and constants.

## Troubleshooting
If you encounter `Text strings must be rendered within a <Text> component` errors, ensure all text is wrapped in `<Text>` components.
If charts do not render, ensure `react-native-svg` is linked (auto-linked in Expo).
