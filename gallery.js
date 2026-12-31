// Publication years belong on detail pages only.
export function cardTitle(label) {
  return label.replace(/^20\d{2}(?:\s*[–—-]\s*20\d{2})?\s+/, '');
}

// Keep the Figma-designed homepage cards in these four columns. Add future
// homepage cards after the existing entries so the finished design stays intact.
export const columns = [
  [
    [56, "c49beb59324b7755.png", 233, "Transparent grid structure", null],
    [64, "45a424127221a93b.png", 445, "Face on an LED wall", null],
    [82, "1fe06a1574ed9cf5.png", 317, "Disorient: Ergo-Sphere", "ergosphere"],
    [76, "ce2dc7a0700edea5.png", 222, "Disorient: Ringularity", "ringularity"],
    [63, "83c3653b99917acc.png", 266, "The Operator #2 Notated Human", "notated-human"],
    [71, "09aed20709f4013d.png", 276, "The Operator #1 Prototype", "the-operator"],
    [74, "eb17fdbaa22e939d.png", 404, "Pink-lit monitor booth", null],
    [77, "e374fc0f9b3111a2.png", 192, "Artificial Forest (Seoul)", "artificial-forest"],
    [200, null, 245, "2026 Dasibom", "media"],
    [201, null, 245, "2025 Guri Media Art", "media"],
    [202, null, 245, "2024 The Operator: Notated Human — Seoul Lightium", "media"],
    [203, null, 245, "2023 Artificial Shadow", "code-gallery-sejul"],
    [204, null, 245, "2023 Songjeong Cherry Blossom Festival", "media"],
    [205, null, 245, "2023 Uijeongbu Gungchon Bridge Media Art", "media"],
    [206, null, 245, "2022 Disorient: Ringularity", "media"],
    [207, null, 245, "2022 Render Output", "media"],
    [208, null, 245, "2021 Seongsu Sharing Center", "media"]
  ],
  [
    [60, "956d2cbe8bfa552f.png", 263, "Artificial Forest (Seoul)", "artificial-forest"],
    [70, "a4909618ead48529.png", 220, "Seongsu Silk Road", "seongsu"],
    [78, "973b6943872c63f2.png", 331, "Artificial Forest (Seoul)", "artificial-forest"],
    [66, "4c37ca6ef1123fa8.png", 215, "Code: Inherent Identity", "code-inherent-identity"],
    [69, "1aa7672c178fd49a.png", 184, "4 Seasons for You", "four-seasons"],
    [55, "f821101c95c1045a.png", 436, "Thermal silhouette", null],
    [80, "f3d4cda65776d95a.png", 200, "4 Seasons for You", "four-seasons"],
    [81, "601eb6132886ada1.png", 443, "Artificial Forest (Seoul)", "artificial-forest"],
    [209, null, 245, "2024 Seoul Metropolitan Arts Troupes Autumn Concert", "production"],
    [210, null, 245, "2024 Frilly Bebe", "production"],
    [211, null, 245, "2023 Chang 3-dong Urban Regeneration Archive", "production"],
    [212, null, 245, "2023 Yongsan Smart City Department Results", "production"],
    [213, null, 245, "2023 Uijeongbu Smart City", "production"],
    [214, null, 245, "2023 Development × Social Economy Matching Day", "production"],
    [215, null, 245, "2023 Sinwol 3-dong Smart Living Lab", "production"],
    [216, null, 245, "2023 Chungnam Reusable Containers", "production"],
    [217, null, 245, "2022 Jongno Sign Connect", "production"],
    [218, null, 245, "2021 Changbu Aega", "production"]
  ],
  [
    [111, "46176a382b3c39f3.web.jpg", 200, "The Operator #2 Notated Human", "notated-human"],
    [58, "04eab15970d052b0.png", 213, "Code: Exposing Identity", "code-platform-l"],
    [65, "756c23ee79049904.png", 249, "Code: Inherent Identity", "code-inherent-identity"],
    [73, "a0f8b706c22a0417.png", 222, "Outdoor flower projection", null],
    [75, "7234daec7b97c34e.png", 281, "Seongsu Silk Road", "seongsu"],
    [68, "4e4f39c0e15080de.png", 227, "4 Seasons for You", "four-seasons"],
    [79, "b103dceb16a81b51.png", 280, "Personal Media Art Test", "personal-media-art-test"],
    [83, "f167002c5264ea79.png", 141, "Personal Media Art Test", "personal-media-art-test"],
    [219, null, 245, "2022 Space, Memory, People — Stage & Spatial Design", "spatial"],
    [220, null, 245, "2021 Lukachiki Media Art Experience — Programming", "spatial"],
    [221, null, 245, "2021 Content Impact — Ergo-sphere Direction & Design", "spatial"],
    [222, null, 245, "2021 Code: Register of Identity", "spatial"],
    [223, null, 245, "2021 Garden of Dance — Stage Visual Design", "spatial"],
    [225, null, 245, "2021 The Principle of Cleaning — Stage & Visual Design", "spatial"],
    [226, null, 245, "2020 Love Messenger — Stage Direction", "spatial"],
    [227, null, 245, "2020 Code Name — Musical Stage Design", "spatial"],
    [228, null, 245, "2017 Hanyang University Arts Theater", "spatial"]
  ],
  [
    [62, "0875084fcd68d2e6.png", 436, "Code: Exposing Identity", "code-platform-l"],
    [57, "e342c7a1df7c9c9e.png", 186, "4 Seasons for You", "four-seasons"],
    [72, "6ae45dfcfff8deae.png", 397, "The Operator #1 Prototype", "the-operator"],
    [54, "53028dd0591f9999.png", 253, "Code: Inherent Identity", "code-inherent-identity"],
    [67, "bc1a5650a8d93d0d.png", 251, "Code: Exposing Identity", "code-platform-l"],
    [59, "29359f17a141fbb6.png", 341, "Heart on a monitor", null],
    [84, "6bf75eae379c6fdc.png", 274, "Code: Register of Identity", "code-register"],
    [229, null, 245, "2023 The Operator: Notated Human — KEPCO Art Center", "contribution"],
    [230, null, 245, "2024 Korea Creative Content Agency", "contribution"],
    [231, null, 245, "2024 The Operator Series 1 — Seoul Lightium", "contribution"],
    [232, null, 245, "2024 The Operator Series 2 — Seoul Lightium", "contribution"],
    [233, null, 245, "2026 Bangrangja — Performance", "contribution"],
    [234, null, 245, "2025 Sonyeon Sonyeo Baekseo — Performance", "contribution"],
  ]
];

