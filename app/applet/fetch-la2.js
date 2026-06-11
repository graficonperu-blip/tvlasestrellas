const https = require('https');
const fs = require('fs');

https.get('https://la14hd.com', (res) => {
  let body = '';
  res.on('data', (chunk) => { body += chunk; });
  res.on('end', () => { fs.writeFileSync('la14.html', body); });
});
