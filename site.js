import { columns } from './gallery.js';
import { featuredProjects } from './projects.js';
import { renderAbout, renderWork, renderProject } from './pages.js';

const email = 'yhcgrp.contact@gmail.com';
const page = new URL(location.href);
const isContact = document.body.classList.contains('contact-page');
function setupLanguageMenu() {
  const original = document.querySelector('.language');
  if (!original) return;
  const wrap = document.createElement('div');
  wrap.className = 'language-picker';
  wrap.innerHTML = `<button type="button" class="language" aria-expanded="false" aria-controls="language-options"></button>
    <div id="language-options" hidden>
      <button type="button" data-lang="en" lang="en">EN</button>
      <button type="button" data-lang="ko" lang="ko">KR</button>
    </div>`;
  const trigger = wrap.querySelector('.language');
  const options = wrap.querySelector('#language-options');
  trigger.append(...original.childNodes);
  original.replaceWith(wrap);
  function show(open) {
    trigger.setAttribute('aria-expanded', String(open));
    options.hidden = !open;
  }
  wrap.addEventListener('pointerenter', e => {
    if (e.pointerType === 'mouse') show(true);
  });
  wrap.addEventListener('pointerleave', e => {
    if (e.pointerType === 'mouse' && !options.contains(document.activeElement)) show(false);
  });
  trigger.addEventListener('click', e => show(e.pointerType === 'mouse' || options.hidden));
  wrap.addEventListener('focusout', e => {
    if (!wrap.contains(e.relatedTarget)) show(false);
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !options.hidden) {
      if (wrap.contains(document.activeElement)) trigger.focus();
      show(false);
    }
  });
  document.addEventListener('pointerdown', e => {
    if (!wrap.contains(e.target)) show(false);
  });
  options.addEventListener('click', e => {
    const lang = e.target.dataset.lang;
    if (!lang) return;
    trigger.focus({preventScroll:true});
    show(false);
    if (e.target.getAttribute('aria-pressed') === 'true') return;
    if (isContact) {
      trigger.dispatchEvent(new CustomEvent('selectlanguage', {detail:lang}));
      return;
    }
    const url = new URL(location.href);
    if (lang === 'ko') url.searchParams.set('lang', lang);
    else url.searchParams.delete('lang');
    location.assign(url);
  });
  return trigger;
}
const language = setupLanguageMenu();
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
  language?.setAttribute('aria-label', korean ? '언어 선택' : 'Select language');
  document.querySelectorAll('#language-options button').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.lang === (korean ? 'ko' : 'en')));
  });
}

const initialKorean = isContact ? page.searchParams.get('lang') !== 'en' : page.searchParams.get('lang') === 'ko';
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
  const labels = [...form.closest('main').querySelectorAll('[data-copy]')].map(node => [node, node.innerHTML]);
  const fields = [...form.querySelectorAll('[data-en-placeholder]')].map(node => [node, node.placeholder]);
  let korean = initialKorean;

  function renderContact() {
    document.documentElement.lang = korean ? 'ko' : 'en';
    setLanguageLinks(korean);
    labels.forEach(([node, original]) => node.innerHTML = korean ? original : node.dataset.en);
    fields.forEach(([node, original]) => node.placeholder = korean ? original : node.dataset.enPlaceholder);
    form.querySelector('.form-note').textContent = '';
  }
  renderContact();
  language.addEventListener('selectlanguage', e => {
    korean = e.detail === 'ko';
    if (korean) page.searchParams.set('lang', 'ko');
    else page.searchParams.set('lang', 'en');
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
  document.documentElement.lang = initialKorean ? 'ko' : 'en';
  const content = document.querySelector('.about-content, .work-content, .project-content');
  if (content?.classList.contains('about-content')) renderAbout(content, initialKorean);
  if (content?.classList.contains('work-content')) renderWork(content, initialKorean);
  if (content?.classList.contains('project-content')) renderProject(content, initialKorean, page);
  setLanguageLinks(initialKorean);
}

if (document.body.classList.contains('home-page')) {
  const intro = document.querySelector('.intro h1');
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
      card.setAttribute('aria-label', label);
      card.href = `./project.html?${project ? `id=${project}` : `photo=${id}`}&from=home${languageQuery}`;
      card.className = 'card';
      card.style.setProperty('--height', height);
      card.style.setProperty('--entry-x', `${(columnIndex - 1.5) * 38}px`);
      card.style.setProperty('--delay', `${columnIndex * 45}ms`);
      card.dataset.id = id;
      card.innerHTML = `<span class="card-media"><img src="./assets/${file}" alt="" decoding="async" ${row < 2 ? '' : 'loading="lazy"'}></span>`;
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
