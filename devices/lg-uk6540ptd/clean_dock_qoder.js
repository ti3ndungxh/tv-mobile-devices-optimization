const { execSync } = require('child_process');
const keyPath = process.env.USERPROFILE + '/.ssh/id_rsa';

// Update apps.js
let appsJs = execSync(`ssh -i "${keyPath}" root@192.168.1.7 "cat /media/developer/apps/usr/palm/applications/com.gathin.tvhome/apps.js"`).toString();
let parsedApps = JSON.parse(appsJs.replace('window.TV_APPS = ', '').replace(/;?\s*$/, ''));
parsedApps.apps = parsedApps.apps.filter(a => a.id !== 'com.qoder.iptv');
const newAppsJs = 'window.TV_APPS = ' + JSON.stringify(parsedApps, null, 1) + ';\n';
const fs = require('fs');
fs.writeFileSync('C:/Users/Admin/.gemini/antigravity/scratch/cleaned_apps.js', newAppsJs);
execSync(`scp -i "${keyPath}" "C:/Users/Admin/.gemini/antigravity/scratch/cleaned_apps.js" root@192.168.1.7:/media/developer/apps/usr/palm/applications/com.gathin.tvhome/apps.js`);

// Update config.js
let cfgJs = execSync(`ssh -i "${keyPath}" root@192.168.1.7 "cat /media/developer/apps/usr/palm/applications/com.gathin.tvhome/config.js"`).toString();
const cfg = eval('(' + cfgJs.replace('window.CONFIG=', '').replace(/;?\s*$/, '') + ')');
cfg.dockApps = cfg.dockApps.filter(id => id !== 'com.qoder.iptv');
cfg.columns = Math.max(9, cfg.dockApps.length);
const newCfgJs = 'window.CONFIG=' + JSON.stringify(cfg) + ';\n';
fs.writeFileSync('C:/Users/Admin/.gemini/antigravity/scratch/cleaned_cfg.js', newCfgJs);
execSync(`scp -i "${keyPath}" "C:/Users/Admin/.gemini/antigravity/scratch/cleaned_cfg.js" root@192.168.1.7:/media/developer/apps/usr/palm/applications/com.gathin.tvhome/config.js`);
console.log('Removed com.qoder.iptv from apps.js and config.js');
