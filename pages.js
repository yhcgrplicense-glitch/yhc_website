import { columns, cardTitle } from './gallery.js?v=yhc139';
import { projects } from './projects.js?v=yhc139';
import { clientLogos } from './about-logos.js';

function photo(file, height, crop = [], eager = false) {
  const style = crop.length ? ` style="width:${crop[0]}%;height:${crop[1]}%;left:${crop[2]}%;top:${crop[3]}%"` : '';
  return `<figure class="page-photo" style="--photo-height:${height}"><img src="./assets/${file}" alt="" decoding="async"${eager ? '' : ' loading="lazy"'}${style}></figure>`;
}

function fullBleedPhoto(file, height, crop = [], eager = false) {
  return photo(file, height, crop, eager).replace('class="page-photo"', 'class="page-photo page-photo-fullbleed"');
}

function backLink(href, label) {
  return `<a class="page-back" href="${href}" aria-label="${label}"><span aria-hidden="true"></span></a>`;
}

export function renderAbout(content, korean) {
  const tracks = [0, 1, 2].map(row => {
    const group = clientLogos.filter((_, i) => i % 3 === row).map(([, , width, height, x, y, w, h]) =>
      `<span style="aspect-ratio:${width}/${height}"><img src="./assets/3b46631e5d006ed6.web.png" alt="" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%"></span>`
    ).join('');
    return `<div class="logo-track"><div>${group}</div><div aria-hidden="true">${group}</div></div>`;
  }).join('');
  content.innerHTML = `
    <header class="about-title"><h1>Space-based startup <br class="phone-only">&amp; media art group</h1>
      <p lang="${korean ? 'ko' : 'en'}">${korean ? '<span class="about-company"><span class="inline-wordmark">YHC GROUP</span>(와이에이치씨 그룹)은</span> 공간감각을 기반으로 다양한 콘텐츠를 설계하고 문화를 디자인하고 있습니다.' : 'At <span class="inline-wordmark">YHC GROUP</span>, our sense of space shapes the content we create and the cultural experiences we design.'}</p>
    </header>
    <figure id="about-gallery" class="page-photo page-photo-fullbleed about-hero" style="--photo-height:810">
      <img src="./assets/46176a382b3c39f3.web.jpg" alt="" fetchpriority="high">
      <img class="about-hero-alternate" src="./about-m01.png" alt="" decoding="async">
    </figure>
    <div class="about-statement">
      <p>${korean ? '<span class="about-line"><strong>예술과 기술을 연결하고</strong> </span><span class="about-line">공간의 가능성을 확장하는 </span><span class="about-line"><strong>새로운 문화 경험</strong>을 만듭니다.</span>' : 'We bring <strong>art and technology</strong> together to create <strong>new cultural experiences</strong> that expand what a space can be.'}</p>
      <ul aria-label="Disciplines"><li>Media art</li><li>Production</li><li>Spatial design</li><li>Visual</li><li>Motion</li><li>Architecture</li></ul>
    </div>
    ${fullBleedPhoto('15bc10f1c9611e22.web.jpg', 738, [], true)}
    <div class="about-fields">
      <section><h2>Approach</h2><p>${korean ? '<span class="about-field-line">브랜드의 가치와 이야기를 새로운 전시와 공간, </span><span class="about-field-line">콘텐츠 경험으로 확장합니다.</span>' : 'We bring <strong>brand stories and values</strong> to life through exhibitions, spatial design, and media.'}</p></section>
      <section><h2>Industries</h2><p>${korean ? '<span class="about-field-line">문화, 공공 공간, 전시, 공연, 브랜드, </span><span class="about-field-line">테크놀로지 등 다양한 영역을 넘나들며 작업합니다.</span>' : 'We bring <strong>art and technology</strong> to cultural venues, public spaces, exhibitions, performances, and brand events.'}</p></section>
    </div>
    <div class="about-client-frame">
      <div class="logo-rows" role="img" aria-label="YHC Group client logos">${tracks}</div>
    </div>
    <div class="about-image-rotator about-image-rotator-fullbleed" role="img" aria-label="YHC Group project installation images">
      <img class="about-rotator-image is-active" src="./assets/a41b06873a6f8787.png" alt="" decoding="async" fetchpriority="high">
      <img class="about-rotator-image" src="./about-light-installation.png" alt="" decoding="async" loading="eager">
    </div>
    <section class="about-method" lang="${korean ? 'ko' : 'en'}"><h2>How we do it</h2>
      ${korean ? '<p><span class="about-method-line"><strong>공간의 쓰임</strong>과 <strong>사람의 움직임</strong>을 살핍니다. </span><span class="about-method-line">건축, 공연, 영상, AI 등 다양한 분야의 전문성을 바탕으로 </span><span class="about-method-line"><strong>공간에 특화된 콘텐츠</strong>를 기획하고 제작합니다.</span></p>' : `
        <p>We study <strong>how people use a space</strong> and <strong>how they move through it.</strong> Drawing on architecture, performance, film, and AI, we design and produce <strong>content tailored to each space.</strong></p>
      `}
    </section>
    <figure class="about-image-rotator" style="--photo-height:810">
      <img class="about-rotator-image is-active" src="./assets/568350757ee2bf38.web.jpg" alt="" decoding="async" loading="lazy">
      <img class="about-rotator-image" src="./about-facade-green.png" alt="" decoding="async" loading="lazy">
    </figure>
  `;

  const header = document.querySelector('.header');
  const sizeIntro = () => content.style.setProperty('--header-height', header.offsetHeight + 'px');
  sizeIntro();
  new ResizeObserver(sizeIntro).observe(header);

  for (const rotator of content.querySelectorAll('.about-image-rotator')) {
    const rotatingImages = rotator.querySelectorAll('.about-rotator-image');
    if (rotatingImages.length < 2) continue;
    let activeIndex = 0;
    const startImageRotation = () => window.setInterval(() => {
      rotatingImages[activeIndex].classList.remove('is-active');
      activeIndex = (activeIndex + 1) % rotatingImages.length;
      rotatingImages[activeIndex].classList.add('is-active');
    }, 5000);
    const firstImage = rotatingImages[0];
    if (firstImage.complete && firstImage.naturalWidth > 0) startImageRotation();
    else firstImage.addEventListener('load', startImageRotation, { once: true });
  }
}

