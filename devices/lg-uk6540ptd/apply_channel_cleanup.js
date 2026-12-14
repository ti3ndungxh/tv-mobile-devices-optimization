var cp = require('child_process');

function callLuna(uri, data, cb) {
  cp.execFile('/usr/bin/luna-send', ['-n', '1', uri, JSON.stringify(data)], function(err, stdout, stderr) {
    if (err) return cb(err);
    try {
      var parsed = JSON.parse(stdout);
      cb(null, parsed);
    } catch (e) {
      cb(e);
    }
  });
}

// 1. Fetch current channel list
callLuna('luna://com.webos.service.apiadapter/tv/getChannelList', {}, function(err, res) {
  if (err || !res.channelList) {
    console.error('Loi lay danh sach kenh:', err || res);
    return;
  }

  var allChannels = res.channelList;
  console.log('Tong so kenh hien co: ' + allChannels.length);

  // Danh sach channelId giu lai:
  // - Toan bo cac kenh VTV (khong bi trung)
  // - Ha Noi 1 (847)
  // - Ha Noi 2 (840)
  // - QPVN HD (174)
  var keepIdMap = {
    '1_25_1_1_1_11_1': 'VTV1 HD (Kênh 1)',
    '1_25_2_2_1_12_1': 'VTV2 HD (Kênh 2)',
    '1_25_3_3_1_13_1': 'VTV3 HD (Kênh 3)',
    '1_27_4_4_2_14_1': 'VTV4 HD (Kênh 4)',
    '1_25_812_5_1_5_1': 'VTV5 HD (Kênh 812)',
    '1_25_804_6_1_6_1': 'VTV6 HD (Kênh 804)',
    '1_27_26_26_2_26_1': 'VTV6 (Kênh 26)',
    '1_27_7_7_2_17_1': 'VTV7 HD (Kênh 7)',
    '1_25_8_8_1_8_1': 'VTV8 HD (Kênh 8)',
    '1_25_9_9_1_19_1': 'VTV9 HD (Kênh 9)',
    '1_25_6_10_1_16_1': 'VTV10 HD (Kênh 6)',
    '1_27_51_51_2_51_1': 'VTV5 TNB HD (Kênh 51)',
    '1_42_14_14_9_28_368': 'VTV5 Tây Nguyên (Kênh 14)',
    '1_45_847_47_8_201_368': 'H1 - Ha Noi 1 (Kênh 847)',
    '1_45_840_48_8_24_368': 'H2 - Hà Nội 2 (Kênh 840)',
    '1_30_174_174_30_24_12901': 'QPVN HD (Kênh 174)'
  };

  var keepList = [];
  var skipList = [];

  allChannels.forEach(function(ch) {
    if (keepIdMap[ch.channelId]) {
      keepList.push(ch.channelId);
    } else {
      skipList.push(ch.channelId);
    }
  });

  console.log('So kenh giu lai: ' + keepList.length);
  console.log('So kenh an (skip): ' + skipList.length);

  // Release skip for channels to keep
  callLuna('luna://com.webos.service.iepg/releaseChannelSkip', {channelId: keepList}, function(e1, r1) {
    console.log('releaseChannelSkip ket qua:', r1);

    // Apply skip for all other channels
    callLuna('luna://com.webos.service.iepg/setChannelSkip', {channelId: skipList}, function(e2, r2) {
      console.log('setChannelSkip ket qua:', r2);

      // Verify final list
      setTimeout(function() {
        callLuna('luna://com.webos.service.apiadapter/tv/getChannelList', {}, function(e3, r3) {
          var updated = r3.channelList || [];
          var active = updated.filter(function(c) { return !c.skipped; });
          var skipped = updated.filter(function(c) { return c.skipped; });

          console.log('\n=== KET QUA SAU KHI CAP NHAT ===');
          console.log('Tong so kenh: ' + updated.length);
          console.log('Kenh dang hoat dong (Visible): ' + active.length);
          console.log('Kenh da an (Skipped): ' + skipped.length);

          console.log('\nDANH SACH CAC KENH DANG HOAT DONG (CHI CHO PHEP XEM):');
          active.sort(function(a, b) {
            return parseInt(a.channelNumber, 10) - parseInt(b.channelNumber, 10);
          });
          active.forEach(function(c) {
            console.log(' - Kênh ' + c.channelNumber + ': ' + c.channelName + ' (Tần số: ' + (c.Frequency/1000) + ' MHz, ID: ' + c.channelId + ')');
          });
        });
      }, 500);
    });
  });
});
