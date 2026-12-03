
$ErrorActionPreference = 'SilentlyContinue'
Write-Output "=== PORTAS NO WINDOWS ==="
Get-NetTCPConnection -State Listen | Where-Object { $_.LocalPort -in 80,443,8338,8443,3002,3001,24000 } |
  Select-Object LocalAddress, LocalPort, OwningProcess,
    @{n='processo';e={(Get-Process -Id $_.OwningProcess).ProcessName}} | Format-Table -AutoSize | Out-String -Width 200
Write-Output "=== HEALTH VIA WINDOWS 8338 ==="
try { (Invoke-WebRequest -Uri "http://127.0.0.1:8338/api/health" -UseBasicParsing -TimeoutSec 8).Content } catch { "erro: " + $_.Exception.Message }
Write-Output "=== RAIZ VIA WINDOWS 443 ==="
try { $r = Invoke-WebRequest -Uri "https://maphrasquad-fan.club/" -UseBasicParsing -TimeoutSec 8; "status=" + $r.StatusCode + " server=" + $r.Headers['Server'] } catch { "erro: " + $_.Exception.Message }
