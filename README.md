# MSapp - Modern Task Management App

A beautiful React Native app inspired by modern task management interfaces, featuring a purple gradient design and intuitive user experience.

## Features

- 🎨 **Modern UI Design**: Purple gradient theme with clean, modern interface
- 📱 **Mobile-First**: Optimized for mobile devices with touch-friendly interactions
- 📅 **Calendar Integration**: Full calendar view with task scheduling
- 📊 **Progress Tracking**: Visual progress indicators and task management
- 🚀 **Smooth Navigation**: Bottom tab navigation with custom icons
- 🎯 **Task Cards**: Beautiful gradient task cards with project information

## Design Highlights

- **Purple Gradient Theme**: Consistent purple/blue gradient throughout the app
- **Card-Based Layout**: Clean card designs for tasks and calendar items
- **Responsive Components**: Adaptable components that work across different screen sizes
- **Modern Typography**: Clean, readable text with proper hierarchy
- **Intuitive Icons**: Custom icon system for navigation and actions

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- React Native development environment
- Android Studio (for Android development)
- Xcode (for iOS development, macOS only)

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Install iOS dependencies (iOS only):**
   ```bash
   cd ios && pod install && cd ..
   ```

3. **Start Metro bundler:**
   ```bash
   npm start
   ```

4. **Run on Android:**
   ```bash
   npm run android
   ```

5. **Run on iOS:**
   ```bash
   npm run ios
   ```

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── TaskCard.tsx    # Gradient task cards
│   ├── ProgressItem.tsx # Progress list items
│   └── CalendarCard.tsx # Calendar widget
├── screens/            # Main app screens
│   ├── HomeScreen.tsx  # Main dashboard
│   └── CalendarScreen.tsx # Calendar view
├── navigation/         # Navigation configuration
│   └── BottomTabNavigator.tsx
└── theme/             # Design system
    ├── colors.ts      # Color palette
    ├── typography.ts  # Text styles
    ├── spacing.ts     # Layout spacing
    └── index.ts       # Theme exports
```

## Key Components

### TaskCard
Beautiful gradient cards displaying project information with customizable colors and content.

### CalendarCard
Interactive calendar widget showing current date and upcoming tasks.

### ProgressItem
Clean list items for displaying project progress and status updates.

## Theme System

The app uses a comprehensive theme system with:
- **Colors**: Purple gradient palette with semantic color names
- **Typography**: Consistent text sizing and weight system
- **Spacing**: Standardized spacing units for layouts
- **Shadows**: Consistent shadow system for depth

## Customization

### Changing Colors
Edit `src/theme/colors.ts` to customize the color palette:

```typescript
export const colors = {
  primary: '#6B73FF',      // Main purple
  secondary: '#9F7AEA',    // Secondary purple
  // ... other colors
};
```

### Adding New Components
1. Create component in `src/components/`
2. Export from `src/components/index.ts`
3. Import and use in screens

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.