# Electron + React Desktop Chat

A desktop chat application built with Electron and React. It includes a secure preload bridge, an IPC chat channel, and a modern chat UI.

## Features

- Electron desktop shell
- React chat interface
- Secure `contextBridge` API between renderer and main process
- Local echo bot powered by `ipcMain.handle`
- Vite for fast renderer development

## Requirements

- Node.js 18+
- npm 9+

## Scripts

- `npm run dev`: run React dev server and Electron together
- `npm run start`: start Electron with built assets already present
- `npm run build`: build renderer assets into `dist`
- `npm run dist`: build renderer and package desktop app with electron-builder

## Run

```bash
npm install
npm run dev
```

## Package

```bash
npm run dist
```
