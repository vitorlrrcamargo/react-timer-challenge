# React Timer Challenge: Refs, Portals & Imperative Handles

This project is a high-precision timer game designed to master advanced React hooks and features that interact with the DOM and component instances. Developed as part of **Maximilian Schwarzmüller's "React - The Complete Guide"**, it demonstrates how to manage time-sensitive logic and UI overlays.

## 🎯 Project Objective

The goal is to stop the timer as close to the target time as possible. Players choose from different difficulty levels, ranging from 1 to 15 seconds. The closer you stop the timer to zero remaining time, the higher your score.

## 🏗️ Architecture & Clean Code Concepts

I implemented several advanced patterns to handle the game logic and modal interaction:

- **Persistent Values with `useRef`:** Used `useRef` to store the timer instance (`setInterval`), ensuring the reference persists across re-renders without triggering them.
- **Imperative Component Communication:** Instead of relying solely on state to open the modal, I used `useImperativeHandle` to expose a specific `open` method to the parent component.
- **DOM Decoupling with Portals:** The `ResultModal` is rendered using `createPortal`, allowing the modal's HTML to exist at the top level of the DOM (outside the challenge containers) for better accessibility and CSS management.
- **Component Coordination:** The `App` component serves as a clean entry point, delegating all logic to specialized components like `TimerChallenge` and `Player`.

## 🧠 Technical Reference (Study Guide)

### 1. The `useRef` Hook

Unlike `useState`, `useRef` is used for values that should not trigger a re-render when changed. It was essential for accessing the `<input>` element in the `Player` component and managing the timer ID in `TimerChallenge`.

### 2. Forwarding Refs & `useImperativeHandle`

To keep the modal's internal logic encapsulated while allowing the parent to control it, I utilized `forwardRef`. Through `useImperativeHandle`, the parent component can call `dialog.current.open()` directly.

### 3. Portals

By using `createPortal`, the result modal is injected into a specific `div` with the ID `modal` in `index.html`. This prevents the modal from being clipped by `overflow: hidden` or other CSS constraints of its parent containers.

## 🛠️ How to Run

1. **Install dependencies:** `npm install`
2. **Run the development server:** `npm run dev`
3. **Access:** Open `http://localhost:5173`

---

_Credits to Maximilian Schwarzmüller's "React - The Complete Guide" for the architectural guidance._
