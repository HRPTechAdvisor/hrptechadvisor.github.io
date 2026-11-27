param([Parameter(Mandatory=$true)][string]$Project)
$ErrorActionPreference = 'Stop'
$Project = (Resolve-Path -LiteralPath $Project).Path
if ([IO.Path]::GetExtension($Project) -ne '.uproject') { throw 'Select the existing City Sample .uproject file.' }
$source = Join-Path $PSScriptRoot 'Plugins\NeonCoastGameplay'
$destRoot = Join-Path (Split-Path $Project -Parent) 'Plugins'
$dest = Join-Path $destRoot 'NeonCoastGameplay'
if (Test-Path $dest) { throw "Plugin already exists: $dest. Back it up and remove it before reinstalling." }
$backup = "$Project.neoncoast-backup"
if (Test-Path $backup) { throw "Backup already exists: $backup" }
$data = Get-Content -LiteralPath $Project -Raw | ConvertFrom-Json
if (-not $data.PSObject.Properties['Plugins']) { $data | Add-Member -MemberType NoteProperty -Name Plugins -Value @() }
$entry = @($data.Plugins | Where-Object { $_.Name -eq 'NeonCoastGameplay' })
if ($entry.Count -gt 0) { throw 'Plugin entry already present.' }
Copy-Item -LiteralPath $Project -Destination $backup
try {
  New-Item -ItemType Directory -Force -Path $destRoot | Out-Null
  Copy-Item -LiteralPath $source -Destination $dest -Recurse
  $data.Plugins = @($data.Plugins | Where-Object { $_ -ne $null }) + @([PSCustomObject]@{Name='NeonCoastGameplay';Enabled=$true})
  $json = $data | ConvertTo-Json -Depth 100
  [IO.File]::WriteAllText($Project,$json,(New-Object System.Text.UTF8Encoding($false)))
} catch {
  Copy-Item -LiteralPath $backup -Destination $Project -Force
  if (Test-Path $dest) { Remove-Item -LiteralPath $dest -Recurse -Force }
  throw
}
Write-Host 'Plugin installed. Open the project with its matching Unreal Engine version and compile.'
Write-Host "Original project configuration: $backup"
