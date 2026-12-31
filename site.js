import { homeInventory, galleryColumns, cardTitle, mosaic, photoLanes } from './gallery.js?v=yhc139';
import { projects } from './projects.js?v=yhc139';
import { renderAbout, renderWork, renderProject, works } from './pages.js?v=yhc139';

const email = 'yhcgrp.contact@gmail.com';
const page = new URL(location.href);
const isContact = document.body.classList.contains('contact-page');
const isAbout = document.body.classList.contains('about-page');
const isHome = document.body.classList.contains('home-page');
const language = document.querySelector('.language');
const languageLabel = document.createElement('span');
language?.append(languageLabel);
const footer = document.querySelector('.footer');

footer.innerHTML = `
  <div class="footer-social"><a href="https://www.instagram.com/yhcgrp/" aria-label="YHC Group on Instagram"><img src="./assets/076e1ff0ea7fac7d.svg" width="23" height="23" alt=""></a><a href="https://www.instagram.com/render_seongsu/" aria-label="Render Seongsu on Instagram"><img src="./assets/076e1ff0ea7fac7d.svg" width="23" height="23" alt=""></a></div>
  <a class="brand" href="./" aria-label="YHC Group home"><img src="./assets/e3988999db5d2acb.web.png" alt="YHC Group"></a>
  <p><span lang="ko">서울특별시 성동구 성수일로12길 20</span><br><a href="mailto:${email}">${email}</a> · © 2026 <span class="inline-wordmark">YHC GROUP</span>. All rights reserved.</p>
`;

function updateArrowLabel(button, korean) {
  const down = button.classList.contains('is-down');
  button.setAttribute('aria-label', down
    ? (korean ? '아래 사진으로 이동' : 'Scroll to the first image')
    : (korean ? '맨 위로' : 'Back to top'));
}

if (!isContact) {
  footer.insertAdjacentHTML('afterend', `
    <div class="floating-actions">
      <button type="button" class="page-back floating-top" aria-label="Back to top" hidden><span aria-hidden="true"></span></button>
      <a class="floating-contact" href="./contact.html" data-contact>Contact</a>
    </div>
  `);
  const topButton = document.querySelector('.floating-top');

  const floatingActions = document.querySelector('.floating-actions');
  function clearFooter() {
    const mobile = window.matchMedia("(max-width: 740px)").matches;
    const boundary = mobile ? footer.querySelector("p") : footer;
    const visible = Math.max(0, window.innerHeight - boundary.getBoundingClientRect().top);
    floatingActions.style.setProperty('--footer-clearance', (visible + (mobile ? 4 : 12)) + 'px');
  }
  if (floatingActions) {
    addEventListener('resize', clearFooter);
    addEventListener('pageshow', clearFooter);
    addEventListener('scroll', clearFooter, { passive: true });
    const observer = new ResizeObserver(clearFooter);
    observer.observe(document.querySelector('main'));
    observer.observe(footer);
    clearFooter();
  }

  const showIntroArrow = matchMedia('(min-width: 741px)');
  function syncTopButton() {
    const down = isAbout && showIntroArrow.matches && scrollY <= 0;
    topButton.hidden = !down && scrollY <= 0;
    if (down !== topButton.classList.contains('is-down')) {
      topButton.classList.toggle('is-down', down);
      updateArrowLabel(topButton, document.documentElement.lang === 'ko');
    }
  }

  topButton.addEventListener('click', () => {
    const behavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
    if (topButton.classList.contains('is-down')) {
      document.getElementById('about-gallery')?.scrollIntoView({ behavior });
      return;
    }
    window.scrollTo({ top: 0, behavior });
  });
  addEventListener('scroll', syncTopButton, { passive: true });
  showIntroArrow.addEventListener('change', syncTopButton);
  addEventListener('pageshow', syncTopButton);
  syncTopButton();
}

