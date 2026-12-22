// Guy Snir · Pranayama — Hebrew / English switch.
// Hebrew lives in index.html; English lives here, keyed by the data-i18n attributes in the page.
//   data-i18n="key"             → the element's content
//   data-i18n-attr="alt:key"    → an attribute (alt, aria-label)
//   data-i18n-href="key"        → a link (the WhatsApp messages)
// The choice is remembered on this device. Preview with ?lang=en.

const WA = "https://wa.me/972543983443?text=";

const EN = {
  // page
  pageTitle: "Guy Snir · Pranayama & Breath",
  pageDesc: "Pranayama with Guy Snir: online group classes, private sessions and deepening intensives for teachers and practitioners.",

  // header
  skip: "Skip to content",
  brandHome: "Guy Snir, home page",
  name: "Guy Snir",
  tagline: "Yoga · Pranayama · Conscious Breathing",
  navMain: "Main navigation",
  navWhat: "Pranayama",
  navOptions: "Ways to practise",
  navFaq: "Questions",
  navContact: "Contact",
  instagram: "Instagram",

  // hero
  heroAlt: "Guy sitting with eyes closed, right hand at his nose, practising alternate-nostril breathing",
  heroTitle: "Body&nbsp;·&nbsp;Soul&nbsp;·&nbsp;Mind.<br>And the breath that connects them.",
  heroCta: "Let's begin",

  // the breath section (all layouts)
  whatLabel: "Pranayama",
  inhale: "Inhale",
  hold: "Hold",
  exhale: "Exhale",
  invNotice: "An invitation to notice",
  onlyMoment: "Only this moment remains",
  invLetGo: "An invitation to let go",
  breathEnd: "And out of that quiet, slowly, grow <strong>balance, softness and freedom.</strong>",
  cyTitle: "One breath, three moments",
  cyLead: "Every breath holds three moments, and each one is a way back home, to yourself.",
  vnTitle: "Everything meets in the breath",
  vnAlt: "Three overlapping circles: body, soul and mind. In the centre, where they meet: breath.",
  body: "Body",
  soul: "Soul",
  mind: "Mind",
  breath: "Breath",
  chipIn: "<em>Inhale</em> an invitation to notice",
  chipHold: "<em>Hold</em> only this moment",
  chipOut: "<em>Exhale</em> an invitation to let go",
  obTitle: "A circle you can always come back to",
  obLead: "Inhale, hold, exhale. And again.",
  obCenter: "This<br>moment",
  obNotice: "Notice",
  obBe: "Be",
  obLetGo: "Let go",
  wvTitle: "Rising, resting, falling",
  wvLead: "Like a wave reaching the shore: the breath rises, rests for a moment, and returns.",
  capIn: "<em>Inhale</em>An invitation to notice",
  capHold: "<em>Hold</em>Only this moment remains",
  capOut: "<em>Exhale</em>An invitation to let go",

  // ways to practise
  optEyebrow: "Ways to practise",
  optTitle: "How we practise together",
  prevCard: "Previous card",
  nextCard: "Next card",
  c1Alt: "Guy sitting in lotus pose and smiling, in front of a white arch",
  c1Title: "Online group classes",
  c1Text: "Group practice from home, within a small community of people who breathe together. Inside the group I build each person their own practice, at their own pace. A steady space to come back to, week after week.",
  c1Msg: WA + encodeURIComponent("Hi Guy, I'd like to join the group classes"),
  c1Btn: "I'd like to join",
  c2Alt: "Guy in profile, eyes closed, practising breathwork",
  c2Title: "Private session",
  c2Text: "One on one, just the two of us. Together we look at where your breath is today, and build a practice that fits your body, your pace and what you need right now. A place to ask, to try and to understand deeply.",
  c2Msg: WA + encodeURIComponent("Hi Guy, I'd like to book a private session"),
  c2Btn: "Book a session",
  c3Alt: "Guy sitting with eyes closed, palms together in front of his chest",
  c3Title: "Deepening intensives",
  c3Text: "For teachers and practitioners who want to explore deeply and continuously. Session by session we go into the techniques and the understanding behind them, and you leave with a strong practice of your own.",
  c3Week: "One week: 5 sessions, 5 hours",
  c3TwoWeeks: "Two weeks: 10 sessions, 10 hours",
  c3Msg: WA + encodeURIComponent("Hi Guy, I'd like to hear about the deepening intensives"),
  c3Btn: "About the intensives",

  // about
  aboutAlt: "Guy sitting cross-legged and laughing",
  aboutEyebrow: "A little about me",
  aboutTitle: "The place you can always come back to",
  aboutPath: "For five years I've been walking the path of yoga, practising traditional Ashtanga.",
  aboutP1: "For me, the breath is the place I can always come back to. There's no pose to reach. You sit, breathe, and notice what's happening.",
  aboutP2: "Some days my mind races and some days it's quiet, and I sit with both. And slowly, it no longer runs me.",

  // questions
  faqEyebrow: "Questions & answers",
  faqTitle: "Before we begin",
  q1: "What are the benefits of pranayama? Why do I need it at all?",
  a1: "The breath is the most direct way we have to influence how we feel. Many practitioners say regular practice helps them relax, ease stress, sleep better, focus, and feel more energy and clarity. Beyond that, it teaches you to pause, notice and come back to yourself, even in the busiest moments.",
  q2: "How is pranayama different from meditation?",
  a2: "Pranayama is the gateway to meditation. The breath is the key: it prepares the body and calms the mind, so it's easier to be present and aware. After breathwork, sitting in silence becomes much more natural.",
  q3: "Do I need experience in yoga or breathwork?",
  a3: "No. We start from the basics: how to sit comfortably and how to notice the breath. If you already practise, you'll find room to go deeper.",
  q4: "What do I need to practise from home?",
  a4: "A quiet spot, a cushion or chair that's comfortable to sit on, and a computer or phone for the online class. That's all.",
  q5: "When are the classes and how long do they last?",
  a5: "Times are posted in the quiet WhatsApp group. You can also just message me and ask.",
  q6: "What's the difference between the three ways to practise?",
  a6: "In the group class we practise together, each from home. The private session is one on one, tailored exactly to you. The deepening intensives run for one week (5 sessions) or two weeks (10 sessions), for those who want to leave with a strong practice of their own.",
  q7: "How much does it cost?",
  a7: "It depends on the option you choose. Message me on WhatsApp and I'll send all the details.",
  q8: "Are there situations where the practice needs adapting?",
  a8: "Yes. If you're pregnant, or have high blood pressure, heart or lung problems, tell me before we start and we'll adapt the practice. The practice does not replace medical treatment.",

  // contact
  contactEyebrow: "Contact",
  contactTitle: "Let's talk",
  contactText: "WhatsApp is easiest. You can also join the quiet group, where I post class updates.",
  contactMsg: WA + encodeURIComponent("Hi Guy, I'd like to hear about the practice"),
  whatsapp: "WhatsApp",
  phone: "+972 54-398-3443",
  group: "The quiet group",
  groupText: "Class updates only",
  email: "Email",

  // footer
  footerBrand: "Guy Snir · Pranayama",
  navFooter: "Footer links",
  toTop: "Back to top",
};

