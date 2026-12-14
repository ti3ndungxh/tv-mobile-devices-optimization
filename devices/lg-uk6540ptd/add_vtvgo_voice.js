const { execSync } = require('child_process');
const keyPath = process.env.USERPROFILE + '/.ssh/id_rsa';
let voice = execSync(`ssh -i "${keyPath}" root@192.168.1.7 "cat /var/lib/webosbrew/gathin-youtube-voice/voice.js"`).toString();

if (!voice.includes("'vtvgo'")) {
  voice = voice.replace(
    "var ALIASES={",
    "var ALIASES={'vtvgo':'com.vtvgotv.app','vtv go':'com.vtvgotv.app',"
  );
  const fs = require('fs');
  fs.writeFileSync('C:/Users/Admin/.gemini/antigravity/scratch/voice_vtvgo.js', voice);
  execSync(`scp -i "${keyPath}" "C:/Users/Admin/.gemini/antigravity/scratch/voice_vtvgo.js" root@192.168.1.7:/var/lib/webosbrew/gathin-youtube-voice/voice.js`);
  execSync(`ssh -i "${keyPath}" root@192.168.1.7 'p=$(cat /var/lib/webosbrew/gathin-youtube-voice/router.pid 2>/dev/null); [ -n "$p" ] && kill $p; sh /var/lib/webosbrew/init.d/42-gathin-youtube-voice'`);
  console.log('Added vtvgo to voice.js and restarted voice router');
}
