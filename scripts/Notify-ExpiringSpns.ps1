[CmdletBinding()]
param(
    [int]$ThresholdDays = 30,
    [string]$SampleJson = "./tests/sample-apps.json",
    [switch]$DryRun
)
Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

if ($DryRun) {
    $out = node "$PSScriptRoot/check-spn-expiry.js" "$SampleJson" "2026-12-05T09:00:00Z" | ConvertFrom-Json
    Write-Host "[DRY-RUN] Found $($out.Count) near-expiry / expired SPN credential(s):"
    $out | Format-Table -AutoSize
    exit 0
}

$appsJson = az ad app list --all --query "[].{displayName:displayName, appId:appId, passwordCredentials:passwordCredentials}" -o json
$tmp = [System.IO.Path]::GetTempFileName()
$appsJson | Out-File -FilePath $tmp -Encoding utf8
node "$PSScriptRoot/check-spn-expiry.js" "$tmp"
Remove-Item $tmp -Force
