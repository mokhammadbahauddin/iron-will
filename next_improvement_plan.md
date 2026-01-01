# IronWill Protocol - Next Improvement Plan

## Current Status (MVP v1.0)
- **UI/UX:** Fully refactored to React Native Expo with "Tactical Dark" aesthetic using NativeWind.
- **Components:** "Black Box" Companion (2D Animated), Tactical Buttons, Glass Panels implemented.
- **Screens:** Dashboard, Intel, Squad, Profile, and Panic Overlay are functional (UI-wise).
- **Logic:** Kinetic Defense (Pushup counter) implemented using `expo-sensors` accelerometer.
- **Testing:** Jest environment configured with mocks for native modules (`expo-haptics`, `expo-sensors`, `@stripe/stripe-react-native`).

## Immediate Next Steps (Backend Integration)

### 1. Appwrite Integration (Auth & Database)
- [ ] **Authentication:** 
    - Implement `Account.create` and `Account.createEmailSession`.
    - Create Login/Signup screens.
    - Persist session state in `App.js`.
- [ ] **Database:**
    - Create `users` and `logs` collections in Appwrite Console.
    - Implement `Databases.createDocument` for saving daily logs and panic events.
    - Fetch user stats (streak, XP) from Appwrite instead of static constants.

### 2. Stripe Integration (Payments)
- [ ] **Setup:**
    - Configure Stripe Dashboard and get Publishable Key.
    - Implement a backend function (Appwrite Function or Edge Function) to create Payment Intents.
- [ ] **UI:**
    - Create a "Pro Clearance" modal or screen.
    - Use `useStripe` hook to present the Payment Sheet.

### 3. Gemini AI Integration (Intel Uplink)
- [ ] **API:**
    - Set up a secure way to call Gemini API (likely via Appwrite Function to hide API key).
- [ ] **Chat Logic:**
    - Replace the mock `setTimeout` response in `IntelScreen.js` with real API calls.
    - Implement the "Tactical Advisor" system prompt.

## Polish & Refinement
- [ ] **3D Assets:** Consider upgrading `TacticalCube` to use `expo-gl` or `@react-three/fiber` if performance allows, for a true 3D experience.
- [ ] **Sound Design:** Add `expo-av` sound effects for button presses and "Panic Mode" activation.
- [ ] **Squad Realtime:** Use Appwrite Realtime API to update Squad integrity instantly.
