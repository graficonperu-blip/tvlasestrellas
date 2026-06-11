export interface Program {
  id: string;
  title: string;
  startTime: string;
  endTime: string;
  description: string;
}

export interface Channel {
  id: string;
  name: string;
  logo: string;
  category: string;
  country?: string;
  streamUrl: string;
  currentProgram: Program;
  schedule: Program[];
}

export const CHANNELS: Channel[] = [
  {
    "id": "la14-espn",
    "name": "ESPN (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/2/2f/ESPN_wordmark.svg",
    "category": "Deportes",
    "country": "LATINOAMERICA",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=espn",
    "currentProgram": {
      "id": "p-la14-espn",
      "title": "ESPN en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de ESPN desde La14HD (Estado: Activo)"
    },
    "schedule": []
  },
  {
    "id": "la14-espn2",
    "name": "ESPN 2 (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/2/2f/ESPN_wordmark.svg",
    "category": "Deportes",
    "country": "LATINOAMERICA",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=espn2",
    "currentProgram": {
      "id": "p-la14-espn2",
      "title": "ESPN 2 en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de ESPN 2 desde La14HD (Estado: Activo)"
    },
    "schedule": []
  },
  {
    "id": "la14-espn3",
    "name": "ESPN 3 (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/2/2f/ESPN_wordmark.svg",
    "category": "Deportes",
    "country": "LATINOAMERICA",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=espn3",
    "currentProgram": {
      "id": "p-la14-espn3",
      "title": "ESPN 3 en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de ESPN 3 desde La14HD (Estado: Activo)"
    },
    "schedule": []
  },
  {
    "id": "la14-espn4",
    "name": "ESPN 4 (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/2/2f/ESPN_wordmark.svg",
    "category": "Deportes",
    "country": "LATINOAMERICA",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=espn4",
    "currentProgram": {
      "id": "p-la14-espn4",
      "title": "ESPN 4 en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de ESPN 4 desde La14HD (Estado: Activo)"
    },
    "schedule": []
  },
  {
    "id": "la14-espn5",
    "name": "ESPN 5 (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/2/2f/ESPN_wordmark.svg",
    "category": "Deportes",
    "country": "LATINOAMERICA",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=espn5",
    "currentProgram": {
      "id": "p-la14-espn5",
      "title": "ESPN 5 en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de ESPN 5 desde La14HD (Estado: Activo)"
    },
    "schedule": []
  },
  {
    "id": "la14-espn6",
    "name": "ESPN 6 (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/2/2f/ESPN_wordmark.svg",
    "category": "Deportes",
    "country": "LATINOAMERICA",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=espn6",
    "currentProgram": {
      "id": "p-la14-espn6",
      "title": "ESPN 6 en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de ESPN 6 desde La14HD (Estado: Activo)"
    },
    "schedule": []
  },
  {
    "id": "la14-espn7",
    "name": "ESPN 7 (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/2/2f/ESPN_wordmark.svg",
    "category": "Deportes",
    "country": "LATINOAMERICA",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=espn7",
    "currentProgram": {
      "id": "p-la14-espn7",
      "title": "ESPN 7 en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de ESPN 7 desde La14HD (Estado: Activo)"
    },
    "schedule": []
  },
  {
    "id": "la14-dsports",
    "name": "DSports (La14HD)",
    "logo": "https://static.wikia.nocookie.net/logopedia/images/1/15/DirecTVSports2018.png/revision/latest/scale-to-width-down/250?cb=20180301233804",
    "category": "Deportes",
    "country": "LATINOAMERICA",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=dsports",
    "currentProgram": {
      "id": "p-la14-dsports",
      "title": "DSports en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de DSports desde La14HD (Estado: Activo)"
    },
    "schedule": []
  },
  {
    "id": "la14-dsports2",
    "name": "DSports 2 (La14HD)",
    "logo": "https://static.wikia.nocookie.net/logopedia/images/1/15/DirecTVSports2018.png/revision/latest/scale-to-width-down/250?cb=20180301233804",
    "category": "Deportes",
    "country": "LATINOAMERICA",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=dsports2",
    "currentProgram": {
      "id": "p-la14-dsports2",
      "title": "DSports 2 en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de DSports 2 desde La14HD (Estado: Inactivo)"
    },
    "schedule": []
  },
  {
    "id": "la14-dsportsplus",
    "name": "DSports Plus (La14HD)",
    "logo": "https://static.wikia.nocookie.net/logopedia/images/1/15/DirecTVSports2018.png/revision/latest/scale-to-width-down/250?cb=20180301233804",
    "category": "Deportes",
    "country": "LATINOAMERICA",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=dsportsplus",
    "currentProgram": {
      "id": "p-la14-dsportsplus",
      "title": "DSports Plus en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de DSports Plus desde La14HD (Estado: Activo)"
    },
    "schedule": []
  },
  {
    "id": "la14-goltv",
    "name": "GOLTV (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "LATINOAMERICA",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=goltv",
    "currentProgram": {
      "id": "p-la14-goltv",
      "title": "GOLTV en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de GOLTV desde La14HD (Estado: Inactivo)"
    },
    "schedule": []
  },
  {
    "id": "la14-vtvplus",
    "name": "VTV Plus (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "LATINOAMERICA",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=vtvplus",
    "currentProgram": {
      "id": "p-la14-vtvplus",
      "title": "VTV Plus en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de VTV Plus desde La14HD (Estado: Inactivo)"
    },
    "schedule": []
  },
  {
    "id": "la14-ecdfligapro",
    "name": "ECDF LigaPro (eventos) (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "LATINOAMERICA",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=ecdf_ligapro",
    "currentProgram": {
      "id": "p-la14-ecdfligapro",
      "title": "ECDF LigaPro (eventos) en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de ECDF LigaPro (eventos) desde La14HD (Estado: Activo)"
    },
    "schedule": []
  },
  {
    "id": "la14-foxsports",
    "name": "Fox Sports (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/1/18/Fox_Sports_logo.svg",
    "category": "Deportes",
    "country": "ARGENTINA",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=foxsports",
    "currentProgram": {
      "id": "p-la14-foxsports",
      "title": "Fox Sports en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Fox Sports desde La14HD (Estado: Activo)"
    },
    "schedule": []
  },
  {
    "id": "la14-foxsports2",
    "name": "Fox Sports 2 (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/1/18/Fox_Sports_logo.svg",
    "category": "Deportes",
    "country": "ARGENTINA",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=foxsports2",
    "currentProgram": {
      "id": "p-la14-foxsports2",
      "title": "Fox Sports 2 en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Fox Sports 2 desde La14HD (Estado: Activo)"
    },
    "schedule": []
  },
  {
    "id": "la14-foxsports3",
    "name": "Fox Sports 3 (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/1/18/Fox_Sports_logo.svg",
    "category": "Deportes",
    "country": "ARGENTINA",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=foxsports3",
    "currentProgram": {
      "id": "p-la14-foxsports3",
      "title": "Fox Sports 3 en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Fox Sports 3 desde La14HD (Estado: Inactivo)"
    },
    "schedule": []
  },
  {
    "id": "la14-tntsports",
    "name": "TNT Sports (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/TNT_Sports_Argentina_logo.png/640px-TNT_Sports_Argentina_logo.png",
    "category": "Deportes",
    "country": "ARGENTINA",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=tntsports",
    "currentProgram": {
      "id": "p-la14-tntsports",
      "title": "TNT Sports en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de TNT Sports desde La14HD (Estado: Activo)"
    },
    "schedule": []
  },
  {
    "id": "la14-espnpremium",
    "name": "ESPN Premium (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/2/2f/ESPN_wordmark.svg",
    "category": "Deportes",
    "country": "ARGENTINA",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=espnpremium",
    "currentProgram": {
      "id": "p-la14-espnpremium",
      "title": "ESPN Premium en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de ESPN Premium desde La14HD (Estado: Activo)"
    },
    "schedule": []
  },
  {
    "id": "la14-tycsports",
    "name": "TyC Sports (La14HD)",
    "logo": "https://yt3.googleusercontent.com/blqLvy2eit2v5q0V7fksc0u6M4XUIkGcB_ML8Lc6kFvTnP_Qbg7JypFNKvT_itcFNGks6yO3Tw0=s160-c-k-c0x00ffffff-no-rj",
    "category": "Deportes",
    "country": "ARGENTINA",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=tycsports",
    "currentProgram": {
      "id": "p-la14-tycsports",
      "title": "TyC Sports en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de TyC Sports desde La14HD (Estado: Activo)"
    },
    "schedule": []
  },
  {
    "id": "la14-tycinternacional",
    "name": "TyC Sports Internacional (USA) (La14HD)",
    "logo": "https://yt3.googleusercontent.com/blqLvy2eit2v5q0V7fksc0u6M4XUIkGcB_ML8Lc6kFvTnP_Qbg7JypFNKvT_itcFNGks6yO3Tw0=s160-c-k-c0x00ffffff-no-rj",
    "category": "Deportes",
    "country": "ARGENTINA",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=tycinternacional",
    "currentProgram": {
      "id": "p-la14-tycinternacional",
      "title": "TyC Sports Internacional (USA) en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de TyC Sports Internacional (USA) desde La14HD (Estado: Activo)"
    },
    "schedule": []
  },
  {
    "id": "la14-telefe",
    "name": "Telefe (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/4/41/Telefe_logo.svg",
    "category": "Entretenimiento",
    "country": "ARGENTINA",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=telefe",
    "currentProgram": {
      "id": "p-la14-telefe",
      "title": "Telefe en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Telefe desde La14HD (Estado: Inactivo)"
    },
    "schedule": []
  },
  {
    "id": "la14-tvpublica",
    "name": "TV Pública (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "ARGENTINA",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=tvpublica",
    "currentProgram": {
      "id": "p-la14-tvpublica",
      "title": "TV Pública en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de TV Pública desde La14HD (Estado: Inactivo)"
    },
    "schedule": []
  },
  {
    "id": "la14-liga1max",
    "name": "Liga1 MAX (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "PERÚ",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=liga1max",
    "currentProgram": {
      "id": "p-la14-liga1max",
      "title": "Liga1 MAX en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Liga1 MAX desde La14HD (Estado: Activo)"
    },
    "schedule": []
  },
  {
    "id": "la14-movistar",
    "name": "Movistar Deportes (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/8/8d/Movistar_TV_logo_2018.png",
    "category": "Deportes",
    "country": "PERÚ",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=movistar",
    "currentProgram": {
      "id": "p-la14-movistar",
      "title": "Movistar Deportes en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Movistar Deportes desde La14HD (Estado: Inactivo)"
    },
    "schedule": []
  },
  {
    "id": "la14-winsportsplus",
    "name": "Win Sports Plus (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "COLOMBIA",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=winsportsplus",
    "currentProgram": {
      "id": "p-la14-winsportsplus",
      "title": "Win Sports Plus en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Win Sports Plus desde La14HD (Estado: Activo)"
    },
    "schedule": []
  },
  {
    "id": "la14-winsports2",
    "name": "Win Sports plus (2) (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "COLOMBIA",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=winsports2",
    "currentProgram": {
      "id": "p-la14-winsports2",
      "title": "Win Sports plus (2) en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Win Sports plus (2) desde La14HD (Estado: Inactivo)"
    },
    "schedule": []
  },
  {
    "id": "la14-winsports",
    "name": "Win Sports (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "COLOMBIA",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=winsports",
    "currentProgram": {
      "id": "p-la14-winsports",
      "title": "Win Sports en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Win Sports desde La14HD (Estado: Activo)"
    },
    "schedule": []
  },
  {
    "id": "la14-foxsportsmx",
    "name": "Fox Sports (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/1/18/Fox_Sports_logo.svg",
    "category": "Deportes",
    "country": "MÉXICO",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=foxsportsmx",
    "currentProgram": {
      "id": "p-la14-foxsportsmx",
      "title": "Fox Sports en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Fox Sports desde La14HD (Estado: Activo)"
    },
    "schedule": []
  },
  {
    "id": "la14-foxsports2mx",
    "name": "Fox Sports 2 (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/1/18/Fox_Sports_logo.svg",
    "category": "Deportes",
    "country": "MÉXICO",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=foxsports2mx",
    "currentProgram": {
      "id": "p-la14-foxsports2mx",
      "title": "Fox Sports 2 en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Fox Sports 2 desde La14HD (Estado: Activo)"
    },
    "schedule": []
  },
  {
    "id": "la14-foxsports3mx",
    "name": "Fox Sports 3 (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/1/18/Fox_Sports_logo.svg",
    "category": "Deportes",
    "country": "MÉXICO",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=foxsports3mx",
    "currentProgram": {
      "id": "p-la14-foxsports3mx",
      "title": "Fox Sports 3 en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Fox Sports 3 desde La14HD (Estado: Activo)"
    },
    "schedule": []
  },
  {
    "id": "la14-foxsportspremium",
    "name": "Fox Sports Premium (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/1/18/Fox_Sports_logo.svg",
    "category": "Deportes",
    "country": "MÉXICO",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=foxsportspremium",
    "currentProgram": {
      "id": "p-la14-foxsportspremium",
      "title": "Fox Sports Premium en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Fox Sports Premium desde La14HD (Estado: Activo)"
    },
    "schedule": []
  },
  {
    "id": "la14-tudnmx",
    "name": "TUDN (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "MÉXICO",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=tudn_mx",
    "currentProgram": {
      "id": "p-la14-tudnmx",
      "title": "TUDN en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de TUDN desde La14HD (Estado: Activo)"
    },
    "schedule": []
  },
  {
    "id": "la14-espnmx",
    "name": "ESPN (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/2/2f/ESPN_wordmark.svg",
    "category": "Deportes",
    "country": "MÉXICO",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=espnmx",
    "currentProgram": {
      "id": "p-la14-espnmx",
      "title": "ESPN en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de ESPN desde La14HD (Estado: Activo)"
    },
    "schedule": []
  },
  {
    "id": "la14-espn2mx",
    "name": "ESPN 2 (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/2/2f/ESPN_wordmark.svg",
    "category": "Deportes",
    "country": "MÉXICO",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=espn2mx",
    "currentProgram": {
      "id": "p-la14-espn2mx",
      "title": "ESPN 2 en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de ESPN 2 desde La14HD (Estado: Activo)"
    },
    "schedule": []
  },
  {
    "id": "la14-espn3mx",
    "name": "ESPN 3 (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/2/2f/ESPN_wordmark.svg",
    "category": "Deportes",
    "country": "MÉXICO",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=espn3mx",
    "currentProgram": {
      "id": "p-la14-espn3mx",
      "title": "ESPN 3 en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de ESPN 3 desde La14HD (Estado: Activo)"
    },
    "schedule": []
  },
  {
    "id": "la14-espn4mx",
    "name": "ESPN 4 (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/2/2f/ESPN_wordmark.svg",
    "category": "Deportes",
    "country": "MÉXICO",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=espn4mx",
    "currentProgram": {
      "id": "p-la14-espn4mx",
      "title": "ESPN 4 en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de ESPN 4 desde La14HD (Estado: Activo)"
    },
    "schedule": []
  },
  {
    "id": "la14-calientetv",
    "name": "Caliente TV (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "MÉXICO",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=calientetv",
    "currentProgram": {
      "id": "p-la14-calientetv",
      "title": "Caliente TV en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Caliente TV desde La14HD (Estado: Inactivo)"
    },
    "schedule": []
  },
  {
    "id": "la14-azteca7",
    "name": "Azteca 7 (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "MÉXICO",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=azteca7",
    "currentProgram": {
      "id": "p-la14-azteca7",
      "title": "Azteca 7 en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Azteca 7 desde La14HD (Estado: Activo)"
    },
    "schedule": []
  },
  {
    "id": "la14-canal5",
    "name": "Canal 5 (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "MÉXICO",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=canal5",
    "currentProgram": {
      "id": "p-la14-canal5",
      "title": "Canal 5 en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Canal 5 desde La14HD (Estado: Activo)"
    },
    "schedule": []
  },
  {
    "id": "la14-tvcdeportes",
    "name": "TVC Deportes (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "MÉXICO",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=tvc_deportes",
    "currentProgram": {
      "id": "p-la14-tvcdeportes",
      "title": "TVC Deportes en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de TVC Deportes desde La14HD (Estado: Activo)"
    },
    "schedule": []
  },
  {
    "id": "la14-aztecadeportes",
    "name": "Azteca Deportes (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "MÉXICO",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=azteca_deportes",
    "currentProgram": {
      "id": "p-la14-aztecadeportes",
      "title": "Azteca Deportes en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Azteca Deportes desde La14HD (Estado: Activo)"
    },
    "schedule": []
  },
  {
    "id": "la14-hisports",
    "name": "Hisports (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "MÉXICO",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=hisports",
    "currentProgram": {
      "id": "p-la14-hisports",
      "title": "Hisports en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Hisports desde La14HD (Estado: Inactivo)"
    },
    "schedule": []
  },
  {
    "id": "la14-skysportslaliga",
    "name": "Sky Sports LaLiga (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "MÉXICO",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=sky_sports_laliga",
    "currentProgram": {
      "id": "p-la14-skysportslaliga",
      "title": "Sky Sports LaLiga en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Sky Sports LaLiga desde La14HD (Estado: Inactivo)"
    },
    "schedule": []
  },
  {
    "id": "la14-skybundesligamx",
    "name": "Sky Sports Bundesliga (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "MÉXICO",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=sky_bundesliga_mx",
    "currentProgram": {
      "id": "p-la14-skybundesligamx",
      "title": "Sky Sports Bundesliga en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Sky Sports Bundesliga desde La14HD (Estado: Inactivo)"
    },
    "schedule": []
  },
  {
    "id": "la14-foxdeportes",
    "name": "Fox Deportes (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/1/18/Fox_Sports_logo.svg",
    "category": "Deportes",
    "country": "USA",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=foxdeportes",
    "currentProgram": {
      "id": "p-la14-foxdeportes",
      "title": "Fox Deportes en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Fox Deportes desde La14HD (Estado: Activo)"
    },
    "schedule": []
  },
  {
    "id": "la14-espndeportes",
    "name": "ESPN Deportes (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/2/2f/ESPN_wordmark.svg",
    "category": "Deportes",
    "country": "USA",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=espndeportes",
    "currentProgram": {
      "id": "p-la14-espndeportes",
      "title": "ESPN Deportes en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de ESPN Deportes desde La14HD (Estado: Activo)"
    },
    "schedule": []
  },
  {
    "id": "la14-tudn",
    "name": "TUDN (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "USA",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=tudn",
    "currentProgram": {
      "id": "p-la14-tudn",
      "title": "TUDN en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de TUDN desde La14HD (Estado: Activo)"
    },
    "schedule": []
  },
  {
    "id": "la14-univision",
    "name": "Univisión (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "USA",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=univision",
    "currentProgram": {
      "id": "p-la14-univision",
      "title": "Univisión en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Univisión desde La14HD (Estado: Inactivo)"
    },
    "schedule": []
  },
  {
    "id": "la14-foxsports1usa",
    "name": "Fox Sports 1 (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/1/18/Fox_Sports_logo.svg",
    "category": "Deportes",
    "country": "USA",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=foxsports1_usa",
    "currentProgram": {
      "id": "p-la14-foxsports1usa",
      "title": "Fox Sports 1 en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Fox Sports 1 desde La14HD (Estado: Activo)"
    },
    "schedule": []
  },
  {
    "id": "la14-foxsports2usa",
    "name": "Fox Sports 2 (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/1/18/Fox_Sports_logo.svg",
    "category": "Deportes",
    "country": "USA",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=foxsports2_usa",
    "currentProgram": {
      "id": "p-la14-foxsports2usa",
      "title": "Fox Sports 2 en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Fox Sports 2 desde La14HD (Estado: Activo)"
    },
    "schedule": []
  },
  {
    "id": "la14-universo",
    "name": "Universo (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "USA",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=universo",
    "currentProgram": {
      "id": "p-la14-universo",
      "title": "Universo en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Universo desde La14HD (Estado: Inactivo)"
    },
    "schedule": []
  },
  {
    "id": "la14-beinsportes",
    "name": "BeIN Sports Español (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "USA",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=beinsportes",
    "currentProgram": {
      "id": "p-la14-beinsportes",
      "title": "BeIN Sports Español en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de BeIN Sports Español desde La14HD (Estado: Activo)"
    },
    "schedule": []
  },
  {
    "id": "la14-unimas",
    "name": "Unimás (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "USA",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=unimas",
    "currentProgram": {
      "id": "p-la14-unimas",
      "title": "Unimás en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Unimás desde La14HD (Estado: Inactivo)"
    },
    "schedule": []
  },
  {
    "id": "la14-beinsportxtraespanol",
    "name": "BeIN Sports Xtra Español (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "USA",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=beinsport_xtra_espanol",
    "currentProgram": {
      "id": "p-la14-beinsportxtraespanol",
      "title": "BeIN Sports Xtra Español en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de BeIN Sports Xtra Español desde La14HD (Estado: Inactivo)"
    },
    "schedule": []
  },
  {
    "id": "la14-espnusa",
    "name": "ESPN (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/2/2f/ESPN_wordmark.svg",
    "category": "Deportes",
    "country": "USA",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=espn_usa",
    "currentProgram": {
      "id": "p-la14-espnusa",
      "title": "ESPN en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de ESPN desde La14HD (Estado: Inactivo)"
    },
    "schedule": []
  },
  {
    "id": "la14-espn2usa",
    "name": "ESPN2 (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/2/2f/ESPN_wordmark.svg",
    "category": "Deportes",
    "country": "USA",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=espn2_usa",
    "currentProgram": {
      "id": "p-la14-espn2usa",
      "title": "ESPN2 en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de ESPN2 desde La14HD (Estado: Inactivo)"
    },
    "schedule": []
  },
  {
    "id": "la14-espnu",
    "name": "ESPN U (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/2/2f/ESPN_wordmark.svg",
    "category": "Deportes",
    "country": "USA",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=espnu",
    "currentProgram": {
      "id": "p-la14-espnu",
      "title": "ESPN U en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de ESPN U desde La14HD (Estado: Inactivo)"
    },
    "schedule": []
  },
  {
    "id": "la14-cbssportsnetwork",
    "name": "CBS Sports Network (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "USA",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=cbs_sports_network",
    "currentProgram": {
      "id": "p-la14-cbssportsnetwork",
      "title": "CBS Sports Network en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de CBS Sports Network desde La14HD (Estado: Inactivo)"
    },
    "schedule": []
  },
  {
    "id": "la14-usanetwork",
    "name": "USAnetwork (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "USA",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=usanetwork",
    "currentProgram": {
      "id": "p-la14-usanetwork",
      "title": "USAnetwork en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de USAnetwork desde La14HD (Estado: Inactivo)"
    },
    "schedule": []
  },
  {
    "id": "la14-telemundo",
    "name": "Telemundo (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "USA",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=telemundo",
    "currentProgram": {
      "id": "p-la14-telemundo",
      "title": "Telemundo en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Telemundo desde La14HD (Estado: Inactivo)"
    },
    "schedule": []
  },
  {
    "id": "la14-eventos13",
    "name": "TNT Sports Chile (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/TNT_Sports_Argentina_logo.png/640px-TNT_Sports_Argentina_logo.png",
    "category": "Deportes",
    "country": "CHILE",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=eventos13",
    "currentProgram": {
      "id": "p-la14-eventos13",
      "title": "TNT Sports Chile en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de TNT Sports Chile desde La14HD (Estado: Inactivo)"
    },
    "schedule": []
  },
  {
    "id": "la14-premiere1",
    "name": "Premiere 1 (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "BRASIL",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=premiere1",
    "currentProgram": {
      "id": "p-la14-premiere1",
      "title": "Premiere 1 en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Premiere 1 desde La14HD (Estado: Activo)"
    },
    "schedule": []
  },
  {
    "id": "la14-premiere2",
    "name": "Premiere 2 (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "BRASIL",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=premiere2",
    "currentProgram": {
      "id": "p-la14-premiere2",
      "title": "Premiere 2 en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Premiere 2 desde La14HD (Estado: Activo)"
    },
    "schedule": []
  },
  {
    "id": "la14-premiere3",
    "name": "Premiere 3 (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "BRASIL",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=premiere3",
    "currentProgram": {
      "id": "p-la14-premiere3",
      "title": "Premiere 3 en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Premiere 3 desde La14HD (Estado: Activo)"
    },
    "schedule": []
  },
  {
    "id": "la14-premiere4",
    "name": "Premiere 4 (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "BRASIL",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=premiere4",
    "currentProgram": {
      "id": "p-la14-premiere4",
      "title": "Premiere 4 en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Premiere 4 desde La14HD (Estado: Activo)"
    },
    "schedule": []
  },
  {
    "id": "la14-premiere5",
    "name": "Premiere 5 (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "BRASIL",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=premiere5",
    "currentProgram": {
      "id": "p-la14-premiere5",
      "title": "Premiere 5 en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Premiere 5 desde La14HD (Estado: Activo)"
    },
    "schedule": []
  },
  {
    "id": "la14-premiere6",
    "name": "Premiere 6 (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "BRASIL",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=premiere6",
    "currentProgram": {
      "id": "p-la14-premiere6",
      "title": "Premiere 6 en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Premiere 6 desde La14HD (Estado: Activo)"
    },
    "schedule": []
  },
  {
    "id": "la14-premiere7",
    "name": "Premiere 7 (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "BRASIL",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=premiere7",
    "currentProgram": {
      "id": "p-la14-premiere7",
      "title": "Premiere 7 en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Premiere 7 desde La14HD (Estado: Activo)"
    },
    "schedule": []
  },
  {
    "id": "la14-premiere8",
    "name": "Premiere 8 (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "BRASIL",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=premiere8",
    "currentProgram": {
      "id": "p-la14-premiere8",
      "title": "Premiere 8 en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Premiere 8 desde La14HD (Estado: Inactivo)"
    },
    "schedule": []
  },
  {
    "id": "la14-sportv",
    "name": "Sportv (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "BRASIL",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=sportv",
    "currentProgram": {
      "id": "p-la14-sportv",
      "title": "Sportv en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Sportv desde La14HD (Estado: Activo)"
    },
    "schedule": []
  },
  {
    "id": "la14-sportv2",
    "name": "Sportv 2 (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "BRASIL",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=sportv2",
    "currentProgram": {
      "id": "p-la14-sportv2",
      "title": "Sportv 2 en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Sportv 2 desde La14HD (Estado: Activo)"
    },
    "schedule": []
  },
  {
    "id": "la14-sportv3",
    "name": "Sportv 3 (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "BRASIL",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=sportv3",
    "currentProgram": {
      "id": "p-la14-sportv3",
      "title": "Sportv 3 en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Sportv 3 desde La14HD (Estado: Activo)"
    },
    "schedule": []
  },
  {
    "id": "la14-sporttv1",
    "name": "Sport TV 1 (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "PORTUGAL",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=sporttv1",
    "currentProgram": {
      "id": "p-la14-sporttv1",
      "title": "Sport TV 1 en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Sport TV 1 desde La14HD (Estado: Activo)"
    },
    "schedule": []
  },
  {
    "id": "la14-sporttv2",
    "name": "Sport TV 2 (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "PORTUGAL",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=sporttv2",
    "currentProgram": {
      "id": "p-la14-sporttv2",
      "title": "Sport TV 2 en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Sport TV 2 desde La14HD (Estado: Inactivo)"
    },
    "schedule": []
  },
  {
    "id": "la14-sporttv3",
    "name": "Sport TV 3 (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "PORTUGAL",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=sporttv3",
    "currentProgram": {
      "id": "p-la14-sporttv3",
      "title": "Sport TV 3 en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Sport TV 3 desde La14HD (Estado: Inactivo)"
    },
    "schedule": []
  },
  {
    "id": "la14-sporttv4",
    "name": "Sport TV 4 (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "PORTUGAL",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=sporttv4",
    "currentProgram": {
      "id": "p-la14-sporttv4",
      "title": "Sport TV 4 en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Sport TV 4 desde La14HD (Estado: Inactivo)"
    },
    "schedule": []
  },
  {
    "id": "la14-sporttv5",
    "name": "Sport TV 5 (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "PORTUGAL",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=sporttv5",
    "currentProgram": {
      "id": "p-la14-sporttv5",
      "title": "Sport TV 5 en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Sport TV 5 desde La14HD (Estado: Inactivo)"
    },
    "schedule": []
  },
  {
    "id": "la14-sporttv6",
    "name": "Sport TV 6 (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "PORTUGAL",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=sporttv6",
    "currentProgram": {
      "id": "p-la14-sporttv6",
      "title": "Sport TV 6 en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Sport TV 6 desde La14HD (Estado: Inactivo)"
    },
    "schedule": []
  },
  {
    "id": "la14-canal11pt",
    "name": "Canal 11 (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "PORTUGAL",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=canal11_pt",
    "currentProgram": {
      "id": "p-la14-canal11pt",
      "title": "Canal 11 en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Canal 11 desde La14HD (Estado: Inactivo)"
    },
    "schedule": []
  },
  {
    "id": "la14-eleven1pt",
    "name": "Dazn Eleven 1 (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "PORTUGAL",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=eleven1_pt",
    "currentProgram": {
      "id": "p-la14-eleven1pt",
      "title": "Dazn Eleven 1 en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Dazn Eleven 1 desde La14HD (Estado: Inactivo)"
    },
    "schedule": []
  },
  {
    "id": "la14-eleven2pt",
    "name": "Dazn Eleven 2 (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "PORTUGAL",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=eleven2_pt",
    "currentProgram": {
      "id": "p-la14-eleven2pt",
      "title": "Dazn Eleven 2 en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Dazn Eleven 2 desde La14HD (Estado: Inactivo)"
    },
    "schedule": []
  },
  {
    "id": "la14-eleven3pt",
    "name": "Dazn Eleven 3 (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "PORTUGAL",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=eleven3_pt",
    "currentProgram": {
      "id": "p-la14-eleven3pt",
      "title": "Dazn Eleven 3 en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Dazn Eleven 3 desde La14HD (Estado: Inactivo)"
    },
    "schedule": []
  },
  {
    "id": "la14-eleven4pt",
    "name": "Dazn Eleven 4 (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "PORTUGAL",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=eleven4_pt",
    "currentProgram": {
      "id": "p-la14-eleven4pt",
      "title": "Dazn Eleven 4 en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Dazn Eleven 4 desde La14HD (Estado: Inactivo)"
    },
    "schedule": []
  },
  {
    "id": "la14-eleven5pt",
    "name": "Dazn Eleven 5 (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "PORTUGAL",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=eleven5_pt",
    "currentProgram": {
      "id": "p-la14-eleven5pt",
      "title": "Dazn Eleven 5 en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Dazn Eleven 5 desde La14HD (Estado: Inactivo)"
    },
    "schedule": []
  },
  {
    "id": "la14-eleven6pt",
    "name": "Dazn Eleven 6 (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "PORTUGAL",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=eleven6_pt",
    "currentProgram": {
      "id": "p-la14-eleven6pt",
      "title": "Dazn Eleven 6 en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Dazn Eleven 6 desde La14HD (Estado: Inactivo)"
    },
    "schedule": []
  },
  {
    "id": "la14-dazn1",
    "name": "DAZN 1 (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "ESPAÑA",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=dazn1",
    "currentProgram": {
      "id": "p-la14-dazn1",
      "title": "DAZN 1 en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de DAZN 1 desde La14HD (Estado: Activo)"
    },
    "schedule": []
  },
  {
    "id": "la14-dazn2",
    "name": "DAZN 2 (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "ESPAÑA",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=dazn2",
    "currentProgram": {
      "id": "p-la14-dazn2",
      "title": "DAZN 2 en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de DAZN 2 desde La14HD (Estado: Inactivo)"
    },
    "schedule": []
  },
  {
    "id": "la14-dazn3",
    "name": "DAZN 3 (eventos) (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "ESPAÑA",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=dazn3",
    "currentProgram": {
      "id": "p-la14-dazn3",
      "title": "DAZN 3 (eventos) en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de DAZN 3 (eventos) desde La14HD (Estado: Inactivo)"
    },
    "schedule": []
  },
  {
    "id": "la14-dazn4",
    "name": "DAZN 4 (eventos) (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "ESPAÑA",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=dazn4",
    "currentProgram": {
      "id": "p-la14-dazn4",
      "title": "DAZN 4 (eventos) en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de DAZN 4 (eventos) desde La14HD (Estado: Inactivo)"
    },
    "schedule": []
  },
  {
    "id": "la14-daznlaliga",
    "name": "DAZN LaLiga (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "ESPAÑA",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=dazn_laliga",
    "currentProgram": {
      "id": "p-la14-daznlaliga",
      "title": "DAZN LaLiga en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de DAZN LaLiga desde La14HD (Estado: Inactivo)"
    },
    "schedule": []
  },
  {
    "id": "la14-la1tve",
    "name": "La 1 TVE (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "ESPAÑA",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=la1tve",
    "currentProgram": {
      "id": "p-la14-la1tve",
      "title": "La 1 TVE en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de La 1 TVE desde La14HD (Estado: Inactivo)"
    },
    "schedule": []
  },
  {
    "id": "la14-ligadecampeones1",
    "name": "Liga de Campeones 1 (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "ESPAÑA",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=ligadecampeones1",
    "currentProgram": {
      "id": "p-la14-ligadecampeones1",
      "title": "Liga de Campeones 1 en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Liga de Campeones 1 desde La14HD (Estado: Inactivo)"
    },
    "schedule": []
  },
  {
    "id": "la14-ligadecampeones2",
    "name": "Liga de Campeones 2 (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "ESPAÑA",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=ligadecampeones2",
    "currentProgram": {
      "id": "p-la14-ligadecampeones2",
      "title": "Liga de Campeones 2 en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Liga de Campeones 2 desde La14HD (Estado: Inactivo)"
    },
    "schedule": []
  },
  {
    "id": "la14-ligadecampeones3",
    "name": "Liga de Campeones 3 (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "ESPAÑA",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=ligadecampeones3",
    "currentProgram": {
      "id": "p-la14-ligadecampeones3",
      "title": "Liga de Campeones 3 en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Liga de Campeones 3 desde La14HD (Estado: Inactivo)"
    },
    "schedule": []
  },
  {
    "id": "la14-laligatvbar",
    "name": "LaLigaTV BAR (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "ESPAÑA",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=laligatvbar",
    "currentProgram": {
      "id": "p-la14-laligatvbar",
      "title": "LaLigaTV BAR en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de LaLigaTV BAR desde La14HD (Estado: Activo)"
    },
    "schedule": []
  },
  {
    "id": "la14-skybundesliga1",
    "name": "Sky Bundesliga 1 (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "MUNDO",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=sky_bundesliga1",
    "currentProgram": {
      "id": "p-la14-skybundesliga1",
      "title": "Sky Bundesliga 1 en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Sky Bundesliga 1 desde La14HD (Estado: Inactivo)"
    },
    "schedule": []
  },
  {
    "id": "la14-skybundesliga2",
    "name": "Sky Bundesliga 2 (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "MUNDO",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=sky_bundesliga2",
    "currentProgram": {
      "id": "p-la14-skybundesliga2",
      "title": "Sky Bundesliga 2 en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Sky Bundesliga 2 desde La14HD (Estado: Inactivo)"
    },
    "schedule": []
  },
  {
    "id": "la14-skybundesliga3",
    "name": "Sky Bundesliga 3 (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "MUNDO",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=sky_bundesliga3",
    "currentProgram": {
      "id": "p-la14-skybundesliga3",
      "title": "Sky Bundesliga 3 en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Sky Bundesliga 3 desde La14HD (Estado: Inactivo)"
    },
    "schedule": []
  },
  {
    "id": "la14-skybundesliga4",
    "name": "Sky Bundesliga 4 (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "MUNDO",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=sky_bundesliga4",
    "currentProgram": {
      "id": "p-la14-skybundesliga4",
      "title": "Sky Bundesliga 4 en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Sky Bundesliga 4 desde La14HD (Estado: Inactivo)"
    },
    "schedule": []
  },
  {
    "id": "la14-skybundesliga5",
    "name": "Sky Bundesliga 5 (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "MUNDO",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=sky_bundesliga5",
    "currentProgram": {
      "id": "p-la14-skybundesliga5",
      "title": "Sky Bundesliga 5 en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Sky Bundesliga 5 desde La14HD (Estado: Inactivo)"
    },
    "schedule": []
  },
  {
    "id": "la14-dazn1de",
    "name": "DAZN 1 DE (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "MUNDO",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=dazn1_de",
    "currentProgram": {
      "id": "p-la14-dazn1de",
      "title": "DAZN 1 DE en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de DAZN 1 DE desde La14HD (Estado: Inactivo)"
    },
    "schedule": []
  },
  {
    "id": "la14-dazn2de",
    "name": "DAZN 2 DE (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "MUNDO",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=dazn2_de",
    "currentProgram": {
      "id": "p-la14-dazn2de",
      "title": "DAZN 2 DE en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de DAZN 2 DE desde La14HD (Estado: Inactivo)"
    },
    "schedule": []
  },
  {
    "id": "la14-espn1nl",
    "name": "ESPN 1 NL (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/2/2f/ESPN_wordmark.svg",
    "category": "Deportes",
    "country": "MUNDO",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=espn1_nl",
    "currentProgram": {
      "id": "p-la14-espn1nl",
      "title": "ESPN 1 NL en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de ESPN 1 NL desde La14HD (Estado: Inactivo)"
    },
    "schedule": []
  },
  {
    "id": "la14-espn2nl",
    "name": "ESPN 2 NL (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/2/2f/ESPN_wordmark.svg",
    "category": "Deportes",
    "country": "MUNDO",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=espn2_nl",
    "currentProgram": {
      "id": "p-la14-espn2nl",
      "title": "ESPN 2 NL en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de ESPN 2 NL desde La14HD (Estado: Inactivo)"
    },
    "schedule": []
  },
  {
    "id": "la14-espn3nl",
    "name": "ESPN 3 NL (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/2/2f/ESPN_wordmark.svg",
    "category": "Deportes",
    "country": "MUNDO",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=espn3_nl",
    "currentProgram": {
      "id": "p-la14-espn3nl",
      "title": "ESPN 3 NL en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de ESPN 3 NL desde La14HD (Estado: Inactivo)"
    },
    "schedule": []
  },
  {
    "id": "la14-elevenpro1be",
    "name": "Dazn Eleven Pro 1 BE (La14HD)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "MUNDO",
    "streamUrl": "https://la14hd.com/vivo/canales.php?stream=elevenpro1_be",
    "currentProgram": {
      "id": "p-la14-elevenpro1be",
      "title": "Dazn Eleven Pro 1 BE en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Dazn Eleven Pro 1 BE desde La14HD (Estado: Inactivo)"
    },
    "schedule": []
  },
  {
    "id": "EVENTOS1",
    "name": "de todo el dia (La14HDxx)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "MUNDO",
    "streamUrl": "https://la14hd.com/vivo/pl.php?stream=espn",
    "currentProgram": {
      "id": "p-la14-elevenpro1be",
      "title": "De todo  en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "1 (Estado: Activo)"
    },
    "schedule": []
  },
  {
    "id": "EVENTOS2",
    "name": "de todo el dia (La14HDxx)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "MUNDO",
    "streamUrl": "https://futbollibregol.pe/embed/eventos.html?r=aHR0cHM6Ly9sYTE0aGQuY29tL21wZC9kcm0ucGhwP3VybD1hSFIwY0hNNkx5OXNhWFpsTFc5dVpXRndjQzF3Y21RdGJtVjNjeTVoYTJGdFlXbDZaV1F1Ym1WMEwwTnZiblJsYm5RdlEwMUJSbDlQVERJdFExUlNMVFJ6TDB4cGRtVXZZMmhoYm01bGJDaDFibWwyWlhKemJ5MWxZWE4wS1M5dFlYTjBaWEl1YlhCayZrPU9UWmlOamRtWVRBNU1UUXdNekk1WVRnNVlqZGhNV1ZoWkRFek5HVmtZVE02WXpZeE9HUXpNbU0xTm1Oa1l6WmpZV1E0TXpNd1pXSTVPRFV3TjJOaE0yWT0=",
    "currentProgram": {
      "id": "p-la14-elevenpro1be",
      "title": "De todo  en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "2 (Estado: Activo)"
    },
    "schedule": []
  },
  {
    "id": "EVENTOS3",
    "name": "de todo el dia (La14HDxx)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "MUNDO",
    "streamUrl": "https://la14hd.com/mpd/drm.php?url=aHR0cHM6Ly9saXZlLW9uZWFwcC1wcmQtbmV3cy5ha2FtYWl6ZWQubmV0L0NvbnRlbnQvQ01BRl9PTDItQ1RSLTRzL0xpdmUvY2hhbm5lbCh1bml2ZXJzby1lYXN0KS9tYXN0ZXIubXBk&k=OTZiNjdmYTA5MTQwMzI5YTg5YjdhMWVhZDEzNGVkYTM6YzYxOGQzMmM1NmNkYzZjYWQ4MzMwZWI5ODUwN2NhM2Y=",
    "currentProgram": {
      "id": "p-la14-elevenpro1be",
      "title": "De todo  en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "3 (Estado: Activo)"
    },
    "schedule": []
  },
  {
    "id": "streamtp-espn",
    "name": "ESPN 1 (StreamTP)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/2/2f/ESPN_wordmark.svg",
    "category": "Deportes",
    "country": "StreamTP",
    "streamUrl": "https://streamtp-abc.net/global1.php?stream=espn",
    "currentProgram": {
      "id": "p-streamtp-espn",
      "title": "ESPN 1 en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de ESPN 1 desde StreamTP"
    },
    "schedule": []
  },
  {
    "id": "streamtp-espn2",
    "name": "ESPN 2 (StreamTP)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/2/2f/ESPN_wordmark.svg",
    "category": "Deportes",
    "country": "StreamTP",
    "streamUrl": "https://streamtp-abc.net/global1.php?stream=espn2",
    "currentProgram": {
      "id": "p-streamtp-espn2",
      "title": "ESPN 2 en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de ESPN 2 desde StreamTP"
    },
    "schedule": []
  },
  {
    "id": "streamtp-espn3",
    "name": "ESPN 3 (StreamTP)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/2/2f/ESPN_wordmark.svg",
    "category": "Deportes",
    "country": "StreamTP",
    "streamUrl": "https://streamtp-abc.net/global1.php?stream=espn3",
    "currentProgram": {
      "id": "p-streamtp-espn3",
      "title": "ESPN 3 en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de ESPN 3 desde StreamTP"
    },
    "schedule": []
  },
  {
    "id": "streamtp-espn4",
    "name": "ESPN 4 (StreamTP)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/2/2f/ESPN_wordmark.svg",
    "category": "Deportes",
    "country": "StreamTP",
    "streamUrl": "https://streamtp-abc.net/global1.php?stream=espn4",
    "currentProgram": {
      "id": "p-streamtp-espn4",
      "title": "ESPN 4 en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de ESPN 4 desde StreamTP"
    },
    "schedule": []
  },
  {
    "id": "streamtp-espn5",
    "name": "ESPN 5 (StreamTP)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/2/2f/ESPN_wordmark.svg",
    "category": "Deportes",
    "country": "StreamTP",
    "streamUrl": "https://streamtp-abc.net/global1.php?stream=espn5",
    "currentProgram": {
      "id": "p-streamtp-espn5",
      "title": "ESPN 5 en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de ESPN 5 desde StreamTP"
    },
    "schedule": []
  },
  {
    "id": "streamtp-espn6",
    "name": "ESPN 6 (StreamTP)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/2/2f/ESPN_wordmark.svg",
    "category": "Deportes",
    "country": "StreamTP",
    "streamUrl": "https://streamtp-abc.net/global1.php?stream=espn6",
    "currentProgram": {
      "id": "p-streamtp-espn6",
      "title": "ESPN 6 en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de ESPN 6 desde StreamTP"
    },
    "schedule": []
  },
  {
    "id": "streamtp-espn7",
    "name": "ESPN 7 (StreamTP)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/2/2f/ESPN_wordmark.svg",
    "category": "Deportes",
    "country": "StreamTP",
    "streamUrl": "https://streamtp-abc.net/global1.php?stream=espn7",
    "currentProgram": {
      "id": "p-streamtp-espn7",
      "title": "ESPN 7 en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de ESPN 7 desde StreamTP"
    },
    "schedule": []
  },
  {
    "id": "streamtp-winplus",
    "name": "Win Sports + (StreamTP)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/b/b3/Win_Sports_Logo.svg",
    "category": "Deportes",
    "country": "StreamTP",
    "streamUrl": "https://streamtp-abc.net/global1.php?stream=winplus",
    "currentProgram": {
      "id": "p-streamtp-winplus",
      "title": "Win Sports + en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Win Sports + desde StreamTP"
    },
    "schedule": []
  },
  {
    "id": "streamtp-winplus2",
    "name": "Win Sports + (Op2) (StreamTP)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/b/b3/Win_Sports_Logo.svg",
    "category": "Deportes",
    "country": "StreamTP",
    "streamUrl": "https://streamtp-abc.net/global1.php?stream=winplus2",
    "currentProgram": {
      "id": "p-streamtp-winplus2",
      "title": "Win Sports + (Op2) en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Win Sports + (Op2) desde StreamTP"
    },
    "schedule": []
  },
  {
    "id": "streamtp-winsports",
    "name": "Win Sports (StreamTP)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/b/b3/Win_Sports_Logo.svg",
    "category": "Deportes",
    "country": "StreamTP",
    "streamUrl": "https://streamtp-abc.net/global1.php?stream=winsports",
    "currentProgram": {
      "id": "p-streamtp-winsports",
      "title": "Win Sports en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Win Sports desde StreamTP"
    },
    "schedule": []
  },
  {
    "id": "streamtp-fox1ar",
    "name": "Fox Sports 1 (Argentina) (StreamTP)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/1/18/Fox_Sports_logo.svg",
    "category": "Deportes",
    "country": "StreamTP",
    "streamUrl": "https://streamtp-abc.net/global1.php?stream=fox1ar",
    "currentProgram": {
      "id": "p-streamtp-fox1ar",
      "title": "Fox Sports 1 (Argentina) en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Fox Sports 1 (Argentina) desde StreamTP"
    },
    "schedule": []
  },
  {
    "id": "streamtp-fox2ar",
    "name": "Fox Sports 2 (Argentina) (StreamTP)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/1/18/Fox_Sports_logo.svg",
    "category": "Deportes",
    "country": "StreamTP",
    "streamUrl": "https://streamtp-abc.net/global1.php?stream=fox2ar",
    "currentProgram": {
      "id": "p-streamtp-fox2ar",
      "title": "Fox Sports 2 (Argentina) en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Fox Sports 2 (Argentina) desde StreamTP"
    },
    "schedule": []
  },
  {
    "id": "streamtp-fox3ar",
    "name": "Fox Sports 3 (Argentina) (StreamTP)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/1/18/Fox_Sports_logo.svg",
    "category": "Deportes",
    "country": "StreamTP",
    "streamUrl": "https://streamtp-abc.net/global1.php?stream=fox3ar",
    "currentProgram": {
      "id": "p-streamtp-fox3ar",
      "title": "Fox Sports 3 (Argentina) en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Fox Sports 3 (Argentina) desde StreamTP"
    },
    "schedule": []
  },
  {
    "id": "streamtp-dsports",
    "name": "Dsports (StreamTP)",
    "logo": "https://static.wikia.nocookie.net/logopedia/images/1/15/DirecTVSports2018.png/revision/latest/scale-to-width-down/250?cb=20180301233804",
    "category": "Deportes",
    "country": "StreamTP",
    "streamUrl": "https://streamtp-abc.net/global1.php?stream=dsports",
    "currentProgram": {
      "id": "p-streamtp-dsports",
      "title": "Dsports en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Dsports desde StreamTP"
    },
    "schedule": []
  },
  {
    "id": "streamtp-dsports2",
    "name": "Dsports 2 (StreamTP)",
    "logo": "https://static.wikia.nocookie.net/logopedia/images/1/15/DirecTVSports2018.png/revision/latest/scale-to-width-down/250?cb=20180301233804",
    "category": "Deportes",
    "country": "StreamTP",
    "streamUrl": "https://streamtp-abc.net/global1.php?stream=dsports2",
    "currentProgram": {
      "id": "p-streamtp-dsports2",
      "title": "Dsports 2 en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Dsports 2 desde StreamTP"
    },
    "schedule": []
  },
  {
    "id": "streamtp-dsportsplus",
    "name": "Dsports + (StreamTP)",
    "logo": "https://static.wikia.nocookie.net/logopedia/images/1/15/DirecTVSports2018.png/revision/latest/scale-to-width-down/250?cb=20180301233804",
    "category": "Deportes",
    "country": "StreamTP",
    "streamUrl": "https://streamtp-abc.net/global1.php?stream=dsportsplus",
    "currentProgram": {
      "id": "p-streamtp-dsportsplus",
      "title": "Dsports + en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Dsports + desde StreamTP"
    },
    "schedule": []
  },
  {
    "id": "streamtp-tntsportschile",
    "name": "TNT Sports Chile (StreamTP)",
    "logo": "https://upload.wikimedia.org/wikipedia/colors/thumb/1/1b/TNT_Sports_Argentina_logo.png/640px-TNT_Sports_Argentina_logo.png",
    "category": "Deportes",
    "country": "StreamTP",
    "streamUrl": "https://streamtp-abc.net/global1.php?stream=tntsportschile",
    "currentProgram": {
      "id": "p-streamtp-tntsportschile",
      "title": "TNT Sports Chile en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de TNT Sports Chile desde StreamTP"
    },
    "schedule": []
  },
  {
    "id": "streamtp-tntsports",
    "name": "TNT Sports Argentina (StreamTP)",
    "logo": "https://upload.wikimedia.org/wikipedia/colors/thumb/1/1b/TNT_Sports_Argentina_logo.png/640px-TNT_Sports_Argentina_logo.png",
    "category": "Deportes",
    "country": "StreamTP",
    "streamUrl": "https://streamtp-abc.net/global1.php?stream=tntsports",
    "currentProgram": {
      "id": "p-streamtp-tntsports",
      "title": "TNT Sports Argentina en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de TNT Sports Argentina desde StreamTP"
    },
    "schedule": []
  },
  {
    "id": "streamtp-espnpremium",
    "name": "ESPN Premium Argentina (StreamTP)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/2/2f/ESPN_wordmark.svg",
    "category": "Deportes",
    "country": "StreamTP",
    "streamUrl": "https://streamtp-abc.net/global1.php?stream=espnpremium",
    "currentProgram": {
      "id": "p-streamtp-espnpremium",
      "title": "ESPN Premium Argentina en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de ESPN Premium Argentina desde StreamTP"
    },
    "schedule": []
  },
  {
    "id": "streamtp-tycsports",
    "name": "TyC Sports (StreamTP)",
    "logo": "https://yt3.googleusercontent.com/blqLvy2eit2v5q0V7fksc0u6M4XUIkGcB_ML8Lc6kFvTnP_Qbg7JypFNKvT_itcFNGks6yO3Tw0=s160-c-k-c0x00ffffff-no-rj",
    "category": "Deportes",
    "country": "StreamTP",
    "streamUrl": "https://streamtp-abc.net/global1.php?stream=tycsports",
    "currentProgram": {
      "id": "p-streamtp-tycsports",
      "title": "TyC Sports en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de TyC Sports desde StreamTP"
    },
    "schedule": []
  },
  {
    "id": "streamtp-telefe",
    "name": "Telefe (StreamTP)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "StreamTP",
    "streamUrl": "https://streamtp-abc.net/global1.php?stream=telefe",
    "currentProgram": {
      "id": "p-streamtp-telefe",
      "title": "Telefe en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Telefe desde StreamTP"
    },
    "schedule": []
  },
  {
    "id": "streamtp-tvpublica",
    "name": "TV Pública (StreamTP)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "StreamTP",
    "streamUrl": "https://streamtp-abc.net/global1.php?stream=tv_publica",
    "currentProgram": {
      "id": "p-streamtp-tvpublica",
      "title": "TV Pública en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de TV Pública desde StreamTP"
    },
    "schedule": []
  },
  {
    "id": "streamtp-liga1max",
    "name": "Liga 1 MAX (StreamTP)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "StreamTP",
    "streamUrl": "https://streamtp-abc.net/global1.php?stream=liga1max",
    "currentProgram": {
      "id": "p-streamtp-liga1max",
      "title": "Liga 1 MAX en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Liga 1 MAX desde StreamTP"
    },
    "schedule": []
  },
  {
    "id": "streamtp-espndeportes",
    "name": "ESPN Deportes USA (StreamTP)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/2/2f/ESPN_wordmark.svg",
    "category": "Deportes",
    "country": "StreamTP",
    "streamUrl": "https://streamtp-abc.net/global1.php?stream=espndeportes",
    "currentProgram": {
      "id": "p-streamtp-espndeportes",
      "title": "ESPN Deportes USA en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de ESPN Deportes USA desde StreamTP"
    },
    "schedule": []
  },
  {
    "id": "streamtp-tudnusa",
    "name": "TUDN USA (StreamTP)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "StreamTP",
    "streamUrl": "https://streamtp-abc.net/global1.php?stream=tudn_usa",
    "currentProgram": {
      "id": "p-streamtp-tudnusa",
      "title": "TUDN USA en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de TUDN USA desde StreamTP"
    },
    "schedule": []
  },
  {
    "id": "streamtp-fox1usa",
    "name": "Fox Sports 1 USA (StreamTP)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/1/18/Fox_Sports_logo.svg",
    "category": "Deportes",
    "country": "StreamTP",
    "streamUrl": "https://streamtp-abc.net/global1.php?stream=fox_1_usa",
    "currentProgram": {
      "id": "p-streamtp-fox1usa",
      "title": "Fox Sports 1 USA en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Fox Sports 1 USA desde StreamTP"
    },
    "schedule": []
  },
  {
    "id": "streamtp-fox2usa",
    "name": "Fox Sports 2 USA (StreamTP)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/1/18/Fox_Sports_logo.svg",
    "category": "Deportes",
    "country": "StreamTP",
    "streamUrl": "https://streamtp-abc.net/global1.php?stream=fox_2_usa",
    "currentProgram": {
      "id": "p-streamtp-fox2usa",
      "title": "Fox Sports 2 USA en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Fox Sports 2 USA desde StreamTP"
    },
    "schedule": []
  },
  {
    "id": "streamtp-universousa",
    "name": "Universo USA (StreamTP)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "StreamTP",
    "streamUrl": "https://streamtp-abc.net/global1.php?stream=universo_usa",
    "currentProgram": {
      "id": "p-streamtp-universousa",
      "title": "Universo USA en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Universo USA desde StreamTP"
    },
    "schedule": []
  },
  {
    "id": "streamtp-univisionusa",
    "name": "Univisíon USA (StreamTP)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "StreamTP",
    "streamUrl": "https://streamtp-abc.net/global1.php?stream=univision_usa",
    "currentProgram": {
      "id": "p-streamtp-univisionusa",
      "title": "Univisíon USA en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Univisíon USA desde StreamTP"
    },
    "schedule": []
  },
  {
    "id": "streamtp-foxdeportesusa",
    "name": "Fox Deportes USA (StreamTP)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/1/18/Fox_Sports_logo.svg",
    "category": "Deportes",
    "country": "StreamTP",
    "streamUrl": "https://streamtp-abc.net/global1.php?stream=fox_deportes_usa",
    "currentProgram": {
      "id": "p-streamtp-foxdeportesusa",
      "title": "Fox Deportes USA en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Fox Deportes USA desde StreamTP"
    },
    "schedule": []
  },
  {
    "id": "streamtp-azteca7",
    "name": "Azteca 7 MX (StreamTP)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "StreamTP",
    "streamUrl": "https://streamtp-abc.net/global1.php?stream=azteca7",
    "currentProgram": {
      "id": "p-streamtp-azteca7",
      "title": "Azteca 7 MX en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Azteca 7 MX desde StreamTP"
    },
    "schedule": []
  },
  {
    "id": "streamtp-foxsportsmx",
    "name": "Fox Sports 1 MX (StreamTP)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/1/18/Fox_Sports_logo.svg",
    "category": "Deportes",
    "country": "StreamTP",
    "streamUrl": "https://streamtp-abc.net/global1.php?stream=foxsportsmx",
    "currentProgram": {
      "id": "p-streamtp-foxsportsmx",
      "title": "Fox Sports 1 MX en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Fox Sports 1 MX desde StreamTP"
    },
    "schedule": []
  },
  {
    "id": "streamtp-foxsports2mx",
    "name": "Fox Sports 2 MX (StreamTP)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/1/18/Fox_Sports_logo.svg",
    "category": "Deportes",
    "country": "StreamTP",
    "streamUrl": "https://streamtp-abc.net/global1.php?stream=foxsports2mx",
    "currentProgram": {
      "id": "p-streamtp-foxsports2mx",
      "title": "Fox Sports 2 MX en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Fox Sports 2 MX desde StreamTP"
    },
    "schedule": []
  },
  {
    "id": "streamtp-foxsports3mx",
    "name": "Fox Sports 3 MX (StreamTP)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/1/18/Fox_Sports_logo.svg",
    "category": "Deportes",
    "country": "StreamTP",
    "streamUrl": "https://streamtp-abc.net/global1.php?stream=foxsports3mx",
    "currentProgram": {
      "id": "p-streamtp-foxsports3mx",
      "title": "Fox Sports 3 MX en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Fox Sports 3 MX desde StreamTP"
    },
    "schedule": []
  },
  {
    "id": "streamtp-foxsportspremium",
    "name": "Fox Sports Premium (StreamTP)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/1/18/Fox_Sports_logo.svg",
    "category": "Deportes",
    "country": "StreamTP",
    "streamUrl": "https://streamtp10.com/global1.php?stream=foxsportspremium",
    "currentProgram": {
      "id": "p-streamtp-foxsportspremium",
      "title": "Fox Sports Premium en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Fox Sports Premium desde StreamTP"
    },
    "schedule": []
  },
  {
    "id": "streamtp-espnmx",
    "name": "ESPN MX (StreamTP)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/2/2f/ESPN_wordmark.svg",
    "category": "Deportes",
    "country": "StreamTP",
    "streamUrl": "https://streamtp-abc.net/global1.php?stream=espnmx",
    "currentProgram": {
      "id": "p-streamtp-espnmx",
      "title": "ESPN MX en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de ESPN MX desde StreamTP"
    },
    "schedule": []
  },
  {
    "id": "streamtp-espn2mx",
    "name": "ESPN 2 MX (StreamTP)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/2/2f/ESPN_wordmark.svg",
    "category": "Deportes",
    "country": "StreamTP",
    "streamUrl": "https://streamtp-abc.net/global1.php?stream=espn2mx",
    "currentProgram": {
      "id": "p-streamtp-espn2mx",
      "title": "ESPN 2 MX en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de ESPN 2 MX desde StreamTP"
    },
    "schedule": []
  },
  {
    "id": "streamtp-espn3mx",
    "name": "ESPN 3 MX (StreamTP)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/2/2f/ESPN_wordmark.svg",
    "category": "Deportes",
    "country": "StreamTP",
    "streamUrl": "https://streamtp-abc.net/global1.php?stream=espn3mx",
    "currentProgram": {
      "id": "p-streamtp-espn3mx",
      "title": "ESPN 3 MX en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de ESPN 3 MX desde StreamTP"
    },
    "schedule": []
  },
  {
    "id": "streamtp-tnt1gb",
    "name": "TNT 1 GB (StreamTP)",
    "logo": "https://upload.wikimedia.org/wikipedia/colors/thumb/1/1b/TNT_Sports_Argentina_logo.png/640px-TNT_Sports_Argentina_logo.png",
    "category": "Deportes",
    "country": "StreamTP",
    "streamUrl": "https://streamtp-abc.net/global1.php?stream=tnt_1_gb",
    "currentProgram": {
      "id": "p-streamtp-tnt1gb",
      "title": "TNT 1 GB en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de TNT 1 GB desde StreamTP"
    },
    "schedule": []
  },
  {
    "id": "streamtp-tnt2gb",
    "name": "TNT 2 GB (StreamTP)",
    "logo": "https://upload.wikimedia.org/wikipedia/colors/thumb/1/1b/TNT_Sports_Argentina_logo.png/640px-TNT_Sports_Argentina_logo.png",
    "category": "Deportes",
    "country": "StreamTP",
    "streamUrl": "https://streamtp-abc.net/global1.php?stream=tnt_2_gb",
    "currentProgram": {
      "id": "p-streamtp-tnt2gb",
      "title": "TNT 2 GB en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de TNT 2 GB desde StreamTP"
    },
    "schedule": []
  },
  {
    "id": "streamtp-tnt3gb",
    "name": "TNT 3 GB (StreamTP)",
    "logo": "https://upload.wikimedia.org/wikipedia/colors/thumb/1/1b/TNT_Sports_Argentina_logo.png/640px-TNT_Sports_Argentina_logo.png",
    "category": "Deportes",
    "country": "StreamTP",
    "streamUrl": "https://streamtp-abc.net/global1.php?stream=tnt_3_gb",
    "currentProgram": {
      "id": "p-streamtp-tnt3gb",
      "title": "TNT 3 GB en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de TNT 3 GB desde StreamTP"
    },
    "schedule": []
  },
  {
    "id": "streamtp-tnt4gb",
    "name": "TNT 4 GB (StreamTP)",
    "logo": "https://upload.wikimedia.org/wikipedia/colors/thumb/1/1b/TNT_Sports_Argentina_logo.png/640px-TNT_Sports_Argentina_logo.png",
    "category": "Deportes",
    "country": "StreamTP",
    "streamUrl": "https://streamtp-abc.net/global1.php?stream=tnt_4_gb",
    "currentProgram": {
      "id": "p-streamtp-tnt4gb",
      "title": "TNT 4 GB en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de TNT 4 GB desde StreamTP"
    },
    "schedule": []
  },
  {
    "id": "streamtp-sporttvbr1",
    "name": "Sport TV 1 BR (StreamTP)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "StreamTP",
    "streamUrl": "https://streamtp-abc.net/global1.php?stream=sporttvbr1",
    "currentProgram": {
      "id": "p-streamtp-sporttvbr1",
      "title": "Sport TV 1 BR en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Sport TV 1 BR desde StreamTP"
    },
    "schedule": []
  },
  {
    "id": "streamtp-sporttvbr2",
    "name": "Sport TV 2 BR (StreamTP)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "StreamTP",
    "streamUrl": "https://streamtp-abc.net/global1.php?stream=sporttvbr2",
    "currentProgram": {
      "id": "p-streamtp-sporttvbr2",
      "title": "Sport TV 2 BR en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Sport TV 2 BR desde StreamTP"
    },
    "schedule": []
  },
  {
    "id": "streamtp-sporttvbr3",
    "name": "Sport TV 3 BR (StreamTP)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "StreamTP",
    "streamUrl": "https://streamtp-abc.net/global1.php?stream=sporttvbr3",
    "currentProgram": {
      "id": "p-streamtp-sporttvbr3",
      "title": "Sport TV 3 BR en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Sport TV 3 BR desde StreamTP"
    },
    "schedule": []
  },
  {
    "id": "streamtp-premiere1",
    "name": "Premiere 1 BR (StreamTP)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "StreamTP",
    "streamUrl": "https://streamtp-abc.net/global1.php?stream=premiere1",
    "currentProgram": {
      "id": "p-streamtp-premiere1",
      "title": "Premiere 1 BR en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Premiere 1 BR desde StreamTP"
    },
    "schedule": []
  },
  {
    "id": "streamtp-premiere2",
    "name": "Premiere 2 BR (StreamTP)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "StreamTP",
    "streamUrl": "https://streamtp-abc.net/global1.php?stream=premiere2",
    "currentProgram": {
      "id": "p-streamtp-premiere2",
      "title": "Premiere 2 BR en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Premiere 2 BR desde StreamTP"
    },
    "schedule": []
  },
  {
    "id": "streamtp-premiere3",
    "name": "Premiere 3 BR (StreamTP)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "StreamTP",
    "streamUrl": "https://streamtp-abc.net/global1.php?stream=premiere3",
    "currentProgram": {
      "id": "p-streamtp-premiere3",
      "title": "Premiere 3 BR en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Premiere 3 BR desde StreamTP"
    },
    "schedule": []
  },
  {
    "id": "streamtp-espnnl1",
    "name": "ESPN 1 NL (StreamTP)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/2/2f/ESPN_wordmark.svg",
    "category": "Deportes",
    "country": "StreamTP",
    "streamUrl": "https://streamtp-abc.net/global1.php?stream=espn_nl1",
    "currentProgram": {
      "id": "p-streamtp-espnnl1",
      "title": "ESPN 1 NL en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de ESPN 1 NL desde StreamTP"
    },
    "schedule": []
  },
  {
    "id": "streamtp-espnnl2",
    "name": "ESPN 2 NL (StreamTP)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/2/2f/ESPN_wordmark.svg",
    "category": "Deportes",
    "country": "StreamTP",
    "streamUrl": "https://streamtp-abc.net/global1.php?stream=espn_nl2",
    "currentProgram": {
      "id": "p-streamtp-espnnl2",
      "title": "ESPN 2 NL en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de ESPN 2 NL desde StreamTP"
    },
    "schedule": []
  },
  {
    "id": "streamtp-espnnl3",
    "name": "ESPN 3 NL (StreamTP)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/2/2f/ESPN_wordmark.svg",
    "category": "Deportes",
    "country": "StreamTP",
    "streamUrl": "https://streamtp-abc.net/global1.php?stream=espn_nl3",
    "currentProgram": {
      "id": "p-streamtp-espnnl3",
      "title": "ESPN 3 NL en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de ESPN 3 NL desde StreamTP"
    },
    "schedule": []
  },
  {
    "id": "streamtp-foxone",
    "name": "Fox ONE MX (StreamTP)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/1/18/Fox_Sports_logo.svg",
    "category": "Deportes",
    "country": "StreamTP",
    "streamUrl": "https://streamtp-abc.net/global1.php?stream=foxone",
    "currentProgram": {
      "id": "p-streamtp-foxone",
      "title": "Fox ONE MX en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Fox ONE MX desde StreamTP"
    },
    "schedule": []
  },
  {
    "id": "streamtp-fox",
    "name": "Fox MX (StreamTP)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/1/18/Fox_Sports_logo.svg",
    "category": "Deportes",
    "country": "StreamTP",
    "streamUrl": "https://streamtp-abc.net/global1.php?stream=fox",
    "currentProgram": {
      "id": "p-streamtp-fox",
      "title": "Fox MX en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Fox MX desde StreamTP"
    },
    "schedule": []
  },
  {
    "id": "streamtp-usanetwork",
    "name": "USA Network (StreamTP)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "StreamTP",
    "streamUrl": "https://streamtp-abc.net/global1.php?stream=usa_network",
    "currentProgram": {
      "id": "p-streamtp-usanetwork",
      "title": "USA Network en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de USA Network desde StreamTP"
    },
    "schedule": []
  },
  {
    "id": "streamtp-tycinternacional",
    "name": "TyC Sports Internacional (StreamTP)",
    "logo": "https://yt3.googleusercontent.com/blqLvy2eit2v5q0V7fksc0u6M4XUIkGcB_ML8Lc6kFvTnP_Qbg7JypFNKvT_itcFNGks6yO3Tw0=s160-c-k-c0x00ffffff-no-rj",
    "category": "Deportes",
    "country": "StreamTP",
    "streamUrl": "https://streamtp-abc.net/global1.php?stream=tycinternacional",
    "currentProgram": {
      "id": "p-streamtp-tycinternacional",
      "title": "TyC Sports Internacional en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de TyC Sports Internacional desde StreamTP"
    },
    "schedule": []
  },
  {
    "id": "streamtp-canal5mx",
    "name": "Canal 5 MX (StreamTP)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "StreamTP",
    "streamUrl": "https://streamtp-abc.net/global1.php?stream=canal5mx",
    "currentProgram": {
      "id": "p-streamtp-canal5mx",
      "title": "Canal 5 MX en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Canal 5 MX desde StreamTP"
    },
    "schedule": []
  },
  {
    "id": "streamtp-tudnmx",
    "name": "TUDN MX (StreamTP)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "StreamTP",
    "streamUrl": "https://streamtp-abc.net/global1.php?stream=tudnmx",
    "currentProgram": {
      "id": "p-streamtp-tudnmx",
      "title": "TUDN MX en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de TUDN MX desde StreamTP"
    },
    "schedule": []
  },
  {
    "id": "streamtp-futv",
    "name": "FUTV (Eventos) (StreamTP)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "StreamTP",
    "streamUrl": "https://streamtp-abc.net/global1.php?stream=futv",
    "currentProgram": {
      "id": "p-streamtp-futv",
      "title": "FUTV (Eventos) en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de FUTV (Eventos) desde StreamTP"
    },
    "schedule": []
  },
  {
    "id": "streamtp-laligahypermotion",
    "name": "LaLiga Hypermotion (StreamTP)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/a/a7/TV_icon.svg",
    "category": "Deportes",
    "country": "StreamTP",
    "streamUrl": "https://streamtp-abc.net/global1.php?stream=laligahypermotion",
    "currentProgram": {
      "id": "p-streamtp-laligahypermotion",
      "title": "LaLiga Hypermotion en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de LaLiga Hypermotion desde StreamTP"
    },
    "schedule": []
  },
  {
    "id": "streamtp-tigosportsparaguay",
    "name": "Tigo Sports Paraguay (Eventos) (StreamTP)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/8/87/Tigo_Sports_logo.svg",
    "category": "Deportes",
    "country": "StreamTP",
    "streamUrl": "https://streamtp-abc.net/global1.php?stream=tigosportsparaguay",
    "currentProgram": {
      "id": "p-streamtp-tigosportsparaguay",
      "title": "Tigo Sports Paraguay (Eventos) en vivo",
      "startTime": "00:00",
      "endTime": "23:59",
      "description": "Transmisión de Tigo Sports Paraguay (Eventos) desde StreamTP"
    },
    "schedule": []
  }
];
