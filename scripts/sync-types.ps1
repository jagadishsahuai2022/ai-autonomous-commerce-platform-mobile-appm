# Sync-types: copy curated API contract types from the sibling delegatecart repo
# Usage: pnpm sync-types
$ErrorActionPreference = 'Stop'

$src = Join-Path $PSScriptRoot '..\..\delegatecart\packages\types\src'
$dst = Join-Path $PSScriptRoot '..\src\types'

if (-not (Test-Path $src)) {
  Write-Host "Source not found: $src — skipping (manual sync only)." -ForegroundColor Yellow
  exit 0
}

Write-Host "Source: $src"
Write-Host "Dest:   $dst"
Write-Host "(Manual sync — review the diff before committing.)"
Write-Host "Files in source:" -ForegroundColor Cyan
Get-ChildItem $src -Recurse -File | Select-Object -ExpandProperty FullName
