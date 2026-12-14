const { execSync } = require('child_process');
const keyPath = process.env.USERPROFILE + '/.ssh/id_rsa';

// Read apps.js
let appsJs = execSync(`ssh -i "${keyPath}" root@192.168.1.7 "cat /media/developer/apps/usr/palm/applications/com.gathin.tvhome/apps.js"`).toString();
const appObj = {
  id: "com.qoder.iptv",
  title: "GetOut Bóng Đá",
  icon: "icons/macos-getout.svg",
  iconColor: "#059669"
};

const parsed = JSON.parse(appsJs.replace('window.TV_APPS = ', '').replace(/;?\s*$/, ''));
if (!parsed.apps.some(a => a.id === 'com.qoder.iptv')) {
  parsed.apps.unshift(appObj);
}
const newAppsJs = 'window.TV_APPS = ' + JSON.stringify(parsed, null, 1) + ';\n';
const fs = require('fs');
fs.writeFileSync(process.env.TEMP + '/new_apps.js', newAppsJs);
execSync(`scp -i "${keyPath}" "${process.env.TEMP}/new_apps.js" root@192.168.1.7:/media/developer/apps/usr/palm/applications/com.gathin.tvhome/apps.js`);
console.log('apps.js updated');

// Update config.js
let cfgJs = execSync(`ssh -i "${keyPath}" root@192.168.1.7 "cat /media/developer/apps/usr/palm/applications/com.gathin.tvhome/config.js"`).toString();
const cfg = eval('(' + cfgJs.replace('window.CONFIG=', '').replace(/;?\s*$/, '') + ')');
if (!cfg.dockApps.includes('com.qoder.iptv')) {
  // Put it right after channel.vtv6 and before com.webos.app.browser
  const v6idx = cfg.dockApps.indexOf('channel.vtv6');
  if (v6idx !== -1) {
    cfg.dockApps.splice(v6idx + 1, 0, 'com.qoder.iptv');
  } else {
    cfg.dockApps.push('com.qoder.iptv');
  }
}
cfg.columns = Math.max(cfg.columns || 9, cfg.dockApps.length);
const newCfgJs = 'window.CONFIG=' + JSON.stringify(cfg) + ';\n';
fs.writeFileSync(process.env.TEMP + '/new_config.js', newCfgJs);
execSync(`scp -i "${keyPath}" "${process.env.TEMP}/new_config.js" root@192.168.1.7:/media/developer/apps/usr/palm/applications/com.gathin.tvhome/config.js`);
console.log('config.js updated with columns:', cfg.columns);

