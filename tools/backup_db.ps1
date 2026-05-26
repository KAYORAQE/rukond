param(
    [string]$db = "your_db",
    [string]$user = "root",
    [string]$out = "backups/db-$(Get-Date -Format 'yyyy-MM-dd-HHmmss').sql"
)

if (-not (Test-Path -Path (Split-Path -Path $out))) { New-Item -ItemType Directory -Path (Split-Path -Path $out) -Force | Out-Null }

Write-Output "Dumping DB $db to $out"
mysqldump -u $user -p $db > $out
if ($LASTEXITCODE -ne 0) { Write-Error "mysqldump failed"; exit 1 }
Write-Output "Done"
