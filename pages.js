
  import { columns } from './gallery.js';
import { projects } from './projects.js';
import { clientLogos } from './about-logos.js';

function photo(file, height, crop = [], eager = false) {
  const style = crop.length ? ` style="width:${crop[0]}%;height:${crop[1]}%;left:${crop[2]}%;top:${crop[3]}%"` : '';
  return `<figure class="page-photo" style="--photo-height:${height}"><img src="./assets/${file}" alt="" decoding="async"${eager ? '' : ' loading="lazy"'}${style}></figure>`;
}

function backLink(href, label) {
  return `<a class="page-back" href="${href}" aria-label="${label}"><span aria-hidden="true"></span></a>`;
}

export function renderAbout(content, korean) {
  const logos = clientLogos.map(([left, top, width, height, x, y, w, h]) =>
    `<span style="left:${left / 10.9}%;top:${top / 3.085}%;width:${width / 10.9}%;height:${height / 3.085}%"><img src="./assets/3b46631e5d006ed6.png" alt="" loading="lazy" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%"></span>`
  ).join('');
  content.innerHTML = `
    <header class="about-title"><h1>Space-based startup &amp; media art group</h1>
      <p lang="ko">YHC GROUP(와이에이치씨 그룹)은 공간감각을 기반으로 다양한 콘텐츠를 설계하고 문화를 디자인하고 있습니다.</p>
    </header>
    ${photo('46176a382b3c39f3.png', 810, [], true)}
    <div class="about-statement">
      <p>${korean ? '예술과 기술이 융합된 콘텐츠를 자체 개발, 연구하고 있으며, 공간에 특화된 콘텐츠를 기획하고 제작하고 있습니다.' : 'YHC GROUP designs <strong>cultural experiences</strong> and <strong>media content</strong> grounded in a <strong>unique sense of space.</strong>'}</p>
      <ul aria-label="Disciplines"><li>Media art</li><li>Production</li><li>Contribution</li><li>Branding</li><li>Spatial design</li><li>Visual</li><li>Motion</li><li>Architecture</li></ul>
    </div>
    ${photo('f0c863c501c17583.png', 867)}
    <div class="about-fields">
      <section><h2>Clients</h2><p>${korean ? '브랜드의 가치와 이야기를 새로운 전시와 공간, 콘텐츠 경험으로 확장합니다.' : 'We collaborate with brands, cultural institutions, and public organizations to create experiences shaped for each space.'}</p></section>
      <section><h2>Industries</h2><p>${korean ? '전시·공연·미디어아트부터 공간·브랜딩·콘텐츠 디자인까지 다양한 경험을 만듭니다.' : 'We work across culture, art, technology, public space, and brand experiences.'}</p></section>
    </div>
    <div class="about-clients" role="img" aria-label="YHC Group client logos">${logos}</div>
    ${photo('640034ae7abebf86.png', 874, [100, 134.36, 0, -26.84])}
    <section class="about-method" lang="en"><h2>How we do it</h2>
      <p>We Explore The Intersection Of Art, Technology, And Space To Create New Forms Of Experience. From Architecture And Performance To Video And AI, Our Multidisciplinary Team Plans And Produces Content Designed Specifically For Each Space.</p>
    </section>
    ${korean ? `<div class="about-pair">${photo('efb8f47267202895.png', 1440)}${photo('4549d75feab5dd40.png', 1922)}</div>` : photo('da69777b035e7b51.png', 808)}
  `;
}

const workFrames = {
  media: [
    ['81031c44063fb909.png', 'The Operator: #1 Prototype', 'the-operator', [128.39, 1030.05, -14.21, -291.28]],
    ['4ef6b4de69dd965f.png', 'Artificial Shadow — Gallery Sejul', 'code-gallery-sejul'],
    ['46176a382b3c39f3.png', 'The Operator: #2 Notated Human', 'notated-human'],
    ['f0c863c501c17583.png', 'CODE: Exposing Identity — Platform-L', 'code-platform-l'],
    ['da69777b035e7b51.png', 'CODE: inherent identity', 'code-inherent-identity'],
    ["four-seasons-for-you-1.jpg", "4 SEASONS FOR YOU", "four-seasons-for-you"],
    ["ss-silk-road-1.jpg", "SS SILK ROAD", "ss-silk-road"],
    ["code-register-of-identity-1.jpg", "CODE: REGISTER OF IDENTITY", "code-register-of-identity"],
    ["artificial-forest-seoul-1.jpg", "ARTIFICIAL FOREST (SEOUL)", "artificial-forest-seoul"],
    ["disorient-ringularity-1.jpg", "DISORIENT: RINGULARITY", "disorient-ringularity"],
    ["personal-media-art-test-1.jpg", "PERSONAL MEDIA ART TEST", "personal-media-art-test"]
  ],
  production: [
    ['artist-talk-1.jpg', 'Artist Talk (Branding)', 'artist-talk'],
    ['c052019f50cde082.png', 'Lost Face of a Musical 1895 Making Film', 'lost-face'],
    ['8baaa95bea56c5da.png', 'Lone Digger', 'lone-digger'],
    ['0f5c97da916f6f2d.png', 'Waited', 'waited'],
    ['d8b007724e6beed8.png', '공감 2021', 'gonggam'],
    ['aa234feff59983e1.png', 'Sageun Archiving Documentary', 'sageun-documentary'],
    ['884e46ad8c0e5b88.png', '2021 Gugak Artist Lab', 'gugak-artist-lab'],
    ['silk-road-1.jpg', 'Asia Culture Map — Silk Road', 'silk-road'],
    ['seongsu-1.jpg', 'Seongsu Silk Road', 'seongsu'],
    ['ergosphere-1.jpg', 'disorient: Ergosphere', 'ergosphere']
  ],
  spatial: [],
  contribution: []
};

