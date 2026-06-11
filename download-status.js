const https = require('https');
const fs = require('fs');

https.get('https://la14hd.com/status.json', (res) => {
  let body = '';
  res.on('data', (chunk) => { body += chunk; });
  res.on('end', () => {
    try {
      // Validate that it is correct JSON
      JSON.parse(body);
      fs.writeFileSync('status.json', body);
      console.log('Successfully updated status.json from la14hd.com!');
    } catch (e) {
      console.error('Error parsing JSON from server response:', e.message);
      console.log('Body received was:', body.substring(0, 200));
    }
  });
}).on('error', (err) => {
  console.error('Error fetching status.json:', err.message);
});