function setLanguageLinks(korean) {
  const title = korean ? '프로젝트 문의하기' : 'Contact';
  const callout = document.querySelector('.contact-callout');
  if (callout) {
    callout.querySelector('h2').textContent = title;
    callout.querySelector('p').textContent = korean
      ? '아이디어를 공간의 경험으로 구현합니다.'
      : 'Have a project in mind? Let’s talk.';
  }
  document.querySelectorAll('[data-contact]').forEach(link => {
    if (!link.closest('nav') && !link.querySelector('h2')) link.textContent = title;
    link.href = korean ? './contact.html?lang=ko' : './contact.html?lang=en';
  });
  // Navigation labels stay in English in both language versions.
  const navLabels = new Map([['work.html', 'Work'], ['about.html', 'About'], ['contact.html', 'Contact']]);
  document.querySelectorAll('nav a').forEach(link => {
    if (link.classList.contains('language')) return;
    const file = new URL(link.href).pathname.split('/').pop();
    if (navLabels.has(file)) link.textContent = navLabels.get(file);
  });
  document.querySelectorAll('.brand, nav a:not(.language):not([data-contact])').forEach(link => {
    const url = new URL(link.href);
    if (korean) url.searchParams.set('lang', 'ko');
    else url.searchParams.delete('lang');
    link.href = url;
  });
  const arrow = document.querySelector('.floating-top');
  if (arrow) updateArrowLabel(arrow, korean);
  if (language) {
    languageLabel.textContent = korean ? 'EN' : 'KR';
    language.setAttribute('aria-label', korean ? 'Switch to English' : '한국어로 전환');
    function updateArrowLabel(button, korean) {
  const down = button.classList.contains('is-down');
  button.setAttribute('aria-label', down
    ? (korean ? '아래 사진으로 이동' : 'Scroll to the first image')
    : (korean ? '맨 위로' : 'Back to top'));
}

if (!isContact) {
      const target = new URL(location.href);
      if (korean) {
        if (isAbout || isHome) target.searchParams.set('lang', 'en');
        else target.searchParams.delete('lang');
      } else if (isHome) target.searchParams.delete('lang');
      else target.searchParams.set('lang', 'ko');
      language.href = target.href;
    }
  }
}

const initialKorean = (isContact || isAbout || isHome)
  ? page.searchParams.get('lang') !== 'en'
  : page.searchParams.get('lang') === 'ko';
setLanguageLinks(initialKorean);

