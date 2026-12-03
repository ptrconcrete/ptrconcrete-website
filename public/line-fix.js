/*
 * มือถือที่เปิดเว็บใน Safari/Chrome (ไม่ได้อยู่ในแอป LINE):
 * ปุ่ม "เข้าสู่ระบบด้วย LINE" จะเปิดหน้าจองคิวในแอป LINE โดยตรง (liff.line.me)
 * เพราะเบราว์เซอร์บางตัวลบรหัสยืนยันที่ LINE ส่งกลับมา ทำให้ล็อกอินค้าง
 */
(function () {
  var ua = navigator.userAgent || '';
  var mobile = /iPhone|iPad|iPod|Android/i.test(ua);
  var inLine = /\bLine\//i.test(ua);
  var id = window.PTR_LIFF_ID || '';
  if (!mobile || inLine || !/^\d+-\w+$/.test(id)) return;
  document.addEventListener('click', function (e) {
    var btn = e.target && e.target.closest && e.target.closest('#a-line');
    if (!btn) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    var q = [];
    try {
      var qty = document.querySelector('[name="qty"]');
      var st = document.querySelector('[name="strength"]');
      if (qty && qty.value) q.push('qty=' + encodeURIComponent(qty.value));
      if (st && st.selectedIndex > 0) q.push('strength=' + encodeURIComponent(st.value));
    } catch (x) {}
    location.href = 'https://liff.line.me/' + id + (q.length ? '?' + q.join('&') : '');
  }, true);
})();