// Use portfolio sources only for Work and project views. Home and About keep their own assets.
const portfolioPhotos = {
  'acc-focus-01.jpg': 'home83-09.jpg',
  'acc-focus-03.jpg': 'home83-10.jpg',
  'da69777b035e7b51.png': 'work-inherent-room.jpg',
  'affec16b48ed5441.png': 'work-inherent-console.jpg',
  'd03efd63d8c9defb.png': 'work-inherent-light.jpg',
  '15bc10f1c9611e22.web.jpg': 'work-platform-installation.jpg',
  'f0c863c501c17583.png': 'work-platform-installation.jpg',
  'cffb381b0fe145eb.web.jpg': 'work-platform-portrait.jpg',
  'a41b06873a6f8787.png': 'work-platform-touch.jpg',
  '4ef6b4de69dd965f.web.jpg': '../work-sejul-room.png',
  '568350757ee2bf38.web.jpg': 'work-sejul-visitor.jpg',
  '09aed20709f4013d.png': 'work-digital-exhibition.jpg',
  '46176a382b3c39f3.web.jpg': 'work-notated-human.jpg',
};

// Original production deck media. Paired images include sheet width, height
// and the visible scene rectangle in source pixels (x, y, width, height).
const productionPhotos = {
  'artist-talk-2.jpg': ['prod23-image24.jpg'],
  'artist-talk-1.jpg': ['prod23-image23.jpg'],
  'artist-talk-3.jpg': ['prod23-image25.png', 1506, 422, 756, 0, 750, 422],
  'artist-talk-4.jpg': ['prod23-image25.png', 1506, 422, 0, 0, 756, 422],
  'ergosphere-1.jpg': ['prod23-image20.jpg'],
  'ergosphere-2.jpg': ['prod23-image19.jpg'],
  'ergosphere-3.jpg': ['prod23-image21.jpg'],
  'ergosphere-4.jpg': ['prod23-image22.jpg'],
  'gonggam-1.jpg': ['prod23-image17.png', 750, 835, 0, 0, 750, 415],
  'gonggam-2.jpg': ['prod23-image17.png', 750, 835, 0, 415, 750, 420],
  'gonggam-3.jpg': ['prod23-image18.png', 754, 835, 0, 0, 754, 412],
  'gonggam-4.jpg': ['prod23-image18.png', 754, 835, 0, 412, 754, 423],
  '884e46ad8c0e5b88.png': ['prod23-image32.png', 1756, 373, 0, 0, 877, 373],
  '9bc061f299c52097.png': ['prod23-image31.jpg'],
  '5a962d2723c70f30.png': ['prod23-image33.jpg'],
  '676e98704caac086.png': ['prod23-image32.png', 1756, 373, 877, 0, 879, 373],
  '8baaa95bea56c5da.png': ['prod23-image30.png', 694, 775, 0, 0, 694, 389],
  'e28cf68b1c3a59b0.png': ['prod23-image30.png', 694, 775, 0, 389, 694, 386],
  '16315cfeac50106a.png': ['prod23-image29.jpg'],
  '308e3b4ae0f1b863.png': ['prod23-image28.jpg'],
  'lost-face-1.jpg': ['prod23-image10.png', 752, 845, 0, 423, 752, 422],
  'lost-face-2.jpg': ['prod23-image5.jpg'],
  'lost-face-3.jpg': ['prod23-image6.png', 1504, 423, 752, 0, 752, 423],
  'lost-face-4.jpg': ['prod23-image6.png', 1504, 423, 0, 0, 752, 423],
  'lost-face-5.jpg': ['prod23-image7.jpg'],
  'lost-face-6.jpg': ['prod23-image8.png', 1504, 424, 0, 0, 752, 424],
  'lost-face-7.jpg': ['prod23-image8.png', 1504, 424, 752, 0, 752, 424],
  'lost-face-8.jpg': ['prod23-image9.png', 1506, 422, 0, 0, 753, 422],
  'lost-face-9.jpg': ['prod23-image9.png', 1506, 422, 753, 0, 753, 422],
  'lost-face-10.jpg': ['prod23-image10.png', 752, 845, 0, 0, 752, 423],
  'lost-face-11.jpg': ['prod23-image11.png', 752, 843, 0, 0, 752, 421],
  'lost-face-12.jpg': ['prod23-image11.png', 752, 843, 0, 421, 752, 422],
  'aa234feff59983e1.png': ['prod23-image1.jpg'],
  '37ad77ae2f4f630b.png': ['prod23-image2.jpg'],
  '7a246a095fa13701.png': ['prod23-image4.jpg'],
  '7af39bc34c9e036a.png': ['prod23-image3.jpg'],
  'seongsu-1.jpg': ['prod23-image16.png', 2575, 711, 1280, 0, 1295, 711],
  'seongsu-2.jpg': ['prod23-image16.png', 2575, 711, 0, 0, 1280, 711],
  'silk-road-2.jpg': ['prod23-image13.jpg'],
  'silk-road-3.jpg': ['prod23-image14.jpg'],
  'silk-road-4.jpg': ['prod23-image15.png', 701, 784, 0, 393, 701, 391],
  'silk-road-5.jpg': ['prod23-image15.png', 701, 784, 0, 0, 701, 391],
  'waited-1.jpg': ['prod23-image27.png', 695, 730, 0, 0, 695, 364],
  'waited-2.jpg': ['prod23-image26.png', 1313, 1374, 0, 0, 1313, 685],
  'waited-3.jpg': ['prod23-image26.png', 1313, 1374, 0, 685, 1313, 689],
  'waited-4.jpg': ['prod23-image27.png', 695, 730, 0, 364, 695, 366],
};

