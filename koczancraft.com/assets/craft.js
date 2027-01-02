const $ = (s) => document.querySelector(s),
  site = "https://www.koczancraft.com/",
  ig = "https://www.instagram.com/",
  insta = ig + "koczancraft/";
const page = document.body.dataset.page;
const base = location.pathname
  .replace(/\/+$/, "")
  .replace(/\/(en|jp)$/, "")
  .replace(/\/index\.html$/, "")
  .replace(/\.html$/, "");
function language() {
  const path = location.pathname.replace(/\/+$/, "").split("/").pop();
  let saved;
  try {
    saved = localStorage.getItem("lang");
  } catch {}
  for (const lang of [
    path,
    new URLSearchParams(location.search).get("lang"),
    saved,
    navigator.language.split("-")[0],
  ]) {
    if (["ja", "jp", "en"].includes(lang)) return lang !== "en";
  }
  return false;
}
let ja = language(),
  slide = 0;
function pin() {
  const url = new URL(location.href);
  url.pathname = base + (ja ? "/jp" : "/en");
  url.searchParams.delete("lang");
  history.replaceState(null, "", url);
  try {
    localStorage.setItem("lang", ja ? "ja" : "en");
  } catch {}
}
const t = (e, j) => (ja ? j : e);
const words = (e, j) =>
  ja
    ? j
        .split("|")
        .map((x) => '<span class="phrase">' + x + "</span>")
        .join("")
    : e;
