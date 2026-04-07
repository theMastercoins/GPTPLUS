# ChatGPT Clone — MNET Edition

A pixel-perfect ChatGPT UI clone powered by OpenRouter (free models), built in React.

## Features
- 🎨 Exact ChatGPT dark UI (sidebar, chat, settings, user menu)
- 💬 Real streaming chat via OpenRouter free models
- 🧠 Animated thinking dots while AI responds
- ⚡ Live text streaming with blinking cursor
- 🌐 French UI (matching your screenshots exactly)
- ⚙️ Full settings modal (Général, Notifications, Personnalisation, etc.)
- 🔒 Jailbreak Mode BETA toggle (cosmetic)
- 👤 User profile: MNET
- 🗂 Conversation history with delete

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open http://localhost:5173
```

## Build for Production / Desktop

```bash
# Build
npm run build

# Preview build
npm run preview
```

### Wrap as Desktop App (Electron or Tauri)

**With Electron:**
```bash
npm install --save-dev electron electron-builder
```
Add to package.json:
```json
"main": "electron.js",
"build": {
  "appId": "com.mnet.chatgpt",
  "productName": "ChatGPT MNET"
}
```

**With Tauri (lighter):**
```bash
npm create tauri-app
```

## Tech Stack
- React 18 + Vite
- OpenRouter API (meta-llama/llama-3.1-8b-instruct:free)
- Pure CSS (no UI libraries) — matches ChatGPT exactly
- SSE streaming for real-time responses

## API
Uses OpenRouter free tier — no cost, no limits on basic usage.
Model: `meta-llama/llama-3.1-8b-instruct:free`