function workPhoto(file, height, crop = [], eager = false) {
  const source = productionPhotos[file];
  if (!source) return photo(portfolioPhotos[file] ?? file, height, crop, eager);
  const [asset, width, totalHeight, left, top, w, h] = source;
  if (!width) return photo(asset, height, [], eager);

  // Match object-fit: cover for a single scene. Inset the seam to avoid bleed.
  const scale = Math.max(1440 / (w - 4), height / (h - 4));
  return photo(asset, height, [
    100 * width * scale / 1440, 100 * totalHeight * scale / height,
    50 - 100 * (left + w / 2) * scale / 1440,
    50 - 100 * (top + h / 2) * scale / height
  ], eager);
}

// Each work appears once. home is its stable gallery card ID, including
// projects with several original Figma thumbnails. Shared roles use categories.
export const works = [
  { home: 322, ko: '2022 얕은 바다', en: '2022 Shallow Sea', project: 'shallow-sea', file: 'home83-22.jpg', categories: ['spatial'] },
  { home: 318, ko: '2026 대머리였던가 성수', en: '2026 Was Seongsu Bald?', project: 'seongsu-bald', file: 'home83-18.jpg', categories: ['spatial'] },
  { home: 316, ko: '2019 아니 그냥 죽으려고 그래', en: '2019 No, I’m Just Going to Die', project: 'just-going', file: 'home83-16.jpg', categories: ['spatial'] },
  { home: 200, ko: '2026 다시봄', en: '2026 Dasibom', project: 'dasibom', file: '../dasibom-gallery-02.jpg', categories: ['media'] },
  { home: 201, ko: '2025 구리시 미디어아트', en: '2025 Guri Media Art', project: 'guri-2025', file: '../guri-photo-2.jpg', categories: ['media'] },
  { home: 202, ko: '2024 서울라이티움 — 더 오퍼레이터: 노테이티드 휴먼', en: '2024 Seoul Lightium — The Operator: Notated Human', project: 'notated-human', file: 'ex-notated-1.webp', categories: ['media'] },
  { home: 236, ko: '2023 더 오퍼레이터: 프로토타입', en: '2023 The Operator: prototype', project: 'the-operator', file: 'ex-prototype-1.webp', categories: ['media'] },
  { home: 58, ko: '2023 코드: 정체성의 발현', en: '2023 Code: Exposing Identity', project: 'code-platform-l', file: 'f0c863c501c17583.png', categories: ['media'] },
  { home: 203, ko: '2023 인공 그림자', en: '2023 Artificial Shadow', project: 'code-gallery-sejul', file: '../work-sejul-room.png', categories: ['media'] },
  { home: 204, ko: '2023 송정벚꽃축제', en: '2023 Songjeong Cherry Blossom Festival', project: 'songjeong-2023', file: 'songjeong-2023-06.jpg', categories: ['media'] },
  { home: 205, ko: '2023 의정부 궁촌교 미디어아트', en: '2023 Uijeongbu Gungchon Bridge Media Art', project: 'gungchon-bridge', file: 'yhc-gungchon-02.png', cover: 'gungchon-cool.jpg', categories: ['media'] },
  { home: 206, ko: '2022 디스오리엔트: 링귤래리티', en: '2022 Disorient: Ringularity', project: 'ringularity', file: 'yhc-ringularity-01.jpg', categories: ['media'] },
  { home: 54, ko: '2022 코드: 내재된 정체성', en: '2022 Code: inherent identity', project: 'code-inherent-identity', file: 'da69777b035e7b51.png', categories: ['media'] },
  { home: 207, ko: '2022 렌더아웃풋', en: '2022 Render Output', project: 'render-output', file: 'ex79-forest-02.jpg', categories: ['media'] },
  { home: 261, ko: '2021 디스오리엔트: 에르고스피어', en: '2021 Disorient: Ergo-Sphere', project: 'ergosphere', file: 'yhc-ergo-05.jpg', categories: ['media', 'production'] },
  { home: 209, ko: '2024 서울시예술단 가을음악회', en: '2024 Seoul Metropolitan Arts Troupes Autumn Concert', project: 'seoul-autumn-concert', file: '서울시예술단 가을음악회 (2024)무대 조감도 1.jpeg', categories: ['production', 'spatial'] },
  { home: 210, ko: '2024 프릴리베베', en: '2024 Frilly Bebe', project: 'frilly-bebe', file: 'frilly-bebe-01.jpg', categories: ['production'] },
  { home: 211, project: 'chang3-archive', ko: '2023 창3동 도시재생아카이빙', en: '2023 Chang 3-dong Urban Regeneration Archive', categories: ['production'] },
  { home: 212, project: 'yongsan-smart-city', ko: '2023 용산구 스마트도시 부서별 성과', en: '2023 Yongsan Smart City Department Results', categories: ['production'] },
  { home: 213, project: 'uijeongbu-smart-city', ko: '2023 의정부 스마트도시', en: '2023 Uijeongbu Smart City', categories: ['production'] },
  { home: 214, ko: '2023 개발×사경 매칭데이', en: '2023 Development × Social Economy Matching Day', categories: ['production'] },
  { home: 215, ko: '2023 양천구 신월3동 스마트리빙랩', en: '2023 Yangcheon-gu Sinwol 3-dong Smart Living Lab', project: 'sinwol-lab', file: 'sinwol-lab-02.jpg', categories: ['production'] },
  { home: 216, ko: '2023 충남 다회용기', en: '2023 Chungnam Reusable Containers', project: 'chungnam-reuse', file: '../chungnam-reuse-gallery-02.jpg', categories: ['production'] },
  { home: 217, ko: '2022 종로구 수어통역 사인커넥트', en: '2022 Jongno Sign Language Interpretation Sign Connect', categories: ['production'] },
  { home: 218, project: 'gugak-artist-lab', ko: '2021 창부애가', en: '2021 Changbu Aega', categories: ['production'] },
  { home: 252, ko: '2021 정책주간지 공감', en: '2021 Gonggam Weekly Policy Magazine', project: 'gonggam', file: 'gonggam-notext.png', zoom: 145, cover: 'gonggam-1.jpg', categories: ['production'] },
  { home: 253, ko: '2021 광주 아시아문화지도 실크로드, 혜초의 길', en: '2021 Gwangju — Silk Road: The Road of Haecho', project: 'silk-road', file: 'haecho-hd-01.jpg', zoom: 118, categories: ['production'] },
  { home: 254, ko: '2021 사근동 도시재생 아카이빙', en: '2021 Sageun Urban Regeneration Archive', project: 'sageun-documentary', file: 'sageun-archive-03.png', categories: ['production'] },
  { home: 237, ko: '2022 <렌더아웃풋 #1>', en: '2022 <Render Output #1>', project: 'render-output', file: 'ex79-forest-01.jpg', categories: ['spatial', 'media'] },
  { home: 219, ko: '2022 <공간, 기억, 사람> 무대·공간 디자인', en: '2022 <Space, Memory, People> — Stage & Spatial Design', categories: ['spatial'] },
  { home: 220, ko: '2021 미디어아트 체험관 <루카치키> 프로그래밍', en: '2021 <Lukachiki> Media Art Experience — Programming', project: 'lukachiki', file: 'ex79-lukachiki-01.jpg', categories: ['spatial', 'media'] },
  { home: 221, ko: '2021 <콘텐츠임팩트> 에르고스피어 연출·디자인', en: '2021 <Content Impact> — Ergo-sphere Direction & Design', project: 'ergosphere', file: 'yhc-ergo-06.jpg', categories: ['spatial', 'media'] },
  { home: 222, ko: '2021 <코드: 정체성의 기록> 총괄', en: '2021 <Code: Register of Identity> — Direction', project: 'code-register', file: 'yhc-register-01.jpg', categories: ['spatial', 'media'] },
  { home: 223, ko: '2021 무용극 <춤의 정원> 무대영상디자인', en: '2021 <Garden of Dance> — Stage Visual Design', project: 'garden-of-dance-2021', file: 'garden-of-dance-2021-02.jpg', categories: ['spatial'] },
  { home: 225, ko: '2021 <청소의 원리> 무대·영상 디자인', en: '2021 <The Principle of Cleaning> — Stage & Visual Design', project: 'cleaning', file: 'cleaning-stage-03.jpg', zoom: 128, categories: ['spatial', 'production'] },
  { home: 226, ko: '2020 연극 <연애차사> 무대연출', en: '2020 <Love Messenger> — Stage Direction', project: 'love-messenger', file: '../love-messenger-gallery-01.jpg', categories: ['spatial'] },
  { home: 227, ko: '2020 뮤지컬 <코드네임> 무대디자인', en: '2020 Musical <Code Name> — Stage Design', project: 'code-name', file: '코드네임_02_작음.jpg', cover: '코드네임_무대사진_05.jpg', categories: ['spatial'] },
  { home: 228, ko: '2017 한양대학교 예술극장 리모델링 디자인 총괄', en: '2017 Hanyang University Arts Theater — Renovation Design', categories: ['spatial'] },
  { home: 229, ko: '2023 더 오퍼레이터: 노테이티드 휴먼 — 한전아트센터', en: '2023 The Operator: Notated Human — KEPCO Art Center', project: 'notated-human', file: 'yhc-notated-kepco-01.jpg', cover: 'yhc-notated-kepco-03.jpg', categories: ['spatial'] },
  { home: 230, ko: '2024 한국콘텐츠진흥원', en: '2024 Korea Creative Content Agency', categories: ['spatial'] },
  { home: 231, ko: '2024 더 오퍼레이터 시리즈 1 — 서울라이티움', en: '2024 The Operator Series 1 — Seoul Lightium', project: 'operator-lightium-one', file: 'ex79-lightium-one-02.jpg', categories: ['spatial'] },
  { home: 232, ko: '2024 더 오퍼레이터 시리즈 2 — 서울라이티움', en: '2024 The Operator Series 2 — Seoul Lightium', project: 'notated-human', file: 'ex-notated-3.webp', cover: 'notated-lightium-01.jpg', categories: ['spatial'] },
  { home: 233, ko: '2026 방랑자 (공연)', en: '2026 Bangrangja (Performance)', project: 'bangrangja', file: '../bangrangja-gallery-06.jpg', categories: ['spatial'] },
  { home: 234, ko: '2025 소년소녀백서 (공연)', en: '2025 Sonyeon Sonyeo Baekseo (Performance)', project: 'sonyeon-sonyeo-baekseo', file: 'sonyeon-sonyeo-baekseo-02.jpg', categories: ['spatial'] },
  { home: 238, ko: '2022 어메이징', en: '2022 A-maze-ing', project: 'a-maze-ing', file: '../a-maze-ing-gallery-02.jpg', categories: ['contribution'] },
  { home: 239, ko: '2022 뮤지컬 <유진과 유진> 무대디자인', en: '2022 Musical <Eugene & Eugene> — Stage Design', project: 'eugene', file: 'eugene-stage-02.jpg', categories: ['contribution'] },
  { home: 240, ko: '2021 <신명: 무감서다> 공간·파빌리온 디자인', en: '2021 <Shinmyeong: Mugamseoda> — Spatial & Pavilion Design', project: 'shinmyeong-mugamseoda', file: 'yhc-mugamseoda-02.jpg', categories: ['contribution'] },
  { home: 241, ko: '2021 광주 디자인 비엔날레 신명 공간기획·디자인', en: '2021 Gwangju Design Biennale — Shinmyeong Spatial Design', project: 'shinmyeong-gwangju', file: 'yhc-shinmyeong-gwangju-02.jpg', categories: ['contribution'] },
  { home: 242, ko: '2021 ACC 디자인 포커스 〈신명: 무감서다〉 공간 디자인', en: '2021 ACC Design Focus — Shinmyeong: Mugamseoda — Spatial Design', project: 'acc-focus', file: '../shinmyeong-cover.png', categories: ['contribution'] },
  { home: 243, ko: '2021 내일의 예술展 〈신명〉 공간 디자인', en: '2021 Art of Tomorrow — Shinmyeong — Spatial Design', project: 'art-tomorrow', file: 'art-tomorrow-06.jpg', categories: ['contribution'] },
  { home: 244, ko: '2021 뮤지컬 <유진과 유진> 무대디자인', en: '2021 Musical <Eugene & Eugene> — Stage Design', project: 'eugene', file: 'eugene-stage-05.jpg', categories: ['contribution'] },
  { home: 245, ko: '2021 뮤지컬 <술루우수우> 무대디자인', en: '2021 Musical <Sulluusu> — Stage Design', project: 'sulluusu', file: 'sulluusu-stage-03.jpg', categories: ['contribution'] },
  { home: 246, ko: '2021 서울대학교병원 멀티-시네마월', en: '2021 Seoul National University Hospital Multi-Cinema Wall', project: 'four-seasons', file: 'ex-seasons-1.webp', categories: ['media', 'production'] },
  { home: 247, ko: '2020 다원예술 <굿, 트랜스 그리고 신명> 공간디자인', en: '2020 <Gut, Trance and Shinmyeong> — Spatial Design', project: 'gut-trance', file: 'gut-trance-stage-02.jpg', categories: ['contribution'] },
  { home: 248, ko: '2019 대구연경지구 통합학교 설계공모 당선', en: '2019 Daegu Yeongyeong Integrated School — Competition Winner', categories: ['contribution'] },
  { home: 255, ko: '2021 SWRY — 웨이티드 뮤직비디오 예술감독', en: '2021 SWRY — WAITED Music Video, Art Direction', project: 'waited', file: 'waited-3.jpg', categories: ['production'] },
  { home: 256, ko: '아티스트 토크 (브랜딩)', en: 'Artist Talk (Branding)', project: 'artist-talk', file: 'artist-talk-3.jpg', categories: ['production'] },
  { home: 257, ko: '뮤지컬 잃어버린 얼굴 1895 메이킹 필름', en: 'Lost Face of a Musical 1895 Making Film', project: 'lost-face', file: 'lost-face-7.jpg', zoom: 145, categories: ['production'] },
  { home: 258, ko: '론 디거', en: 'Lone Digger', project: 'lone-digger', file: '16315cfeac50106a.png', cover: 'prod23-image28.jpg', categories: ['production'] },
  { home: 259, ko: '2021 국악 아티스트 랩', en: '2021 Gugak Artist Lab', project: 'gugak-artist-lab', file: '884e46ad8c0e5b88.png', categories: ['production'] },
  { home: 260, ko: '2021 성수 도시재생 미디어아트 페스티벌 〈성수 실크로드〉', en: '2021 Seongsu Urban Regeneration Media Art Festival 〈Seongsu Silk Road〉', project: 'seongsu', file: 'seongsu-facade-01.jpg', categories: ['media', 'production'] },
  { home: 249, ko: '당신을 위한 사계절', en: '4 SEASONS FOR YOU', project: 'four-seasons', file: 'ex-seasons-2.webp', cover: 'ex-seasons-7.webp', categories: ['media'] },
  { home: 250, ko: '인공 숲 (서울)', en: 'ARTIFICIAL FOREST (SEOUL)', project: 'artificial-forest', file: 'ex-forest-1.webp', categories: ['media'] },
  { home: 251, ko: '퍼스널 미디어아트 테스트', en: 'PERSONAL MEDIA ART TEST', project: 'personal-media-art-test', file: 'ex-personal-2.webp', cover: 'ex-personal-1.webp', categories: ['media'] },
];

