
Product Requirement Document: IronWill Protocol (God Build)

Version: 2.0 (MVP Release Candidate)
Status: Approved for Development
Platform: Mobile (Android & iOS via Expo) & Web (PWA)
Target Audience: Men seeking cognitive reconstruction from PMO addiction via gamified tactical discipline.

1. Executive Summary

IronWill is a Cognitive Reconstruction Protocol disguised as a tactical RPG. It replaces the passive "streak counting" of traditional apps with active, military-grade interventions.

The core differentiator is the "Black Box" Companion—a code-generated, 3D tactical crate that visually represents the user's mental state. It reacts viscerally to urges (shaking violent red) and discipline (glowing calm blue), creating a direct neuro-associative feedback loop.

2. Creative Concept: The "War Room"

The app does not look like a self-help tool. It looks like the HUD of a futuristic mech or a forward operating base.

The User: "Commander" (Operator of the biological machine).

The Enemy: "The Haze" (Dopamine cravings/addiction pathways).

The Companion: "Asset #882" (The Black Box). A mysterious, high-tech container that holds the user's "Willpower".

The Aesthetic: Tactical Dark. deeply saturated dark blues, slate greys, and aggressive red/emerald accents. Scanlines, grid overlays, and monospaced typography.

3. The "God Stack" (Tech Architecture)

Component

Technology

Implementation Detail

Frontend

Expo (React Native)

Uses expo-sensors for kinetic tracking (pushups) and NativeWind for styling.

3D Engine

CSS3D / Native Transforms

CRITICAL CHANGE: No heavy 3D models (GLB/GLTF). The Companion is built using pure CSS transforms (perspective, rotate3d) for 60FPS performance on low-end devices.

Backend

Appwrite Cloud

Handles Auth, Database (Journals/Streaks), and Realtime (Squad Chat).

AI Brain

Google Gemini 1.5 Flash

Powers the "Intel Uplink". Configured with a "Tactical Advisor" system prompt to give short, stoic directives.

Payments

Stripe

Manages the "Pro Clearance" subscription.

4. Core Feature Specifications (Detailed)

A. The Companion: "The Black Box"

A central visual element that resides on the Dashboard. It is a cubic construct that changes state based on the user's condition.

State 1: IDLE (Stable)

Visual: Slowly rotating, hovering gently. Emits a soft blue pulse.

Meaning: Dopamine levels baseline. Willpower active.

State 2: PANIC (Triggered)

Visual: Violent shaking (X/Y axis vibration). Core turns bright red. Rapid strobe effect.

Meaning: User has pressed "SOS". Threat level Critical.

State 3: INTEL (Processing)

Visual: Spins faster on Y-axis. Core turns Emerald Green. Scanlines move across the face.

Meaning: Communicating with Gemini AI.

State 4: LEVEL UP (Reward)

Visual: The "Lid" (Top Face) rotates open 160 degrees. Gold light spills out.

Meaning: Streak milestone reached.

B. The Panic Protocol (Intervention System)

When the user taps the ENGAGE PROTOCOL button (Red Button), the app locks into a full-screen immersive mode that cannot be exited easily.

Path A: Kinetic Defense (Physical)

Prompt: "Drop and give me 20."

Tech: Uses Accelerometer to detect phone movement (placed on floor under chest) or Proximity Sensor.

Win Condition: 20 Reps completed.

Path B: Intel Defense (Psychological)

Prompt: "State your Mission. Why do you refuse to surrender?"

Tech: User types a manifesto. Gemini AI analyzes the sentiment.

Win Condition: AI returns "approved": true (Resolve detected). If lazy/weak, AI returns "approved": false and forces retry.

C. The Intel Uplink (AI Chat)

Interface: Styled like a CLI (Command Line Interface) terminal.

Function: User reports status ("I'm bored", "I'm stressed").

AI Persona: "Central Command". Cold, stoic, disciplined. Never uses emojis. Uses military jargon (SITREP, ACKNOWLEDGED, STAND DOWN).

D. The Squad System (Social)

Mechanic: 5-User "Fireteams".

Shared Health: The Squad has a "Fortress Integrity" bar (100%). Every time a user relapses, the bar drops by 20%.

Pressure: If the bar hits 0%, the Squad is "Overrun" (Visual penalty, XP loss). This creates positive peer pressure.

5. Data Schema (Appwrite)

Collection: users

$id: User ID

callsign: String ("Titan-7")

rank_xp: Integer

streak_current: Integer

last_relapse: Datetime

squad_id: String (Relation)

Collection: logs (Journaling)

user_id: String

type: Enum ("SOS_KINETIC", "SOS_INTEL", "DAILY_REP")

content: String (Encrypted)

ai_response: String

sentiment_score: Float

6. Monetization: "Clearance Levels"

Feature

Free (Recruit)

Pro (Commander - $9.99/mo)

Companion

Standard Grey Crate

Custom Skins (Carbon Fiber, Gold, Camo)

Panic Protocol

Manual Counter

Auto-Sensor Counting

Intel Uplink

3 Requests/Day

Unlimited AI Access

Squads

Random Assignment

Create/Lead Custom Squads

7. MVP Roadmap

Phase 1: The Core (Week 1)

[ ] Set up Expo + NativeWind.

[ ] Implement the CSS 3D Crate component (The visual hook).

[ ] Build the "Tactical Dashboard" UI.

Phase 2: The Logic (Week 2)

[ ] Connect Appwrite Auth.

[ ] Implement the Panic Protocol logic (State machine).

[ ] Wire up Gemini API for the Intel Uplink.

Phase 3: The Polish (Week 3)

[ ] Add expo-haptics for tactile feedback on buttons.

[ ] Add expo-av for mechanical UI sounds.

[ ] Finalize "Glass & Steel" CSS effects.