if (isContact) {
  const form = document.querySelector('.inquiry');
  const nextInput = form.querySelector('[name="_next"]');
  const urlInput = form.querySelector('[name="_url"]');
  const subjectInput = form.querySelector('[name="_subject"]');
  const inquiryFields = [...form.querySelectorAll('.field input, .field textarea')];
  function syncSubmitColor() {
    form.classList.toggle('has-inquiry-content', inquiryFields.some(field => field.value.trim() !== ''));
  }
  form.addEventListener('input', syncSubmitColor);
  form.addEventListener('change', syncSubmitColor);
  addEventListener('pageshow', syncSubmitColor);
  syncSubmitColor();
  const labels = [...form.closest('main').querySelectorAll('[data-copy]')].map(node => [node, node.innerHTML]);
  const fields = [...form.querySelectorAll('.field input[placeholder], .field textarea[placeholder]')].map(node => [node, node.placeholder]);
  const translations = {
    heading: '프로젝트가<br>있으신가요?',
    intro: '새로운 프로젝트에 대한 이야기를 기다립니다.',
    inquiry: '프로젝트 문의',
    required: '모든 항목은 필수입니다',
    name: '성함',
    phone: '연락처',
    korea: '한국 +82',
    company: '회사명',
    email: '이메일',
    date: '희망 프로젝트 일정',
    project: '프로젝트 소개',
    consent: '[필수] 개인정보 수집 및 이용에 동의합니다.',
    submit: '문의 보내기'
  };
  const placeholders = {
    name: ['성함을 입력해 주세요.', 'Enter your name.'],
    phone: ['010-0000-0000', '010-0000-0000'],
    company: ['회사명을 입력해 주세요.', 'Enter your company name.'],
    email: ['name@company.com', 'name@company.com'],
    project: ['프로젝트의 목표와 예상 예산, 현재 고민하고 계신 내용을 알려주세요.', 'Please tell us about your project goals, estimated budget, and any challenges you are facing.']
  };
  let korean = initialKorean;

  function renderContact() {
    document.documentElement.lang = korean ? 'ko' : 'en';
    setLanguageLinks(korean);
    labels.forEach(([node, original]) => {
      const key = node.dataset.copy;
      node.innerHTML = korean ? (translations[key] ?? original) : (node.dataset.en ?? original);
    });
    fields.forEach(([node, original]) => {
      const values = placeholders[node.name || node.id];
      if (values) node.placeholder = values[korean ? 0 : 1];
      else node.placeholder = original;
    });
    const next = new URL('./contact.html', location.href);
    next.searchParams.set('lang', korean ? 'ko' : 'en');
    next.searchParams.set('sent', '1');
    nextInput.value = next.href;
    urlInput.value = `${location.origin}${location.pathname}?lang=${korean ? 'ko' : 'en'}`;
    subjectInput.value = korean ? 'YHC GROUP 프로젝트 문의' : 'YHC GROUP project inquiry';
    form.querySelector('.form-note').textContent = page.searchParams.get('sent') === '1'
      ? (korean ? '문의가 전달되었습니다. 빠르게 확인 후 연락드릴게요.' : 'Your inquiry has been sent. We will get back to you soon.')
      : '';
  }
  renderContact();
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const submitButton = form.querySelector('.submit');
    const note = form.querySelector('.form-note');
    const originalLabel = submitButton.textContent;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 30000);
    submitButton.disabled = true;
    submitButton.textContent = korean ? '전송 중…' : 'Sending…';
    note.textContent = '';

    try {
      const response = await fetch(form.action.replace('formsubmit.co/', 'formsubmit.co/ajax/'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
        signal: controller.signal
      });
      const result = await response.json();
      if (!response.ok || !(result.success === true || result.success === 'true')) {
        throw new Error('FormSubmit did not confirm the submission');
      }
      form.reset();
      syncSubmitColor();
      note.textContent = korean
        ? '문의가 전달되었습니다. 빠르게 확인 후 연락드릴게요.'
        : 'Your inquiry has been sent. We will get back to you soon.';
    } catch {
      note.textContent = korean
        ? '전송 여부를 확인하지 못했습니다. 메일 수신 여부를 확인한 뒤 다시 시도해 주세요.'
        : 'We could not confirm delivery. Please check your inbox before trying again.';
    } finally {
      clearTimeout(timeout);
      submitButton.disabled = false;
      submitButton.textContent = originalLabel;
    }
  });
  language.addEventListener('click', () => {
    korean = !korean;
    if (korean) page.searchParams.set('lang', 'ko');
    else page.searchParams.set('lang', 'en');
    history.replaceState(null, '', page);
    renderContact();
  });

} else {
  document.documentElement.lang = initialKorean ? 'ko' : 'en';
  const content = document.querySelector('.about-content, .work-content, .project-content');
  if (content?.classList.contains('about-content')) renderAbout(content, initialKorean);
  if (content?.classList.contains('work-content')) {
    renderWork(content, initialKorean);
    content.querySelector('.work-filters').addEventListener('click', () => setLanguageLinks(initialKorean));
  }
  if (content?.classList.contains('project-content')) renderProject(content, initialKorean, page);
  setLanguageLinks(initialKorean);
}

