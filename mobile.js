const header = document.querySelector('.header');
const nav = header.querySelector('nav');
const mobile = matchMedia('(max-width: 840px), (pointer: coarse)');
const toggle = document.createElement('button');
toggle.className = 'menu-toggle';
toggle.type = 'button';
toggle.setAttribute('aria-controls', 'mobile-menu');
toggle.setAttribute('aria-expanded', 'false');
toggle.setAttribute('aria-label', 'Open menu');
toggle.innerHTML = '<img src="./menu.svg" alt="">';
const drawer = document.createElement('dialog');
drawer.id = 'mobile-menu';
drawer.setAttribute('aria-label', 'Navigation');
drawer.innerHTML = '<button type="button" aria-label="Close menu"><img src="./714a370ae19bd3d6.svg" alt=""></button>';
header.append(toggle, drawer);

const language = nav.querySelector('.language');
const picker = document.createElement('div');
picker.className = 'locale-picker';
picker.setAttribute('role', 'group');
picker.setAttribute('aria-label', 'Language');
picker.innerHTML = `
  <img src="./assets/6cdad7c128dbc9a9.svg" width="22" height="22" alt="">
  <button type="button" data-lang="en" aria-label="English">EN</button>
  <button type="button" data-lang="ko" aria-label="한국어">KR</button>`;
function syncLocale() {
  for (const option of picker.querySelectorAll('button')) {
    option.setAttribute('aria-pressed', String(option.dataset.lang === document.documentElement.lang));
  }
}
picker.addEventListener('click', event => {
  const target = event.target.closest('button')?.dataset.lang;
  if (!target) return;
  if (language.tagName === 'BUTTON') {
    if (document.documentElement.lang !== target) language.click();
    return;
  }
  const url = new URL(location.href);
  const koreanDefault = document.body.classList.contains('about-page');
  if (target === 'ko') {
    if (koreanDefault) url.searchParams.delete('lang');
    else url.searchParams.set('lang', 'ko');
  } else {
    if (koreanDefault) url.searchParams.set('lang', 'en');
    else url.searchParams.delete('lang');
  }
  if (url.href !== location.href) location.assign(url);
});

function syncMenu() {
  if (mobile.matches) {
    nav.append(picker);
    drawer.append(nav);
  }
  else {
    picker.remove();
    drawer.close();
    header.querySelector('.brand').after(nav);
  }
}
syncMenu();
mobile.addEventListener('change', syncMenu);
drawer.addEventListener('keydown', () => drawer.classList.remove('touch-open'));
toggle.addEventListener('click', event => {
  syncLocale();
  drawer.classList.toggle('touch-open', event.detail > 0);
  drawer.showModal();
  toggle.setAttribute('aria-expanded', 'true');
});
drawer.addEventListener('close', () => toggle.setAttribute('aria-expanded', 'false'));
drawer.addEventListener('click', event => {
  if (event.target.closest('a,button') || event.clientX < drawer.getBoundingClientRect().left) drawer.close();
});
window.addEventListener('pagehide', () => drawer.close());

// Optional phone action bar
import "./mobile-actions.js?v=buttons46-1";
