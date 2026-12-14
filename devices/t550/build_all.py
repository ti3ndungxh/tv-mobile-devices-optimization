import os
import shutil
import subprocess
import zipfile

BASE = r"C:\Users\Admin\.gemini\antigravity\scratch\t550_vtv_shortcuts"
JAVAC = r"C:\Program Files\Eclipse Adoptium\jdk-17.0.20.101-hotspot\bin\javac.exe"
JAVA = r"C:\Program Files\Eclipse Adoptium\jdk-17.0.20.101-hotspot\bin\java.exe"
ANDROID_JAR = r"C:\Android\platforms\android-34\android.jar"
AAPT2 = r"C:\Android\build-tools\34.0.0\aapt2.exe"
D8 = r"C:\Android\build-tools\34.0.0\d8.bat"
ZIPALIGN = r"C:\Android\build-tools\34.0.0\zipalign.exe"
APKSIGNER = r"C:\Android\build-tools\34.0.0\apksigner.bat"
KEYSTORE = os.path.expandvars(r"%USERPROFILE%\.android\debug.keystore")

CHANNELS = [
    ("vn.t550.getout.vtv1",    "VTV1",            "VTV1",            "1 HD",  "",            "#EF4444", "#991B1B"),
    ("vn.t550.getout.vtv2",    "VTV2",            "VTV2",            "2 HD",  "",            "#3B82F6", "#1E40AF"),
    ("vn.t550.getout.vtv3",    "VTV3",            "VTV3",            "3 HD",  "",            "#A855F7", "#6B21A8"),
    ("vn.t550.getout.vtv5",    "VTV5",            "VTV5",            "5 HD",  "",            "#F97316", "#C2410C"),
    ("vn.t550.getout.vtv5tn",  "VTV5 Tây Nguyên", "VTV5 Tây Nguyên", "5",     "TÂY NGUYÊN",  "#22C55E", "#166534"),
    ("vn.t550.getout.vtv5tnb", "VTV5 Tây Nam Bộ", "VTV5 Tây Nam Bộ", "5",     "TÂY NAM BỘ",  "#0EA5E9", "#0369A1"),
    ("vn.t550.getout.vtv6",    "VTV6",            "VTV6",            "6 HD",  "",            "#14B8A6", "#115E59"),
]

def run(cmd, cwd=None):
    res = subprocess.run(cmd, cwd=cwd, capture_output=True, text=True, encoding="utf-8", errors="replace")
    if res.returncode != 0:
        raise RuntimeError(f"Command failed ({res.returncode}): {' '.join(cmd)}\nSTDOUT:\n{res.stdout}\nSTDERR:\n{res.stderr}")
    return res.stdout

# 1. Compile IconGen once
icongen_classes = os.path.join(BASE, "_icongen")
os.makedirs(icongen_classes, exist_ok=True)
run([JAVAC, "-encoding", "UTF-8", "-d", icongen_classes, os.path.join(BASE, "IconGen.java")])

out_apks_dir = os.path.join(BASE, "out")
os.makedirs(out_apks_dir, exist_ok=True)