// Labels that the scripts set themselves (menu button, language button, announcement)
const UI = {
  he: { menuOpen: "פתיחת תפריט", menuClose: "סגירת תפריט", switchTo: "Switch to English", switchText: "EN", switchLang: "en", status: "האתר מוצג עכשיו בעברית" },
  en: { menuOpen: "Open menu", menuClose: "Close menu", switchTo: "מעבר לעברית", switchText: "עב", switchLang: "he", status: "The site is now in English" },
};

const I18N = (() => {
  const root = document.documentElement;
  const original = new Map(); // element → its Hebrew content and attributes, saved the first time we switch
  const remember = (el, key, value) => {
    if (!original.has(el)) original.set(el, {});
    const saved = original.get(el);
    if (!(key in saved)) saved[key] = value;
  };

  let lang = "he";
  const ui = (key) => UI[lang][key];

  function apply(next, { announce = false } = {}) {
    lang = next === "en" ? "en" : "he";
    const en = lang === "en";
    root.lang = lang;
    root.dir = en ? "ltr" : "rtl";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      remember(el, "html", el.innerHTML);
      const value = en ? EN[el.dataset.i18n] : original.get(el).html;
      if (value !== undefined) el.innerHTML = value;
    });
    document.querySelectorAll("[data-i18n-attr]").forEach((el) => {
      el.dataset.i18nAttr.split("|").forEach((pair) => {
        const [attr, key] = pair.split(":");
        remember(el, attr, el.getAttribute(attr));
        el.setAttribute(attr, en ? EN[key] : original.get(el)[attr]);
      });
    });
    document.querySelectorAll("[data-i18n-href]").forEach((el) => {
      remember(el, "href", el.getAttribute("href"));
      el.setAttribute("href", en ? EN[el.dataset.i18nHref] : original.get(el).href);
    });

    remember(document, "title", document.title);
    document.title = en ? EN.pageTitle : original.get(document).title;
    const desc = document.querySelector('meta[name="description"]');
    remember(desc, "content", desc.content);
    desc.content = en ? EN.pageDesc : original.get(desc).content;

    const toggle = document.querySelector(".lang-toggle");
    toggle.textContent = ui("switchText");
    toggle.lang = ui("switchLang");
    toggle.setAttribute("aria-label", ui("switchTo"));

    const menu = document.querySelector(".menu-toggle");
    const open = menu.getAttribute("aria-expanded") === "true";
    menu.setAttribute("aria-label", ui(open ? "menuClose" : "menuOpen"));

    if (announce) document.getElementById("lang-status").textContent = ui("status");
    try { localStorage.setItem("lang", lang); } catch (e) { /* private mode: just don't remember */ }
    document.dispatchEvent(new CustomEvent("langchange", { detail: lang }));
  }

  const fromUrl = new URLSearchParams(location.search).get("lang");
  let saved = null;
  try { saved = localStorage.getItem("lang"); } catch (e) { /* ignore */ }
  const start = fromUrl || saved || "he";
  if (start === "en") apply("en");

  document.querySelector(".lang-toggle").addEventListener("click", () => apply(lang === "en" ? "he" : "en", { announce: true }));

  return { ui, get lang() { return lang; } };
})();
