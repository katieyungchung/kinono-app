# Kinono App - Quick Start Guide

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- Expo Go app on your phone (iOS/Android)
- OR iOS Simulator / Android Emulator

### Installation & Running

```bash
# Navigate to the project
cd kinono

# Install dependencies (if not already done)
npm install

# Start the development server
npm start
```

### Running on Different Platforms

#### Option 1: Physical Device (Recommended for best experience)
1. Install **Expo Go** from App Store (iOS) or Play Store (Android)
2. Run `npm start`
3. Scan the QR code with your camera (iOS) or Expo Go app (Android)

#### Option 2: iOS Simulator (Mac only)
```bash
npm run ios
```

#### Option 3: Android Emulator
```bash
npm run android
```

#### Option 4: Web Browser
```bash
npm run web
```
*Note: Some animations may perform differently on web*

## 🎨 What You'll See

### Welcome Screen Animation Sequence
1. **Puzzle pieces slide in** from left and right (0-800ms)
2. **Pieces connect** in the middle with a playful rotation
3. **"kinono" brand name** fades in (600ms)
4. **Welcome text** appears with scale animation
5. **"Get Started" button** fades in with shadow (1000ms)
6. **Subtle breathing effect** on puzzle pieces (1200ms+)

### Interactive Elements
- **Button Press**: Scales down when pressed, springs back on release
- **Button Tap**: Quick pulse animation before navigation
- **Smooth Transitions**: All animations use spring physics for natural feel

## 📱 Testing the Animations

### Things to Try
1. **Watch the entrance**: Let the full animation sequence play
2. **Press the button**: Feel the interactive feedback
3. **Multiple launches**: Close and reopen to see the animation again
4. **Different devices**: Test on various screen sizes

### Expected Behavior
- ✅ Smooth 60fps animations
- ✅ No jank or stuttering
- ✅ Responsive button interactions
- ✅ Proper timing and sequencing
- ✅ Natural spring physics

## 🐛 Troubleshooting

### Animations not smooth?
- Make sure you're testing on a physical device or simulator (not web)
- Close other apps to free up resources
- Restart the Expo development server

### Images not loading?
- Check internet connection (images load from Figma CDN)
- Verify files exist in `kinono/assets/images/`:
  - puzzle-left.png
  - puzzle-right.png
  - puzzle-face.png

### Button not responding?
- Make sure you're tapping the purple button area
- Check console for any errors

### App crashes on start?
```bash
# Clear cache and restart
npm start -- --clear
```

## 📂 Key Files

```
kinono/
├── app/onboarding/welcome.tsx    # Main welcome screen with animations
├── app/index.tsx                 # Entry point
├── app/_layout.tsx               # Root layout
├── assets/images/                # Puzzle piece images
└── constants/theme.ts            # Brand colors
```

## 🎯 Next Steps

After testing the welcome screen:
1. Tap "Get Started" to navigate to the main app
2. Explore the home screen (also has animations!)
3. Check `IMPLEMENTATION_NOTES.md` for technical details

## 💡 Tips

- **Best Experience**: Test on a physical device for true performance
- **Smooth Animations**: React Native Reanimated runs on native thread
- **Spring Physics**: All animations use natural spring curves
- **Performance**: Uses native driver for 60fps

## 🔧 Development Commands

```bash
npm start           # Start Expo dev server
npm run ios         # Run on iOS simulator
npm run android     # Run on Android emulator
npm run web         # Run in web browser
npm run lint        # Check for code issues
```

## 📖 Documentation

- See `IMPLEMENTATION_NOTES.md` for detailed technical documentation
- Check `README.md` for general project information

---

**Enjoy the smooth animations! 🎉**

