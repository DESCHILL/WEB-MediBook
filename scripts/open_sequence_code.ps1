param([ValidateRange(1,10)][int]$sequence_number = 3)
$ErrorActionPreference = 'Stop'
$project_root = Split-Path $PSScriptRoot -Parent
$map_path = Join-Path $project_root 'local_data/defense_review/code_map.json'
if (-not (Test-Path -LiteralPath $map_path)) { throw 'Khong tim thay bang anh xa sequence.' }
$flow = (Get-Content -LiteralPath $map_path -Raw -Encoding UTF8 | ConvertFrom-Json)[$sequence_number - 1]
$code_command = Get-Command code -ErrorAction SilentlyContinue
foreach ($layer in @('ui','route','controller','service','repo')) {
    $relative_path = $flow.$layer[0]
    $needle = $flow.$layer[1]
    $source_path = Join-Path $project_root $relative_path
    $matched_line = Select-String -LiteralPath $source_path -SimpleMatch -Pattern $needle | Select-Object -First 1
    if (-not $matched_line) { throw "Khong tim thay ham trong $relative_path" }
    $target = '{0}:{1}' -f $source_path,$matched_line.LineNumber
    Write-Output $target
    if ($code_command) { & $code_command.Source --reuse-window --goto $target }
}
if (-not $code_command) { Write-Output 'Chua co lenh code trong PATH. Mo file bang editor va den so dong da hien thi.' }
