// The menus: the phone menu button, and the Apps and Help drop-downs. Kept tiny and local; no tracking, no third parties.
document.documentElement.classList.add('js');
document.addEventListener('DOMContentLoaded', function () {
  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('site-nav');
  if (!nav) return;
  var drops = Array.prototype.slice.call(nav.querySelectorAll('.nav-btn'));

  function setMenu(open) {
    if (!btn) return;
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Menu');
    nav.classList.toggle('open', open);
  }
  function setDrop(b, open) { b.setAttribute('aria-expanded', open ? 'true' : 'false'); }
  function closeDrops(except) { drops.forEach(function (b) { if (b !== except) setDrop(b, false); }); }

  if (btn) btn.addEventListener('click', function () { setMenu(btn.getAttribute('aria-expanded') !== 'true'); });
  drops.forEach(function (b) {
    b.addEventListener('click', function () {
      var open = b.getAttribute('aria-expanded') !== 'true';
      closeDrops(b);
      setDrop(b, open);
    });
  });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) { closeDrops(); setMenu(false); } });
  document.addEventListener('click', function (e) { if (!e.target.closest('.nav-drop')) closeDrops(); });
  nav.addEventListener('focusout', function (e) {
    var to = e.relatedTarget;
    drops.forEach(function (b) { if (!to || !b.parentNode.contains(to)) setDrop(b, false); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var open = drops.filter(function (b) { return b.getAttribute('aria-expanded') === 'true'; })[0];
    if (open) { setDrop(open, false); open.focus(); return; }
    if (btn && btn.getAttribute('aria-expanded') === 'true') { setMenu(false); btn.focus(); }
  });
});
