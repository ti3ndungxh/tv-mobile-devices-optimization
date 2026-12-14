<#
.SYNOPSIS
Rollback script for Huawei P30 Pro (VOG-AL00, serial MQS7N19412008212) optimization & debloat.
Re-enables all 44 disabled Huawei/OEM packages, restores animation scales to 1.0,
restores HiBoard/recommendation toggles, and removes added Doze whitelist entries.
#>

$ErrorActionPreference = "Continue"

$scratchAdb = "C:\Users\Admin\.gemini\antigravity\brain\9e19d22c-dadc-4e5b-9347-182d5779410f\scratch\platform-tools\adb.exe"
$adbCmd = Get-Command adb -ErrorAction SilentlyContinue
if (Test-Path $scratchAdb) {
    $adb = $scratchAdb
} elseif ($adbCmd) {
    $adb = $adbCmd.Source
} else {
    Write-Error "adb.exe not found. Please install Android Platform Tools or place adb.exe in PATH."
    exit 1
}

& $adb start-server 2>&1 | Out-Null
$state = (& $adb get-state 2>$null | Select-Object -Last 1).Trim()
if ($state -ne "device") {
    Write-Error "No authorized ADB device connected (current state: $state). Connect phone with USB Debugging enabled."
    exit 1
}

$disabledPackages = @(
    # Group B1: OEM / Chinese system apps
    "com.vmall.client",
    "com.tencent.qqlivehuawei",
    "com.sohu.sohuvideo.emplayer",
    "com.baidu.input_huawei",
    "com.iflytek.speechsuite",
    "com.huawei.himovie",
    "com.huawei.himovie.partner1",
    "com.huawei.himovie.partner2",
    "com.huawei.hwireader",
    "com.huawei.hwread.dz",
    "com.huawei.educenter",
    "com.huawei.browser",
    "com.huawei.fastapp",
    "com.huawei.gamebox",
    "com.huawei.skytone",
    "com.huawei.hiskytone",
    "com.huawei.wallet",
    "com.huawei.wallet.facard",
    "com.huawei.wallet.sdk.walletsdk",
    "com.unionpay.tsmservice",
    "com.huawei.hwpanpayservice",
    "com.huawei.hicar",
    "com.huawei.meetime",
    "com.huawei.lives",
    "com.huawei.magazine",
    "com.huawei.vassistant",
    "com.huawei.bonevoiceui",
    "com.huawei.hitouch",
    "com.huawei.hiaction",
    "com.huawei.tips",
    "com.huawei.android.tips",
    "com.huawei.android.karaoke",
    "com.huawei.ar.measure",
    "com.huawei.contactscamcard",

    # Group B2: Telemetry & logging
    "com.huawei.android.chr",
    "com.huawei.hiview",
    "com.huawei.hiviewtunnel",
    "com.huawei.android.UEInfoCheck",
    "com.huawei.hwdiagnosis",
    "com.huawei.android.AutoRegSms",
    "com.huawei.recsys",

    # Group B3: AppGallery & global search
    "com.huawei.appmarket",
    "com.huawei.search",
    "com.huawei.searchservice",

    # Batch 2: Unused Huawei default / OEM apps
    "com.huawei.phoneservice",
    "com.huawei.mycenter",
    "com.huawei.smarthome",
    "com.huawei.health",
    "com.android.mediacenter",
    "com.huawei.mirror",
    "com.hicloud.android.clone",
    "com.microsoft.translator",
    "com.huawei.hidisk",
    "com.huawei.pcassistant",
    "com.huawei.arengine.service",
    "com.huawei.vrservice",
    "com.huawei.hwblockchain",
    "com.huawei.hms5gkit.agentservice",
    "com.huawei.rcsserviceapplication",
    "com.huawei.android.hwupgradeguide",
    "com.huawei.android.instantonline",
    "com.huawei.hwvoipservice",
    "com.huawei.hwusbearphoneupdate",
    "com.huawei.himovie.local",
    "com.huawei.music.local"
)

Write-Output "=== Re-enabling disabled system packages ==="
foreach ($pkg in $disabledPackages) {
    $out = (& $adb shell pm enable $pkg 2>&1) -join " "
    if ($out -notmatch "new state: enabled") {
        $fallback = (& $adb shell cmd package install-existing $pkg 2>&1) -join " "
        Write-Output "$pkg -> enable: $out | install-existing: $fallback"
    } else {
        Write-Output "$pkg -> $out"
    }
}

Write-Output "=== Restoring animation scales to 1.0 ==="
& $adb shell settings put global window_animation_scale 1.0
& $adb shell settings put global transition_animation_scale 1.0
& $adb shell settings put global animator_duration_scale 1.0

Write-Output "=== Restoring HiBoard / recommendation settings ==="
& $adb shell settings put global pengine_hiboard 1
& $adb shell settings put secure harmony_launcher_recommend 1
& $adb shell settings put secure fusion_assistant_hw_personalizedad_on true
& $adb shell settings put secure fusion_assistant_personalized_recommendation_on true
& $adb shell settings put secure fusion_assistant_third_personalizedad_on true
& $adb shell settings put secure is_support_online_search 1

Write-Output "=== Restoring Wi-Fi scan & Private DNS settings ==="
& $adb shell settings put global wifi_scan_always_enabled 1
& $adb shell settings put global private_dns_mode opportunistic
& $adb shell settings delete global private_dns_specifier

Write-Output "=== Removing added Doze whitelist entries ==="
foreach ($app in @("com.zing.zalo", "com.facebook.orca", "org.telegram.messenger", "com.discord")) {
    $out = (& $adb shell dumpsys deviceidle whitelist "-$app" 2>&1) -join " "
    Write-Output "$app -> $out"
}

Write-Output "Rollback completed."
