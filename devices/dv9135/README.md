# Box DV9135 (SDMC / Android TV)

- **IP ghi nhận:** `192.168.1.15:5555` / `192.168.0.119:5555`
- **Launcher gốc (khi sao lưu):** `com.google.android.tvlauncher/.MainActivity` (`current_launcher.txt`)

## 1. Trạng thái hiện tại đã tối ưu
1. **Sao lưu gốc đầy đủ trước tối ưu:**
   - Danh sách toàn bộ gói (`packages_all.txt`), gói hệ thống (`packages_system.txt`), gói bên thứ 3 (`packages_thirdparty.txt`), gói đã tắt mặc định (`packages_disabled_original.txt`).
   - Sao lưu các bảng settings gốc (`settings_global.txt`, `settings_secure.txt`, `settings_system.txt`).
   - File khôi phục về giao diện Google TV gốc: `restore.bat`.
2. **Debloat & Bộ ứng dụng TiviKit:**
   - Đã hoàn tất tắt **51/51 gói rác hệ thống** (bao gồm `tvrecommendations`, `feedback`, `talkback`, `printspooler`, `Backdrop`, `ProxyHandler`, `PacProcessor`, `LocalTransport`, `OsuLogin`, `CtsShim`, `DynSystem`, `Dreams`, `TTS`, `facTest`...).
   - Bộ ứng dụng triển khai gồm: hệ sinh thái TiviKit (`vn.tivikit`, `vn.tivikit.launcher`, `vn.tivikit.mapvoice`), `TizenTube Cobalt`, `LocalSend`, `TVWebBrowser`, `VXM Store`.

## 2. Việc có thể triển khai tiếp
- Có thể dùng lại bộ `build_all.py` trong `devices/t550/` để cài thêm các phím tắt kênh GetOut lên thanh Dock TiviKit giống H650 và T550 nếu muốn.
- Khi cần hoàn nguyên toàn bộ về giao diện Google TV gốc: sửa `TV_IP` trong `restore.bat` đúng IP hiện tại của box rồi chạy.
