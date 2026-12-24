// Remove the import in mobile.js to restore the original floating actions.
const bar = document.createElement('div');
bar.className = 'phone-actions';
bar.innerHTML = `
  <button type="button" class="page-back" hidden><span aria-hidden="true"></span></button>
  <a></a><a></a>`;
const [contact, work] = bar.querySelectorAll('a');
const topButton = bar.querySelector('button');
function translate() {
  const ko = document.documentElement.lang === 'ko';
  const query = ko ? '?lang=ko' : '?lang=en';
  contact.href = './contact.html' + query + (document.body.classList.contains('contact-page') ? '#inquiry' : '');
  work.href = './work.html' + query;
  contact.textContent = ko ? '프로젝트 문의' : 'Project inquiry';
  work.textContent = ko ? '프로젝트 보기' : 'View work';
  topButton.setAttribute('aria-label', ko ? '맨 위로' : 'Back to top');
}
translate();
new MutationObserver(translate).observe(document.documentElement, {attributes:true, attributeFilter:['lang']});
function syncTop() {
  topButton.hidden = scrollY < 80;
}
topButton.addEventListener('click', () => window.scrollTo({
  top:0, behavior:matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
}));
addEventListener('scroll', syncTop, {passive:true});
addEventListener('pageshow', syncTop);
syncTop();
const css = document.createElement('style');
css.textContent = `
.phone-actions{display:none}
@media(max-width:740px){
  body:has(>.phone-actions){padding-bottom:calc(72px + env(safe-area-inset-bottom))}
  body:has(>.phone-actions) .floating-actions{display:none}
  .phone-actions{position:fixed;inset:auto 0 0;z-index:10;background:#000;display:grid;grid-template-columns:239fr 125fr;gap:12px;padding:13px 13px calc(13px + env(safe-area-inset-bottom))}
  .phone-actions a{display:grid;place-items:center;color:white;font-size:12px;font-weight:700;line-height:18px;height:46px;border-radius:22.5px}
  .phone-actions a:first-of-type{background:linear-gradient(45deg,#2133B5 24%,#086ECF 49%,#12EDF0 76%);background-size:250% 250%;background-position:50% 50%}
  @media(prefers-reduced-motion:no-preference){
    .phone-actions a:first-of-type{animation:contactGradient 6s ease-in-out infinite}
  }
  .phone-actions a:last-child{border:0.7px solid white}
  .phone-actions button{display:grid;place-items:center;position:absolute;inset:auto 25px calc(100% + 7px) auto;width:44px;height:44px;padding:0;background:#0004;border:1px solid white;border-radius:50%;color:white}
  .phone-actions button[hidden]{display:none}
  .phone-actions button span{transform:rotate(90deg)}
  #inquiry{scroll-margin-top:80px}
}`;
document.head.append(css);
document.body.append(bar);
