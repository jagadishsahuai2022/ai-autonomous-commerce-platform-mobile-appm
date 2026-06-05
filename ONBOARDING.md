# Onboarding — DelegateCart Mobile

Welcome. Follow these once, in order. ~10 minutes total.

## 1. Prereqs

- **Node** 20.x (use `nvm install` — picks up `.nvmrc`)
- **pnpm** 9.x (`npm i -g pnpm`)
- **Expo Go** on your phone (App Store / Play Store) — *or* Android Studio / Xcode if you want simulators
- A Mac is **not** required for development. It's only needed for native iOS module debugging (not in MVP scope).

## 2. Open the workspace

Open `D:\PersonalProject\GIT\delegatecart-workspace\delegatecart-workspace.code-workspace` in VS Code.
Both repos appear in the explorer. Install the recommended extensions when prompted.

## 3. Install deps

```powershell
cd D:\PersonalProject\GIT\delegatecart-mobile
pnpm install
cp .env.example .env
```

Edit `.env` — point `EXPO_PUBLIC_API_URL` at your running API:
- Local backend: `http://<your-LAN-ip>:3001` (use your machine's LAN IP, not `localhost`, so the phone can reach it)
- Staging: `https://api-staging.delegatecart.com`

## 4. Run

```powershell
pnpm start
```

Scan the QR with **Expo Go**. App launches with mock data even if the backend is offline.

## 5. Validate

- Sign-in screen renders → ✅
- Tap "Use phone OTP" → form switches to phone+code → ✅
- Skip auth (mock): in `app/index.tsx` the redirect is auth-gated; for first run with no backend, sign-up endpoint will fail — switch to mock by signing in with any creds (will fail) and use the dev menu to navigate manually if needed.
- AI Mode toggle in **Profile** → switch between Ghost / HUD / Both / Off.

## 6. First EAS build (when ready)

```powershell
npm i -g eas-cli
eas login
eas build:configure       # only the first time
eas build --profile development --platform android
```

EAS Build (free tier: 30 builds/mo) compiles in the cloud. Resulting `.apk` is downloadable.

## 7. Backend additive endpoints

The mobile app expects 4 small endpoints in the sibling `delegatecart` repo:

- `POST /auth/refresh`
- `POST /auth/phone/send`
- `POST /auth/phone/verify`
- `POST /devices/register` + `DELETE /devices/:id`

These were added as stubs in Phase 7 of the implementation plan. See `delegatecart/apps/api/src/modules/mobile-auth/` and `mobile-devices/`.

## 8. Common gotchas

- **Phone can't reach API** → use LAN IP, not `localhost`. Allow the port in your firewall.
- **Reanimated worklet errors** → did you keep `'react-native-reanimated/plugin'` in `babel.config.js`? It must be the LAST plugin.
- **NativeWind classes not applied** → check that `metro.config.js` wraps with `withNativeWind` and `global.css` is imported in `app/_layout.tsx`.
- **MMKV throws on Expo Go** → MMKV requires a dev client build. For Expo Go testing, comment out MMKV stores (only the `useUiStore` and `useAuthStore` partialize use it). Run `eas build --profile development` once and use the dev client thereafter.

## 9. Where things live

```
src/
  ai/ghost/        Concept A — ambient suggestions
  ai/hud/          Concept B — terminal activity feed
  components/      Shared primitives
  lib/             env, storage, tokens, queryClient, mock
  services/        Typed API wrappers (axios)
  store/           Zustand stores
  theme/           Design tokens
  types/api.ts     API contracts (manually synced — see scripts/sync-types.ps1)
app/
  (auth)/          Sign-in / sign-up / phone-OTP
  (tabs)/          Home / Search / Cart / Orders / Profile
  product/[id]    Detail
  checkout         Order flow
```

## 10. Help

- Plan: `../delegatecart/docs/MOBILE_APP_IMPLEMENTATION_PLAN.md`
- v3 spec: `../delegatecart/docs/MOBILE_APP_PLAN_V3_FINAL.md`
