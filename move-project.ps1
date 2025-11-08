# Script to move project outside OneDrive
# Run this in PowerShell as Administrator if needed

$sourcePath = "C:\Users\91702\OneDrive\Desktop\Weather"
$destinationPath = "C:\Users\91702\Desktop\Weather"

Write-Host "Moving project from OneDrive to Desktop..." -ForegroundColor Yellow
Write-Host "Source: $sourcePath" -ForegroundColor Cyan
Write-Host "Destination: $destinationPath" -ForegroundColor Cyan

# Create destination directory if it doesn't exist
if (-not (Test-Path $destinationPath)) {
    New-Item -ItemType Directory -Path $destinationPath -Force | Out-Null
}

# Copy files (excluding node_modules if it exists and causes issues)
Write-Host "`nCopying files..." -ForegroundColor Yellow
Get-ChildItem -Path $sourcePath -Exclude "node_modules" | ForEach-Object {
    Copy-Item -Path $_.FullName -Destination $destinationPath -Recurse -Force -ErrorAction SilentlyContinue
}

Write-Host "`nProject moved successfully!" -ForegroundColor Green
Write-Host "New location: $destinationPath" -ForegroundColor Green
Write-Host "`nNow run: cd `"$destinationPath`" && npm install" -ForegroundColor Yellow