// Only trim added Work cards. Original photos retain their Figma order and crops.
const omittedAdditions = new Set([
  202, 229, 232, // Notated Human is already shown twice
  206, 208, 221, 231, 236, 249, 250, 251,
]);
// Reserve space before lazy images load, using the source pixel dimensions.
const homeImageSizes = {
  "ex79-forest-02.jpg": [2880, 2037],
  "ex79-forest-01.jpg": [2160, 2880],
  "ex79-lukachiki-01.jpg": [1920, 1080],
  "ex-seasons-1.webp": [2433, 1357],
  "sinwol-lab-02.jpg": [1920, 1080],
  "frilly-bebe-01.jpg": [1417, 1063],
  "sageun-archive-03.png": [871, 483],
  "../guri-photo-2.jpg": [1500, 2000],
  "cleaning-stage-03.jpg": [1920, 1080],
  "eugene-stage-05.jpg": [879, 497],
  "eugene-stage-02.jpg": [1189, 793],
  "sulluusu-stage-03.jpg": [721, 478],
  "gut-trance-stage-02.jpg": [1622, 980],
  "art-tomorrow-06.jpg": [1920, 1080],
  "acc-focus-06.jpg": [1280, 720],
  "서울시예술단 가을음악회 (2024)무대 조감도 1.jpeg": [3000, 1687],
  "yhc-ergo-05.jpg": [1895, 977],
  "yhc-register-01.jpg": [1920, 1008],
  "yhc-gungchon-02.png": [1021, 668],
  "yhc-shinmyeong-gwangju-02.jpg": [864, 507],
  "yhc-mugamseoda-02.jpg": [891, 501],
  "songjeong-2023-06.jpg": [1280, 720],
  "garden-of-dance-2021-02.jpg": [1920, 1200],
  "sonyeon-sonyeo-baekseo-02.jpg": [5210, 1080],
  "코드네임_02_작음.jpg": [644, 420],
  "../work-sejul-room.png": [2560, 1440],
  "waited-3.jpg": [1313, 688],
  "884e46ad8c0e5b88.png": [877, 372],
  "artist-talk-3.jpg": [750, 421],
  "seongsu-facade-01.jpg": [3600, 2400],
  "ex-register-1.webp": [1054, 958],
  "lost-face-7.jpg": [752, 424],
  "ergosphere-1.jpg": [765, 408],
  "7a246a095fa13701.png": [802, 450],
  "16315cfeac50106a.png": [1005, 565]
};

