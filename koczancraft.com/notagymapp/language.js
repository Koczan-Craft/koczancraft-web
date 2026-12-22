const path = location.pathname.replace(/\/$/, '');
const pinned = path.match(/\/(en|jp|pl)$/);
let preference;
try {
  if (pinned) localStorage.setItem('naga-lang', pinned[1]);
  preference = localStorage.getItem('naga-lang') || localStorage.getItem('lang');
} catch { /* Language links work without storage. */ }
if (!pinned && /^\/notagymapp(\/privacy)?$/.test(path)) {
  const lang = new URLSearchParams(location.search).get('lang') || preference || navigator.language.slice(0, 2);
  const slug = lang === 'ja' ? 'jp' : lang;
  if (['en', 'jp', 'pl'].includes(slug)) location.replace(path + '/' + slug + location.hash);
}
