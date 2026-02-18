```markdown
# 🎮 FPS Predictor (Desktop)

A simple Electron + React desktop app that **estimates in-game FPS** based on your PC specs.

You enter:
- CPU model  
- GPU model  
- RAM  
- Resolution  
- Game  
- Graphics preset  

The app returns an **estimated FPS**, a **playability label** (Excellent / Smooth / Playable / Laggy), and an **upgrade tip** (e.g. “Upgrade to 16GB RAM” or “Drop to 1080p for a big FPS boost”).

---

## ✨ Features (MVP)

- Cross-platform desktop app built with **Electron + React**
- Input:
  - CPU (free text, with basic performance tiers)
  - GPU (free text, tiered performance for popular GPUs)
  - RAM: 4 / 8 / 16 / 32 GB
  - Resolution: 720p / 1080p / 1440p / 4K
  - Game: Popular titles like GTA V, Cyberpunk 2077, RDR2, Valorant, CS2, etc.
  - Graphics preset: Low / Medium / High / Ultra
- Output:
  - Estimated FPS
  - Color-coded rating (Excellent / Smooth / Playable / Laggy)
  - Short upgrade tip (what to upgrade or change first)
- Dark UI, focused on clarity and quick answers

> ⚠️ All FPS numbers are **estimates**, not benchmarks.  
> They’re meant as a rough guide for “can I run this?” decisions.

---

## 🛠 Tech Stack

- **Electron** – desktop shell
- **React** (Create React App) – UI
- **JavaScript** – no TypeScript (for now)
- **electron-builder** – packaging into installable apps

---

## 🚀 Running the App (Development)

Clone the repo:

```bash
git clone https://github.com/mannroit/fps-predictor-desktop.git
cd fps-predictor-desktop/app
```

Install dependencies:

```bash
npm install
```

Start React + Electron together:

```bash
npm start
```

What this does:
- Starts the React dev server on `http://localhost:3000`
- Waits for it to be ready
- Launches Electron and loads that URL

If everything is OK, you’ll see:
- Browser: FPS Predictor page
- Desktop window: same FPS Predictor UI inside Electron

---

## 📦 Build Desktop App

From the `app` folder:

```bash
npm run build
npx electron-builder --mac
```

This creates a macOS `.dmg` in `app/dist/`.

> Note: `dist` and built artifacts are **git-ignored** on purpose, so the repo only contains source code.

Windows build (later):

```bash
npx electron-builder --win
```

(Requires Windows or CI with Windows runner.)

---

## 🧠 How the FPS Estimate Works (MVP Logic)

The FPS is a **rough heuristic**, combining:

- Base FPS per game + preset (e.g. GTA V High vs Cyberpunk Low)
- RAM multiplier (4 / 8 / 16 / 32 GB)
- CPU tier multiplier (i3/i5/i7/i9, Ryzen 3/5/7/9, Apple M-series)
- GPU tier multiplier (RTX 40/30/20 series, GTX 10-series, RX 500–7000 series)
- Resolution multiplier (720p vs 1080p vs 1440p vs 4K)

The final estimated FPS is:

```text
FPS ≈ base(game, preset)
    × RAM multiplier
    × Resolution multiplier
    × CPU multiplier
    × GPU multiplier
```

Planned improvements:
- Generation-aware CPU logic (e.g. i7-2600 vs i7-13700K)
- Better GPU tiers and more cards
- More games and per-engine tuning

---

## 🗺 Roadmap

Planned next steps:

- CPU generation detection (old vs new i7/i5/Ryzen)
- Windows `.exe` build
- Auto-detect hardware on supported platforms
- Save & compare multiple builds
- Simple monetisation (paid version with extra features)

---

## 📄 License

TBD (MIT / custom) – not yet specified.
```