// Full-resolution sources for Home only. Keep original Work and photo links intact.
const homePhotos = {
  56: 'yhc-register-05.jpg',
  57: 'ex-seasons-2.webp',
  58: 'work-platform-installation.jpg',
  60: 'ex-forest-4.webp',
  62: 'ex-platform-1.webp',
  63: 'ex-notated-3.webp',
  65: 'ex-inherent-1.webp',
  66: 'ex-inherent-2.webp',
  67: 'ex-platform-2.webp',
  68: 'ex-seasons-3.webp',
  69: 'ex-seasons-1.webp',
  70: 'ex-ss-silk-road-1.webp',
  71: 'work-digital-exhibition.jpg',
  72: 'ex-prototype-3.webp',
  75: 'ex-ss-silk-road-2.webp',
  76: 'yhc-ringularity-01.jpg',
  77: 'ex-forest-3.webp',
  78: 'ex-forest-1.webp',
  81: 'ex-forest-2.webp',
  82: 'ex-ergosphere.webp',
  83: 'ex-personal-1.webp',
  84: '../register-home.png',
};

export function galleryColumns(works) {
  const lanes = columns.map(column => column.filter(([id, file]) => file || !omittedAdditions.has(id)));
  const existing = new Set(columns.flat().map(([id]) => id));
  const byHome = new Map(works.map(work => [work.home, work]));
  for (const work of works) {
    if (existing.has(work.home) || omittedAdditions.has(work.home)) continue;
    const lane = lanes.reduce((a, b) => a.length <= b.length ? a : b);
    lane.push([work.home, null, 245, work.en, work.project ?? work.categories[0]]);
  }
  // Keep both slots reserved. Haecho is rendered after the fixed layout.
  return lanes.map(lane => lane.filter(([id]) => id !== 252 && id !== 253).map(([id, file, height, title, target]) => {
    // An original photograph owns its link, independent of Work inventory IDs.
    if (file) return [id, homePhotos[id] ?? file, height, title, target];
    const work = byHome.get(id);
    if (work?.file) return [id, work.file, null, work.en, work.project, null, work.zoom, homeImageSizes[work.file]];
    return [id, file, height, title, work?.project ?? work?.categories[0] ?? target, work?.photo];
  }));
}

