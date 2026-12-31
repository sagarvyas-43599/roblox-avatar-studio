# Clothes & Skin Studio - Roblox Avatar Style Explorer

An unofficial Roblox avatar style exploration app built with Expo/React Native.

## About

This is a demo application that lets users browse and preview Roblox avatar clothing items, hairstyles, accessories, and emotes. It's a **fan-made concept app** - not affiliated with or endorsed by Roblox.

## Tech Stack

- **Expo SDK 58** - React Native framework
- **Expo Router** - File-based navigation
- **React Native Safe Area Context** - Proper iOS/Android safe area handling
- **TypeScript** - Type-safe development
- **AsyncStorage** - Local data persistence

## Features

- Browse outfits, hairstyles, accessories, and emotes
- Save favorite items
- Create and manage multiple avatar looks
- Real-time preview of equipped items
- Dark theme UI

## Setup Instructions

1. Install dependencies:
```bash
npx expo install
```

2. Run the app:
```bash
# For development with tunnel (recommended for mobile testing)
npx expo start --tunnel --tunnel ngrok

# For LAN mode (same WiFi required)
npx expo start --lan
```

3. Scan the QR code with Expo Go app on your phone

## Known Issues

- **Firewall blocking on LAN mode**: If using `--lan` mode, Windows Firewall may block connections on port 8081. Use `--tunnel` mode instead or add firewall rule:
```powershell
New-NetFirewallRule -DisplayName "Expo Dev Server" -Direction Inbound -LocalPort 8081 -Protocol TCP -Action Allow
```

## Project Structure

```
src/
├── app/              # Expo Router screens
│   ├── index.tsx     # Home screen
│   ├── _layout.tsx   # Root layout
│   ├── catalog.tsx
│   ├── editor.tsx
│   ├── avatars.tsx
│   ├── outfits.tsx
│   ├── emotes.tsx
│   ├── saved.tsx
│   └── converter.tsx
├── components/       # Reusable components
│   ├── screens.tsx
│   ├── ui.tsx
│   └── artwork.tsx
├── constants/        # App constants
│   └── theme.ts
├── data/             # Static catalog data
│   └── catalog.ts
└── state/            # State management
    └── AppContext.tsx
```

## Disclaimer

This is an **unofficial fan-made demo app** for educational purposes. It is not affiliated with, sponsored by, or endorsed by Roblox Corporation. All Roblox-related assets and trademarks are the property of Roblox Corporation.