const year = work => Number(work.en.match(/^20\d{2}\b/)?.[0]) || 0;
// Work only. Set enabled to false to restore a group's individual cards.
// Keep original entries intact for the homepage and independent rollback.
const workGroups = {
  'four-seasons': { enabled: true, primary: 249, en: '2021 4 Seasons for You — Seoul National University Hospital', ko: '2021 당신을 위한 사계절 — 서울대학교병원 멀티시네마월' },
  'render-output': { enabled: true, primary: 207 },
  'notated-human': { enabled: true, primary: 232, en: '2024 The Operator Series 2 — Notated Human', ko: '2024 더 오퍼레이터 시리즈 2 — 노테이티드 휴먼' },
  'ergosphere': { enabled: true, primary: 261, en: '2021 Disorient: Ergo-Sphere — Content Impact', ko: '2021 콘텐츠임팩트 — Disorient: 에르고스피어' },
};
const workAliases = new Map();
const listing = works.filter(work => {
  const group = workGroups[work.project];
  if (!group?.enabled || group.primary === work.home) return true;
  workAliases.set('work-' + work.home, 'work-' + group.primary);
  return false;
}).map(work => {
  const group = workGroups[work.project];
  if (!group?.enabled) return work;
  const categories = works.filter(item => item.project === work.project).flatMap(item => item.categories);
  return { ...work, en: group.en ?? work.en, ko: group.ko ?? work.ko, categories: [...new Set(categories)] };
});
const workFrames = { all: listing.sort((a, b) => year(b) - year(a)) };
for (const work of workFrames.all) {
  for (const category of work.categories) (workFrames[category] ??= []).push(work);
}

