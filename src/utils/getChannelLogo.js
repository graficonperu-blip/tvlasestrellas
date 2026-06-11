export const getChannelLogo = (title) => {
  const t = title.toLowerCase();
  
  const getLogoUrl = (domain) => `https://www.google.com/s2/favicons?domain=${domain}&sz=128`;

  if (t.includes('espn')) return getLogoUrl('espn.com');
  if (t.includes('fox sport')) return getLogoUrl('foxsports.com');
  if (t.includes('liga1') || t.includes('liga 1')) return getLogoUrl('liga1.pe');
  if (t.includes('tnt sport')) return getLogoUrl('tntsports.com.ar');
  if (t.includes('win sport')) return getLogoUrl('winsports.co');
  if (t.includes('tyc sport') || t.includes('tyc')) return 'https://yt3.googleusercontent.com/blqLvy2eit2v5q0V7fksc0u6M4XUIkGcB_ML8Lc6kFvTnP_Qbg7JypFNKvT_itcFNGks6yO3Tw0=s160-c-k-c0x00ffffff-no-rj';
  if (t.includes('bein sport')) return getLogoUrl('beinsports.com');
  if (t.includes('telefe')) return getLogoUrl('telefe.com');
  if (t.includes('tv publica') || t.includes('pública')) return getLogoUrl('tvpublica.com.ar');
  if (t.includes('dsports') || t.includes('directv')) return 'https://static.wikia.nocookie.net/logopedia/images/1/15/DirecTVSports2018.png/revision/latest/scale-to-width-down/250?cb=20180301233804';
  if (t.includes('goltv')) return getLogoUrl('goltv.tv');
  if (t.includes('vtv plus')) return getLogoUrl('vtv.com.uy');
  if (t.includes('tudn')) return getLogoUrl('tudn.com');
  if (t.includes('univision')) return getLogoUrl('univision.com');
  if (t.includes('telemundo')) return getLogoUrl('telemundo.com');
  if (t.includes('azteca')) return getLogoUrl('tvazteca.com');
  if (t.includes('canal 5')) return getLogoUrl('televisa.com');
  if (t.includes('sky sport')) return getLogoUrl('skysports.com');
  if (t.includes('dazn')) return getLogoUrl('dazn.com');
  if (t.includes('premiere')) return getLogoUrl('globo.com');
  if (t.includes('sportv')) return getLogoUrl('sportv.globo.com');
  if (t.includes('movistar')) return 'https://upload.wikimedia.org/wikipedia/commons/8/8d/Movistar_TV_logo_2018.png';
  if (t.includes('cbs')) return getLogoUrl('cbssports.com');
  
  // Fallback to UI Avatars
  const shortName = title.split('-')[0].trim().replace(/\s/g, '');
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(shortName)}&background=0f0f0f&color=fff&bold=true&size=256`;
};
