param(
    [string]$file = "",
    [string]$db = "your_db",
    [string]$user = "root"
)

if ([string]::IsNullOrEmpty($file) -or -not (Test-Path $file)) { Write-Error "Provide existing backup file path"; exit 1 }

Write-Output "Restoring DB $db from $file"
mysql -u $user -p $db < $file
if ($LASTEXITCODE -ne 0) { Write-Error "mysql restore failed"; exit 1 }
Write-Output "Done"
