/*
 * หน้าเจ้าหน้าที่ (booking#admin): เพิ่มปุ่ม "ใบเสนอราคา" ในการ์ดแต่ละรายการ
 * กดแล้วเปิดหน้า /quote?id=เลขที่ ในแท็บเดิม (ใช้การเข้าสู่ระบบเดียวกัน)
 */
(function () {
  function add(card) {
    var acts = card.querySelector('.ad-c-acts');
    var sub = card.querySelector('.ad-c-sub');
    if (!acts || !sub || acts.querySelector('.ad-quote')) return;
    var id = (sub.textContent || '').split('•')[0].trim();
    if (!id) return;
    var a = document.createElement('a');
    a.className = 'ad-quote';
    a.href = '/quote?id=' + encodeURIComponent(id);
    a.textContent = 'ใบเสนอราคา';
    acts.appendChild(a);
  }
  function scan(root) {
    var cards = (root || document).querySelectorAll ? (root || document).querySelectorAll('.ad-card') : [];
    for (var i = 0; i < cards.length; i++) add(cards[i]);
  }
  function start() {
    var view = document.getElementById('admin-view');
    if (!view) return;
    scan(view);
    new MutationObserver(function () { scan(view); }).observe(view, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
