# Fixing npm install Error - OneDrive Issue

## The Problem
OneDrive is syncing your project folder and locking files, causing `EBUSY` and `EPERM` errors during npm install.

## Solution 1: Pause OneDrive (FASTEST - Recommended)

1. **Right-click the OneDrive icon** in your system tray (bottom-right corner)
2. Click **"Help & Settings"** → **"Pause syncing"**
3. Select **"2 hours"** or **"24 hours"**
4. Wait 30 seconds for sync to pause
5. Run `npm install` again
6. After installation, resume OneDrive

## Solution 2: Move Project Outside OneDrive (BEST)

**This is the recommended solution for development projects.**

1. **Close all terminals and code editors**
2. **Copy the entire `Weather` folder** from:
   - `C:\Users\91702\OneDrive\Desktop\Weather`
   
   To:
   - `C:\Users\91702\Desktop\Weather` (outside OneDrive)
   - OR `C:\Projects\Weather` (create this folder first)

3. **Open terminal in the new location**
4. **Run:**
   ```bash
   npm install
   npm run dev
   ```

5. **Work from the new location** - OneDrive won't interfere

## Solution 3: Exclude node_modules from OneDrive

1. Right-click the `node_modules` folder
2. Select **"Always keep on this device"** 
3. Or exclude it from OneDrive sync in settings

## Solution 4: Use Administrator Terminal

1. **Close all terminals**
2. **Right-click PowerShell/CMD**
3. **Select "Run as Administrator"**
4. Navigate to project: `cd "C:\Users\91702\OneDrive\Desktop\Weather"`
5. Run: `npm install`

## Solution 5: Restart Computer

Sometimes a simple restart unlocks all files:
1. Save your work
2. Restart computer
3. Run `npm install` again

## Quick Test After Fixing

Once installed successfully, run:
```bash
npm run dev
```

The app should start at `http://localhost:3000` with mock data (no API key needed).

## Why This Happens

- OneDrive syncs files in real-time
- `node_modules` has thousands of files
- OneDrive locks files during sync
- npm can't delete/overwrite locked files
- Result: Installation fails

**Solution 2 (move outside OneDrive) is best for development!**

