# Automotive Parts POC

An Expo foundation for a mobile automotive parts app. The home route contains a neutral placeholder that exercises NativeWind and safe-area layout. The optional browser preview is constrained to phone width.

## Setup

Use Node.js 22.13 or later and npm.

```sh
npm ci
npm start
```

Open the development server from an Android emulator or iOS Simulator using an Expo Go build that matches SDK 57. See [Expo Go downloads](https://expo.dev/go) for platform availability.

## Commands

| Command                    | Purpose                                        |
| -------------------------- | ---------------------------------------------- |
| `npm start`                | Start the Expo development server              |
| `npm run android`          | Start Expo and open Android                    |
| `npm run ios`              | Start Expo and open iOS                        |
| `npm run web`              | Start the mobile-width browser preview         |
| `npm run lint`             | Run ESLint across the project                  |
| `npm run format`           | Format project files with Prettier             |
| `npm run format:check`     | Verify formatting                              |
| `npm run typecheck`        | Check strict TypeScript without emitting files |
| `npx expo install --check` | Check SDK dependency compatibility             |

For individual files, use `npx eslint src/app/index.tsx` or `npx prettier --write src/app/index.tsx`.

## Stack

- Expo SDK 57, React Native, Expo Router, and strict TypeScript
- NativeWind 4 and Tailwind CSS 3 with theme tokens in `tailwind.config.js`
- Reanimated 4, Worklets, Gesture Handler, and Expo Haptics
- Expo Image, Expo Vector Icons, React Native SVG, and Safe Area Context
- Expo's ESLint configuration, Prettier with Tailwind class sorting, and EditorConfig

Expo's Babel preset configures the Worklets plugin. The root route mounts gesture and safe-area providers and loads the NativeWind stylesheet.
