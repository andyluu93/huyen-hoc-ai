# Cai 3 skill (bat-tu, tu-vi, kinh-dich) vao thu muc skill cua Claude Code bang junction.
# Khong ghi de: neu da co thu muc cung ten ma khong phai junction tro ve repo nay thi bao loi va bo qua.
# Dung: powershell -ExecutionPolicy Bypass -File scripts\cai-skill.ps1 [-Dich "C:\Users\<ten>\.claude\skills"]
param(
  [string]$Dich = (Join-Path $env:USERPROFILE ".claude\skills")
)
$ErrorActionPreference = "Stop"
$repo = Split-Path -Parent $PSScriptRoot
if (-not (Test-Path $Dich)) { New-Item -ItemType Directory -Path $Dich | Out-Null }

foreach ($mon in @("bat-tu", "tu-vi", "kinh-dich")) {
  $nguon = Join-Path $repo "skills\$mon"
  $dich = Join-Path $Dich $mon
  if (Test-Path $dich) {
    $item = Get-Item $dich -Force
    if ($item.LinkType -eq "Junction" -and ($item.Target -contains $nguon)) {
      Write-Host "Da co: $dich -> $nguon"
    } else {
      Write-Warning "Bo qua $dich vi da ton tai va khong tro ve $nguon. Kiem tra tay truoc khi cai."
    }
    continue
  }
  New-Item -ItemType Junction -Path $dich -Target $nguon | Out-Null
  Write-Host "Da cai: $dich -> $nguon"
}

# Kiem tra nhanh qua junction
$kq = node (Join-Path $Dich "kinh-dich\chay.js") lich --date 2024-02-10 --time 12:00 --city "Ha Noi" | ConvertFrom-Json
if ($kq.schema_version -ne "lich/1") { throw "Kiem tra that bai: khong chay duoc CLI qua junction." }
Write-Host "Kiem tra CLI qua junction: dat."
# Go skill: dung (Get-Item <junction>).Delete() hoac cmd /c rmdir "<junction>". KHONG dung Remove-Item -Recurse tren junction.
