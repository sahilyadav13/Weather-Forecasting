# Script to install npm packages with retry logic
# Run this script instead of 'npm install'

Write-Host "=== npm Install with Retry ===" -ForegroundColor Cyan
Write-Host ""

# Try to remove node_modules if it exists
Write-Host "Cleaning up..." -ForegroundColor Yellow
if (Test-Path "node_modules") {
    Write-Host "Attempting to remove node_modules..." -ForegroundColor Yellow
    Remove-Item -Path "node_modules" -Recurse -Force -ErrorAction SilentlyContinue
    Start-Sleep -Seconds 2
}

if (Test-Path "package-lock.json") {
    Remove-Item -Path "package-lock.json" -Force -ErrorAction SilentlyContinue
}

# Clear npm cache
Write-Host "Clearing npm cache..." -ForegroundColor Yellow
npm cache clean --force 2>&1 | Out-Null

Write-Host ""
Write-Host "Attempting npm install..." -ForegroundColor Green
Write-Host "If this fails, please:" -ForegroundColor Yellow
Write-Host "1. Pause OneDrive sync (right-click OneDrive icon -> Pause syncing)" -ForegroundColor Yellow
Write-Host "2. Or move project outside OneDrive folder" -ForegroundColor Yellow
Write-Host ""

# Try installing
npm install

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "✓ Installation successful!" -ForegroundColor Green
    Write-Host "Run 'npm run dev' to start the app" -ForegroundColor Cyan
} else {
    Write-Host ""
    Write-Host "✗ Installation failed!" -ForegroundColor Red
    Write-Host ""
    Write-Host "SOLUTIONS:" -ForegroundColor Yellow
    Write-Host "1. Pause OneDrive: Right-click OneDrive icon -> Pause syncing -> 2 hours" -ForegroundColor White
    Write-Host "2. Move project: Copy to C:\Users\91702\Desktop\Weather (outside OneDrive)" -ForegroundColor White
    Write-Host "3. Restart computer and try again" -ForegroundColor White
    Write-Host ""
    Write-Host "See FIX_NPM_INSTALL.md for detailed instructions" -ForegroundColor Cyan
}

