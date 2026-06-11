const fs = require('fs');

const streamtpChannels = require('./streamtp-channels.cjs');
const channelsFile = 'lib/channels.ts';
let channelsContent = fs.readFileSync(channelsFile, 'utf8');

const newChannels = [];

for (const [name, url] of Object.entries(streamtpChannels)) {
  // Extract stream ID to use as internal ID part
  let streamId = url.split('=').pop();
  if (!streamId || streamId === '') {
    streamId = 'streamtp-' + name.replace(/[^a-zA-Z0-9]/g, '').toLowerCase();
  } else {
    streamId = streamId.replace(/[^a-zA-Z0-9-]/g, '');
  }
  
  const id = `streamtp-${streamId}`;
  
  // Default logo and basic guessing
  let logo = 'https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg';
  const nameLower = name.toLowerCase();
  if (nameLower.includes('espn')) logo = 'https://upload.wikimedia.org/wikipedia/commons/2/2f/ESPN_wordmark.svg';
  else if (nameLower.includes('fox')) logo = 'https://upload.wikimedia.org/wikipedia/commons/1/18/Fox_Sports_logo.svg';
  else if (nameLower.includes('dsports') || nameLower.includes('directv')) logo = 'https://static.wikia.nocookie.net/logopedia/images/1/15/DirecTVSports2018.png/revision/latest/scale-to-width-down/250?cb=20180301233804';
  else if (nameLower.includes('tyc')) logo = 'https://yt3.googleusercontent.com/blqLvy2eit2v5q0V7fksc0u6M4XUIkGcB_ML8Lc6kFvTnP_Qbg7JypFNKvT_itcFNGks6yO3Tw0=s160-c-k-c0x00ffffff-no-rj';
  else if (nameLower.includes('tnt')) logo = 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/TNT_Sports_Argentina_logo.png/640px-TNT_Sports_Argentina_logo.png';
  else if (nameLower.includes('win')) logo = 'https://upload.wikimedia.org/wikipedia/commons/b/b3/Win_Sports_Logo.svg';
  else if (nameLower.includes('gol')) logo = 'https://upload.wikimedia.org/wikipedia/commons/f/fd/Gol_Peru_logo.png'; // approximating gol peru
  else if (nameLower.includes('tigo')) logo = 'https://upload.wikimedia.org/wikipedia/commons/8/87/Tigo_Sports_logo.svg';
  else if (nameLower.includes('movistar')) logo = 'https://upload.wikimedia.org/wikipedia/commons/8/8d/Movistar_TV_logo_2018.png';

  let category = 'Deportes';
  // StreamTP mostly focuses on sports

  // Check if we already have it. 
  // We added `la14-${streamId}` earlier, this is a different source maybe?
  // Let's add them all but carefully ID them to streamtp
  
  // The user might want us to only insert channels from streamtp if they don't already exist or as a separate source.
  // We will insert them with ID `streamtp-X`

  if (!channelsContent.includes(`id: '${id}'`)) {
    newChannels.push(`  {
    id: '${id}',
    name: '${name.replace(/'/g, "\\'")} (StreamTP)',
    logo: '${logo}',
    category: '${category}',
    streamUrl: '${url}',
    currentProgram: {
      id: 'p-${id}',
      title: '${name.replace(/'/g, "\\'")} en vivo',
      startTime: '00:00',
      endTime: '23:59',
      description: 'Transmisión de ${name.replace(/'/g, "\\'")} desde StreamTP',
    },
    schedule: [],
  }`);
  }
}

if (newChannels.length > 0) {
  // Replace the closing bracket
  const beforeEnd = channelsContent.substring(0, channelsContent.lastIndexOf('];'));
  const replacement = beforeEnd + ((beforeEnd.trim().endsWith(',')) ? '' : ',') + '\n' + newChannels.join(',\n') + '\n];\n';
  fs.writeFileSync(channelsFile, replacement);
  console.log(`Added ${newChannels.length} new StreamTP channels!`);
} else {
  console.log("No new channels added.");
}
