const fs = require('fs');
const path = require('path');

// 1. Load streamtp channels if available
let streamtpChannels = {};
try {
  streamtpChannels = require('./streamtp-channels.cjs');
} catch (e) {
  console.log('No streamtp-channels.cjs found or error importing:', e.message);
}

// 2. Load status.json
let statusData = {};
try {
  statusData = JSON.parse(fs.readFileSync('status.json', 'utf8'));
} catch (e) {
  console.error('Error reading status.json:', e.message);
  process.exit(1);
}

// 3. Read lib/channels.ts
const channelsFilePath = path.join(__dirname, 'lib', 'channels.ts');
let fileContent = fs.readFileSync(channelsFilePath, 'utf8');

// Parse the CHANNELS array from the TS file
const arrayStartIndex = fileContent.indexOf('export const CHANNELS: Channel[] = [');
if (arrayStartIndex === -1) {
  console.error('Could not find CHANNELS array in channels.ts');
  process.exit(1);
}

const arrayContentStart = fileContent.indexOf('[', arrayStartIndex + 'export const CHANNELS: Channel[] = '.length);
const arrayContentEnd = fileContent.lastIndexOf('];');
if (arrayContentStart === -1 || arrayContentEnd === -1) {
  console.error('Invalid structure in channels.ts');
  process.exit(1);
}

const arrayString = fileContent.substring(arrayContentStart, arrayContentEnd + 1);

// Safely parse the array using eval (since it's JS/TS literal data and we trust our own file)
let channelsList = [];
try {
  channelsList = eval(`(${arrayString})`);
} catch (e) {
  console.error('Error evaluating channels array:', e.message);
  process.exit(1);
}

console.log(`Loaded ${channelsList.length} channels from channels.ts`);

// 4. Update/Add channels from status.json (La14HD)
let updatedCount = 0;
let addedCount = 0;

for (const region in statusData) {
  const channels = statusData[region];
  channels.forEach((ch, idx) => {
    let streamId = ch.Link.split('=').pop();
    if (!streamId || streamId === '') {
      streamId = `custom-${region.toLowerCase()}-${idx}`;
    }
    streamId = streamId.replace(/[^a-zA-Z0-9-]/g, '');
    const id = `la14-${streamId}`;
    
    // Find existing
    const existing = channelsList.find(c => c.id === id);
    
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

    if (existing) {
      // Update fields
      if (existing.streamUrl !== ch.Link) {
        existing.streamUrl = ch.Link;
        updatedCount++;
      }
      const newDesc = `Transmisión de ${ch.Canal} desde La14HD (Estado: ${ch.Estado})`;
      if (existing.currentProgram.description !== newDesc) {
        existing.currentProgram.description = newDesc;
        updatedCount++;
      }
      // Keep other fields like logo, name, category, country if already present
      if (!existing.country) {
        existing.country = region;
      }
    } else {
      // Add new channel
      channelsList.push({
        id: id,
        name: `${ch.Canal} (La14HD)`,
        logo: logo,
        category: category,
        country: region,
        streamUrl: ch.Link,
        currentProgram: {
          id: `p-${id}`,
          title: `${ch.Canal} en vivo`,
          startTime: '00:00',
          endTime: '23:59',
          description: `Transmisión de ${ch.Canal} desde La14HD (Estado: ${ch.Estado})`,
        },
        schedule: []
      });
      addedCount++;
    }
  });
}

// 5. Update/Add channels from streamtp
let stpUpdated = 0;
let stpAdded = 0;

for (const [name, url] of Object.entries(streamtpChannels)) {
  let streamId = url.split('=').pop();
  if (!streamId || streamId === '') {
    streamId = 'streamtp-' + name.replace(/[^a-zA-Z0-9]/g, '').toLowerCase();
  } else {
    streamId = streamId.replace(/[^a-zA-Z0-9-]/g, '');
  }
  
  const id = `streamtp-${streamId}`;
  const existing = channelsList.find(c => c.id === id);

  let logo = 'https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg';
  const nameLower = name.toLowerCase();
  if (nameLower.includes('espn')) logo = 'https://upload.wikimedia.org/wikipedia/commons/2/2f/ESPN_wordmark.svg';
  else if (nameLower.includes('fox')) logo = 'https://upload.wikimedia.org/wikipedia/commons/1/18/Fox_Sports_logo.svg';
  else if (nameLower.includes('dsports') || nameLower.includes('directv')) logo = 'https://static.wikia.nocookie.net/logopedia/images/1/15/DirecTVSports2018.png/revision/latest/scale-to-width-down/250?cb=20180301233804';
  else if (nameLower.includes('tyc')) logo = 'https://yt3.googleusercontent.com/blqLvy2eit2v5q0V7fksc0u6M4XUIkGcB_ML8Lc6kFvTnP_Qbg7JypFNKvT_itcFNGks6yO3Tw0=s160-c-k-c0x00ffffff-no-rj';
  else if (nameLower.includes('tnt')) logo = 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/TNT_Sports_Argentina_logo.png/640px-TNT_Sports_Argentina_logo.png';
  else if (nameLower.includes('win')) logo = 'https://upload.wikimedia.org/wikipedia/commons/b/b3/Win_Sports_Logo.svg';
  else if (nameLower.includes('gol')) logo = 'https://upload.wikimedia.org/wikipedia/commons/f/fd/Gol_Peru_logo.png';
  else if (nameLower.includes('tigo')) logo = 'https://upload.wikimedia.org/wikipedia/commons/8/87/Tigo_Sports_logo.svg';

  if (existing) {
    if (existing.streamUrl !== url) {
      existing.streamUrl = url;
      stpUpdated++;
    }
  } else {
    channelsList.push({
      id: id,
      name: `${name} (StreamTP)`,
      logo: logo,
      category: 'Deportes',
      country: 'StreamTP',
      streamUrl: url,
      currentProgram: {
        id: `p-${id}`,
        title: `${name} en vivo`,
        startTime: '00:00',
        endTime: '23:59',
        description: `Transmisión de ${name} desde StreamTP`,
      },
      schedule: []
    });
    stpAdded++;
  }
}

console.log(`La14HD Channels: Updated ${updatedCount}, Added ${addedCount}`);
console.log(`StreamTP Channels: Updated ${stpUpdated}, Added ${stpAdded}`);

// 6. Write back to lib/channels.ts
const header = fileContent.substring(0, arrayContentStart);
const formattedChannels = JSON.stringify(channelsList, null, 2);
const footer = ';\n';

fs.writeFileSync(channelsFilePath, header + formattedChannels + footer);
console.log('Successfully updated lib/channels.ts!');
