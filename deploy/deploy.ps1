param(
  [Parameter(Mandatory = $true)]
  [string]$VpsIp,

  [int]$Port = 22,
  [string]$User = "root"
)

$ErrorActionPreference = "Stop"
$RootDir = Split-Path -Parent $PSScriptRoot
$Archive = Join-Path $RootDir "gemshine-out.tar.gz"
$RemoteBase = "/var/www/gemshine"

Push-Location $RootDir
try {
  Write-Host "1/4 Building Next.js static export..." -ForegroundColor Cyan
  npm run build
  if ($LASTEXITCODE -ne 0) { throw "Build failed." }

  Write-Host "2/4 Packing ./out into gemshine-out.tar.gz..." -ForegroundColor Cyan
  tar -czf $Archive -C out .
  if ($LASTEXITCODE -ne 0) { throw "Archive creation failed." }

  Write-Host "3/4 Uploading to ${User}@${VpsIp}:${RemoteBase}/..." -ForegroundColor Cyan
  scp -P $Port $Archive "${User}@${VpsIp}:${RemoteBase}/"
  if ($LASTEXITCODE -ne 0) { throw "SCP upload failed." }

  Write-Host "4/4 Deploying atomically on VPS..." -ForegroundColor Cyan
  $RemoteCmd = "set -e; cd '$RemoteBase'; rm -rf out_new out_old; mkdir -p out_new; tar -xzf gemshine-out.tar.gz -C out_new; rm -f gemshine-out.tar.gz; if [ -d out ]; then mv out out_old; fi; mv out_new out; rm -rf out_old; chown -R www-data:www-data out"
  ssh -p $Port "${User}@${VpsIp}" $RemoteCmd
  if ($LASTEXITCODE -ne 0) { throw "Remote deploy failed." }

  Write-Host "Deploy complete: https://new.gemshine.tech" -ForegroundColor Green
}
finally {
  if (Test-Path $Archive) { Remove-Item $Archive -Force }
  Pop-Location
}