export function renderWork(content, korean) {
  const query = korean ? '&lang=ko' : '';
  const home = korean ? './?lang=ko#work' : './#work';
  content.innerHTML = `
    <div class="work-toolbar">${backLink(home, korean ? '홈으로' : 'Back to home')}
      <div class="work-filters" aria-label="Project categories">
        <button type="button" data-category="media" aria-controls="work-list" aria-pressed="true">Media art</button>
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
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let cardFrame;
  let cards = [];

  function updateCards() {
    cardFrame = undefined;
    for (const card of cards) {
      const { top, height } = card.getBoundingClientRect();
      const distance = (top + height * .5 - innerHeight * .52) / (innerHeight * .7);
      const tilt = reducedMotion.matches ? 0 : Math.max(-1, Math.min(1, distance));
      const edge = Math.abs(tilt);
      card.style.setProperty('--card-pitch', `${tilt * -8}deg`);
      card.style.setProperty('--card-y', `${tilt * 14}px`);
      card.style.setProperty('--card-scale', 1 - edge * .027);
      card.style.setProperty('--image-scale', 1 + edge * .055);
      card.style.setProperty('--image-shift', `${tilt * 9}px`);
    }
  }

  function queueCards() {
    cardFrame ??= requestAnimationFrame(updateCards);
  }

  addEventListener('scroll', queueCards, { passive: true });
  addEventListener('resize', queueCards);
  reducedMotion.addEventListener('change', queueCards);
  list.addEventListener('pointermove', event => {
    const card = event.target.closest('.work-card');
    if (!card || event.pointerType !== 'mouse' || reducedMotion.matches) return;
    const { left, top, width, height } = card.getBoundingClientRect();
    card.style.setProperty('--pointer-yaw', `${((event.clientX - left) / width - .5) * 5}deg`);
    card.style.setProperty('--pointer-pitch', `${((event.clientY - top) / height - .5) * -4}deg`);
  });
  list.addEventListener('pointerout', event => {
    const card = event.target.closest('.work-card');
    if (!card || card.contains(event.relatedTarget)) return;
    card.style.removeProperty('--pointer-yaw');
    card.style.removeProperty('--pointer-pitch');
  });

  function renderCategory(category) {
    const frames = workFrames[category];
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.category === category)));
    list.dataset.category = category;
    if (!frames.length) {
      list.innerHTML = `<p class="work-empty" role="status">${korean ? '등록된 작품이 없습니다.' : 'No projects in this category yet.'}</p>`;
      cards = [];
      return;
    }
    list.innerHTML = frames.map(([file, title, id, crop = []], index) => {
      const href = id ? `id=${id}` : `still=${index}`;
return file ? `<a class="work-card" href="./project.html?${href}${query}" aria-label="${title}">${photo(file, 810, crop, index === 0)}<span class="work-card-title">${title}</span></a>` : `<div class="work-card" role="img" aria-label="${title}"><div class="work-card-placeholder" aria-hidden="true"></div><span class="work-card-title">${title}</span></div>`;    }).join('');
    cards = [...list.querySelectorAll('.work-card')];
    queueCards();
  }
  const initial = new URL(location.href).searchParams.get('category');
  renderCategory(Object.hasOwn(workFrames, initial) ? initial : 'media');
  buttons.forEach(button => button.addEventListener('click', () => {
    const category = button.dataset.category;
    const url = new URL(location.href);
    if (category === 'media') url.searchParams.delete('category');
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
      const scale = devicePixelRatio;
      canvas.width = innerWidth * scale;
      canvas.height = innerHeight * scale;
      context.setTransform(scale, 0, 0, scale, 0, 0);
      points.length = 0;
    }
    sizeCanvas();
    addEventListener('resize', sizeCanvas);
    document.addEventListener('pointermove', event => {
      if (event.pointerType !== 'mouse') return;
      points.push({ x: event.clientX, y: event.clientY, time: performance.now() });
      frame ??= requestAnimationFrame(draw);
    }, { passive: true });
  }
}

export function renderProject(content, korean, url) {
  const id = url.searchParams.get('id');
  const legacyId = ['lone-digger', 'lost-face', 'lone-digger', 'waited', 'gonggam'][url.searchParams.get('still')];
  const project = Object.hasOwn(projects, id) ? projects[id] : projects[legacyId];
  const still = url.searchParams.get('still');
  const frame = /^[0-4]$/.test(still ?? '') ? workFrames.production[Number(still)] : undefined;
  const artwork = frame ? [still, frame[0], 270, frame[1]] : columns.flat().find(([number]) => String(number) === url.searchParams.get('photo'));
  const query = korean ? '?lang=ko' : '';
  const fromHome = url.searchParams.get('from') === 'home';
  const category = project?.production || frame ? `${query ? '&' : '?'}category=production` : '';
  const work = !fromHome && (project || frame) ? `./work.html${query}${category}` : `./${query}#work`;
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
    content.innerHTML = `<div class="project-hero">${photo(file, Math.min(960, Math.max(620, height * 3)), [], true)}${back}</div><div class="project-article"><h1>${title}</h1></div>`;
    document.body.classList.add('photo-detail');
    return;
  }
  const [hero, ...photos] = project.media;
  const [file, height, ...crop] = hero;
  document.title = `${project.title.replaceAll('\n', ' ')} | YHC GROUP`;
  document.body.classList.toggle('production-detail', project.production);
  content.innerHTML = `
    <div class="project-hero">${photo(file, height, crop, true)}${back}</div>
    <div class="project-article" style="--article-height:${project.articleHeight}">
      <div><h1>${project.title.replaceAll('\n', '<br>')}</h1>
        <dl>${project.credits.map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join('')}</dl>
      </div>
      ${project.info.length ? `<div class="project-info">${project.info.map(([label, value]) => `<section><h2>${label}</h2><p>${value}</p></section>`).join('')}</div>` : ''}
    </div>
    ${photos.map(([image, imageHeight, ...imageCrop]) => photo(image, imageHeight, imageCrop)).join('')}`;
  const callout = document.querySelector('.contact-callout');
  callout.style.setProperty('--footer-height', project.footerHeight);
  if (project.production && korean) {
    callout.querySelector('h2').textContent = '프로젝트 문의하기';
    callout.querySelector('p').textContent = '아이디어를 공간의 경험으로 구현합니다.';
  }
}



