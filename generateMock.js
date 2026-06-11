import fs from 'fs';
const { readFileSync, writeFileSync } = fs;
const data = JSON.parse(fs.readFileSync('src/data/status.json', 'utf8'));

let idCounter = 1;
const mockVideos = [];

const getLogo = (canal) => {
    const c = canal.toLowerCase();
    const getLogoUrl = (domain) => `https://www.google.com/s2/favicons?domain=${domain}&sz=128`;

    if (c.includes('espn')) return getLogoUrl('espn.com');
    if (c.includes('fox sport')) return getLogoUrl('foxsports.com');
    if (c.includes('liga1')) return getLogoUrl('liga1.pe');
    if (c.includes('tnt sport')) return getLogoUrl('tntsports.com.ar');
    if (c.includes('win sport')) return getLogoUrl('winsports.co');
    if (c.includes('tyc sport')) return getLogoUrl('tycsports.com');
    if (c.includes('bein sport')) return getLogoUrl('beinsports.com');
    if (c.includes('telefe')) return getLogoUrl('telefe.com');
    if (c.includes('tv publica') || c.includes('tv pública')) return getLogoUrl('tvpublica.com.ar');
    if (c.includes('dsports')) return getLogoUrl('directv.com');
    if (c.includes('goltv')) return getLogoUrl('goltv.tv');
    if (c.includes('vtv plus')) return getLogoUrl('vtv.com.uy');
    if (c.includes('tudn')) return getLogoUrl('tudn.com');
    if (c.includes('univision')) return getLogoUrl('univision.com');
    if (c.includes('azteca')) return getLogoUrl('tvazteca.com');
    if (c.includes('canal 5')) return getLogoUrl('televisa.com');
    if (c.includes('sky sport')) return getLogoUrl('skysports.com');
    if (c.includes('dazn')) return getLogoUrl('dazn.com');
    if (c.includes('premiere')) return getLogoUrl('globo.com');
    if (c.includes('sportv')) return getLogoUrl('sportv.globo.com');
    
    return "/logo_banana.png";
};

for (const [region, canales] of Object.entries(data)) {
    if (canales && Array.isArray(canales)) {
        for (const canal of canales) {
            mockVideos.push({
                id: idCounter.toString(),
                youtubeId: canal.Link,
                title: canal.Canal + " - En Vivo (" + region + ")",
                thumbnail: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=800&q=80',
                channelAvatar: getLogo(canal.Canal),
                channelName: "Live TV " + region,
                region: region,
                views: canal.Estado, 
                publishedAt: "en vivo",
                duration: "En vivo",
                description: "Transmisión en vivo de " + canal.Canal + " - " + region + ".\nEstado actual: " + canal.Estado
            });
            idCounter++;
        }
    }
}

const fileContent = `export const mockVideos = ${JSON.stringify(mockVideos, null, 4)};\n`;

fs.writeFileSync('src/data/mockVideos.js', fileContent);
console.log('mockVideos.js generated successfully!');