export function renderWork(content, korean) {
  const query = korean ? '&lang=ko' : '';
  const home = korean ? './?lang=ko#work' : './#work';
  content.innerHTML = `
    <div class="work-toolbar">${backLink(home, korean ? '홈으로' : 'Back to home')}
      <div class="work-filters" aria-label="Project categories">
        <button type="button" data-category="all" aria-controls="work-list" aria-pressed="true">All</button>
        <button type="button" data-category="media" aria-controls="work-list" aria-pressed="false">Media art</button>
        <button type="button" data-category="production" aria-controls="work-list" aria-pressed="false">Production</button>
        <button type="button" data-category="spatial" aria-controls="work-list" aria-pressed="false">Spatial design</button>
        <button type="button" data-category="contribution" aria-controls="work-list" aria-pressed="false">Contribution</button>
      </div>
    </div>
    <canvas class="work-trail" aria-hidden="true"></canvas>
    <div class="work-list" id="work-list" aria-label="Works"></div>`;
  const filters = content.querySelector('.work-filters');
  const buttons = [...filters.querySelectorAll('[data-category]')];
  const list = content.querySelector('.work-list');
  // A shared displacement map bows the image and its edges together.
  const ramp = document.createElement('canvas');
  ramp.width = 256;
  ramp.height = 2;
  const ctx = ramp.getContext('2d');
  for (let x = 0; x < ramp.width; x++) {
    const t = 2 * x / (ramp.width - 1) - 1;
    ctx.fillStyle = `rgb(128,${Math.round(255 * t * t)},0)`;
    ctx.fillRect(x, 0, 1, 2);
  }
  list.insertAdjacentHTML('beforebegin', `
    <svg width="0" height="0" aria-hidden="true" style="position:absolute">
      <filter id="work-bow" x="0%" y="-8%" width="100%" height="116%" color-interpolation-filters="sRGB">
        <feImage href="${ramp.toDataURL()}" preserveAspectRatio="none" result="curve"/>
        <feDisplacementMap in="SourceGraphic" in2="curve" xChannelSelector="R" yChannelSelector="G" scale="0"/>
      </filter>
    </svg>`);
  const displacement = content.querySelector('#work-bow feDisplacementMap');
  const visibleCards = new Set();
  const observer = new IntersectionObserver(entries => {
    for (const {target: card, isIntersecting} of entries) {
      if (isIntersecting) visibleCards.add(card);
      else {
        visibleCards.delete(card);
        card.style.removeProperty('filter');
        card.style.removeProperty('transform');
      }
    }
  }, { rootMargin: '80px 0px' });

  // Follow actual page movement, including native trackpad and touch momentum.
  let lastY = scrollY, lastTime = performance.now(), bend = 0, bendFrame;
  function drawBend(time) {
    bendFrame = undefined;
    const dt = Math.max(4, Math.min(34, time - lastTime));
    const speed = (scrollY - lastY) / dt;
    lastTime = time;
    lastY = scrollY;
    // Narrow the passing cards most at the viewport center.
    const goal = Math.tanh(speed / 2.6);
    bend += (goal - bend) * (1 - Math.exp(-dt / (speed ? 38 : 90)));
    if (reduceMotion.matches || (!speed && Math.abs(bend) < .003)) bend = 0;
    const halfHeight = innerHeight / 2;
    const centers = Array.from(visibleCards, card => {
      const rect = card.getBoundingClientRect();
      return [card, Math.tanh((rect.top + rect.height / 2 - halfHeight) / halfHeight)];
    });
    displacement.setAttribute('scale', (bend * list.clientWidth * .01).toFixed(2));
    const filter = bend ? 'url("#work-bow")' : '';
    for (const [card, center] of centers) {
      const strength = Math.abs(bend);
      const width = 1 - strength * (.068 - .032 * center ** 2);
      const tilt = strength * center * 5;
      card.style.transform = bend
        ? `perspective(1300px) rotateX(${tilt.toFixed(3)}deg) scaleX(${width.toFixed(5)})`
        : '';
      if (card.style.filter !== filter) card.style.filter = filter;
    }
    if (bend) bendFrame = requestAnimationFrame(drawBend);
  }
  window.addEventListener('scroll', () => {
    if (reduceMotion.matches) { lastY = scrollY; return; }
    bendFrame ??= requestAnimationFrame(drawBend);
  }, { passive: true });

  // Keep fractional movement across frames, including small momentum events.
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let position, target, previousTime, frameId;
  function resetMotion() {
    cancelAnimationFrame(frameId);
    frameId = undefined;
  }
  function advance(time) {
    const dt = Math.max(1, Math.min(50, time - previousTime));
    previousTime = time;
    // Cover 10% of the remaining distance per 60 Hz frame at any refresh rate.
    position += (target - position) * (1 - Math.pow(.9, dt * 60 / 1000));
    const done = Math.abs(position - target) < .25;
    window.scrollTo({top: done ? target : position, behavior: 'instant'});
    if (done) return resetMotion();
    frameId = requestAnimationFrame(advance);
  }
  window.addEventListener('wheel', event => {
    const mode = event.deltaMode;
    const dy = event.deltaY;
    if (event.defaultPrevented || !event.cancelable || event.ctrlKey || event.metaKey ||
        event.shiftKey || !dy || Math.abs(event.deltaX) >= Math.abs(dy) ||
        mode === 2 || reduceMotion.matches) return resetMotion();

    if (frameId == null || (target - position) * dy < 0) {
      position = target = window.scrollY;
    }
    const limit = document.documentElement.scrollHeight - innerHeight;
    target = Math.max(0, Math.min(limit, target + dy * (mode === 1 ? 18 : 1)));
    if (target === position) return resetMotion();
    event.preventDefault();
    if (frameId == null) {
      previousTime = performance.now() - 12;
      frameId = requestAnimationFrame(advance);
    }
  }, {passive: false});
  for (const name of ['keydown', 'pointerdown', 'touchstart', 'resize']) {
    window.addEventListener(name, resetMotion, {passive: true});
  }
  reduceMotion.addEventListener('change', resetMotion);

  function renderCategory(category) {
    resetMotion();
    observer.disconnect();
    visibleCards.clear();
    const frames = workFrames[category];
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.category === category)));
    list.dataset.category = category;
    if (!frames.length) {
      list.innerHTML = `<p class="work-empty" role="status">${korean ? '등록된 작품이 없습니다.' : 'No projects in this category yet.'}</p>`;
      return;
    }
    list.innerHTML = frames.map((frame, index) => {
      const { file: original, cover: file = original, project, photo: photoId, crop = [], home } = frame;
      const title = cardTitle(korean && frame.ko ? frame.ko : frame.en);
      const safeTitle = title.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
      const href = projects[project] ? `id=${project}` : photoId ? `photo=${photoId}` : null;
      const image = !frame.cover && frame.zoom
        ? photo(file, 810, [frame.zoom, frame.zoom, (100 - frame.zoom) / 2, 0], index === 0)
        : file
        ? workPhoto(file, 810, crop, index === 0)
        : '<div class="work-card-placeholder" aria-hidden="true"></div>';
      return href
        ? `<a class="work-card" id="work-${home}" href="./project.html?${href}${home === 229 ? '&venue=kepco' : ''}${query}" data-title="${safeTitle}" aria-label="${safeTitle}">${image}<span class="work-card-title"${file ? '' : ' style="opacity:1;transform:none"'}></span></a>`
        : `<div class="work-card" id="work-${home}" role="img" data-title="${safeTitle}" aria-label="${safeTitle}">${image}<span class="work-card-title" style="opacity:1;transform:none"></span></div>`;
    }).join('');
    for (const card of list.querySelectorAll('.work-card')) {
      card.querySelector('.work-card-title').textContent = card.dataset.title;
      observer.observe(card);
    }
    list.querySelectorAll('.work-card .page-photo img').forEach(image => {
      image.addEventListener('error', () => {
        const placeholder = document.createElement('div');
        placeholder.className = 'work-card-placeholder';
        placeholder.setAttribute('aria-hidden', 'true');
        const photo = image.closest('.page-photo');
        photo.replaceWith(placeholder);
      }, { once: true });
    });
  }
  const initial = new URL(location.href).searchParams.get('category');
  renderCategory(Object.hasOwn(workFrames, initial) ? initial : 'all');
  if (/^#work-\d+$/.test(location.hash)) {
    const anchor = location.hash.slice(1);
    document.getElementById(workAliases.get(anchor) ?? anchor)?.scrollIntoView({ block: 'center', behavior: 'instant' });
  }
  buttons.forEach(button => button.addEventListener('click', () => {
    const category = button.dataset.category;
    const url = new URL(location.href);
    url.hash = '';
    if (category === 'all') url.searchParams.delete('category');
    else url.searchParams.set('category', category);
    history.replaceState(null, '', url);
    renderCategory(category);
  }));

  if (matchMedia('(pointer:fine) and (prefers-reduced-motion:no-preference)').matches) {
    const canvas = content.querySelector('canvas');
    const context = canvas.getContext('2d');
    if (!context) return;
    const points = [];
    let frame;
    // Avoid repainting the full cursor canvas during wheel scrolling.
    let pauseUntil = 0;
    addEventListener('scroll', () => {
      pauseUntil = performance.now() + 100;
      if (frame == null) return;
      cancelAnimationFrame(frame);
      frame = undefined;
      points.length = 0;
      context.clearRect(0, 0, innerWidth, innerHeight);
    }, { passive: true });
    function draw(time) {
      frame = undefined;
      while (points.length && points[0].time < time - 420) points.shift();
      context.clearRect(0, 0, innerWidth, innerHeight);
      const selected = filters.querySelector('[aria-pressed="true"]');
      context.strokeStyle = getComputedStyle(selected).getPropertyValue('--category-color').trim();
      context.lineWidth = 1.25;
      context.lineCap = 'round';
      for (let index = 1; index < points.length; index++) {
        context.globalAlpha = Math.max(0, 1 - (time - points[index].time) / 420);
        context.beginPath();
        context.moveTo(points[index - 1].x, points[index - 1].y);
        context.lineTo(points[index].x, points[index].y);
        context.stroke();
      }
      if (points.length) frame = requestAnimationFrame(draw);
    }
    function sizeCanvas() {
      const scale = Math.min(devicePixelRatio, 1.5);
      canvas.width = innerWidth * scale;
      canvas.height = innerHeight * scale;
      context.setTransform(scale, 0, 0, scale, 0, 0);
      points.length = 0;
    }
    sizeCanvas();
    addEventListener('resize', sizeCanvas);
    document.addEventListener('pointermove', event => {
      if (event.pointerType !== 'mouse' || performance.now() < pauseUntil) return;
      points.push({ x: event.clientX, y: event.clientY, time: performance.now() });
      frame ??= requestAnimationFrame(draw);
    }, { passive: true });
  }
}