if (document.body.classList.contains('home-page')) {
  const intro = document.querySelector('.intro h1');
  intro.lang = 'en';

  const gallery = document.querySelector('.gallery');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const offsets = [28.5, 55, 28.5, 83.5];
  const cards = [];
  const languageQuery = initialKorean ? '&lang=ko' : '';
  const featured = new Set(mosaic.map(item => item[1]));
  const remaining = [];
  const { original, additions } = homeInventory(works);
  const homeColumns = galleryColumns(original.filter(work => ![316, 318, 322].includes(work.home)));
  // Scan all upper lanes before adding any lower cards. Category links can be shared.
  for (const [id, , , , projectId] of homeColumns.flat()) {
    if (id < 200 && projects[projectId]) featured.add(projectId);
  }
  homeColumns.forEach((column, columnIndex) => {
    const lane = document.createElement('div');
    const [right, boxes] = photoLanes[columnIndex];
    lane.style.setProperty('--edge', right);
    lane.className = 'gallery-column';
    lane.style.setProperty('--offset', `${offsets[columnIndex] / 14.4}vw`);
    column.forEach(([id, file, height, rawLabel, projectId, photoId, zoom, size], row) => {
      const label = cardTitle(rawLabel);
      const card = document.createElement(projectId === null ? 'div' : 'a');
      const project = projectId && projects[projectId];
      card.setAttribute('aria-label', label);
      if (projectId === null) card.setAttribute('role', 'img');
      else card.href = project
        ? `./project.html?id=${encodeURIComponent(projectId)}&from=home${languageQuery}`
        : file || photoId
          ? `./project.html?photo=${photoId ?? id}&from=home${languageQuery}`
          : `./work.html?category=${encodeURIComponent(projectId)}${languageQuery}#work-${id}`;
      card.className = 'card';
      if (!file) card.classList.add('card-placeholder-link');
      if (size) card.style.aspectRatio = size.join(' / ');
      else if (height != null) card.style.setProperty('--height', height);
      card.style.setProperty('--entry-x', `${(columnIndex - 1.5) * 38}px`);
      card.style.setProperty('--delay', `${columnIndex * 45}ms`);
      card.dataset.id = id;
      card.innerHTML = file
        ? `<span class="card-media"><img src="./assets/${file}" alt="" ${zoom ? `style="width:${zoom}%;height:${zoom}%;margin-left:${(100-zoom)/2}%;object-position:top"` : ''} decoding="async" ${row < 2 ? '' : 'loading="lazy"'}></span>`
        : `<span class="card-media card-placeholder"></span>`;
      if (!file) card.firstElementChild.textContent = label;
      if (id < 200 && file && !size && height == null) {
        // Reserve the original image ratio even when a caption is cropped inside it.
        const image = card.querySelector('img');
        const sizeCard = () => {
          if (image.naturalWidth) card.style.aspectRatio = image.naturalWidth + ' / ' + image.naturalHeight;
        };
        image.addEventListener('load', sizeCard, { once: true });
        if (image.complete) sizeCard();
      }
      if (id < 200) {
        const [y, w, h] = boxes[lane.childElementCount];
        card.style.cssText += `--fy:${y};--fw:${w};--fh:${h}`;
        lane.append(card);
      }
      else {
        // Keep the existing Changbu Aega title card linked to its Gugak Artist Lab film.
        if (project && featured.has(projectId) && id !== 218) return;
        if (project) featured.add(projectId);
        remaining.push(card);
      }
      cards.push(card);
    });
    gallery.append(lane);
  });

  const lanes = [...gallery.children];
  const composition = document.createElement('div');
  composition.className = 'home-mosaic';
  const tail = document.createElement('div');
  tail.className = 'home-tail';
  gallery.append(composition, tail);
  for (const [number, projectId, x, y, w, h, crop] of mosaic) {
    const project = projects[projectId];
    const card = document.createElement('a');
    card.className = 'card';
    card.href = './project.html?id=' + projectId + '&from=home' + languageQuery;
    card.setAttribute('aria-label', cardTitle((initialKorean && project.titleKo || project.title).replaceAll('\n', ' ')));
    card.style.cssText = `--x:${x/1388*100}%;--y:${y/2308*100}%;--w:${w/1388*100}%;--h:${h/2308*100}%;aspect-ratio:${w}/${h}`;
    card.dataset.photo = number;
    card.style.zIndex = number + 1;
    const media = document.createElement('span');
    media.className = 'card-media';
    const img = new Image();
    img.alt = '';
    img.loading = 'lazy';
    img.decoding = 'async';
    img.src = number === 27 && projectId === 'seongsu'
      ? './seongsu-center-3.png'
      : './assets/home83-' + String(number).padStart(2,'0') + '.jpg';
    if (crop) {
      const [width,height,left,top] = crop;
      img.style.cssText = `position:absolute;width:${width}%;height:${height}%;left:${left}%;top:${top}%`;
    }
    media.append(img);
    card.append(media);
    composition.append(card);
  }
  // Continue the upper mosaic on the same 1388px canvas.
  // Home ID, x, y, width, height, optional focal point and exposure.
  const tailFrames = [
    [205,0,0,556,315,'50% 75%'], [204,893,0,495,272,'48% 50%',.85],
    [207,574,0,301,440,'54% 50%'],
    [211,893,290,235,194], [212,1146,290,242,194], [200,0,333,556,107],
    [203,355,458,520,290], [216,893,502,495,290],
    [213,0,458,337,308], [214,355,766,520,145],
    [201,0,784,337,390,'36% 50%',.72], [217,893,810,272,207],
    [218,1183,810,205,207], [223,355,929,520,300],
    [255,893,1035,495,282], [248,0,1192,337,235],
    [219,355,1247,270,180], [226,643,1247,232,180],
    [210,893,1335,495,264,'40% 50%',.78],
    [225,0,1445,546,300,'42% 42%'], [228,564,1445,311,378],
    [230,893,1617,495,206], [233,0,1763,288,181], [238,306,1763,240,181],
    [254,564,1841,482,389,'50% 55%',.84], [256,1064,1841,324,389,'60% 50%'],
    [243,0,1962,546,268,'50% 50%',.83]
  ];
  const byId = new Map(remaining.map(card => [Number(card.dataset.id), card]));
  let bottom = 0;
  function placeTail(card, x, y, w, h, focus = 'center', exposure = 1) {
    card.style.setProperty('--tx', x);
    card.style.setProperty('--ty', y);
    card.style.setProperty('--tw', w);
    card.style.setProperty('--th', h);
    card.style.setProperty('--position', focus);
    card.style.aspectRatio = w + ' / ' + h;
    if (exposure !== 1) card.style.setProperty('--exposure', exposure);
    tail.append(card);
    bottom = Math.max(bottom, y + h);
  }
  for (const [id, ...frame] of tailFrames) {
    if (byId.has(id)) placeTail(byId.get(id), ...frame);
    byId.delete(id);
  }
  for (const card of byId.values()) placeTail(card, 0, bottom + 18, 1388, 520);
  tail.style.setProperty('--tail-height', bottom);

  if (additions.length) {
    const archive = document.createElement('div');
    archive.className = 'home-additions';
    archive.style.marginTop = 'calc(18 * var(--unit, 0px))';
    gallery.append(archive);
    const closing = archive.appendChild(document.createElement('div'));
    closing.className = 'home-closing';
    additions.forEach((work, index) => {
      const card = document.createElement('a');
      const label = cardTitle((initialKorean && work.ko) || work.en);
      card.className = 'card';
      card.dataset.id = work.home;
      card.href = work.project && projects[work.project]
        ? './project.html?id=' + encodeURIComponent(work.project) + '&from=home' + languageQuery
        : './work.html?category=' + encodeURIComponent(work.categories[0]) + languageQuery + '#work-' + work.home;
      card.setAttribute('aria-label', label);
      const inClosing = ['silk-road', 'operator-lightium-one', 'gonggam'].includes(work.project);
      if (!inClosing) card.style.aspectRatio = String([1.65, 1.28, 1.42][Math.floor((index - 3) / 2) % 3]);
      const media = card.appendChild(document.createElement('span'));
      media.className = 'card-media';
      if (work.file) {
        const image = media.appendChild(new Image());
        image.alt = '';
        image.loading = 'lazy';
        image.decoding = 'async';
        image.src = './assets/' + (work.project === 'gonggam' ? 'gonggam-4.jpg' : work.file);
      } else {
        card.classList.add('card-placeholder-link');
        media.classList.add('card-placeholder');
        media.textContent = label;
      }
      (inClosing ? closing : archive).append(card);
      cards.push(card);
    });
  }

  if ('IntersectionObserver' in window && !reducedMotion.matches) {
    const reveal = new IntersectionObserver(entries => {
      entries.filter(entry => entry.isIntersecting).forEach(({ target }) => {
        target.classList.add('entering');
        reveal.unobserve(target);
      });
    }, { threshold: .1 });
    cards.filter((_, index) => index % 8 > 0).forEach(card => reveal.observe(card));
  }

  const compactGallery = matchMedia('(max-width: 840px)');
  const originalCards = lanes.map(lane => [...lane.children]);
  function arrangeGallery() {
    const compact = compactGallery.matches;
    lanes.slice(2).forEach(lane => { lane.hidden = compact; });
    if (!compact) {
      lanes.forEach((lane, i) => lane.append(...originalCards[i]));
      return;
    }

    // Continue each photo column independently, without a shared row boundary.
    lanes.slice(0, 2).forEach((lane, i) => {
      const photos = [...originalCards[i], ...originalCards[i + 2]];
      lane.replaceChildren(...photos.filter(card => Number(card.dataset.id) < 200));
    });
  }
  arrangeGallery();
  compactGallery.addEventListener('change', () => {
    arrangeGallery();
    measure();
  });
  const rise = [5, 8, 10, 7];
  // One shared curve keeps adjacent columns in sync as the gutters open.
  function gatherColumns() {
    const compact = compactGallery.matches;
    const count = compact ? 2 : 4;
    const width = gallery.clientWidth;
    const gap = compact ? parseFloat(getComputedStyle(gallery).columnGap) : width * 17 / 1440;
    return lanes.slice(0, count).map((lane, i) => {
      const center = width / 2 - lane.offsetLeft;
      lane.style.transformOrigin = `${center}px top`;
      // Desktop lanes run right to left, while the phone lanes run left to right.
      return ((count - 1) / 2 - i) * (compact ? 1 : -1) * gap * .54;
    });
  }
  let animationFrame;
  let geometry;

  function measure() {
    if (!compactGallery.matches) {
      const current = gallery.getBoundingClientRect().top + scrollY;
      const base = current - parseFloat(getComputedStyle(gallery).marginTop);
      gallery.style.marginTop = (gallery.clientWidth * 465 / 1440 - base) + 'px';
    } else gallery.style.removeProperty('margin-top');
    const heading = intro.getBoundingClientRect();
    const top = parseFloat(getComputedStyle(intro.closest('.intro')).top) + intro.offsetTop;
    const scale = Math.min(1.25, Math.max(.5, innerWidth / 1280));
    const laneOffsets = lanes.map(lane => lane.offsetTop + parseFloat(getComputedStyle(lane).paddingTop));
    // Compensate for the first row's starting offsets without changing the scroll animation.
    const firstRow = laneOffsets.slice(0, innerWidth <= 840 ? 2 : 4);
    const initialRise = Math.min(...firstRow.map((offset, i) => offset + (reducedMotion.matches ? 0 : rise[i] * scale)));
    gallery.style.setProperty('--initial-rise', `${initialRise}px`);
    geometry = { shifts: gatherColumns(), heroTop: top, heroHeight: heading.height, galleryTop: gallery.getBoundingClientRect().top + scrollY, laneOffsets, scale };
    updateTransition();
  }

  function updateTransition() {
    animationFrame = undefined;
    const { shifts, heroTop, heroHeight, galleryTop, laneOffsets, scale } = geometry;
    const scroll = Math.max(0, scrollY);
    const motion = !reducedMotion.matches;
    const t = motion ? Math.min(1, scroll / Math.max(260, innerHeight * .52)) : 1;
    const remaining = 1 - t * t * (3 - 2 * t);
    const zoom = 1 - remaining * (compactGallery.matches ? .045 : .065);
    let leadingCard = Infinity;
    lanes.forEach((lane, index) => {
      if (lane.hidden) return;
      const y = remaining * rise[index] * scale;
      const x = remaining * shifts[index];
      lane.style.transform = remaining ? `translate(${x}px, ${y}px) scale(${zoom})` : '';
      leadingCard = Math.min(leadingCard, galleryTop + laneOffsets[index] + y - scroll);
    });
    const fadeFrom = heroTop + heroHeight * 1.13;
    const fadeTo = heroTop + heroHeight * .28;
    const progress = Math.max(0, Math.min(1, (fadeFrom - leadingCard) / (fadeFrom - fadeTo)));
    intro.style.setProperty('--intro-opacity', motion ? (1 - progress) ** 1.8 : 1);
  }

  addEventListener('scroll', () => {
    animationFrame ??= requestAnimationFrame(updateTransition);
  }, { passive: true });
  addEventListener('resize', measure);
  reducedMotion.addEventListener('change', measure);
  document.fonts.ready.then(measure);
  measure();
}
