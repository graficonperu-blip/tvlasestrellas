const https = require('https');
const fs = require('fs');

https.get('https://la14hd.com/assets/js/main.js', (res) => {
  let body = '';
  res.on('data', (chunk) => { body += chunk; });
  res.on('end', () => { fs.writeFileSync('main.js.txt', body); });
});
