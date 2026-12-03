/*
 * สคริปต์เสริมทุกหน้า: แปลข้อความที่เพิ่มผ่าน Worker (data-th/en/zh และ data-aria-th/en/zh)
 * ตามภาษาที่เลือก (ดูจาก <html lang>)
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
  function start() {
    apply();
    new MutationObserver(apply).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
