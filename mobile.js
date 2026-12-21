const header = document.querySelector('.header');
const nav = header.querySelector('nav');
const mobile = matchMedia('(max-width: 840px)');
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
drawer.innerHTML = '<button type="button" aria-label="Close menu"><img src="./menu-close.svg" alt=""></button>';
header.append(toggle, drawer);

function syncMenu() {
  if (mobile.matches) drawer.append(nav);
  else {
    drawer.close();
    header.querySelector('.brand').after(nav);
  }
}
syncMenu();
mobile.addEventListener('change', syncMenu);
toggle.addEventListener('click', () => {
  drawer.showModal();
  toggle.setAttribute('aria-expanded', 'true');
});
drawer.addEventListener('close', () => toggle.setAttribute('aria-expanded', 'false'));
drawer.addEventListener('click', event => {
  if (event.target.closest('a,button') || event.clientX < drawer.getBoundingClientRect().left) drawer.close();
});
window.addEventListener('pagehide', () => drawer.close());
