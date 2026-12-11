/*
 * ฟอร์มขอใบเสนอราคา: ช่อง "อีเมล" (ไม่บังคับ) สำหรับรับใบเสนอราคาทางอีเมล
 * ตรวจรูปแบบก่อนส่ง และแนบอีเมลไปกับข้อมูลคำขอ
 */
(function () {
  var RE = /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]{2,}$/;
  function field() { return document.getElementById('f-email'); }
  function msg(t) {
    var e = document.getElementById('e-email');
    if (!e) return;
    var l = (document.documentElement.lang || 'th').slice(0, 2);
    e.textContent = !t ? '' : l === 'en' ? 'Invalid email address' : l === 'zh' ? '电子邮件格式不正确' : 'อีเมลไม่ถูกต้อง';
  }

  /* ตรวจก่อนส่งฟอร์ม (ทำงานก่อนสคริปต์เดิมของหน้า) */
  document.addEventListener('submit', function (e) {
    var f = field();
    if (!f || e.target.id !== 'bk-form') return;
    var v = f.value.trim();
    if (v && !RE.test(v)) {
      e.preventDefault();
      e.stopImmediatePropagation();
      msg(true);
      f.setAttribute('aria-invalid', 'true');
      f.focus();
    } else {
      msg(false);
      f.removeAttribute('aria-invalid');
    }
  }, true);
  document.addEventListener('input', function (e) {
    if (e.target && e.target.id === 'f-email') { msg(false); e.target.removeAttribute('aria-invalid'); }
  });

  /* แนบอีเมลไปกับคำขอ (action book / book_guest) */
  var orig = window.fetch;
  if (!orig) return;
  window.fetch = function (url, opt) {
    try {
      if (opt && typeof opt.body === 'string' && String(url) === String(window.PTR_API_URL)) {
        var d = JSON.parse(opt.body);
        if (d && (d.action === 'book' || d.action === 'book_guest')) {
          var f = field();
          var v = f ? f.value.trim() : '';
          if (v && RE.test(v)) {
            d.email = v;
            opt = Object.assign({}, opt, { body: JSON.stringify(d) });
          }
        }
      }
    } catch (x) {}
    return orig.apply(this, [url, opt]);
  };
})();
