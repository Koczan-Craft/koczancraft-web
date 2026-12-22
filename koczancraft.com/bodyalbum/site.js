const path = location.pathname.replace(/\/$/, '');
if (/^\/bodyalbum(\/(privacy|support))?$/.test(path)) {
  const lang = new URLSearchParams(location.search).get('lang') || navigator.language.slice(0, 2);
  const slug = lang === 'ja' ? 'jp' : lang;
  if (['jp', 'pl'].includes(slug)) location.replace(path + '/' + slug + location.hash);
}
const slider = document.querySelector('input[type=range]');
if (slider) {
  const draw = () => slider.parentElement.style.setProperty('--split', slider.value + '%');
  slider.addEventListener('input', draw);
  draw();
}
