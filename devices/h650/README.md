# FPT Play Box H650 (IP940N / Hisense, Android 11)

- **IP hiện tại:** `192.168.0.120:5555`
- **Cập nhật lần cuối:** 14/12/2026

## 1. Trạng thái hiện tại đã tối ưu
1. **Launcher mặc định & phím Home:**
   - Đã đặt `vn.tivikit.launcher/.Home` (TiviKit Launcher `1.5.1`) làm Home mặc định (`cmd package set-home-activity vn.tivikit.launcher/.Home`, `isDefault=true`).
   - Đã gỡ bản cập nhật `7.35.12` của `com.fptplay.launcher` về bản gốc `7.15.9` (`versionCode=5201`), sau đó **tắt tạm** cả `com.fptplay.launcher` và `com.bda.shoppingtv` (`disabled-user`) để giải quyết triệt để lỗi nhấn giữ Home nhảy vào tìm kiếm giọng nói và lỗi hỏi chọn launcher mỗi lần bấm Home.
   - Đã chặn quyền tự cài APK của `com.fptplay.launcher`: `cmd appops set com.fptplay.launcher REQUEST_INSTALL_PACKAGES ignore` (ngăn tự cập nhật lại nếu lỡ bật lên).
2. **Debloat hệ thống:**
   - Đã tắt **51 gói** hệ thống/rác chạy ngầm (`disabled-user`, danh sách đầy đủ trong `packages_disabled.txt`).
   - Vẫn giữ nguyên Bluetooth remote (`com.hisense.fptbluetoothremote`), Google Assistant (`katniss`), Chromecast (`mediashell`).
3. **Kênh nhanh GetOut trên thanh Dock TiviKit:**
   - Đã gỡ 2 gói kênh VTVgo cũ (`vn.tivikit.kenh`, `vn.tivikit.kenh2`).
   - Đã cài 2 shortcut GetOut từ bộ T550: `vn.t550.getout.vtv1` (`VTV1`) và `vn.t550.getout.vtv3` (`VTV3`).
   - Thanh Dock hiện tại: `TizenTube Cobalt` → `YouTube` → `VTV1 (GetOut)` → `VTV3 (GetOut)` → `OxooTV` (chi tiết trong `tivikit_launcher_doc.json`).
   - Cấu hình giọng nói `vn.tivikit.mapvoice` (`1.3.1`, phím `132`) lưu tại `tivikit_mapvoice_doc.json`.
4. **Tối ưu RAM (Mức 1):**
   - Trước tối ưu: RAM trống `89 MB`, ZRAM swap dùng tới `670 MB` (`288 MB` RAM nén) sau ~30h uptime.
   - Sau dọn app nền, `pm trim-caches 500M` và reboot: ZRAM swap giảm còn `8-45 MB`, `MemAvailable` đạt ~`650–817 MB` (`home_and_appops.txt`).

## 2. Việc có thể triển khai tiếp
- Tối ưu RAM Mức 2 nếu muốn thêm ~44 MB trống: tắt `com.google.android.apps.mediashell` (Chromecast) nếu không chiếu từ điện thoại.
- Đồng bộ thêm kênh nhanh khác từ bộ T550 (`VTV2`, `VTV5`, `VTV5 Tây Nguyên`, `VTV5 Tây Nam Bộ`, `VTV6`) hoặc chuyển `appKenh` của `vn.tivikit.mapvoice` sang GetOut nếu muốn gọi giọng nói mở kênh qua GetOut.

## 3. Khôi phục
Chạy `restore_h650.ps1` khi H650 kết nối ADB ở `192.168.0.120:5555`.
