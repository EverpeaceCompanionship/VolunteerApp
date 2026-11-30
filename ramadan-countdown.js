/* ============================================================
   Ramadan 1448 countdown — shared by the Volunteer Portal and the website.
   • Appears from SHOW_FROM (7 Dec 2026, Ottawa time).
   • Counts down to RAMADAN (Mon 8 Feb 2027, 00:00 Ottawa — expected
     start per the Umm al-Qura calendar; confirm with the moon sighting).
   • During Ramadan it becomes a "Ramadan Mubarak" card, and it hides
     itself after HIDE_AFTER (around Eid al-Fitr).
   • Language: data-lang on the box, else the portal's EN/FR toggle,
     else <html lang>.
   Markup: <div id="ep-ramadan" data-mode="portal|website"></div>
           (website: inside an element with data-epr-wrap)
   ============================================================ */
(function () {
  var SHOW_FROM  = Date.UTC(2026, 11, 7, 5, 0, 0);   // 7 Dec 2026 00:00 EST
  var RAMADAN    = Date.UTC(2027, 1, 8, 5, 0, 0);    // 8 Feb 2027 00:00 EST
  var HIDE_AFTER = Date.UTC(2027, 2, 10, 5, 0, 0);   // 10 Mar 2027 00:00 EST

  var STR = {
    en: { kicker: 'Ramadan 1448 AH begins in', start: 'Expected start: Monday, February 8, 2027',
          d: 'Days', h: 'Hours', m: 'Minutes', s: 'Seconds',
          note: 'Dates follow the Umm al-Qura calendar. The actual start is confirmed by the sighting of the crescent moon and may differ by a day.',
          mubarak: 'Ramadan Mubarak', mubarakSub: 'May this blessed month bring peace, mercy and barakah to you, your family and our seniors.',
          region: 'Countdown to Ramadan 1448' },
    fr: { kicker: 'Le Ramadan 1448 commence dans', start: 'Début prévu : lundi 8 février 2027',
          d: 'Jours', h: 'Heures', m: 'Minutes', s: 'Secondes',
          note: 'Les dates suivent le calendrier Umm al-Qura. Le début réel est confirmé par l’observation du croissant de lune et peut varier d’un jour.',
          mubarak: 'Ramadan Moubarak', mubarakSub: 'Que ce mois béni apporte la paix, la miséricorde et la baraka à vous, à votre famille et à nos aînés.',
          region: 'Compte à rebours jusqu’au Ramadan 1448' }
  };

  var CSS = '' +
  '.epr{margin:0 0 22px;font-family:"EB Garamond",Georgia,serif}' +
  '.epr-wide{position:relative;width:min(1000px,calc(100vw - 32px));margin-left:calc((100% - min(1000px,calc(100vw - 32px))) / 2)}' +
  '.epr-card{background:radial-gradient(ellipse at 50% 20%,#123068 0%,#0A2150 34%,#051635 70%,#030E24 100%);color:#FBF7EE;border-radius:10px;padding:14px;box-shadow:0 18px 40px -26px rgba(5,22,53,.6)}' +
  '.epr-frame{position:relative;border:1px solid rgba(205,174,116,.55);outline:1px solid rgba(205,174,116,.3);outline-offset:4px;border-radius:2px;padding:26px 22px 20px;text-align:center}' +
  '.epr-star{position:absolute;width:12px;height:12px;color:#CDAE74}.epr-star svg{display:block;width:100%;height:100%}' +
  '.epr-star.tl{top:-11px;left:-11px}.epr-star.tr{top:-11px;right:-11px}.epr-star.bl{bottom:-11px;left:-11px}.epr-star.br{bottom:-11px;right:-11px}' +
  '.epr-kicker{margin:0;font-size:13.5px;letter-spacing:.28em;text-transform:uppercase;font-weight:600;color:#CDAE74}' +
  '.epr-start{margin:10px 0 0;font-family:"Cormorant Garamond",Georgia,serif;font-style:italic;font-size:clamp(22px,3vw,28px);color:#FBF7EE}' +
  '.epr-dia{display:flex;align-items:center;justify-content:center;gap:10px;margin:12px 0 18px}.epr-dia i{display:block;width:40px;height:1px;background:rgba(205,174,116,.6)}.epr-dia b{display:block;width:6px;height:6px;background:#CDAE74;transform:rotate(45deg)}' +
  '.epr-tiles{display:flex;gap:12px;max-width:640px;margin:0 auto}' +
  '.epr-tile{flex:1 1 0;min-width:0;background:rgba(251,247,238,.06);border:1px solid rgba(205,174,116,.45);border-radius:4px;padding:16px 6px 12px}' +
  '.epr-num{font-family:"Cormorant Garamond",Georgia,serif;font-weight:700;font-size:clamp(34px,6vw,56px);line-height:1;color:#FBF7EE;font-variant-numeric:tabular-nums}' +
  '.epr-lab{margin-top:8px;font-size:12.5px;letter-spacing:.18em;text-transform:uppercase;font-weight:600;color:#CDAE74}' +
  '.epr-note{margin:18px auto 0;max-width:560px;font-size:15px;line-height:1.55;color:#E4E6EC}' +
  '.epr-big{margin:6px 0 0;font-family:"Cormorant Garamond",Georgia,serif;font-style:italic;font-weight:500;font-size:clamp(40px,6vw,60px);line-height:1.05;color:#FBF7EE}' +
  '.epr-sub{margin:10px auto 0;max-width:560px;font-size:18px;line-height:1.6;color:#FFFFFF}' +
  '@media (max-width:520px){.epr-tiles{gap:8px}.epr-lab{letter-spacing:.08em;font-size:11.5px}.epr-frame{padding:22px 12px 16px}}';
  var STAR = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M12 0c.6 6.5 5.5 11.4 12 12-6.5.6-11.4 5.5-12 12-.6-6.5-5.5-11.4-12-12C6.5 11.4 11.4 6.5 12 0z"/></svg>';

  function langOf(box) {
    var l = box.getAttribute('data-lang');
    if (!l) { try { if (typeof currentLang !== 'undefined') l = currentLang; } catch (e) {} }
    if (!l) l = (document.documentElement.lang || 'en').slice(0, 2);
    return l === 'fr' ? 'fr' : 'en';
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function frame(inner) {
    return '<div class="epr-card"><div class="epr-frame">' +
      ['tl', 'tr', 'bl', 'br'].map(function (c) { return '<span class="epr-star ' + c + '" aria-hidden="true">' + STAR + '</span>'; }).join('') +
      inner + '</div></div>';
  }

  var phase = '', lang = '';
  function render() {
    var box = document.getElementById('ep-ramadan'); if (!box) return;
    var now = Date.now(), wrap = box.closest && box.closest('[data-epr-wrap]');
    var p = now < SHOW_FROM || now >= HIDE_AFTER ? 'off' : (now < RAMADAN ? 'count' : 'mubarak');
    var L = langOf(box), S = STR[L];
    if (p === 'off') { box.style.display = 'none'; box.innerHTML = ''; if (wrap) wrap.style.display = 'none'; phase = p; return; }
    if (wrap) wrap.style.display = '';
    if (!document.getElementById('epr-style')) { var st = document.createElement('style'); st.id = 'epr-style'; st.textContent = CSS; document.head.appendChild(st); }
    box.style.display = '';
    if (p !== phase || L !== lang) {
      phase = p; lang = L;
      box.className = 'epr' + ((box.getAttribute('data-mode') || 'portal') === 'portal' ? ' epr-wide' : '');
      box.setAttribute('role', 'region'); box.setAttribute('aria-label', S.region);
      box.innerHTML = p === 'count'
        ? frame('<p class="epr-kicker">' + S.kicker + '</p><p class="epr-start">' + S.start + '</p>' +
            '<div class="epr-dia" aria-hidden="true"><i></i><b></b><i></i></div>' +
            '<div class="epr-tiles" role="timer" aria-live="off">' +
              ['d', 'h', 'm', 's'].map(function (k) { return '<div class="epr-tile"><div class="epr-num" data-k="' + k + '">--</div><div class="epr-lab">' + S[k] + '</div></div>'; }).join('') +
            '</div><p class="epr-note">' + S.note + '</p>')
        : frame('<p class="epr-kicker">Ramadan 1448</p><p class="epr-big">' + S.mubarak + '</p>' +
            '<div class="epr-dia" aria-hidden="true"><i></i><b></b><i></i></div><p class="epr-sub">' + S.mubarakSub + '</p>');
    }
    if (p === 'count') {
      var s = Math.max(0, Math.floor((RAMADAN - now) / 1000)), v = { d: Math.floor(s / 86400), h: pad(Math.floor(s % 86400 / 3600)), m: pad(Math.floor(s % 3600 / 60)), s: pad(s % 60) };
      var els = box.querySelectorAll('.epr-num');
      for (var i = 0; i < els.length; i++) els[i].textContent = v[els[i].getAttribute('data-k')];
    }
  }
  window.EPRamadan = { render: function () { lang = ''; render(); } };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', render); else render();
  setInterval(render, 1000);
})();