// Figma 2221:4180. Image number, project, x, y, width, height, optional crop percentages.
// Figma 2221:4180, mirrored parent. Right edge and [top, width, height] per photo.
export const photoLanes = [
  [1413.1603,[[58.5,332,233],[321.5,332,445],[796.5,332,317],[1143.5,333,222],[1395.5,333,266],[1691.5,332,276],[1997.5,332,404],[2431.5,332,192]]],
  [1061.7265,[[55,333,263],[406.5,333,220],[656.5,334,331],[1017.5,333,215],[1262.5,333,184],[1476.5,333,436],[1942.5,333,200],[2172.5,333,443]]],
  [710.2927,[[58.5,333,200],[288.5,332,213],[531.5,333,249],[810.5,333,222],[1062.5,333,516],[1608.5,332,227],[1865.5,333,210.93569946289062],[2106.435791015625,333,269]]],
  [358.8591,[[113.5,333,436],[579.5,333,186],[795.5,333,397],[1222.5,333,200],[1452.5,332,251],[1733.5,333,341],[2104.5,333,274]]],
];
export const mosaic = [
  [15,"lukachiki",0,0,685,214],
  [16,"just-going",0,222,575,331],
  [2,"sulluusu",593,235,369,276],
  [0,"code-name",981,235,406,291,[107.3,100,-7.22,0]],
  [17,"gut-trance",593,534,358,183,[100.02,118.73,-0.01,-18.73]],
  [1,"code-name",962,535,425,284],
  [22,"shallow-sea",1,570,356,301,[126.81,100,-16.07,0]],
  [19,"seoul-autumn-concert",368,570,216,285,[235.72,100,-63.09,0]],
  [3,"sonyeon-sonyeo-baekseo",600,831,787,163],
  [21,"gut-trance",380,880,204,115],
  [18,"seongsu-bald",1,898,367,243],
  [5,"gut-trance",380,1005,460,256],
  [4,"gut-trance",853,1005,534,271],
  [7,"gugak-artist-lab",1,1140,354,170,[100.18,116.28,-0.09,-16.28]],
  [11,"notated-human",365,1272,312,208],
  [13,"the-operator",1009.8299999999999,1288.1499999999996,377.778,252.867],
  [9,"acc-focus",683,1289,314,271,[134,100,-33.92,0]],
  [6,"lone-digger",0,1328,355,204,[103.37,100.29,-3.37,-0.24]],
  [10,"acc-focus",372,1491,300,187],
  [8,"lost-face",1,1548,360,230,[114.05,100,-10.31,0]],
  [23,"shinmyeong-mugamseoda",1163,1560,225,249],
  [20,"eugene",795,1578,350,231],
  [12,"the-operator",371,1698,407,271],
  [14,"the-operator",1,1794,360,240],
  [25,"shinmyeong-gwangju",796,1827,592,266],
  [26,"shinmyeong-gwangju",380,1987,398,321],
  [27,"seongsu",0,2052,362,256],
  [28,"lone-digger",796,2111,592,197],
];

// Freeze the original inventory so new entries never reshuffle the designed cards.
const originalHomes = new Set([
  322,318,316,200,201,202,236,58,203,204,205,206,54,207,261,209,210,211,212,213,
  214,215,216,217,218,252,253,254,237,219,220,221,222,223,225,226,227,228,229,
  230,231,232,233,234,238,239,240,241,242,243,244,245,246,247,248,255,256,257,
  258,259,260,249,250,251
]);

export function homeInventory(works) {
  const original = works.filter(work => originalHomes.has(work.home));
  const represented = new Set([
    ...columns.flat().map(card => card[4]),
    ...mosaic.map(card => card[1]),
    ...original.map(work => work.project)
  ].filter(Boolean));
  const additions = new Map();
  const haecho = original.find(work => work.home === 253);
  if (haecho) additions.set(haecho.project, haecho);
  for (const work of works) {
    if (originalHomes.has(work.home) || represented.has(work.project)) continue;
    const key = work.project || work.home;
    const previous = additions.get(key);
    if (!previous || (!previous.file && work.file)) additions.set(key, work);
  }
  return { original, additions: [...additions.values()] };
}
