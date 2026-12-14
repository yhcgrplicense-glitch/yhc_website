import { columns } from './gallery.js';
import { featuredProjects } from './projects.js';
import { renderAbout, renderWork, renderProject } from './pages.js';

const email = 'yhcgrp.contact@gmail.com';
const page = new URL(location.href);
const isContact = document.body.classList.contains('contact-page');
const language = document.querySelector('.language');
const footer = document.querySelector('.footer');

footer.innerHTML = `
  <a class="brand" href="./" aria-label="YHC Group home"><img src="./assets/e3988999db5d2acb.png" alt="YHC Group"></a>
  <p><span lang="ko">서울특별시 성동구 성수일로12길 20</span><br><a href="mailto:${email}">${email}</a> · © 2026 YHC GROUP. All rights reserved.</p>
  <div class="footer-social"><a href="https://www.instagram.com/yhcgrp/" aria-label="YHC Group on Instagram"><img src="./assets/076e1ff0ea7fac7d.svg" width="23" height="23" alt=""></a></div>
`;

if (!isContact) {
  footer.insertAdjacentHTML('afterend', `
    <div class="floating-actions">
      <button type="button" class="page-back floating-top" aria-label="Back to top" hidden><span aria-hidden="true"></span></button>
      <a class="floating-contact" href="./contact.html" data-contact>Contact</a>
    </div>
  `);
  const topButton = document.querySelector('.floating-top');

  function syncTopButton() {
    topButton.hidden = scrollY <= 0;
  }

  topButton.addEventListener('click', () => {
    const behavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
    window.scrollTo({ top: 0, behavior });
  });
  addEventListener('scroll', syncTopButton, { passive: true });
  addEventListener('pageshow', syncTopButton);
  syncTopButton();
}

function setLanguageLinks(korean) {
  document.querySelectorAll('[data-contact]').forEach(link => {
    link.href = korean ? './contact.html?lang=ko' : './contact.html';
  });
  document.querySelectorAll('.brand, nav a:not(.language):not([data-contact])').forEach(link => {
    const url = new URL(link.href);
    if (korean) url.searchParams.set('lang', 'ko');
    else url.searchParams.delete('lang');
    link.href = url;
  });
  document.querySelector('.floating-top')?.setAttribute('aria-label', korean ? '맨 위로' : 'Back to top');
  language?.setAttribute('aria-label', korean ? 'Switch to English' : '한국어로 전환');
}

const initialKorean = page.searchParams.get('lang') === 'ko';
setLanguageLinks(initialKorean);

if (isContact) {
  const form = document.querySelector('.inquiry');
  const inquiryFields = [...form.querySelectorAll('.field input, .field textarea')];
  function syncSubmitColor() {
    form.classList.toggle('has-inquiry-content', inquiryFields.some(field => field.value.trim() !== ''));
  }
  form.addEventListener('input', syncSubmitColor);
  form.addEventListener('change', syncSubmitColor);
  addEventListener('pageshow', syncSubmitColor);
  syncSubmitColor();
  const copy = {
    heading: '프로젝트가<br>있으신가요?', inquiry: '프로젝트 문의', required: '모든 항목은 필수입니다',
    name: '성함', phone: '연락처', korea: '한국 +82', company: '회사명', email: '이메일',
    date: '희망 프로젝트 일정', project: '프로젝트 소개',
    consent: '[필수] 개인정보 수집 및 이용에 동의합니다.',
    submit: '문의 보내기'
  };
  const placeholders = {
    name: '성함을 입력해 주세요.', company: '회사명을 입력해 주세요.',
    project: '프로젝트의 목표와 예상 예산, 현재 고민하고 계신 내용을 알려주세요.'
  };
  const labels = [...document.querySelectorAll('[data-copy]')].map(node => [node, node.innerHTML]);
  const englishPlaceholders = Object.fromEntries(Object.keys(placeholders).map(name => [name, form.elements[name].placeholder]));
  let korean = initialKorean;

  function renderContact() {
    document.documentElement.lang = korean ? 'ko' : 'en';
    setLanguageLinks(korean);
    labels.forEach(([node, original]) => node.innerHTML = korean ? copy[node.dataset.copy] : original);
    for (const [name, value] of Object.entries(korean ? placeholders : englishPlaceholders)) {
      form.elements[name].placeholder = value;
    }
    form.querySelector('.form-note').textContent = '';
  }
  renderContact();
  language.addEventListener('click', () => {
    korean = !korean;
    if (korean) page.searchParams.set('lang', 'ko');
    else page.searchParams.delete('lang');
    history.replaceState(null, '', page);
    renderContact();
  });

  form.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(form);
    const fieldNames = ['name', 'phone', 'company', 'email', 'date', 'project'];
    const body = fieldNames.map(name => {
      const label = form.querySelector(`[data-copy="${name}"]`).textContent;
      const value = name === 'phone' ? [data.get('code'), data.get(name)].filter(Boolean).join(' ') : data.get(name);
      return `${label}: ${value}`;
    }).join('\n');
    const subject = korean ? '프로젝트 문의' : 'YHC Group project inquiry';
    const draft = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    const message = form.querySelector('.form-note');
    const link = document.createElement('a');
    link.href = draft;
    link.textContent = korean ? '이메일 초안 열기' : 'Open email draft';
    message.replaceChildren(korean ? '메일 앱에서 문의를 확인한 후 보내 주세요. ' : 'Review and send the inquiry from your email app. ', link);
    location.href = draft;
  });
} else {
  const languageURL = new URL(page);
  if (initialKorean) languageURL.searchParams.delete('lang');
  else languageURL.searchParams.set('lang', 'ko');
  if (language) language.href = languageURL.href;
  document.documentElement.lang = initialKorean ? 'ko' : 'en';
  const content = document.querySelector('.about-content, .work-content, .project-content');
  if (content?.classList.contains('about-content')) renderAbout(content, initialKorean);
  if (content?.classList.contains('work-content')) renderWork(content, initialKorean);
  if (content?.classList.contains('project-content')) renderProject(content, initialKorean, page);
  setLanguageLinks(initialKorean);
}

