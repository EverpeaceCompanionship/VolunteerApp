/* ============================================================
   Ten days of gratitude — International Volunteer Day 2026
   Animated banner shared by the Volunteer Portal and the website.

   • Shown from START to END (Ottawa time), then hides itself.
   • Slides: an introduction that explains the celebration, then
     the messages. Auto-advances, pauses on hover/focus, has
     previous/next/pause controls, swipe on phones, and stays
     still for people who prefer reduced motion.
   • Portal  (data-mode="portal"):  every message released so far,
     today's first (message N on day N; optional `from: "HH:MM"`).
   • Website (data-mode="website"): only messages marked
     `website: true`; `websiteAuthor` (initials) replaces the name there.
   • Language: data-lang on the box, else the portal's EN/FR toggle,
     else <html lang>. Messages stay as their authors wrote them.

   No personal data here — this file is public.
   ============================================================ */
(function () {
  var START = '2026-11-27';        // day 1
  var END   = '2026-12-06';        // last day shown (day 10)
  var TOTAL = 10;
  var SLIDE_MS = 10000;

  var MESSAGES = [
    {
      day: 1,
      website: true,
      text: 'Our organization is only as strong as the hearts behind it, and your selfless dedication is the very reason we stand today. Thank you for turning compassion into action and carrying our mission forward when it matters most. May your generosity return to you tenfold —',
      highlight: 'Jazakum Allahou Khayra Al Jazae.',
      author: 'Nadia Olfa Kebaier',
      role: 'Founder & Chair, Board of Directors'
    },
    {
      day: 2,
      // Letter layout: opening / greeting / paragraphs / closing (no "Thank you" heading)
      opening: 'Bismillah · Assalamu alaikum wa rahmatullahi wa barakatuh',
      greeting: 'Dear Everpeace Companionship volunteers,',
      paragraphs: [
        'May Allah reward each of you immensely for the kindness, compassion, and time you dedicate to visiting our Ottawa Muslim seniors.',
        'Your visits are more than moments of companionship. They remind our seniors that they are valued, remembered, and never forgotten. Offering your time can brighten someone’s day and ease the loneliness of their heart. Caring for our elders is an act of honor and a reflection of beautiful Islamic character.',
        'May Allah accept your efforts as worship, place barakah in your time, and reward you for every smile you bring and every heart you touch. May your kindness weigh heavy on your scale of good deeds, and may Allah always be pleased with you.'
      ],
      closing: 'Ameen · Jazak Allahu Khayran',
      author: 'Sr. Lorin Soultan',
      website: true, websiteAuthor: 'L.S.',   // website shows initials only
      role: 'Director, Board of Directors'
    },
    {
      day: 3,
      text: 'Time is the most precious gift, and you give it to those who need it most. Thank you for bringing comfort, dignity and companionship to our seniors.',
      highlight: 'May Allah reward you abundantly.',
      author: 'Br. Naeem Ahmed',
      website: true, websiteAuthor: 'N.A.',   // website shows initials only
      role: 'Director, Board of Directors'
    },
    {
      day: 4,
      from: '16:20',   // goes up at Maghrib (Ottawa sunset ≈ 4:21 PM on 30 Nov); Day 3 stays until then
      opening: 'Alhamdulillah Who brought us together in His obedience.',
      paragraphs: [
        { text: 'الحمد لله الذي جمعنا على طاعته.', style: 'arabic' },
        'Jazakum Allahu khayran to each of you for giving so generously of your time, even with all that you already carry.',
        { text: 'Allah says in a hadith qudsi, “My love is due to those who visit one another for My sake.”', style: 'italic' },
        { text: 'قال اللهُ عزَّ وجلَّ: وجبت محبتي للمتحابِّين فيَّ، والمتجالسين فيَّ، والمتزاورين فيَّ، والمتباذلين فيَّ.', style: 'arabic' },
        'And what a beautiful thing it is to seek His pleasure by visiting someone who is ill or elderly, when only Allah knows what that visit may have eased in their heart.',
        { text: 'Bi fadhli Lah, you made these visits possible.', goldTail: 'May He accept every effort you made, give you strength to continue doing good, and make every step you took to someone’s door a step closer to Jannah ♥' }
      ],
      author: 'Sr. Ryma Iskounene',
      website: true, websiteAuthor: 'R.I.',   // website shows initials only
      role: 'Director, Board of Directors'
    }
    ,{
      day: 5,
      opening: 'Assalamu Alaikum,',
      paragraphs: [
        { text: 'On this International Volunteer Day, I want to express my deepest gratitude and appreciation to all our incredible volunteers. Your dedication and kindness make a truly special impact in the lives of our seniors every day —', goldTail: 'may Allah bless you and reward you abundantly for all your efforts, Insha’Allah!' }
      ],
      author: 'Br. Muhammed Maahir',
      website: true, websiteAuthor: 'M.M.',   // website shows initials only
      role: 'Member, Advisory Committee'
    }
    ,{
      day: 6,
      paragraphs: [
        'Our heartfelt appreciation goes to each of you for the time, care, and kindness you bring into the lives of our seniors.',
        'When you visit someone in their home, you are doing much more than providing support. You are making them feel remembered, valued, respected, and connected. Sometimes, simply sitting with someone, listening to their stories, sharing a smile, or asking how they are doing can mean more than we realize. Your presence reminds them that they are not alone and that someone genuinely cares.',
        { text: 'Thank you for giving not only your time but also your hearts. Your kindness makes a difference, and every visit has the potential to brighten someone’s day.', goldTail: 'May Allah bless you and reward you for your beautiful efforts. \u2665\ufe0e' }
      ],
      author: 'Dr. Razia Butt',
      website: true, websiteAuthor: 'R.B.',   // website shows initials only
      role: 'Member, Advisory Committee'
    }
    ,{
      day: 7,
      text: 'Jazakum Allahu Khayran to all our wonderful volunteers for your kindness, compassion, and dedication in supporting our seniors. May Allah (SWT) reward you abundantly for every moment of care, comfort, and joy you bring into their lives.',
      highlight: 'May He bless your time and efforts and make your service a source of ongoing reward, Ameen.',
      author: 'Dr. Iman Hassan',
      website: true, websiteAuthor: 'I.H.',   // website shows initials only
      role: 'Member, Advisory Committee'
    }
    ,{
      day: 8,
      website: true, websiteAuthor: 'F.A.H.',   // website shows initials only
      paragraphs: [
        { text: 'The Prophet ﷺ said the best of people are those most beneficial to others. You live that every week.', goldTail: 'May Allah reward you abundantly for all you do for our seniors.' },
        { text: 'Your sister in service and Islam,', style: 'italic' }
      ],
      author: 'Sr. Faiza Ahmed-Hassan',
      role: 'Counselor Member, Advisory Committee'
    }
    ,{
      day: 9,
      website: true,   // full name on the website too (Nadia, Dec 4)
      text: 'May Allah reward you for providing care to our elders who are far too often neglected.',
      author: 'Br. Marc (Abdul Hay) Wabafiyebazu',
      role: 'Vice-Chair & Treasurer, Board of Directors'
    }
    ,{
      day: 9,
      website: true,
      paragraphs: [
        { text: 'To every volunteer who so generously gives their time, presence and heart: through your companionship, our elders are honored, remembered and surrounded with dignity and belonging.', goldTail: 'May your kindness return to you in abundance.' },
        { text: 'À chaque bénévole qui offre si généreusement son temps, sa présence et son cœur : grâce à votre compagnie, nos aînés sont honorés, entourés de dignité et d’un véritable sentiment d’appartenance. Que votre bonté vous revienne en abondance.', style: 'italic' }
      ],
      author: 'The Everpeace Companionship Team',
      role: 'L’équipe d’Everpeace Companionship'
    }
  ];

  var STR = {
    en: {
      kicker: 'Ten days of gratitude',
      title: 'Celebrating our volunteers',
      intro: 'From November 27 to December 6, leading up to International Volunteer Day, Everpeace Companionship is celebrating its volunteers. They are dear to us, truly members of our family, who give their precious time to help break the isolation and loneliness of our Muslim seniors, always with the utmost respect.',
      who: 'Each day, a member of our Board of Directors or Advisory Committee shares a heartfelt message of thanks, in recognition of the essential role our volunteers hold at the heart of Everpeace Companionship.',
      dates: '27 November – 6 December 2026',
      day: 'Day', of: 'of', message: 'Message',
      thanks: 'Thank you', prev: 'Previous', next: 'Next', pause: 'Pause', play: 'Play',
      more: 'Read the full message', less: 'Show less', slide: 'Slide', region: 'Ten days of gratitude for our volunteers',
      ivd: 'International Volunteer Day · 5 December'
    },
    fr: {
      kicker: 'Dix jours de gratitude',
      title: 'Nous célébrons nos bénévoles',
      intro: 'Du 27 novembre au 6 décembre, à l’approche de la Journée internationale des bénévoles, Everpeace Companionship célèbre ses bénévoles. Ils nous sont très chers, de véritables membres de notre famille, qui offrent leur temps précieux pour aider à briser l’isolement et la solitude de nos aînés musulmans, toujours avec le plus grand respect.',
      who: 'Chaque jour, un membre de notre conseil d’administration ou de notre comité consultatif partage un message de remerciement sincère, en reconnaissance du rôle essentiel que nos bénévoles jouent au cœur d’Everpeace Companionship.',
      dates: '27 novembre – 6 décembre 2026',
      day: 'Jour', of: 'sur', message: 'Message',
      thanks: 'Merci', prev: 'Précédent', next: 'Suivant', pause: 'Pause', play: 'Lecture',
      more: 'Lire le message complet', less: 'Réduire', slide: 'Diapositive', region: 'Dix jours de gratitude pour nos bénévoles',
      ivd: 'Journée internationale des bénévoles · 5 décembre'
    }
  };
  var MONTHS = { en: ['January','February','March','April','May','June','July','August','September','October','November','December'],
                 fr: ['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'] };
  var WEEKDAYS = { en: ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],
                   fr: ['dimanche','lundi','mardi','mercredi','jeudi','vendredi','samedi'] };

  function ottawaToday() {
    try {
      var p = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Toronto', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date());
      var g = function (t) { return p.filter(function (x) { return x.type === t; })[0].value; };
      return g('year') + '-' + g('month') + '-' + g('day');
    } catch (e) {
      var d = new Date();
      return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
    }
  }
  function ottawaTime() {
    try { return new Intl.DateTimeFormat('en-GB', { timeZone: 'America/Toronto', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date()).replace(/^24/, '00'); }
    catch (e) { var d = new Date(); return ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2); }
  }
  function addDays(iso, n) {
    var a = iso.split('-').map(Number), d = new Date(Date.UTC(a[0], a[1] - 1, a[2] + n));
    return d.toISOString().slice(0, 10);
  }
  function dayIndex(today) {
    var a = START.split('-').map(Number), b = today.split('-').map(Number);
    return Math.round((Date.UTC(b[0], b[1] - 1, b[2]) - Date.UTC(a[0], a[1] - 1, a[2])) / 864e5) + 1;
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
  }
  function liveFilter(n, now) { return function (m) { return m.day < n || (m.day === n && (!m.from || now >= m.from)); }; }
  function langOf(box) {
    var l = box.getAttribute('data-lang');
    if (!l) { try { if (typeof currentLang !== 'undefined') l = currentLang; } catch (e) {} }
    if (!l) l = (document.documentElement.lang || 'en').slice(0, 2);
    return l === 'fr' ? 'fr' : 'en';
  }
  var reduceMotion = false;
  try { reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}

  var base = (function () {
    var s = document.currentScript && document.currentScript.src;
    return s ? s.replace(/[^/]*$/, '') : 'https://everpeacecompanionship.github.io/VolunteerApp/';
  })();
  var LOGO = base + 'images/logo-gold-champagne.png';

  var CSS = '' +
  '.epg{margin:0 0 22px;font-family:"EB Garamond",Georgia,serif}' +
  '.epg-banner{position:relative;background:radial-gradient(ellipse at 22% 30%,#123068 0%,#0A2150 30%,#051635 64%,#030E24 100%);color:#FBF7EE;border-radius:10px;padding:14px;box-shadow:0 1px 2px rgba(5,22,53,.08),0 18px 40px -26px rgba(5,22,53,.6);overflow:hidden}' +
  '.epg-banner::before{content:"";position:absolute;inset:0;background:linear-gradient(115deg,transparent 0%,transparent 40%,rgba(226,198,142,.06) 50%,transparent 60%,transparent 100%);background-size:250% 100%;animation:epg-sheen 9s ease-in-out infinite;pointer-events:none}' +
  '@keyframes epg-sheen{0%{background-position:120% 0}55%,100%{background-position:-120% 0}}' +
  '.epg-frame{position:relative;border:1px solid rgba(205,174,116,.55);outline:1px solid rgba(205,174,116,.3);outline-offset:4px;border-radius:2px;padding:18px 26px 16px}' +
  '.epg-star{position:absolute;width:12px;height:12px;color:#CDAE74;animation:epg-twinkle 4s ease-in-out infinite}' +
  '.epg-star svg{display:block;width:100%;height:100%}' +
  '.epg-star.tl{top:-11px;left:-11px}.epg-star.tr{top:-11px;right:-11px;animation-delay:1s}.epg-star.bl{bottom:-11px;left:-11px;animation-delay:2s}.epg-star.br{bottom:-11px;right:-11px;animation-delay:3s}' +
  '@keyframes epg-twinkle{0%,100%{opacity:.55;transform:scale(.85)}50%{opacity:1;transform:scale(1.15)}}' +
  '.epg-top{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px 16px;padding-bottom:12px;margin-bottom:16px;border-bottom:1px solid rgba(205,174,116,.3)}' +
  '.epg-kicker{font-size:13px;letter-spacing:.24em;text-transform:uppercase;color:#CDAE74;font-weight:600}' +
  '.epg-days{display:flex;align-items:center;gap:10px;font-size:13px;letter-spacing:.16em;text-transform:uppercase;color:#E4E6EC}' +
  '.epg-dots10{display:flex;gap:5px}.epg-dots10 i{display:block;width:7px;height:7px;transform:rotate(45deg);border:1px solid #CDAE74}.epg-dots10 i.on{background:#CDAE74}.epg-dots10 i.now{background:#E2C68E;box-shadow:0 0 0 3px rgba(226,198,142,.25);animation:epg-pulse 2.4s ease-in-out infinite}' +
  '@keyframes epg-pulse{0%,100%{box-shadow:0 0 0 2px rgba(226,198,142,.15)}50%{box-shadow:0 0 0 5px rgba(226,198,142,.3)}}' +
  '.epg-stage{display:grid}' +
  '.epg-slide{grid-area:1/1;display:grid;grid-template-columns:180px 1fr;gap:0 28px;align-items:center;opacity:0;visibility:hidden;transform:translateX(18px);transition:opacity .7s ease,transform .7s ease,visibility 0s linear .7s}' +
  '.epg-slide.on{opacity:1;visibility:visible;transform:none;transition:opacity .7s ease,transform .7s ease,visibility 0s}' +
  '.epg-badge{text-align:center;padding-right:22px;border-right:1px solid rgba(205,174,116,.4);align-self:stretch;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px}' +
  '.epg-logo{display:block;width:84px;height:auto;margin:0 auto 6px}' +
  '.epg-num{font-family:"Cormorant Garamond",Georgia,serif;font-size:50px;line-height:1;color:#CDAE74;font-weight:500}' +
  '.epg-month{font-size:12px;letter-spacing:.2em;text-transform:uppercase;font-weight:600}' +
  '.epg-wd{font-style:italic;font-size:15px;color:#E4E6EC}' +
  '.epg-mn{font-size:12.5px;letter-spacing:.16em;font-weight:600;text-transform:uppercase;color:#CDAE74;margin-top:8px}' +
  '.epg-h{font-family:"Cormorant Garamond",Georgia,serif;font-style:italic;font-weight:500;font-size:clamp(30px,4.4vw,44px);line-height:1.05;margin:0 0 8px;color:#FBF7EE}' +
  '.epg-h small{display:block;font-size:.55em;color:#E2C68E;margin-top:2px}' +
  '.epg-intro p{margin:0 0 12px;font-size:19.5px;line-height:1.7;font-weight:500;color:#FFFFFF;text-shadow:0 1px 2px rgba(3,14,36,.7);max-width:68ch}' +
  '.epg-intro .epg-who{font-style:italic;color:#EFD9A8;font-size:19px}' +
  '.epg-intro .epg-when{font-size:13.5px;letter-spacing:.18em;text-transform:uppercase;font-weight:600;color:#E2C68E;margin:4px 0 0}' +
  '.epg-clip{position:relative;max-height:15em;overflow:hidden;transition:max-height .5s ease}' +
  '.epg-clip.cut{-webkit-mask-image:linear-gradient(#000 82%,transparent);mask-image:linear-gradient(#000 82%,transparent)}' +
  '.epg-clip.open{max-height:none;-webkit-mask-image:none;mask-image:none}' +
  '.epg-clip p{margin:0 0 12px;font-size:19.5px;line-height:1.7;font-weight:500;color:#FFFFFF;text-shadow:0 1px 2px rgba(3,14,36,.7);max-width:68ch}' +
  '.epg-clip .epg-open{font-family:"Cormorant Garamond",Georgia,serif;font-style:italic;font-size:22px;line-height:1.4;font-weight:400;color:#EFD9A8}' +
  '.epg-clip p.epg-ar{font-family:"Amiri","Noto Naskh Arabic",serif;font-size:22px;line-height:1.9;text-align:right;color:#EFD9A8;max-width:none}' +
  '.epg-clip p.epg-it{font-style:italic}.epg-clip .epg-gold,.epg-clip em{color:#EFD9A8;font-style:italic}' +
  '.epg-more{background:none;border:0;padding:4px 0;margin:0;font:inherit;font-size:13.5px;letter-spacing:.14em;text-transform:uppercase;font-weight:600;color:#CDAE74;cursor:pointer;min-height:32px}' +
  '.epg-more:hover{text-decoration:underline}' +
  '.epg-sign{font-family:"Great Vibes",cursive;font-size:32px;color:#CDAE74;margin:6px 0 0;line-height:1.1}' +
  '.epg-role{font-size:13px;letter-spacing:.16em;text-transform:uppercase;font-weight:600;color:#E4E6EC;margin-top:2px}' +
  '.epg-bar{display:flex;align-items:center;justify-content:center;gap:10px;margin-top:16px}' +
  '.epg-btn{display:inline-flex;align-items:center;justify-content:center;width:40px;height:40px;border-radius:4px;border:1px solid rgba(205,174,116,.55);background:transparent;color:#CDAE74;cursor:pointer;padding:0}' +
  '.epg-btn:hover,.epg-btn:focus-visible{background:rgba(205,174,116,.14);outline:none}' +
  '.epg-btn svg{width:16px;height:16px}' +
  '.epg-dots{display:flex;gap:4px}' +
  '.epg-dot{width:24px;height:40px;border:0;background:transparent;padding:0;cursor:pointer;display:inline-flex;align-items:center;justify-content:center}' +
  '.epg-dot i{display:block;width:8px;height:8px;border-radius:50%;border:1px solid #CDAE74;transition:background .3s,transform .3s}' +
  '.epg-dot[aria-current="true"] i{background:#CDAE74;transform:scale(1.25)}' +
  '.epg-prog{height:2px;background:rgba(205,174,116,.18);margin-top:10px;overflow:hidden;border-radius:2px}' +
  '.epg-prog i{display:block;height:100%;width:0;background:linear-gradient(90deg,#86662E,#E2C68E)}' +
  '.epg-prog i.run{animation:epg-prog linear forwards}' +
  '@keyframes epg-prog{from{width:0}to{width:100%}}' +
  '.epg-motto{text-align:center;font-style:italic;font-size:13.5px;color:#E4E6EC;margin-top:10px}' +
  '.epg-wide{position:relative;width:min(1000px,calc(100vw - 32px));margin-left:calc((100% - min(1000px,calc(100vw - 32px))) / 2)}' +
  '.epg-stack .epg-slide,.epg-narrow .epg-slide{grid-template-columns:1fr}' +
  '.epg-stack .epg-badge,.epg-narrow .epg-badge{border-right:0;border-bottom:1px solid rgba(205,174,116,.4);padding:0 0 12px;margin-bottom:14px;flex-direction:row;flex-wrap:wrap;gap:4px 12px}' +
  '.epg-stack .epg-badge .epg-logo,.epg-narrow .epg-badge .epg-logo{width:56px;margin:0}' +
  '.epg-stack .epg-num,.epg-narrow .epg-num{font-size:40px}' +
  '.epg-stack .epg-frame,.epg-narrow .epg-frame{padding:16px 16px 14px}' +
  '@media (max-width:620px){.epg-slide{grid-template-columns:1fr}.epg-badge{border-right:0;border-bottom:1px solid rgba(205,174,116,.4);padding:0 0 12px;margin-bottom:14px;flex-direction:row;flex-wrap:wrap;gap:4px 12px}.epg-badge .epg-logo{width:56px;margin:0}.epg-num{font-size:40px}.epg-frame{padding:16px 14px 14px}.epg-clip p,.epg-intro p{font-size:18px;line-height:1.65}.epg-clip p.epg-ar{font-size:20px}}' +
  '@media (prefers-reduced-motion:reduce){.epg-banner::before,.epg-star,.epg-dots10 i.now{animation:none}.epg-slide,.epg-slide.on{transition:none;transform:none}.epg-prog{display:none}}';

  var STAR = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M12 0c.6 6.5 5.5 11.4 12 12-6.5.6-11.4 5.5-12 12-.6-6.5-5.5-11.4-12-12C6.5 11.4 11.4 6.5 12 0z"/></svg>';
  var ICON = {
    prev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>',
    next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>',
    pause: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>'
  };

  function introSlide(S) {
    return '<div class="epg-badge"><img class="epg-logo" src="' + LOGO + '" alt="Everpeace Companionship"></div>' +
      '<div class="epg-intro">' +
        '<h2 class="epg-h">' + esc(S.title) + '</h2>' +
        '<p>' + esc(S.intro) + '</p>' +
        '<p class="epg-who">' + esc(S.who) + '</p>' +
        '<p class="epg-when">' + esc(S.dates) + '</p>' +
      '</div>';
  }
  function paraHTML(t) {
    if (typeof t === 'string') return '<p>' + esc(t) + '</p>';
    if (t.style === 'arabic') return '<p class="epg-ar" lang="ar" dir="rtl">' + esc(t.text) + '</p>';
    return '<p' + (t.style === 'italic' ? ' class="epg-it"' : '') + '>' + esc(t.text) + (t.goldTail ? ' <span class="epg-gold">' + esc(t.goldTail) + '</span>' : '') + '</p>';
  }
  function messageSlide(m, S, L) {
    var iso = addDays(START, m.day - 1), a = iso.split('-').map(Number);
    var wd = new Date(Date.UTC(a[0], a[1] - 1, a[2])).getUTCDay();
    var body = m.paragraphs
      ? (m.opening ? '<p class="epg-open">' + esc(m.opening) + '</p>' : '') +
        (m.greeting ? '<p>' + esc(m.greeting) + '</p>' : '') +
        m.paragraphs.map(paraHTML).join('') +
        (m.closing ? '<p class="epg-open">' + esc(m.closing) + '</p>' : '')
      : '<p>“' + esc(m.text) + (m.highlight ? ' <em>' + esc(m.highlight) + '</em>' : '') + '”</p>';
    return '<div class="epg-badge">' +
        '<div class="epg-num">' + a[2] + '</div>' +
        '<div><div class="epg-month">' + MONTHS[L][a[1] - 1] + ' ' + a[0] + '</div>' +
        '<div class="epg-wd">' + WEEKDAYS[L][wd] + '</div>' +
        '<div class="epg-mn">' + S.message + ' ' + m.day + ' ' + S.of + ' ' + TOTAL + '</div></div>' +
      '</div>' +
      '<div class="epg-msgbody">' +
        '<h3 class="epg-h">' + esc(S.thanks) + (L === 'en' ? '<small lang="fr">Merci</small>' : '<small lang="en">Thank you</small>') + '</h3>' +
        '<div class="epg-clip" lang="en">' + body + '</div>' +
        '<button type="button" class="epg-more" hidden>' + esc(S.more) + '</button>' +
        '<div class="epg-sign">— ' + esc(m.author) + '</div>' +
        (m.role ? '<div class="epg-role">' + esc(m.role) + '</div>' : '') +
      '</div>';
  }

  var state = { i: 0, paused: false, hover: false, timer: null, count: 0, sig: '' };

  function render() {
    var box = document.getElementById('ep-gratitude');
    if (!box) return;
    var today = ottawaToday(), wrap = box.closest && box.closest('[data-epg-wrap]');
    if (today < START || today > END) { box.innerHTML = ''; box.style.display = 'none'; if (wrap) wrap.style.display = 'none'; return; }
    if (wrap) wrap.style.display = '';
    var mode = box.getAttribute('data-mode') || 'portal', L = langOf(box), S = STR[L];
    var n = dayIndex(today), live = liveFilter(n, ottawaTime());
    var msgs = MESSAGES.filter(function (m) { return live(m) && (mode !== 'website' || m.website); })
                       .map(function (m) { return (mode === 'website' && m.websiteAuthor) ? Object.assign({}, m, { author: m.websiteAuthor }) : m; })
                       .sort(function (x, y) { return y.day - x.day; });
    var sig = L + '|' + msgs.map(function (m) { return m.day; }).join(',');
    if (sig !== state.sig) { state.i = (state.sig === '' && reduceMotion && msgs.length) ? 1 : Math.min(state.i, msgs.length); state.sig = sig; }

    if (!document.getElementById('epg-style')) {
      var st = document.createElement('style'); st.id = 'epg-style'; st.textContent = CSS; document.head.appendChild(st);
    }
    box.className = 'epg' + (mode === 'portal' ? ' epg-wide' : '');
    box.setAttribute('role', 'region');
    box.setAttribute('aria-roledescription', L === 'fr' ? 'carrousel' : 'carousel');
    box.setAttribute('aria-label', S.region);
    box.style.display = '';

    var slides = [introSlide(S)].concat(msgs.map(function (m) { return messageSlide(m, S, L); }));
    state.count = slides.length;
    var lit = '';
    for (var k = 1; k <= TOTAL; k++) lit += '<i class="' + (k < n ? 'on' : k === n ? 'on now' : '') + '"></i>';

    box.innerHTML =
      '<div class="epg-banner"><div class="epg-frame">' +
        ['tl', 'tr', 'bl', 'br'].map(function (c) { return '<span class="epg-star ' + c + '" aria-hidden="true">' + STAR + '</span>'; }).join('') +
        '<div class="epg-top"><span class="epg-kicker">Everpeace Companionship · ' + esc(S.kicker) + '</span>' +
          '<span class="epg-days"><span class="epg-dots10" aria-hidden="true">' + lit + '</span>' + S.day + ' ' + Math.min(n, TOTAL) + ' ' + S.of + ' ' + TOTAL + '</span></div>' +
        '<div class="epg-stage" aria-live="' + (state.paused || reduceMotion ? 'polite' : 'off') + '">' +
          slides.map(function (h, i) { return '<div class="epg-slide" role="group" aria-roledescription="' + (L === 'fr' ? 'diapositive' : 'slide') + '" aria-label="' + (i + 1) + ' ' + S.of + ' ' + slides.length + '">' + h + '</div>'; }).join('') +
        '</div>' +
        (slides.length > 1 ?
          '<div class="epg-bar">' +
            '<button type="button" class="epg-btn" data-act="prev" aria-label="' + esc(S.prev) + '">' + ICON.prev + '</button>' +
            '<span class="epg-dots">' + slides.map(function (_, i) { return '<button type="button" class="epg-dot" data-go="' + i + '" aria-label="' + esc(S.slide) + ' ' + (i + 1) + '"><i></i></button>'; }).join('') + '</span>' +
            '<button type="button" class="epg-btn" data-act="next" aria-label="' + esc(S.next) + '">' + ICON.next + '</button>' +
            '<button type="button" class="epg-btn" data-act="pause" aria-label="' + esc(state.paused || reduceMotion ? S.play : S.pause) + '">' + (state.paused || reduceMotion ? ICON.play : ICON.pause) + '</button>' +
          '</div><div class="epg-prog" aria-hidden="true"><i></i></div>' : '') +
        '<div class="epg-motto">Your presence, their peace. · Votre présence, leur paix.</div>' +
      '</div></div>';

    if (reduceMotion && !state.touchedPause) state.paused = true;
    wire(box, S);
    show(box, state.i);
  }

  function show(box, i) {
    var slides = box.querySelectorAll('.epg-slide');
    if (!slides.length) return;
    state.i = (i + slides.length) % slides.length;
    for (var k = 0; k < slides.length; k++) slides[k].classList.toggle('on', k === state.i);
    var dots = box.querySelectorAll('.epg-dot');
    for (var d = 0; d < dots.length; d++) dots[d].setAttribute('aria-current', d === state.i ? 'true' : 'false');
    // "Read the full message" only where the text is really cut
    var cur = slides[state.i], clip = cur.querySelector('.epg-clip'), more = cur.querySelector('.epg-more');
    if (clip && more && !clip.classList.contains('open')) {
      var cut = clip.scrollHeight > clip.clientHeight + 2;
      clip.classList.toggle('cut', cut); more.hidden = !cut;
    }
    schedule(box);
  }

  function schedule(box) {
    clearTimeout(state.timer);
    var bar = box.querySelector('.epg-prog i');
    if (bar) { bar.classList.remove('run'); void bar.offsetWidth; }
    if (state.paused || state.hover || state.count < 2) return;
    if (bar) { bar.style.animationDuration = SLIDE_MS + 'ms'; bar.classList.add('run'); }
    state.timer = setTimeout(function () { show(box, state.i + 1); }, SLIDE_MS);
  }

  function wire(box, S) {
    box.onclick = function (e) {
      var b = e.target.closest('button'); if (!b || !box.contains(b)) return;
      if (b.hasAttribute('data-go')) { show(box, +b.getAttribute('data-go')); return; }
      var act = b.getAttribute('data-act');
      if (act === 'prev') show(box, state.i - 1);
      else if (act === 'next') show(box, state.i + 1);
      else if (act === 'pause') {
        state.paused = !state.paused; state.touchedPause = true;
        b.innerHTML = state.paused ? ICON.play : ICON.pause; b.setAttribute('aria-label', state.paused ? S.play : S.pause);
        box.querySelector('.epg-stage').setAttribute('aria-live', state.paused ? 'polite' : 'off');
        schedule(box);
      } else if (b.classList.contains('epg-more')) {
        var clip = b.previousElementSibling, open = !clip.classList.contains('open');
        clip.classList.toggle('open', open); clip.classList.toggle('cut', !open);
        b.textContent = open ? S.less : S.more;
        if (open) { state.paused = true; state.touchedPause = true; var pb = box.querySelector('[data-act="pause"]'); if (pb) { pb.innerHTML = ICON.play; pb.setAttribute('aria-label', S.play); } schedule(box); }
      }
    };
    box.onmouseenter = function () { state.hover = true; schedule(box); };
    box.onmouseleave = function () { state.hover = false; schedule(box); };
    box.onfocusin = function () { state.hover = true; schedule(box); };
    box.onfocusout = function (e) { if (!box.contains(e.relatedTarget)) { state.hover = false; schedule(box); } };
    var x0 = null;
    box.ontouchstart = function (e) { x0 = e.touches[0].clientX; };
    box.ontouchend = function (e) {
      if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 45) show(box, state.i + (dx < 0 ? 1 : -1));
    };
  }

  window.EPGratitude = { render: render };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', render); else render();
  // Pick up a new message (midnight, or a timed release such as Maghrib) without a reload
  setInterval(function () {
    var b = document.getElementById('ep-gratitude'); if (!b) return;
    var t = ottawaToday(), n = dayIndex(t), live = liveFilter(n, ottawaTime());
    var key = t + '|' + MESSAGES.filter(live).length;
    if (b.dataset.key !== key) { b.dataset.key = key; render(); }
  }, 60000);
})();
