@echo off
echo ====================================================
echo      KHOI PHUC CAU HINH BAN DAU CHO BOX DV9135
echo ====================================================

set ADB=C:\Users\Admin\.gemini\antigravity\scratch\platform-tools\adb.exe
set TV_IP=192.168.1.15:5555

echo Dang ket noi toi TV %TV_IP%...
"%ADB%" connect %TV_IP%

echo Dang kich hoat lai toan bo launcher goc va ung dung...
"%ADB%" -s %TV_IP% shell pm enable com.google.android.tvlauncher
"%ADB%" -s %TV_IP% shell pm enable com.google.android.leanbacklauncher
"%ADB%" -s %TV_IP% shell pm enable com.google.android.leanbacklauncher.partnercustomizer
"%ADB%" -s %TV_IP% shell pm enable com.google.android.tvrecommendations
"%ADB%" -s %TV_IP% shell pm enable com.google.android.feedback
"%ADB%" -s %TV_IP% shell pm enable com.google.android.marvin.talkback
"%ADB%" -s %TV_IP% shell pm enable com.google.android.syncadapters.calendar
"%ADB%" -s %TV_IP% shell pm enable com.android.printspooler
"%ADB%" -s %TV_IP% shell pm enable com.sdmc.facTest

echo Dat lai launcher mac dinh la Google TV...
"%ADB%" -s %TV_IP% shell cmd package set-home-activity com.google.android.tvlauncher/.MainActivity
"%ADB%" -s %TV_IP% shell am start -n com.google.android.tvlauncher/.MainActivity

echo ====================================================
echo Hoan tat khoi phuc! TV da tro ve trang thai ban dau.
echo ====================================================
pause
