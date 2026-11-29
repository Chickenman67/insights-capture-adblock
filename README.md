# Insights Capture V3 Ad-Blocker & Optimizer

A lightweight, non-invasive ad blocker and privacy proxy for **Insights Capture V3** (Overwolf / Electron app). 

## Why This Approach?
Overwolf/Electron apps enforce strict cryptographic integrity checks and Authenticode code signing (`owepm`). Modifying app files (`app.asar`) or the executable triggers security validation failures that break core features like gameplay recording and in-game overlays.

This solution uses a **local ad-interception proxy** that:
- ✅ **Keeps binaries 100% pristine** (preserving your digital signature and `owepm` plugin integrity).
- ✅ **Completely removes ads, house ads, tracking, and AdChoices buttons** by intercepting and null-routing ad SDK requests in real time.
- ✅ **Consumes virtually 0% CPU and ~30 MB RAM**, ensuring zero impact on your game FPS or performance.
- ✅ **Runs completely silently** with zero visible command prompt windows.

---

## Installation & Usage

1. **Prerequisites**: Ensure [Node.js](https://nodejs.org/) is installed on your system.
2. **Setup**:
   - Place `proxy.js` and `run-silent.vbs` inside your Insights Capture installation directory (default: `D:\Games\Insights Capture V3`).
3. **Launch**:
   - Double-click **`run-silent.vbs`** to start the background proxy and launch Insights Capture seamlessly.
   - You can create a desktop shortcut pointing to `run-silent.vbs` and assign the program's icon (`icon.ico`) to it manually.

---

## How It Works
The local proxy runs on `127.0.0.1:8080` and filters out known ad distribution, telemetry, and monetization endpoints (Google AdSense/AdMob, SmartAdServer, Overwolf Monsdk/adview, AdSafe, etc.), starving any ad frames of network resources so the UI remains clean and ad-free.
