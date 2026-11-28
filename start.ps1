# Lance l'API du projet 38 — Billets de cinéma.
Write-Host "Démarrage de Billets de cinéma sur http://localhost:6038" -ForegroundColor Cyan
Set-Location -LiteralPath $PSScriptRoot
if (-not (Test-Path -LiteralPath "node_modules\express")) {
    Write-Host "Copie des dépendances depuis le projet 01…" -ForegroundColor Yellow
    $src = Join-Path (Split-Path $PSScriptRoot) '01-online-bookstore\backend\node_modules'
    robocopy $src ".\node_modules" /E /NFL /NDL /NJH /NJS /NP | Out-Null
}
Start-Process -FilePath "node" -ArgumentList "server.js" -WorkingDirectory $PSScriptRoot
