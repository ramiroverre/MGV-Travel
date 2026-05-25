param(
  [Parameter(Mandatory = $true)]
  [ValidateSet('before', 'after')]
  [string]$Label
)

$ErrorActionPreference = 'Stop'
$root = Split-Path $PSScriptRoot -Parent
$imagesDir = Join-Path $root 'images'
$edge = 'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'
$node = 'C:\Users\ramir\AppData\Local\Programs\cursor\resources\app\resources\helpers\node.exe'
$baseUrl = 'http://127.0.0.1:8765/index.html'

if (-not (Test-Path $imagesDir)) { New-Item -ItemType Directory -Path $imagesDir | Out-Null }
if (-not (Test-Path $edge)) { throw "Edge no encontrado en $edge" }

$server = Start-Process -FilePath $node -ArgumentList (Join-Path $PSScriptRoot 'serve.mjs') -PassThru -WindowStyle Hidden
Start-Sleep -Seconds 2

function Take-Shot($name, [string]$Url, $height) {
  $out = Join-Path $imagesDir "$Label-$name.png"
  if (Test-Path $out) { Remove-Item $out -Force }
  $windowSize = "1280,$height"
  & $edge `
    --headless=new `
    --disable-gpu `
    --hide-scrollbars `
    --window-size=$windowSize `
    --virtual-time-budget=8000 `
    "--screenshot=$out" `
    $Url | Out-Null
  Start-Sleep -Milliseconds 800
  if (-not (Test-Path $out)) { throw "No se genero $out" }
  Write-Host "OK $out"
}

try {
  Take-Shot 'fullpage' $baseUrl 5200
  Take-Shot 'hero' ($baseUrl + '#inicio') 900
  Take-Shot 'destinos' ($baseUrl + '#destinos') 1400
  Take-Shot 'galeria' ($baseUrl + '#galeria') 1200
  Take-Shot 'resenas' ($baseUrl + '#resenas') 1100
  Take-Shot 'nosotros' ($baseUrl + '#nosotros') 1100
}
finally {
  if ($server -and -not $server.HasExited) {
    Stop-Process -Id $server.Id -Force -ErrorAction SilentlyContinue
  }
}

# Detect broken images via Edge console script alternative: node fetch from page
$brokenScript = @"
const urls = [...document.querySelectorAll('img')].map(i => ({src:i.src, ok:i.complete && i.naturalWidth>0}));
console.log(JSON.stringify(urls.filter(x=>!x.ok)));
"@

Write-Host "Screenshots guardados en $imagesDir con prefijo $Label-"
