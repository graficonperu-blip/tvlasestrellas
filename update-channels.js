const fs = require('fs');

const statusData = JSON.parse(fs.readFileSync('status.json', 'utf8'));
const channelsFile = 'lib/channels.ts';
let channelsContent = fs.readFileSync(channelsFile, 'utf8');

const newChannels = [];

for (const region in statusData) {
  const channels = statusData[region];
  channels.forEach((ch, idx) => {
    // ID base
    let streamId = ch.Link.split('=').pop();
    if (!streamId || streamId === '') {
      streamId = `custom-${region.toLowerCase()}-${idx}`;
    }
    // Simple sanitization for id
    streamId = streamId.replace(/[^a-zA-Z0-9-]/g, '');
    
    const id = `la14-${streamId}`;
    
    // Default logo
    let logo = 'https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg';
    const nameLower = ch.Canal.toLowerCase();
    if (nameLower.includes('espn')) logo = 'https://upload.wikimedia.org/wikipedia/commons/2/2f/ESPN_wordmark.svg';
    else if (nameLower.includes('fox')) logo = 'https://upload.wikimedia.org/wikipedia/commons/1/18/Fox_Sports_logo.svg';
    else if (nameLower.includes('dsports') || nameLower.includes('directv')) logo = 'https://static.wikia.nocookie.net/logopedia/images/1/15/DirecTVSports2018.png/revision/latest/scale-to-width-down/250?cb=20180301233804';
    else if (nameLower.includes('tyc')) logo = 'https://yt3.googleusercontent.com/blqLvy2eit2v5q0V7fksc0u6M4XUIkGcB_ML8Lc6kFvTnP_Qbg7JypFNKvT_itcFNGks6yO3Tw0=s160-c-k-c0x00ffffff-no-rj';
    else if (nameLower.includes('tnt')) logo = 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/TNT_Sports_Argentina_logo.png/640px-TNT_Sports_Argentina_logo.png';
    else if (nameLower.includes('telefe')) logo = 'https://upload.wikimedia.org/wikipedia/commons/4/41/Telefe_logo.svg';
    else if (nameLower.includes('trece') || nameLower.includes('13')) logo = 'https://upload.wikimedia.org/wikipedia/commons/5/52/El_Trece_logo.svg';
    else if (nameLower.includes('america') || nameLower.includes('américa')) logo = 'https://upload.wikimedia.org/wikipedia/commons/4/43/Am%C3%A9rica_TV_logo.svg';
    else if (nameLower.includes('movistar')) logo = 'https://upload.wikimedia.org/wikipedia/commons/8/8d/Movistar_TV_logo_2018.png';
    
    let category = 'Deportes';
    if (nameLower.includes('telefe') || nameLower.includes('trece') || nameLower.includes('nueve') || nameLower.includes('america')) {
        category = 'Entretenimiento';
    } else if (nameLower.includes('noticias') || nameLower.includes('tn ') || nameLower.includes('c5n') || nameLower.includes('ln+')) {
        category = 'Noticias';
    } else if (nameLower.includes('cine')) {
        category = 'Cine';
    } else if (nameLower.includes('mtv') || nameLower.includes('quiero') || nameLower.includes('htv')) {
        category = 'Música';
    }

    if (!channelsContent.includes(`id: '${id}'`)) {
      newChannels.push(`  {
    id: '${id}',
    name: '${ch.Canal.replace(/'/g, "\\'")} (La14HD)',
    logo: '${logo}',
    category: '${category}',
    streamUrl: '${ch.Link}',
    currentProgram: {
      id: 'p-${id}',
      title: '${ch.Canal.replace(/'/g, "\\'")} en vivo',
      startTime: '00:00',
      endTime: '23:59',
      description: 'Transmisión de ${ch.Canal.replace(/'/g, "\\'")} desde La14HD (Estado: ${ch.Estado})',
    },
    schedule: [],
  }`);
    }
  });
}

if (newChannels.length > 0) {
  // Replace the closing bracket
  const beforeEnd = channelsContent.substring(0, channelsContent.lastIndexOf('];'));
  const replacement = beforeEnd + ((beforeEnd.trim().endsWith(',')) ? '' : ',') + '\n' + newChannels.join(',\n') + '\n];\n';
  fs.writeFileSync(channelsFile, replacement);
  console.log(`Added \${newChannels.length} new channels!`);
} else {
  console.log("No new channels added.");
}
