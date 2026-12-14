const { execSync } = require('child_process');
const keyPath = process.env.USERPROFILE + '/.ssh/id_rsa';

// Update apps.js
let appsJs = execSync(`ssh -i "${keyPath}" root@192.168.1.7 "cat /media/developer/apps/usr/palm/applications/com.gathin.tvhome/apps.js"`).toString();
let parsedApps = JSON.parse(appsJs.replace('window.TV_APPS = ', '').replace(/;?\s*$/, ''));
if (!parsedApps.apps.some(a => a.id === 'com.vtvgotv.app')) {
  parsedApps.apps.push({
    id: "com.vtvgotv.app",
    title: "VTVGo",
    icon: "icons/com.vtvgotv.app.png",
    iconColor: "#d32f2f"
  });
}
const newAppsJs = 'window.TV_APPS = ' + JSON.stringify(parsedApps, null, 1) + ';\n';
const fs = require('fs');
fs.writeFileSync('C:/Users/Admin/.gemini/antigravity/scratch/apps_vtvgo.js', newAppsJs);
execSync(`scp -i "${keyPath}" "C:/Users/Admin/.gemini/antigravity/scratch/apps_vtvgo.js" root@192.168.1.7:/media/developer/apps/usr/palm/applications/com.gathin.tvhome/apps.js`);

// Update config.js
let cfgJs = execSync(`ssh -i "${keyPath}" root@192.168.1.7 "cat /media/developer/apps/usr/palm/applications/com.gathin.tvhome/config.js"`).toString();
const cfg = eval('(' + cfgJs.replace('window.CONFIG=', '').replace(/;?\s*$/, '') + ')');
if (!cfg.dockApps.includes('com.vtvgotv.app')) {
  const v6idx = cfg.dockApps.indexOf('channel.vtv6');
  if (v6idx !== -1) {
    cfg.dockApps.splice(v6idx + 1, 0, 'com.vtvgotv.app');
  } else {
    cfg.dockApps.push('com.vtvgotv.app');
  }
}
cfg.columns = Math.max(9, cfg.dockApps.length);
const newCfgJs = 'window.CONFIG=' + JSON.stringify(cfg) + ';\n';
fs.writeFileSync('C:/Users/Admin/.gemini/antigravity/scratch/cfg_vtvgo.js', newCfgJs);
execSync(`scp -i "${keyPath}" "C:/Users/Admin/.gemini/antigravity/scratch/cfg_vtvgo.js" root@192.168.1.7:/media/developer/apps/usr/palm/applications/com.gathin.tvhome/config.js`);
console.log('Added VTVGo to apps.js and config.js');
