/* ============================================================
   Ten messages of gratitude — International Volunteer Day 2026
   Shared by the Volunteer Portal and the public website.

   • Shown from START to END (Ottawa time), then hides itself.
   • Portal  (data-mode="portal"):  the cover + TODAY's message
     (message N on day N; if a day's message isn't in yet, the
     latest earlier one stays up).
   • Website (data-mode="website"): the cover + the messages marked
     `website: true` (Nadia's message and the general team message).

   To add a message: add an entry to MESSAGES with its `day` (1–10).
   Text is shown exactly as written. No personal data here — this
   file is public.
   ============================================================ */
(function () {
  var START = '2026-11-27';        // day 1
  var END   = '2026-12-06';        // last day shown (day 10)
  var TOTAL = 10;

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
      role: 'Director, Board of Directors'
    },
    {
      day: 3,
      text: 'Time is the most precious gift, and you give it to those who need it most. Thank you for bringing comfort, dignity and companionship to our seniors.',
      highlight: 'May Allah reward you abundantly.',
      author: 'Br. Naeem Ahmed',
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
      role: 'Director, Board of Directors'
    }
    // { day: 5, text: '…', author: '…', role: '…' },
    // General team message for the website (added on Dec 5): { day: 9, website: true, text: '…', author: 'The Everpeace Companionship Team', role: '…' },
  ];

  var MONTHS_EN = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  var MONTHS_FR = ['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
  var DAYS_FR   = ['dimanche','lundi','mardi','mercredi','jeudi','vendredi','samedi'];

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

  var base = (function () {
    var s = document.currentScript && document.currentScript.src;
    return s ? s.replace(/[^/]*$/, '') : 'https://everpeacecompanionship.github.io/VolunteerApp/';
  })();
  var LOGO = base + 'images/logo-gold-champagne.png';

  var CSS = '' +
  '.epg{display:flex;flex-direction:column;gap:18px;margin:0 0 22px;font-family:"EB Garamond",Georgia,serif}' +
  '.epg-card{position:relative;background:radial-gradient(ellipse at 50% 32%,#123068 0%,#0A2150 28%,#051635 62%,#030E24 100%);color:#FBF7EE;border-radius:10px;padding:26px;box-shadow:0 1px 2px rgba(5,22,53,.08),0 18px 40px -26px rgba(5,22,53,.6);overflow:hidden}' +
  '.epg-frame{position:relative;border:1px solid rgba(205,174,116,.55);outline:1px solid rgba(205,174,116,.35);outline-offset:4px;border-radius:2px;padding:34px 28px 22px}' +
  '.epg-star{position:absolute;width:12px;height:12px;color:#CDAE74}' +
  '.epg-star.tl{top:-11px;left:-11px}.epg-star.tr{top:-11px;right:-11px}.epg-star.bl{bottom:-11px;left:-11px}.epg-star.br{bottom:-11px;right:-11px}' +
  '.epg-logo{display:block;width:96px;height:auto;margin:0 auto}' +
  '.epg-kicker{font-size:12px;letter-spacing:.32em;text-transform:uppercase;color:#CDAE74;font-weight:500}' +
  '.epg-cover{text-align:center}' +
  '.epg-cover .epg-kicker{margin:16px 0 14px}' +
  '.epg-h1{font-family:"Cormorant Garamond",Georgia,serif;font-style:italic;font-weight:500;font-size:clamp(34px,6.2vw,62px);line-height:1.02;margin:0;color:#FBF7EE}' +
  '.epg-h1fr{font-family:"Cormorant Garamond",Georgia,serif;font-style:italic;font-size:clamp(20px,3vw,28px);color:#CDAE74;margin:4px 0 16px}' +
  '.epg-occ{font-size:13px;letter-spacing:.2em;text-transform:uppercase;font-weight:600;color:#FBF7EE}' +
  '.epg-occfr{font-style:italic;font-size:14px;color:#C9CCD6;margin:2px 0 14px}' +
  '.epg-dates{font-size:12.5px;letter-spacing:.24em;text-transform:uppercase;color:#CDAE74;font-weight:600}' +
  '.epg-motto{text-align:center;font-style:italic;font-size:12px;color:#C9CCD6;margin-top:26px}' +
  '.epg-msg{display:grid;grid-template-columns:minmax(170px,32%) 1fr;gap:0}' +
  '.epg-side{text-align:center;padding:8px 22px 8px 4px;border-right:1px solid rgba(205,174,116,.45);display:flex;flex-direction:column;align-items:center;justify-content:center}' +
  '.epg-side .epg-kicker{font-size:11.5px;letter-spacing:.28em;margin-top:12px;line-height:1.5}' +
  '.epg-dia{display:flex;align-items:center;gap:8px;margin:12px 0 8px}.epg-dia i{display:block;width:30px;height:1px;background:rgba(205,174,116,.6)}.epg-dia b{display:block;width:5px;height:5px;background:#CDAE74;transform:rotate(45deg)}' +
  '.epg-num{font-family:"Cormorant Garamond",Georgia,serif;font-size:56px;line-height:1;color:#CDAE74;font-weight:500}' +
  '.epg-month{font-size:12.5px;letter-spacing:.22em;text-transform:uppercase;font-weight:600;margin-top:4px}' +
  '.epg-dayfr{font-style:italic;font-size:14px;color:#C9CCD6;margin-top:2px}' +
  '.epg-count{font-size:12px;letter-spacing:.2em;text-transform:uppercase;color:#CDAE74;margin-top:14px}' +
  '.epg-countfr{font-style:italic;font-size:12.5px;color:#C9CCD6}' +
  '.epg-body{padding:8px 6px 8px 30px;display:flex;flex-direction:column;justify-content:center}' +
  '.epg-body .epg-kicker{font-size:11.5px;letter-spacing:.24em}' +
  '.epg-thanks{font-family:"Cormorant Garamond",Georgia,serif;font-style:italic;font-weight:500;font-size:clamp(40px,5.4vw,56px);line-height:1;margin:12px 0 0}' +
  '.epg-merci{font-family:"Cormorant Garamond",Georgia,serif;font-style:italic;font-size:24px;color:#CDAE74;margin:2px 0 14px}' +
  '.epg-quote{font-style:normal;font-weight:500;font-size:19px;line-height:1.7;letter-spacing:.005em;margin:0;color:#FFFFFF;text-shadow:0 1px 2px rgba(3,14,36,.6);max-width:62ch}' +
  '.epg-quote em{font-style:italic;color:#E2C68E;font-weight:500}' +
  '.epg-open{font-family:"Cormorant Garamond",Georgia,serif;font-style:italic;font-size:21px;line-height:1.35;color:#E2C68E;margin:12px 0 8px}' +
  '.epg-letter p{margin:0 0 10px;font-size:17px;line-height:1.65;color:#FFFFFF;text-shadow:0 1px 2px rgba(3,14,36,.6);max-width:66ch}' +
  '.epg-letter p.epg-ar{font-family:"Amiri","Noto Naskh Arabic",serif;font-size:20px;line-height:1.8;text-align:right;color:#E2C68E;max-width:none}' +
  '.epg-letter p.epg-it{font-style:italic}' +
  '.epg-letter .epg-gold{color:#E2C68E}' +
  '.epg-sign{font-family:"Great Vibes",cursive;font-size:34px;color:#CDAE74;margin:12px 0 0;line-height:1.1}' +
  '.epg-role{font-size:12px;letter-spacing:.2em;text-transform:uppercase;color:#C9CCD6;margin-top:4px}' +
  '.epg-stack .epg-msg{grid-template-columns:1fr}.epg-stack .epg-side{border-right:0;border-bottom:1px solid rgba(205,174,116,.45);padding:0 0 18px}.epg-stack .epg-body{padding:18px 2px 0}.epg-stack .epg-card{padding:16px}.epg-stack .epg-frame{padding:26px 16px 18px}' +
  '@media (max-width:620px){.epg-quote{font-size:17.5px;line-height:1.65}.epg-letter p{font-size:16.5px}.epg-card{padding:16px}.epg-frame{padding:26px 16px 18px}.epg-msg{grid-template-columns:1fr}.epg-side{border-right:0;border-bottom:1px solid rgba(205,174,116,.45);padding:0 0 18px}.epg-body{padding:18px 2px 0}.epg-num{font-size:46px}}';

  var STAR = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M12 0c.6 6.5 5.5 11.4 12 12-6.5.6-11.4 5.5-12 12-.6-6.5-5.5-11.4-12-12C6.5 11.4 11.4 6.5 12 0z"/></svg>';
  function frame(inner) {
    return '<div class="epg-card"><div class="epg-frame">' +
      ['tl', 'tr', 'bl', 'br'].map(function (k) { return '<span class="epg-star ' + k + '">' + STAR + '</span>'; }).join('') +
      inner + '<div class="epg-motto">Your presence, their peace. · Votre présence, leur paix.</div></div></div>';
  }

  function coverHTML() {
    return frame('<div class="epg-cover">' +
      '<img class="epg-logo" src="' + LOGO + '" alt="Everpeace Companionship">' +
      '<div class="epg-kicker">Everpeace Companionship</div>' +
      '<h2 class="epg-h1">Ten messages of gratitude</h2>' +
      '<div class="epg-h1fr" lang="fr">Dix messages de gratitude</div>' +
      '<div class="epg-occ">Celebrating International Volunteer Day</div>' +
      '<div class="epg-occfr" lang="fr">Célébrons la Journée internationale des bénévoles</div>' +
      '<div class="epg-dates">27 November – 5 December 2026</div>' +
      '</div>');
  }

  function messageHTML(m) {
    var iso = addDays(START, m.day - 1), a = iso.split('-').map(Number);
    var wd = new Date(Date.UTC(a[0], a[1] - 1, a[2])).getUTCDay();
    return frame('<div class="epg-msg">' +
      '<div class="epg-side">' +
        '<img class="epg-logo" src="' + LOGO + '" alt="">' +
        '<div class="epg-kicker">Everpeace<br>Companionship</div>' +
        '<div class="epg-dia" aria-hidden="true"><i></i><b></b><i></i></div>' +
        '<div class="epg-num">' + a[2] + '</div>' +
        '<div class="epg-month">' + MONTHS_EN[a[1] - 1] + ' ' + a[0] + '</div>' +
        '<div class="epg-dayfr" lang="fr">' + DAYS_FR[wd] + ' ' + a[2] + ' ' + MONTHS_FR[a[1] - 1] + '</div>' +
        '<div class="epg-count">Message ' + m.day + ' of ' + TOTAL + '</div>' +
        '<div class="epg-countfr" lang="fr">Message ' + m.day + ' sur ' + TOTAL + '</div>' +
      '</div>' +
      '<div class="epg-body">' +
        '<div class="epg-kicker">International Volunteer Day · 5 December</div>' +
        (m.paragraphs
          ? (m.opening ? '<div class="epg-open">' + esc(m.opening) + '</div>' : '') +
            '<div class="epg-letter">' + (m.greeting ? '<p>' + esc(m.greeting) + '</p>' : '') +
              m.paragraphs.map(function (t) { if (typeof t === 'string') return '<p>' + esc(t) + '</p>'; if (t.style === 'arabic') return '<p class="epg-ar" lang="ar" dir="rtl">' + esc(t.text) + '</p>'; return '<p' + (t.style === 'italic' ? ' class="epg-it"' : '') + '>' + esc(t.text) + (t.goldTail ? ' <span class="epg-gold">' + esc(t.goldTail) + '</span>' : '') + '</p>'; }).join('') + '</div>' +
            (m.closing ? '<div class="epg-open">' + esc(m.closing) + '</div>' : '')
          : '<div class="epg-thanks">Thank you</div>' +
            '<div class="epg-merci" lang="fr">Merci</div>' +
            '<p class="epg-quote">“' + esc(m.text) + (m.highlight ? ' <em>' + esc(m.highlight) + '</em>' : '') + '”</p>') +
        '<div class="epg-sign">— ' + esc(m.author) + '</div>' +
        (m.role ? '<div class="epg-role">' + esc(m.role) + '</div>' : '') +
      '</div></div>');
  }

  function render() {
    var today = ottawaToday();
    var box = document.getElementById('ep-gratitude');
    if (!box) return;
    var wrap = box.closest && box.closest('[data-epg-wrap]');
    if (today < START || today > END) { box.innerHTML = ''; box.style.display = 'none'; if (wrap) wrap.style.display = 'none'; return; }
    if (wrap) wrap.style.display = '';
    var mode = box.getAttribute('data-mode') || 'portal';
    var n = dayIndex(today), now = ottawaTime(), shown = [];
    var isLive = function (m) { return m.day < n || (m.day === n && (!m.from || now >= m.from)); };
    if (mode === 'website') {
      shown = MESSAGES.filter(function (m) { return m.website && isLive(m); });
    } else {
      var avail = MESSAGES.filter(isLive).sort(function (x, y) { return y.day - x.day; });
      if (avail.length) shown = [avail[0]];
    }
    if (!document.getElementById('epg-style')) {
      var st = document.createElement('style'); st.id = 'epg-style'; st.textContent = CSS; document.head.appendChild(st);
    }
    box.className = mode === 'portal' ? 'epg epg-stack' : 'epg';
    box.setAttribute('role', 'region');
    box.setAttribute('aria-label', 'Ten messages of gratitude — International Volunteer Day');
    box.style.display = '';
    box.innerHTML = coverHTML() + shown.map(messageHTML).join('');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', render); else render();
  // Roll over to the next message at midnight without a reload
  setInterval(function () {
    var b = document.getElementById('ep-gratitude'); if (!b) return;
    var t = ottawaToday(), n = dayIndex(t), now = ottawaTime();
    var key = t + '|' + MESSAGES.filter(function (m) { return m.day < n || (m.day === n && (!m.from || now >= m.from)); }).length;
    if (b.dataset.key !== key) { b.dataset.key = key; render(); }
  }, 60000);
})();