export function renderProject(content, korean, url) {
  const requestedId = url.searchParams.get('id');
  const id = requestedId === 'ss-silk-road' ? 'seongsu' : requestedId === 'project-name' ? 'seoul-autumn-concert' : requestedId;
  const legacyId = ['lone-digger', 'lost-face', 'lone-digger', 'waited', 'gonggam'][url.searchParams.get('still')];
  const artwork = columns.flat().find(([number, file]) => file && String(number) === url.searchParams.get('photo'));
  const project = Object.hasOwn(projects, id) ? projects[id] : projects[legacyId] ?? projects[artwork?.[4]];
  const query = korean ? '?lang=ko' : '';
  const fromHome = url.searchParams.get('from') === 'home';
  const category = project?.production ? `${query ? '&' : '?'}category=production` : '';
  const work = !fromHome && (project || artwork) ? `./work.html${query}${category}` : `./${query}#work`;
  const back = backLink(work, korean ? '작품 목록으로' : 'Back to work');
  content.addEventListener('click', event => {
    if (!event.target.closest('.page-back') || !document.referrer || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const originPage = new URL(document.referrer);
    const targetPage = new URL(work, url);
    if (originPage.origin !== targetPage.origin || originPage.pathname !== targetPage.pathname) return;
    event.preventDefault();
    history.back();
  });
  if (!project && !artwork) {
    content.innerHTML = `<div class="project-empty">${back}<h1>${korean ? '작품을 찾을 수 없습니다.' : 'Project unavailable'}</h1></div>`;
    return;
  }
  if (!project) {
    const [, file, height, title] = artwork;
    document.title = `${title} | YHC GROUP`;
    content.innerHTML = `<div class="project-hero">${workPhoto(file, Math.min(960, Math.max(620, height * 3)), [], true)}${back}</div><div class="project-article"><h1>${title}</h1></div>`;
    document.body.classList.add('photo-detail');
    return;
  }
  content.dataset.project = id;
  const kepco = id === 'notated-human' && url.searchParams.get('venue') === 'kepco';
  const [hero, ...photos] = kepco
    ? [...project.media.slice(2), ...project.media.slice(0, 2)]
    : project.media;
  const projectTitle = korean && project.titleKo ? project.titleKo : project.title;
  const [file, height, ...crop] = hero ?? [];
  const priorWork = workFrames.contribution.some(item => item.project === id && item.home !== 248);
  const credits = priorWork
    ? [...project.credits, ['Completed while at', 'easthug']]
    : project.credits;
  const renderPhoto = ([image, height, ...crop]) => workPhoto(image, height, crop);
  let lead = file ? workPhoto(file, height, crop, true) : '';
  if (project.heroVideo) {
    photos.unshift(hero);
    lead = `<video src="${project.heroVideo}" preload="auto" aria-label="${projectTitle}" autoplay muted loop playsinline disablepictureinpicture></video>`;
  }
  document.title = `${projectTitle.replaceAll('\n', ' ')} | YHC GROUP`;
  document.body.classList.toggle('production-detail', project.production);
  content.innerHTML = `
    <div class="project-hero${lead ? '' : ' project-hero-text'}">${lead}${back}</div>
    <div class="project-article" style="--article-height:${project.articleHeight}">
      <div><h1>${projectTitle.replaceAll('\n', '<br>')}</h1>
        <dl>${credits.map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join('')}</dl>
      </div>
      ${project.info.length ? `<div class="project-info">${project.info.map(([label, value]) => `<section><h2>${label}</h2><p>${value}</p></section>`).join('')}</div>` : ''}
    </div>
    ${photos.map(renderPhoto).join('')}
    ${project.closingVideo ? `<video src="${project.closingVideo}" aria-label="${projectTitle}" autoplay muted playsinline loop disablepictureinpicture style="display:block;width:min(100%,1280px,156.444svh);margin:auto;aspect-ratio:16/9;pointer-events:none"></video>` : ''}`;
  const callout = document.querySelector('.contact-callout');
  callout.style.setProperty('--footer-height', project.footerHeight);
  if (project.production && korean) {
    callout.querySelector('h2').textContent = '프로젝트 문의하기';
    callout.querySelector('p').textContent = '아이디어를 공간의 경험으로 구현합니다.';
  }
}