for pkg, label, ch_name, badge_main, badge_sub, c1, c2 in CHANNELS:
    print(f"=== Building {pkg} ({label}) ===")
    work = os.path.join(BASE, "build", pkg)
    if os.path.exists(work):
        shutil.rmtree(work)
    res_dir = os.path.join(work, "res", "drawable-xhdpi")
    src_pkg_dir = os.path.join(work, "src", *pkg.split("."))
    classes_dir = os.path.join(work, "classes")
    dex_dir = os.path.join(work, "dex")
    gen_dir = os.path.join(work, "gen")
    for d in (res_dir, src_pkg_dir, classes_dir, dex_dir, gen_dir):
        os.makedirs(d, exist_ok=True)

    # Generate icons
    run([JAVA, "-cp", icongen_classes, "IconGen", res_dir, badge_main, badge_sub, label, c1, c2])

    # Write AndroidManifest.xml
    manifest_xml = f'''<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://schemas.android.com/apk/res/android"
    package="{pkg}"
    android:versionCode="1"
    android:versionName="1.0">
    <uses-sdk android:minSdkVersion="21" android:targetSdkVersion="34" />
    <uses-feature android:name="android.software.leanback" android:required="false" />
    <uses-feature android:name="android.hardware.touchscreen" android:required="false" />
    <application
        android:label="{label}"
        android:icon="@drawable/ic_launcher"
        android:banner="@drawable/banner">
        <activity
            android:name=".LaunchActivity"
            android:exported="true"
            android:theme="@android:style/Theme.Translucent.NoTitleBar">
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
                <category android:name="android.intent.category.LEANBACK_LAUNCHER" />
            </intent-filter>
        </activity>
    </application>
</manifest>
'''
    manifest_path = os.path.join(work, "AndroidManifest.xml")
    with open(manifest_path, "w", encoding="utf-8") as f:
        f.write(manifest_xml)

    # Write LaunchActivity.java
    java_code = f'''package {pkg};

import android.app.Activity;
import android.content.ComponentName;
import android.content.Intent;
import android.os.Bundle;
import android.widget.Toast;

public class LaunchActivity extends Activity {{
    @Override
    protected void onCreate(Bundle savedInstanceState) {{
        super.onCreate(savedInstanceState);
        try {{
            Intent intent = new Intent();
            intent.setComponent(new ComponentName("com.linor.vn.getout", "com.linor.vn.getout.MainActivity"));
            intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP | Intent.FLAG_ACTIVITY_SINGLE_TOP);
            intent.putExtra("ch", "{ch_name}");
            startActivity(intent);
        }} catch (Exception e) {{
            Toast.makeText(this, "Chưa cài đặt ứng dụng GetOut", Toast.LENGTH_SHORT).show();
        }}
        finish();
    }}
}}
'''
    java_path = os.path.join(src_pkg_dir, "LaunchActivity.java")
    with open(java_path, "w", encoding="utf-8") as f:
        f.write(java_code)

    # Compile & link resources
    res_zip = os.path.join(work, "res.zip")
    unaligned_apk = os.path.join(work, "unaligned.apk")
    aligned_apk = os.path.join(work, "aligned.apk")
    final_apk = os.path.join(out_apks_dir, f"{pkg}.apk")

    run([AAPT2, "compile", "--dir", os.path.join(work, "res"), "-o", res_zip])
    run([AAPT2, "link", "-I", ANDROID_JAR, "--manifest", manifest_path, "--java", gen_dir,
         "-o", unaligned_apk, res_zip, "--min-sdk-version", "21", "--target-sdk-version", "34"])

    # Compile Java -> classes -> DEX
    run([JAVAC, "-encoding", "UTF-8", "--release", "8", "-cp", ANDROID_JAR, "-d", classes_dir, java_path])
    class_file = os.path.join(classes_dir, *pkg.split("."), "LaunchActivity.class")
    run([D8, "--lib", ANDROID_JAR, "--min-api", "21", "--output", dex_dir, class_file])

    # Add classes.dex to APK
    with zipfile.ZipFile(unaligned_apk, "a", compression=zipfile.ZIP_DEFLATED) as zf:
        zf.write(os.path.join(dex_dir, "classes.dex"), "classes.dex")

    # Align and sign
    run([ZIPALIGN, "-f", "-p", "4", unaligned_apk, aligned_apk])
    run([APKSIGNER, "sign", "--ks", KEYSTORE, "--ks-pass", "pass:android",
         "--key-pass", "pass:android", "--ks-key-alias", "androiddebugkey",
         "--out", final_apk, aligned_apk])
    run([APKSIGNER, "verify", final_apk])
    print(f"  OK: {final_apk} ({os.path.getsize(final_apk)} bytes)")

print("ALL 7 APKS BUILT AND VERIFIED SUCCESSFULLY!")