const addedWorkCards = [
  ['2022 <렌더아웃풋 #1>', '2022 <Render Output #1>', ['spatial']],
  ['2022 <공간, 기억, 사람> 무대·공간 디자인', '2022 <Space, Memory, People> — Stage & Spatial Design', ['spatial']],
  ['2021 미디어아트 체험관 <루카치키> 프로그래밍', '2021 <Lukachiki> Media Art Experience — Programming', ['spatial']],
  ['2021 <콘텐츠임팩트> Ergo-sphere 연출·디자인', '2021 <Content Impact> — Ergo-sphere Direction & Design', ['spatial']],
  ['2021 <Code: Register of Identity> 총괄', '2021 <Code: Register of Identity> — Direction', ['spatial']],
  ['2021 무용극 <춤의 정원> 무대영상디자인', '2021 <Garden of Dance> — Stage Visual Design', ['spatial']],
  ['2021 낭독극 <청소의 원리> 공간디자인', '2021 <The Principle of Cleaning> — Spatial Design', ['spatial']],
  ['2021 연극 <청소의 원리> 무대·무대영상디자인', '2021 <The Principle of Cleaning> — Stage & Visual Design', ['spatial']],
  ['2020 연극 <연애차사> 무대연출', '2020 <Love Messenger> — Stage Direction', ['spatial']],
  ['2020 뮤지컬 <코드네임> 무대디자인', '2020 Musical <Code Name> — Stage Design', ['spatial']],
  ['2017 한양대학교 예술극장 리모델링 디자인 총괄', '2017 Hanyang University Arts Theater — Renovation Design', ['spatial']],
  ['2022 A-maze-ing', '2022 A-maze-ing', ['contribution']],
  ['2022 뮤지컬 <유진과 유진> 무대디자인', '2022 Musical <Eugene & Eugene> — Stage Design', ['contribution']],
  ['2021 <신명: 무감서다> 공간·파빌리온 디자인', '2021 <Shinmyeong: Mugamseoda> — Spatial & Pavilion Design', ['contribution']],
  ['2021 광주 디자인 비엔날레 신명 공간기획·디자인', '2021 Gwangju Design Biennale — Shinmyeong Spatial Design', ['contribution']],
  ['2021 ACC 디자인 포커스 공간 디자인', '2021 ACC Design Focus — Spatial Design', ['contribution']],
  ['2021 <내일의예술로> 신명 공간기획·디자인', '2021 <Art of Tomorrow> — Shinmyeong Spatial Design', ['contribution']],
  ['2021 뮤지컬 <유진과 유진> 무대디자인', '2021 Musical <Eugene & Eugene> — Stage Design', ['contribution']],
  ['2021 뮤지컬 <술루우수우> 무대디자인', '2021 Musical <Sulluusu> — Stage Design', ['contribution']],
  ['2020 다원예술 <굿, 트랜스 그리고 신명> 공간디자인', '2020 <Gut, Trance and Shinmyeong> — Spatial Design', ['contribution']],
  ['2019 대구연경지구 통합학교 설계공모 당선', '2019 Daegu Yeongyeong Integrated School — Competition Winner', ['contribution']]
];
for (const [ko, en, categories] of addedWorkCards) {
  for (const category of categories) workFrames[category].push(['', ko, `work-placeholder-${workFrames[category].length}`, []]);
}
const renderWorkWithPlaceholders = renderWork;
renderWork = (content, korean) => {
  renderWorkWithPlaceholders(content, korean);
  const showTitles = () => {
    content.querySelectorAll('.work-list a[aria-label]').forEach(card => {
      const entry = addedWorkCards.find(([ko, en]) => card.getAttribute('aria-label') === ko || card.getAttribute('aria-label') === en);
      if (!entry) return;
      const title = korean ? entry[0] : entry[1];
      const cardBox = document.createElement('div');
      cardBox.className = 'work-card';
      cardBox.setAttribute('role', 'img');
      cardBox.setAttribute('aria-label', title);
      cardBox.innerHTML = `<div class="work-card-placeholder" aria-hidden="true"></div><span class="work-card-title">${title.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')}</span>`;
      card.replaceWith(cardBox);
    });
  };
  showTitles();
  content.querySelectorAll('.work-filters button').forEach(button => button.addEventListener('click', showTitles));
};


