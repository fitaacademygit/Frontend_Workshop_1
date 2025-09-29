# React Hooks Examples - Day 5

This project demonstrates the fundamental React Hooks: `useState` and `useEffect` with simple, beginner-friendly examples.

## Overview

### File 1 - useState Example

Demonstrates the crucial difference between:

- **Normal variables** (do NOT trigger re-renders)
- **useState variables** (DO trigger re-renders)

### File 2 - useEffect Example

Shows the three lifecycle phases:

- **Mount phase** - runs when component loads
- **Update phase** - runs when state/props change
- **Unmount phase** - cleanup when component is removed

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Navigate to the Day 5 directory:

   ```bash
   cd "Day 5"
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm start
   ```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## What You'll Learn

### useState Example Features:

- **Counter with Normal Variable**: Click buttons but see no UI update
- **Counter with useState**: Click buttons and see immediate UI update
- **Console Logging**: Shows the actual variable changes vs UI updates
- **Visual Comparison**: Side-by-side demonstration of the difference

### useEffect Example Features:

- **Mount Lifecycle**: Component creation and initial setup
- **Update Lifecycle**: Responding to state and prop changes
- **Unmount Lifecycle**: Cleanup when component is removed
- **Dependency Arrays**: Different useEffect patterns
- **Interactive Demo**: Buttons to trigger each lifecycle phase

## Key Learning Points

### useState:

- Normal variables don't trigger component re-renders
- useState variables DO trigger re-renders when changed
- Always use useState for values that should update the UI
- useState returns [value, setValue] array

### useEffect:

- `useEffect(() => {}, [])` - Runs once on mount (empty dependency array)
- `useEffect(() => {}, [dep])` - Runs when dependency changes
- `useEffect(() => {})` - Runs after every render (no dependency array)
- Return cleanup function for unmount phase
- Use dependency arrays to control when effects run

## How to Use the Examples

### For useState:

1. Open browser console (F12)
2. Click "Normal Variable" buttons - notice no UI change
3. Check console to see variable is actually changing
4. Click "useState Variable" buttons - see UI updates immediately
5. This demonstrates why React needs useState!

### For useEffect:

1. Open browser console (F12) to see lifecycle messages
2. Use "Remove/Add Component" to see mount/unmount
3. Use "Change Message" to see update lifecycle
4. Watch console for color-coded lifecycle events:
   - 🟢 Green = Mount
   - 🟡 Yellow = Update
   - 🔴 Red = Unmount
   - 🔵 Blue = Every render

## Project Structure

```
Day 5/
├── public/
│   └── index.html
├── src/
│   ├── App.js
│   ├── UseStateExample.js    (File 1)
│   ├── UseEffectExample.js   (File 2)
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## Technologies Used

- React 18
- Create React App
- React Hooks (useState, useEffect)

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm eject` - Ejects from Create React App

These examples are designed to be beginner-friendly and help understand the fundamental concepts of React Hooks through practical, interactive demonstrations.
