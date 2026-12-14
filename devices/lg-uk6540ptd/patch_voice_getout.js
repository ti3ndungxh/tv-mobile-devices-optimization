const { execSync } = require('child_process');
const keyPath = process.env.USERPROFILE + '/.ssh/id_rsa';
const text = execSync(`ssh -i "${keyPath}" root@192.168.1.7 "cat /var/lib/webosbrew/gathin-youtube-voice/voice.js"`).toString();

let patched = text;
// Add aliases
if (!patched.includes("'com.qoder.iptv'")) {
  patched = patched.replace(
    "var ALIASES={'youtube':'youtube.leanback.v4'",
    "var ALIASES={'getout':'com.qoder.iptv','get out':'com.qoder.iptv','bong da':'com.qoder.iptv','xem bong da':'com.qoder.iptv','iptv':'com.qoder.iptv','youtube':'youtube.leanback.v4'"
  );
  patched = patched.replace(
    "if(/^(mo|bat|vao|open|chuyen sang|xem) (tv|tivi|ti vi|truyen hinh)$/.test(s))return {action:'open_tv'};",
    "if(/^(mo|bat|vao|open|chuyen sang|xem) (bong da|getout|get out|iptv)$/.test(s))return {action:'open',app:'com.qoder.iptv'};\n  if(/^(mo|bat|vao|open|chuyen sang|xem) (tv|tivi|ti vi|truyen hinh)$/.test(s))return {action:'open_tv'};"
  );
  const fs = require('fs');
  fs.writeFileSync(process.env.TEMP + '/patched_voice.js', patched);
  execSync(`scp -i "${keyPath}" "${process.env.TEMP}/patched_voice.js" root@192.168.1.7:/var/lib/webosbrew/gathin-youtube-voice/voice.js`);
  // Restart voice daemon
  execSync(`ssh -i "${keyPath}" root@192.168.1.7 "pkill -f '/var/lib/webosbrew/gathin-youtube-voice/voice.js' || true"`);
  console.log('voice.js patched and restarted');
} else {
  console.log('voice.js already patched');
}