// User-provided Work inventory. Empty image paths render as titled gray placeholders.
workFrames.media = [['', '2026 다시봄'], ['', '2025 구리시'], ['', '2024 서울라이티움 — The Operator: Notated Human'], ['81031c44063fb909.png', '2023 The Operator: prototype', 'the-operator'], ['f0c863c501c17583.png', '2023 Code: Exposing Identity', 'code-platform-l'], ['4ef6b4de69dd965f.png', '2023 Artificial Shadow', 'code-gallery-sejul'], ['', '2023 송정벚꽃축제'], ['', '2023 의정부길거리맵핑'], ['', '2022 Disorient: ringularity'], ['da69777b035e7b51.png', '2022 Code: inherent identity', 'code-inherent-identity'], ['', '2022 렌더아웃풋'], ['', '2021 성수나눔공유센터'], ['ergosphere-1.jpg', '2021 Disorient: Ergo-Sphere', 'ergosphere']];
workFrames.production = [['', '2024 서울시예술단 가을음악회'], ['', '2024 프릴리베베'], ['', '2023 창3동 도시재생아카이빙'], ['', '2023 용산구 스마트도시 부서별성과'], ['', '2023 의정부 스마트도시'], ['', '2023 개발X사경 매칭데이'], ['', '2023 양청구 신월3동 스마트리빙랩'], ['', '2023 충남다회용기'], ['', '2022 종로구 수어통역싸인커넥트'], ['', '2021 창부애가'], ['gonggam-1.jpg', '2021 정책주간지 공감', 'gonggam'], ['silk-road-1.jpg', '2021 광주혜초의길', 'silk-road'], ['aa234feff59983e1.png', '2021 사근동아카이빙', 'sageun-documentary']];
workFrames.contribution = [['', '2023 The Operator: Notated Human — 한전아트센터'], ['', '2024 한국콘텐츠진흥원'], ['', '2024 The Operator 시리즈 1 — 서울라이티움'], ['', '2024 The Operator 시리즈 2 — 서울라이티움'], ['', '2026 방랑자'], ['', '2025 소년소년백서'], ['', '2024 춤의 정원']];