const products = [
  [
    "mtgdraftcompanion",
    "https://www.koczancraft.com/assets/mtg-light.png",
    "MTG Draft Companion",
    "games",
    "iOS · Android",
    "Pair players, track life and keep the standings for your draft night.",
    "ドラフトの対戦表を作って、|ライフと順位を記録。",
  ],
  [
    "recipetune",
    "https://www.koczancraft.com/assets/recipetune-icon.png",
    "RecipeTune",
    "kitchen",
    "iPhone · iPad",
    "Save a recipe from a photo and adjust it to the ingredients you have.",
    "写真からレシピを保存。|作る人数に合わせて|分量を調整できます。",
  ],
  [
    "notagymapp",
    "https://www.koczancraft.com/notagymapp/icon.svg",
    "Not A Gym App",
    "fitness",
    "iPhone",
    "Log sets and reps offline. See what you lifted last time.",
    "前回の重量を見ながら、|セット数や回数を記録。",
  ],
  [
    "bodyalbum",
    "https://www.koczancraft.com/bodyalbum/icon.png",
    "BodyAlbum",
    "fitness",
    "iPhone",
    "Line up progress photos and compare them side by side.",
    "同じ構図で撮った写真を並べて、|体の変化を見比べられます。",
  ],
];
const gallery = [
  [
    "https://www.koczancraft.com/assets/ig/post2.jpg",
    "C5IklPUShXg",
    "Two-tone leather tray",
    "二色の革で作ったトレイ",
  ],
  [
    "https://www.koczancraft.com/assets/ig/post1.jpg",
    "C3NOzULyfdW",
    "Hand-stitched snap case",
    "手縫いのホック付きケース",
  ],
  [
    "https://www.koczancraft.com/assets/ig/post3.jpg",
    "C99Hwc8yYso",
    "Card holder · Watch",
    "カードケースの動画を見る",
  ],
];
function render(keepPosition = false) {
  const previousY = window.scrollY;
  const hash = location.hash.slice(1),
    cat = ["games", "fitness", "kitchen"].includes(hash) ? hash : "all";
  const lang = t("en", "jp"),
    apps = t("Apps", "アプリ"),
    privacy = t("Privacy", "プライバシー"),
    news = t("News", "ニュース"),
    leather = t("Leather", "革小物");
  document.documentElement.lang = t("en", "ja");
  document.title =
    "Koczan Craft — " +
    (page === "apps"
      ? apps
      : page === "privacy"
        ? privacy
        : t("Leather goods and independent apps", "革小物とアプリ"));
  const logo = (src) =>
    '<a href="#home" class="brand"><img class="logo" alt="Koczan Craft" src="' + src + '"></a>';
  $("header").innerHTML =
    '<div class="wrap">' +
    logo("https://www.koczancraft.com/assets/wordmark-ink.png") +
    "<nav>" +
    [
      ["apps", apps],
      ["leather", leather],
      ["news", news],
      ["privacy", privacy],
    ]
      .map(
        ([id, name]) =>
          '<a href="#' + id + '" ' + (page === id ? 'aria-current="page"' : "") + ">" + name + "</a>",
      )
      .join("") +
    '</nav><div class="locale" role="group" aria-label="Language / 言語"><button aria-pressed="' +
    !ja +
    '">EN</button><span></span><button aria-pressed="' +
    ja +
    '">日本語</button></div></div>';
  document.querySelectorAll(".locale button").forEach(
    (b, i) =>
      (b.onclick = () => {
        ja = !!i;
        pin();
        render(true);
        document.querySelectorAll(".locale button")[i].focus({ preventScroll: true });
      }),
  );
  $("footer").innerHTML =
    '<div class="wrap">' +
    logo("https://www.koczancraft.com/assets/wordmark-white.png") +
    '<a href="#privacy">' +
    privacy +
    '</a><a href="mailto:contact@koczancraft.com">' +
    t("Contact", "お問い合わせ") +
    '</a><a href="' +
    insta +
    '">Instagram ↗</a></div>';
  function card([slug, img, title, type, os, en, jp]) {
    const url = site + slug + "/",
      policy = url + "privacy/" + lang,
      icon = '<img class="icon" src="' + img + '" alt="">',
      name = slug === "recipetune" ? t(title, "レシピチューン") : title;
    if (page === "privacy")
      return (
        '<a class="policy" href="' +
        policy +
        '">' +
        icon +
        name +
        "<span>" +
        t("Privacy policy", "プライバシーポリシー") +
        " ↗</span></a>"
      );
    const upcoming = ["notagymapp", "bodyalbum"].includes(slug);
    const meta = "<small>" + os + (upcoming ? t(" · Coming soon", " · 公開予定") : "") + "</small>",
      description = "<p>" + words(en, jp) + "</p>",
      link =
        '<a class="link" aria-label="' +
        name +
        " " +
        privacy +
        '" href="' +
        policy +
        '">' +
        privacy +
        " ↗</a>";
    if (page === "apps")
      return (
        '<article class="product">' +
        icon +
        '<div><h3><a href="' +
        url +
        lang +
        '">' +
        name +
        "</a></h3>" +
        meta +
        description +
        '<div class="actions"><a class="cta" href="' +
        url +
        lang +
        '">' +
        t("Explore app", "詳しく見る") +
        " ↗</a>" +
        link +
        "</div></div></article>"
      );
    return (
      '<article class="app"><a href="' +
      url +
      lang +
      '">' +
      icon +
      "<h3>" +
      name +
      " ↗</h3></a>" +
      meta +
      description +
      link +
      "</article>"
    );
  }
  const main = $("main");
  if (page === "privacy")
    main.innerHTML =
      '<div class="page"><h1>' +
      privacy +
      '</h1><p class="lead">' +
      words(
        "Choose an app to read its privacy policy.",
        "アプリごとの|プライバシーポリシーを|ご覧いただけます。",
      ) +
      "</p>" +
      products.map(card).join("") +
      "</div>";
  else if (page === "apps") {
    const filters = [
      ["all", t("All", "すべて")],
      ["games", t("Games", "ゲーム")],
      ["kitchen", t("Cooking", "料理")],
      ["fitness", t("Fitness", "フィットネス")],
    ];
    main.innerHTML =
      '<div class="page"><h1>' +
      apps +
      '</h1><p class="lead">' +
      words(
        "Here’s what I’ve built so far, including two iPhone apps I’m still working on.",
        "これまでに作ったアプリと、|いま開発中のものを|紹介します。",
      ) +
      '</p><div class="filters">' +
      filters
        .map(
          ([id, label]) =>
            '<button data-id="' + id + '" aria-pressed="' + (cat === id) + '">' + label + "</button>",
        )
        .join("") +
      '</div><div class="catalog">' +
      products
        .filter((p) => cat === "all" || cat === p[3])
        .map(card)
        .join("") +
      "</div></div>";
    document
      .querySelectorAll(".filters button")
      .forEach((b) => (b.onclick = () => (location.hash = b.dataset.id)));
  } else {
    main.innerHTML =
      '<section class="desk"><div class="letter"><h1>' +
      t("Some days I sew.<br><em>Some days I code.</em>", "革を縫う日も、<br><em>コードを書く日も。</em>") +
      "</h1><p>" +
      words(
        "Hi, I’m Michał. In my spare time, I cut leather by hand and stitch it into wallets, trays and little cases.",
        "こんにちは、Michałです。|趣味のレザークラフトで、|財布や小さなトレイを|ひとつずつ手縫いしています。",
      ) +
      "</p><p>" +
      words(
        "Other evenings I open my laptop and work on an app. This is where I keep the things I’ve made, as well as a few I’m still figuring out.",
        "パソコンに向かって、|アプリを作るのも好きです。|完成した作品も、|まだ試作中のものも、|ここで少しずつ紹介していきます。",
      ) +
      '</p><div class="signature"><a href="#projects">' +
      t("See my apps", "作ったアプリを見る") +
      ' ↓</a><a href="' +
      insta +
      '">Instagram ↗</a></div></div><div class="album" id="leather"><figure><a class="photo">' +
      gallery
        .map(
          ([img, , en, jp], i) =>
            '<img src="' + img + '" alt="' + t(en, jp) + '" style="opacity:' + Number(slide === i) + '">',
        )
        .join("") +
      '</a><div class="caption"><a aria-live="polite"></a><div class="controls"><span></span><button aria-label="' +
      t("Previous photo", "前の写真") +
      '">←</button><button aria-label="' +
      t("Next photo", "次の写真") +
      '">→</button></div></div></figure></div></section>' +
      '<section class="notebook" id="projects"><div class="storyhead"><h2>' +
      t("What I’m building", "アプリ作り") +
      '</h2><a class="link" href="#apps">' +
      t("Browse by category", "ジャンルから探す") +
      ' →</a></div><p class="note">' +
      words(
        "Who am I playing next round? How much flour do I need if I’m cooking for two? I like making little apps for questions like these.",
        "「次の対戦相手は誰だっけ？」|「2人分なら小麦粉は何グラム？」|友だちとのカードゲームや、|毎日の料理。|ふとした疑問がきっかけで、|アプリを作り始めました。",
      ) +
      '</p><div class="grid">' +
      products.map(card).join("") +
      "</div></section>" +
      '<section id="news" class="notebook"><h2>' +
      t("Notes from my desk", "近況とお知らせ") +
      '</h2><div class="updates"><a href="' +
      site +
      "mtgdraftcompanion/" +
      lang +
      '#updates"><img src="https://www.koczancraft.com/mtgdraftcompanion/assets/vale.webp" alt=""><div><small>MTG Draft Companion 2.0</small><h3>' +
      words(
        "A first look at scanning a whole deck in one photo",
        "写真1枚でデッキを読み取る|新機能のご紹介",
      ) +
      '</h3></div><b>↗</b></a><a href="' +
      site +
      "recipetune/" +
      lang +
      '#scale"><img src="https://www.koczancraft.com/recipetune/assets/dishes/oyakodon.jpg" alt=""><div><small>RecipeTune</small><h3>' +
      words("Cooking with what’s on hand", "手元の食材に合わせて|レシピの分量を変える方法") +
      "</h3></div><b>↗</b></a></div></section>";
    function show(i) {
      slide = (i + gallery.length) % gallery.length;
      document.querySelectorAll("figure img").forEach((img, j) => {
        img.style.opacity = Number(j === slide);
        img.setAttribute("aria-hidden", j !== slide);
      });
      $(".caption a").href = ig + "p/" + gallery[slide][1] + "/";
      $(".caption a").textContent = gallery[slide][ja ? 3 : 2] + " ↗";
      $(".photo").href = $(".caption a").href;
      $(".photo").setAttribute("aria-label", $(".caption a").textContent);
      $(".controls span").textContent = "0" + (slide + 1) + " / 03";
      $("figure").classList.toggle("video", slide === 2);
    }
    show(slide);
    document
      .querySelectorAll(".controls button")
      .forEach((b, i) => (b.onclick = () => show(slide + (i ? 1 : -1))));
  }
  const anchors = { home: "", apps: "apps/", privacy: "apps/privacy/" };
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    const id = a.hash.slice(1);
    if (Object.prototype.hasOwnProperty.call(anchors, id)) a.href = site + anchors[id] + lang;
    else if (page !== "home") a.href = site + lang + a.hash;
  });
  if (page === "privacy") {
    $(".page").insertAdjacentHTML(
      "beforeend",
      '<p class="requests">' +
        t("Questions or deletion requests", "お問い合わせ・削除のご依頼") +
        '<br><a class="link" href="mailto:privacy@koczancraft.com">privacy@koczancraft.com</a></p>',
    );
    const contact = $('footer a[href^="mailto:"]');
    contact.href = "mailto:privacy@koczancraft.com";
    contact.textContent = "privacy@koczancraft.com";
  }
  const target = hash === "apps" ? "projects" : hash;
  if (keepPosition) window.scrollTo({ top: previousY, behavior: "instant" });
  else if (page === "home" && ["news", "leather", "projects"].includes(target))
    $("#" + target).scrollIntoView({ behavior: "instant" });
  else window.scrollTo({ top: 0, behavior: "instant" });
  if (page === "apps" && location.hash) $(".filters [aria-pressed=true]")?.focus({ preventScroll: true });
}
pin();
window.addEventListener("hashchange", () => render());
render();
