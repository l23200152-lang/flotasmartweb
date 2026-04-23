param(
    [string]$Database = "flotasmart",
    [string]$User = "root",
    [int]$Port = 3307,
    [string]$DbHost = "127.0.0.1",
    [string]$Password = ""
)

$mysqldumpPath = "C:\xampp\mysql\bin\mysqldump.exe"
$outputDir = Join-Path $PSScriptRoot "..\database\exports"

if (-not (Test-Path $mysqldumpPath)) {
    Write-Error "No se encontro mysqldump en C:\xampp\mysql\bin\mysqldump.exe"
    exit 1
}

New-Item -ItemType Directory -Force -Path $outputDir | Out-Null

$timestamp = Get-Date -Format "yyyyMMdd-HHmmss"
$outputFile = Join-Path $outputDir "$Database-$timestamp.sql"

$args = @(
    "--host=$DbHost"
    "--port=$Port"
    "--protocol=tcp"
    "--user=$User"
)

if ($Password -ne "") {
    $args += "--password=$Password"
}

$args += @(
    "--databases"
    $Database
    "--routines"
    "--events"
    "--result-file=$outputFile"
)

& $mysqldumpPath @args

if ($LASTEXITCODE -ne 0) {
    Write-Error "La exportacion fallo."
    exit $LASTEXITCODE
}

Write-Output "Exportacion completada: $outputFile"
