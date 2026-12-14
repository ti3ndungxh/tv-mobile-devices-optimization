# Huawei P30 Pro (VOG-AL00)

- **Serial ADB:** `MQS7N19412008212`
- **Ngày tối ưu:** 13/12/2026

## 1. Trạng thái hiện tại đã tối ưu
1. **Debloat 66 gói OEM / rác Trung Quốc / Telemetry (chỉ `disable-user`, hoàn tác 100%):**
   - Gỡ/tắt nhóm app Trung Quốc & mặc định không dùng: `vmall`, `qqlivehuawei`, `sohuvideo`, `baidu.input_huawei`, `iflytek.speechsuite`, `himovie`, `hwireader`, `huawei.browser`, `fastapp`, `gamebox`, `skytone`, `wallet`, `hicar`, `meetime`, `vassistant`, `hitouch`, `tips`, `karaoke`, `appmarket`, `search`, `phoneservice`, `health`, `smarthome`, `hidisk`, `pcassistant`, `arengine`, `vrservice`... (danh sách đầy đủ trong `restore_p30pro.ps1`).
   - Tắt nhóm telemetry & logging (`hiview`, `hiviewtunnel`, `chr`, `UEInfoCheck`, `hwdiagnosis`, `AutoRegSms`, `recsys`).
   - Tắt quảng cáo/gợi ý trên HiBoard, Harmony Launcher & Assistant (`pengine_hiboard=0`, `harmony_launcher_recommend=0`, ...).
2. **Hiệu năng & Pin:**
   - Tốc độ hiệu ứng giảm xuống **0.5x** (`window_animation_scale`, `transition_animation_scale`, `animator_duration_scale`).
   - Tắt quét Wi-Fi chạy nền: `wifi_scan_always_enabled = 0`.
   - Thêm Doze whitelist cho app nhắn tin chính (`com.zing.zalo`, `com.facebook.orca`, `org.telegram.messenger`, `com.discord`) để không trễ thông báo.
3. **Mạng & Chặn quảng cáo hệ thống:**
   - Cấu hình Private DNS: `dns.adguard-dns.com`.
4. **Dọn cache & tối ưu ART sau cuối:**
   - `pm trim-caches 999G` (giải phóng ~5 GB bộ nhớ trong: `33 GB → 28 GB`, trống 82 GB).
   - `cmd package bg-dexopt-job` (`Success`).
   - Kết quả đo sau reboot: **RAM trống (`MemAvailable`) đạt `4.27 GB / 7.79 GB`** (tăng từ ~3.1–3.5 GB), `NO_FATAL_EXCEPTIONS`.

## 2. Khôi phục
Kết nối P30 Pro qua cáp USB bật USB Debugging và chạy `restore_p30pro.ps1`.
