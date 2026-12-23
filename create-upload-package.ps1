# Create Upload Package for GitHub
Write-Host "Creating upload package..." -ForegroundColor Yellow

# Create temporary directory
$tempDir = "aurea-cafe-upload"
$outputZip = "aurea-cafe-full.zip"

# Remove old temp and zip if exists
if (Test-Path $tempDir) { Remove-Item -Recurse -Force $tempDir }
if (Test-Path $outputZip) { Remove-Item -Force $outputZip }

# Create new temp directory
New-Item -ItemType Directory -Path $tempDir | Out-Null

Write-Host "Copying files (excluding node_modules, .git, etc.)..." -ForegroundColor Cyan

# Copy everything except excluded folders
$excludeDirs = @("node_modules", ".git", ".vercel", "dist", "build")
$excludeFiles = @("*.log", ".env", ".env.local", ".env.production", "dev.db", "dev.db-journal")

Get-ChildItem -Path . -Recurse | Where-Object {
    $item = $_
    $exclude = $false
    
    # Check if item is in excluded directory
    foreach ($dir in $excludeDirs) {
        if ($item.FullName -like "*\$dir\*" -or $item.Name -eq $dir) {
            $exclude = $true
            break
        }
    }
    
    # Check if item matches excluded files
    foreach ($pattern in $excludeFiles) {
        if ($item.Name -like $pattern) {
            $exclude = $true
            break
        }
    }
    
    return -not $exclude
} | ForEach-Object {
    $relativePath = $_.FullName.Substring((Get-Location).Path.Length + 1)
    $targetPath = Join-Path $tempDir $relativePath
    
    if ($_.PSIsContainer) {
        New-Item -ItemType Directory -Path $targetPath -Force | Out-Null
    } else {
        $targetDir = Split-Path -Parent $targetPath
        if (-not (Test-Path $targetDir)) {
            New-Item -ItemType Directory -Path $targetDir -Force | Out-Null
        }
        Copy-Item -Path $_.FullName -Destination $targetPath -Force
    }
}

Write-Host "Creating ZIP file..." -ForegroundColor Cyan
Compress-Archive -Path "$tempDir\*" -DestinationPath $outputZip -Force

# Cleanup
Remove-Item -Recurse -Force $tempDir

$zipSize = (Get-Item $outputZip).Length / 1MB
Write-Host "`n✅ Upload package created: $outputZip" -ForegroundColor Green
Write-Host "   Size: $([math]::Round($zipSize, 2)) MB" -ForegroundColor Green
Write-Host "`nNext steps:" -ForegroundColor Yellow
Write-Host "1. Go to: https://github.com/SAGAR-SUTHAR-27/aurea-cafe-full" -ForegroundColor White
Write-Host "2. Click 'Add file' → 'Upload files'" -ForegroundColor White
Write-Host "3. Drag and drop $outputZip" -ForegroundColor White
Write-Host "4. Click 'Commit changes'" -ForegroundColor White