if (document.body.classList.contains('home-page')) {
  const intro = document.querySelector('.intro h1');
  language.href = initialKorean ? './' : '?lang=ko';
  intro.lang = 'en';

  const gallery = document.querySelector('.gallery');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const offsets = [100, 0, 0, 26];
  const cards = [];
  const languageQuery = initialKorean ? '&lang=ko' : '';
  columns.forEach((column, columnIndex) => {
    const lane = document.createElement('div');
    lane.className = 'gallery-column';
    lane.style.setProperty('--offset', `${offsets[columnIndex] / 14.4}vw`);
    column.forEach(([id, file, height, label], row) => {
      const card = document.createElement('a');
      const project = featuredProjects[id];
      const title = label;
      card.href = `./project.html?${project ? `id=${project}` : `photo=${id}`}&from=home${languageQuery}`;
      card.className = 'card';
      card.style.setProperty('--height', height);
      card.style.setProperty('--entry-x', `${(columnIndex - 1.5) * 38}px`);
      card.style.setProperty('--delay', `${columnIndex * 45}ms`);
      card.dataset.id = id;
      card.innerHTML = `<span class="card-media"><img src="./assets/${file}" alt="" decoding="async" ${row < 2 ? '' : 'loading="lazy"'}></span><span class="card-caption">${title}<span aria-hidden="true">+</span></span>`;
      card.innerHTML = `<span class="card-media"><img src="./assets/${file}" alt="" decoding="async" ${row < 2 ? '' : 'loading="lazy"'}></span><span class="card-caption">${title}</span>`;
      lane.append(card);
      cards.push(card);
    });
    gallery.append(lane);
  });

  if ('IntersectionObserver' in window && !reducedMotion.matches) {
    const reveal = new IntersectionObserver(entries => {
      entries.filter(entry => entry.isIntersecting).forEach(({ target }) => {
        target.classList.add('entering');
        reveal.unobserve(target);
      });
    }, { threshold: .1 });
    cards.filter((_, index) => index % 8 > 0).forEach(card => reveal.observe(card));
  }

  const lanes = [...gallery.children];
  const rise = [112, 73, 133, 94];
  const settleDistance = [.48, .62, .49, .69];
  const spread = [-64, -20, 20, 64];
  let animationFrame;
  let geometry;

  function measure() {
    const heading = intro.getBoundingClientRect();
    const top = parseFloat(getComputedStyle(intro.closest('.intro')).top) + intro.offsetTop;
    const scale = Math.min(1.25, Math.max(.5, innerWidth / 1280));
    const laneOffsets = lanes.map(lane => lane.offsetTop + parseFloat(getComputedStyle(lane).paddingTop));
    geometry = { heroTop: top, heroHeight: heading.height, galleryTop: gallery.getBoundingClientRect().top + scrollY, laneOffsets, scale };
    updateTransition();
  }

  function updateTransition() {
    animationFrame = undefined;
    const { heroTop, heroHeight, galleryTop, laneOffsets, scale } = geometry;
    const scroll = Math.max(0, scrollY);
    const motion = !reducedMotion.matches;
    let leadingCard = Infinity;
    lanes.forEach((lane, index) => {
      const distance = Math.max(250, innerHeight * settleDistance[index]);
      const remaining = motion ? Math.max(0, 1 - scroll / distance) ** 2 : 0;
      const x = remaining * spread[index] * scale;
      const y = remaining * rise[index] * scale;
      lane.style.setProperty('--column-x', `${x}px`);
      lane.style.setProperty('--column-y', `${y}px`);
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
  measure();
}
