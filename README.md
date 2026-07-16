# 🌅 Summer Soirée Planner

A beautiful, twilight-themed responsive web application built to manage a magic three-night summer soirée. Inspired by glowing amber sunset skies, warm dusk lights, and garden string-light aesthetics.

## ✨ Features

- **🕯️ Golden Hour Countdown**: A live ticking countdown to opening night, changing status dynamically when the event starts.
- **💌 Interactive RSVP Portal**: Allows guests to RSVP as "Attending" or "Regrets", specify a plus-one, and instantly updates the guest list on submission.
- **🍹 Signature Drink Menu**: Features a 3-night cocktail course complete with detailed sensory profiles, ingredients list, and preparation guides.
- **✨ Gemini AI Drink Crafter**: Let Gemini generate unique, bespoke cocktail suggestions based on custom themes and ingredient preferences.
- **🥂 Host Welcome Toast**: Combines real guest lists and signature beverage recipes to write cozy, lyrical toasts and invitations powered by Gemini 3.5 Flash.
- **📋 Guest Management Dashboard**: View, filter, search, and delete RSVPs, along with calculated attending headcounts.

## 🛠️ Tech Stack

- **Frontend**: React 19, TypeScript, Vite
- **Styling**: Tailwind CSS 4, Google Fonts (Playfair Display, Inter, JetBrains Mono)
- **Animations**: `motion/react` (for fluid state updates, micro-transitions, and glowing bulb swings)
- **Backend**: Express Server with bundled ESM-to-CJS building via `esbuild`
- **AI Engine**: `@google/genai` (SDK utilizing server-side `gemini-3.5-flash` model)

## 🚀 Running Locally

1. **Configure Environment Secrets**:
   Create a `.env` file in the root directory (based on `.env.example`):
   ```env
   GEMINI_API_KEY="your_api_key_here"
   ```

2. **Launch Development Server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000` to preview.

3. **Production Compilation**:
   ```bash
   npm run build
   npm run start
   ```
