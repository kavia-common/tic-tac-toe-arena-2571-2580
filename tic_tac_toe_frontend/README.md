# Tic-Tac-Toe Frontend

A modern, minimalistic Next.js frontend for playing Tic-Tac-Toe against a friend or an AI.

Features
- Start a new game
- Choose to play as X or O
- Play against AI or another user (2 Players)
- Display current game status (turn, winner, tie)
- Reset/restart the game board
- Scoreboard tracking X, O, and ties
- Responsive, mobile-friendly, centralized 3x3 grid
- Light theme with color scheme: primary #1976d2, accent #ff7043, secondary #424242

Tech
- Next.js (App Router)
- TypeScript
- Simple CSS (no external UI frameworks)

Getting started
1. Install dependencies
   npm install

2. Run in development
   npm run dev

3. Build production (server mode)
   # Cleans stale artifacts and builds with telemetry disabled for CI-friendly logs
   npm run build
   # or in CI:
   npm run build:ci

4. Start production server
   npm start

Operational notes
- Server mode is used (no static export) to align with `next start`.
- The `clean` step removes stale `.next` and `out` folders before each build to prevent chunk mismatch errors like `Error: Cannot find module './825.js'`.
- Next.js telemetry is disabled in scripts for build/start to reduce noise in CI:
  - `NEXT_TELEMETRY_DISABLED=1`
- CI build optimizations:
  - Disabled production source maps and removed most console statements in `next.config.ts` to reduce build time/size.

Other
- The AI is heuristic-based for quick, fun play.
- No environment variables are required.
