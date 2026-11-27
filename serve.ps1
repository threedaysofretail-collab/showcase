# Armytek showcase - zero-dependency static file server.
# Serves the .\dist folder over localhost using the .NET HttpListener
# that ships with Windows PowerShell. No Node, no Python required.
#
# Usage:
#   powershell -NoProfile -ExecutionPolicy Bypass -File .\serve.ps1 [-Port 8080]

param([int]$Port = 8080)

$ErrorActionPreference = "Stop"

# Locate the dist folder next to this script.
$root = [System.IO.Path]::GetFullPath((Join-Path $PSScriptRoot "dist"))
if (-not (Test-Path $root)) {
    Write-Error "Could not find the 'dist' folder next to serve.ps1. Keep serve.ps1 in the same folder as dist."
    exit 1
}

# Correct MIME types so the browser runs the JS/CSS and renders images.
$mime = @{
    ".html"  = "text/html; charset=utf-8"
    ".js"    = "application/javascript; charset=utf-8"
    ".css"   = "text/css; charset=utf-8"
    ".json"  = "application/json; charset=utf-8"
    ".png"   = "image/png"
    ".jpg"   = "image/jpeg"
    ".jpeg"  = "image/jpeg"
    ".gif"   = "image/gif"
    ".svg"   = "image/svg+xml"
    ".ico"   = "image/x-icon"
    ".webp"  = "image/webp"
    ".avif"  = "image/avif"
    ".woff"  = "font/woff"
    ".woff2" = "font/woff2"
    ".ttf"   = "font/ttf"
    ".txt"   = "text/plain; charset=utf-8"
}

$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://127.0.0.1:$Port/")
try {
    $listener.Start()
} catch {
    Write-Error "Could not start the server on port $Port ($($_.Exception.Message)). Try another port: -Port 9000"
    exit 1
}

$url = "http://127.0.0.1:$Port"
Write-Host ""
Write-Host "  Armytek showcase is running:  $url"
Write-Host "  Serving: $root"
Write-Host "  Keep this window open. Press Ctrl+C to stop the server."
Write-Host ""

# Open the default browser once the listener is up.
Start-Process $url

try {
    while ($listener.IsListening) {
        $ctx = $listener.GetContext()
        try {
            $rel = $ctx.Request.Url.AbsolutePath.TrimStart("/").TrimEnd("/")
            if ($rel -eq "") { $rel = "index.html" }

            # Resolve and guard against path traversal outside of $root.
            $file = [System.IO.Path]::GetFullPath((Join-Path $root $rel))
            $rootWithSep = $root.TrimEnd([System.IO.Path]::DirectorySeparatorChar) + [System.IO.Path]::DirectorySeparatorChar
            if (-not $file.StartsWith($rootWithSep, [System.StringComparison]::OrdinalIgnoreCase)) {
                $file = Join-Path $root "index.html"
            }

            # SPA fallback: unknown files fall back to index.html.
            if (-not (Test-Path $file -PathType Leaf)) {
                $file = Join-Path $root "index.html"
            }

            $bytes = [System.IO.File]::ReadAllBytes($file)
            $ext = [System.IO.Path]::GetExtension($file).ToLower()
            $type = if ($mime.ContainsKey($ext)) { $mime[$ext] } else { "application/octet-stream" }

            $ctx.Response.ContentType = $type
            $ctx.Response.ContentLength64 = $bytes.Length
            $ctx.Response.OutputStream.Write($bytes, 0, $bytes.Length)
        }
        catch {
            # Ignore per-request errors; keep serving.
        }
        finally {
            $ctx.Response.Close()
        }
    }
}
finally {
    $listener.Stop()
    Write-Host ""
    Write-Host "  Server stopped."
}
