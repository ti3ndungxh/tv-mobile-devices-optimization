<#
.SYNOPSIS
Khoi phuc cau hinh goc cho FPT Play Box H650 (192.168.0.120:5555).
Bat lai toan bo 51 goi da tat, mo lai quyen cai APK cho FPT Launcher, va dat lai Home mac dinh.
#>

param(
    [string]$DeviceIp = "192.168.0.120:5555"
)

$ErrorActionPreference = "Continue"
$adb = "C:\Users\Admin\.gemini\antigravity\scratch\platform-tools\adb.exe"
if (-not (Test-Path $adb)) {
    $adbCmd = Get-Command adb -ErrorAction SilentlyContinue
    if ($adbCmd) { $adb = $adbCmd.Source } else { Write-Error "Khong tim thay adb.exe"; exit 1 }
}

& $adb connect $DeviceIp

$pkgFile = Join-Path $PSScriptRoot "packages_disabled.txt"
if (Test-Path $pkgFile) {
    foreach ($line in Get-Content $pkgFile) {
        $pkg = $line.Replace("package:", "").Trim()
        if ($pkg) {
            Write-Output "Enabling $pkg..."
            & $adb -s $DeviceIp shell pm enable $pkg
        }
    }
}

Write-Output "Restoring REQUEST_INSTALL_PACKAGES for com.fptplay.launcher..."
& $adb -s $DeviceIp shell cmd appops set com.fptplay.launcher REQUEST_INSTALL_PACKAGES default

Write-Output "Setting stock FPT launcher as Home..."
& $adb -s $DeviceIp shell cmd package set-home-activity com.fptplay.launcher/com.tear.modules.tv.welcome.WelcomeActivity
& $adb -s $DeviceIp shell am start -n com.fptplay.launcher/com.tear.modules.tv.welcome.WelcomeActivity
Write-Output "Done."
