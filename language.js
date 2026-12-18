/* Which language a visitor gets. A first visit follows the browser: Ukrainian for Ukrainian and Russian, English for every other language.
   A click on UA / EN in the top bar is remembered and wins from then on. A Ukrainian address (/uk/...) always stays Ukrainian. */
(function () {
  var chosen = null;
  try { chosen = localStorage.getItem('lang'); } catch (e) { /* storage is off: follow the browser */ }
  var lang = chosen || (/^(uk|ru)\b/i.test(navigator.language || '') ? 'uk' : 'en');
  if (lang === 'uk' && /^http/.test(location.protocol) && location.pathname.indexOf('/uk/') !== 0) {
    location.replace('/uk' + location.pathname + location.search + location.hash);
  }
  document.addEventListener('click', function (e) {
    var link = e.target.closest && e.target.closest('a.lang');
    if (link) try { localStorage.setItem('lang', link.lang); } catch (err) { /* not remembered */ }
  });
})();
