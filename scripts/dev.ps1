$ErrorActionPreference = "Stop"

$RootDir = Split-Path -Parent $PSScriptRoot
$AppDir = Join-Path $RootDir "application"

if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
    Write-Error "node not found. Install Node.js before running this script."
    exit 1
}

if (-not (Get-Command npm -ErrorAction SilentlyContinue)) {
    Write-Error "npm not found. Install Node.js (includes npm) before running this script."
    exit 1
}

Set-Location $AppDir

if (-not (Test-Path (Join-Path $AppDir "node_modules"))) {
    Write-Host "Installing dependencies..."
    npm install
}

Write-Host "Starting dev server..."
npm run dev
