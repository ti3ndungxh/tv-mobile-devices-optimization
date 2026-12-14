import json, re, subprocess, time

ADB = r"C:\Android\platform-tools\adb.exe"
DEV = "192.168.1.12:5555"

subprocess.run([ADB, "connect", DEV], check=True)
raw = open(r"C:\Users\Admin\.gemini\antigravity\scratch\t550_inspect\tivikit_doc_backup.txt", "r", encoding="utf-8-sig").read()
idx = raw.find("json={")
assert idx >= 0, "Could not find json={"
doc, _ = json.JSONDecoder().raw_decode(raw[idx + 5:])

new_dock = [
    "com.linor.vn.getout",
    "vn.t550.getout.vtv1",
    "vn.t550.getout.vtv2",
    "vn.t550.getout.vtv3",
    "vn.t550.getout.vtv5",
    "vn.t550.getout.vtv5tn",
    "vn.t550.getout.vtv5tnb",
    "vn.t550.getout.vtv6",
    "io.gh.reisxd.tizentube.cobalt",
    "com.phlox.tvwebbrowser"
]

payload = json.dumps({"dock": new_dock, "gan_day": doc["cauHinh"]["gan_day"]}, separators=(",", ":"), ensure_ascii=True)
sh_cmd = f"content call --uri content://vn.tivikit.launcher --method dat --arg '{payload}'\n"
res = subprocess.run([ADB, "-s", DEV, "shell", "tr -d '\\r' | sh"], input=sh_cmd, text=True, capture_output=True)
print("dat result:", res.stdout.strip(), res.stderr.strip())

time.sleep(1)
doc_after = subprocess.run([ADB, "-s", DEV, "shell", "content call --uri content://vn.tivikit.launcher --method doc"], capture_output=True, text=True, encoding="utf-8", errors="replace")
print("doc after:", doc_after.stdout.strip())

# Go Home so TiviKit Launcher renders updated dock
subprocess.run([ADB, "-s", DEV, "shell", "input keyevent 3"], check=True)
time.sleep(2)
ui = subprocess.run([ADB, "-s", DEV, "shell", "uiautomator dump /data/local/tmp/home_ui.xml >/dev/null 2>&1 && cat /data/local/tmp/home_ui.xml && rm -f /data/local/tmp/home_ui.xml"], capture_output=True, text=True, encoding="utf-8", errors="replace")
texts = re.findall(r'text="([^"]+)"|content-desc="([^"]+)"', ui.stdout)
flat = [a or b for a, b in texts if (a or b)]
print("Home screen visible labels:", flat[:30])
