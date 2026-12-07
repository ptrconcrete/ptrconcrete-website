/*
 * สคริปต์เสริมทุกหน้า: แปลข้อความที่เพิ่มผ่าน Worker (data-th/en/zh และ data-aria-th/en/zh)
 * ตามภาษาที่เลือก (ดูจาก <html lang>) และไฮไลต์เมนูของหน้าที่เปิดอยู่
 */
(function () {
  function apply() {
    var l = (document.documentElement.lang || 'th').slice(0, 2);
    var key = l === 'en' ? 'en' : l === 'zh' ? 'zh' : 'th';
    var els = document.querySelectorAll('[data-th]');
    for (var i = 0; i < els.length; i++) {
      var t = els[i].getAttribute('data-' + key) || els[i].getAttribute('data-th');
      if (els[i].textContent !== t) els[i].textContent = t;
    }
    var ar = document.querySelectorAll('[data-aria-th]');
    for (var j = 0; j < ar.length; j++) {
      var a = ar[j].getAttribute('data-aria-' + key) || ar[j].getAttribute('data-aria-th');
      if (ar[j].getAttribute('aria-label') !== a) ar[j].setAttribute('aria-label', a);
    }
  }
  /* เมนู: ไฮไลต์หน้าปัจจุบัน (ทำซ้ำหลังสคริปต์เดิมของหน้าแรกที่เปลี่ยนไฮไลต์ตามการเลื่อน) */
  function norm(h) {
    h = (h || '').split('#')[0].replace(/^\.\//, '').replace(/\.html$/, '').replace(/\/+$/, '');
    if (h === '' || h === 'index' || h === '/index') return '/';
    return h.charAt(0) === '/' ? h : '/' + h;
  }
  function markNav() {
    var tabs = document.querySelectorAll('#mainnav .tab');
    var here = norm(location.pathname);
    var found = false;
    for (var i = 0; i < tabs.length; i++) if (norm(tabs[i].getAttribute('href')) === here) found = true;
    if (!found) return;
    for (var k = 0; k < tabs.length; k++) {
      var on = norm(tabs[k].getAttribute('href')) === here;
      tabs[k].classList.toggle('active', on);
      if (on) tabs[k].setAttribute('aria-current', 'page');
      else tabs[k].removeAttribute('aria-current');
    }
  }
  function start() {
    apply();
    markNav();
    window.addEventListener('scroll', markNav, { passive: true });
    window.addEventListener('load', markNav);
    new MutationObserver(apply).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
