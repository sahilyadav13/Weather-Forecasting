# Fixing npm install Issues with OneDrive

## Problem
OneDrive is syncing your project folder and locking files, preventing npm from installing packages.

## Solutions

### Solution 1: Pause OneDrive Sync (Recommended)
1. Click the OneDrive icon in your system tray (bottom-right)
2. Click "Help & Settings" → "Pause syncing"
3. Choose "2 hours" or "24 hours"
4. Try `npm install` again
5. Resume OneDrive after installation completes

### Solution 2: Move Project Outside OneDrive (Best for Development)
Move your project to a location that OneDrive doesn't sync:
1. Move the `Weather` folder to `C:\Users\91702\Desktop\Weather` (outside OneDrive)
2. Or create a `C:\Projects\Weather` folder
3. Run `npm install` from the new location

### Solution 3: Exclude node_modules from OneDrive
1. Right-click the `node_modules` folder
2. Go to OneDrive settings
3. Choose "Don't sync this folder"

### Solution 4: Use Administrator Terminal
1. Close all terminals and code editors
2. Right-click PowerShell/CMD
3. Select "Run as Administrator"
4. Navigate to your project and run `npm install`

### Solution 5: Restart Computer
Sometimes a restart unlocks all files.

## After Fixing
Once installed, create your `.env` file:
```
VITE_WEATHER_API_KEY=your_api_key_here
```

Then run:
```bash
npm run dev
```

