# DelegateCart Mobile

Native iOS + Android app for **delegatecart.com** — built with React Native + Expo + TypeScript.

## Quickstart

```powershell
pnpm install            # or npm install
cp .env.example .env
pnpm start              # opens Expo dev tools
```

Then scan the QR with **Expo Go** (iOS / Android).

## Repo layout

See [`docs/MOBILE_APP_IMPLEMENTATION_PLAN.md`](../delegatecart/docs/MOBILE_APP_IMPLEMENTATION_PLAN.md) in the sibling `delegatecart` repo.

## Stack

- React Native 0.76 + Expo SDK 54 (Managed)
- TypeScript 5.7 (strict)
- expo-router (file-based)
- NativeWind 4 (Tailwind for RN)
- Zustand + TanStack Query
- Axios + MMKV + expo-secure-store
- Sentry + PostHog (wired, off until post-launch)

## AI surfaces

This app ships with **two** AI signature concepts, toggleable in Settings → AI Mode:

- **Ghost** (default) — ambient, surfaces a floating suggestion only when there's a real insight
- **HUD** — terminal-style activity drawer for power users

See `src/ai/`.
