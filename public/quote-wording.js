/*
 * เปลี่ยนคำในเว็บจาก "จองคิว" เป็น "ขอใบเสนอราคา" (ไทย / อังกฤษ / จีน)
 * จับคู่ข้อความทั้งก้อนเท่านั้น และไม่แตะหน้าเจ้าหน้าที่ (data-noi18n)
 * แต่ละรายการ: [ไทยเดิม, อังกฤษเดิม, จีนเดิม, ไทยใหม่, อังกฤษใหม่, จีนใหม่]
 */
(function () {
  var T = [
    ['จองคิวเทคอนกรีต', 'Book a concrete pour', '预约混凝土浇筑', 'ขอใบเสนอราคาคอนกรีต', 'Request a concrete quote', '混凝土报价申请'],
    ['จองคิวหรือโทรสั่ง', 'Book or call', '在线预约或电话订购', 'ขอใบเสนอราคาหรือโทรสั่ง', 'Request a quote or call', '在线询价或电话订购'],
    ['เพื่อจองคิวและดูประวัติการจองของคุณ เข้าสู่ระบบครั้งเดียว เครื่องนี้จะจำไว้ 90 วัน', 'Sign in once to book and see your bookings. This device will remember you for 90 days.', '登录一次即可预约并查看您的预约记录，本设备将记住 90 天。', 'เพื่อขอใบเสนอราคาและดูประวัติคำขอของคุณ เข้าสู่ระบบครั้งเดียว เครื่องนี้จะจำไว้ 90 วัน', 'Sign in once to request quotes and see your requests. This device will remember you for 90 days.', '登录一次即可索取报价并查看您的申请记录，本设备将记住 90 天。'],
    ['จองโดยไม่ใช้ LINE', 'Book without LINE', '不用 LINE 预约', 'ขอราคาโดยไม่ใช้ LINE', 'Request without LINE', '不用 LINE 询价'],
    ['เช็กการจองด้วยเบอร์โทร', 'Check a booking by phone number', '用电话号码查询预约', 'เช็กคำขอด้วยเบอร์โทร', 'Check a request by phone number', '用电话号码查询申请'],
    ['จองคิวใหม่', 'New booking', '新预约', 'ขอใบเสนอราคาใหม่', 'New quote request', '新询价'],
    ['การจองของฉัน', 'My bookings', '我的预约', 'คำขอของฉัน', 'My requests', '我的申请'],
    ['ชื่อผู้จอง / ชื่อบริษัท', 'Name / company', '姓名 / 公司名称', 'ชื่อผู้ขอราคา / ชื่อบริษัท', 'Name / company', '姓名 / 公司名称'],
    ['ส่งคำขอจองคิว', 'Send booking request', '提交预约申请', 'ส่งคำขอใบเสนอราคา', 'Send quote request', '提交询价申请'],
    ['การจองจะสมบูรณ์เมื่อเจ้าหน้าที่โทรยืนยัน', 'Your booking is complete once our staff confirm by phone', '工作人员电话确认后，预约才算完成', 'เจ้าหน้าที่จะโทรกลับพร้อมใบเสนอราคาและยืนยันคิว', 'Our staff will call you back with a quote and confirm the schedule', '工作人员将致电提供报价并确认时间'],
    ['ส่งคำขอจองแล้ว', 'Booking request sent', '预约申请已提交', 'ส่งคำขอใบเสนอราคาแล้ว', 'Quote request sent', '询价申请已提交'],
    ['เลขที่จอง', 'Booking no.', '预约编号', 'เลขที่คำขอ', 'Request no.', '申请编号'],
    ['ดูการจองของฉัน', 'View my bookings', '查看我的预约', 'ดูคำขอของฉัน', 'View my requests', '查看我的申请'],
    ['จองคิวอีกรายการ', 'Make another booking', '再预约一单', 'ขอราคาอีกรายการ', 'Request another quote', '再询价一单'],
    ['เบอร์โทรที่ใช้จอง', 'Phone number used to book', '预约时使用的电话', 'เบอร์โทรที่ใช้ขอราคา', 'Phone number used for the request', '申请时使用的电话'],
    ['เช็กการจอง', 'Check booking', '查询预约', 'เช็กคำขอ', 'Check request', '查询申请'],
    ['ยังไม่มีการจอง', 'No bookings yet', '暂无预约', 'ยังไม่มีคำขอ', 'No requests yet', '暂无申请'],
    ['ใส่เบอร์โทรที่ใช้จอง 9–10 หลัก', 'Enter the 9–10 digit phone number used to book', '请输入预约时使用的 9–10 位电话号码', 'ใส่เบอร์โทรที่ใช้ขอราคา 9–10 หลัก', 'Enter the 9–10 digit phone number used for the request', '请输入申请时使用的 9–10 位电话号码'],
    ['ไม่พบการจองของเบอร์นี้ ถ้าเพิ่งโทรจอง เจ้าหน้าที่อาจยังไม่ได้ลงระบบ', 'No bookings found for this number. If you just booked by phone, our staff may not have entered it yet.', '未找到该号码的预约。如果您刚通过电话预约，工作人员可能尚未录入系统。', 'ไม่พบคำขอของเบอร์นี้ ถ้าเพิ่งโทรสั่ง เจ้าหน้าที่อาจยังไม่ได้ลงระบบ', 'No requests found for this number. If you just ordered by phone, our staff may not have entered it yet.', '未找到该号码的申请。如果您刚通过电话订购，工作人员可能尚未录入系统。'],
    ['จองคิวหรือเช็กการจอง', 'Book or check a booking', '预约或查询', 'ขอใบเสนอราคาหรือเช็กคำขอ', 'Request a quote or check a request', '询价或查询'],
    ['จองคิวด้วยเบอร์โทร แล้วเจ้าหน้าที่จะโทรยืนยันคิว ราคา และเวลาจัดส่ง', 'Book with your phone number and our staff will call to confirm the booking, price and delivery time', '用电话号码预约，工作人员会致电确认预约、价格和送货时间', 'ขอใบเสนอราคาด้วยเบอร์โทร แล้วเจ้าหน้าที่จะโทรแจ้งราคาและยืนยันเวลาจัดส่ง', 'Request a quote with your phone number and our staff will call with the price and confirm the delivery time', '用电话号码询价，工作人员会致电告知价格并确认送货时间'],
    ['กรุณากรอกชื่อผู้จอง', 'Please enter the booking name', '请填写预约人姓名', 'กรุณากรอกชื่อผู้ขอราคา', 'Please enter your name', '请填写申请人姓名'],
    ['กรอกชื่อผู้จองหรือชื่อบริษัท', 'Enter your name or company name', '请填写姓名或公司名称', 'กรอกชื่อผู้ขอราคาหรือชื่อบริษัท', 'Enter your name or company name', '请填写姓名或公司名称'],
    ['กรุณาติ๊กยินยอมให้เก็บข้อมูลเพื่อดำเนินการจอง', 'Please tick the consent box to proceed with the booking', '请勾选同意以继续预约', 'กรุณาติ๊กยินยอมให้เก็บข้อมูลเพื่อดำเนินการตามคำขอ', 'Please tick the consent box to proceed with your request', '请勾选同意以继续申请'],
    ['จองคิวจำนวนนี้', 'Book this amount', '预约此数量', 'ขอราคาตามจำนวนนี้', 'Get a quote for this amount', '按此数量询价'],
    ['ไม่มี LINE จองได้ไหม', 'Can I book without LINE?', '没有 LINE 可以预约吗？', 'ไม่มี LINE ขอราคาได้ไหม', 'Can I request a quote without LINE?', '没有 LINE 可以询价吗？'],
    ['จองออนไลน์แล้ว จะรู้ได้อย่างไรว่าได้คิว', 'I booked online. How do I know my booking is confirmed?', '在线预约后，怎么知道已确认？', 'ส่งคำขอออนไลน์แล้ว จะรู้ได้อย่างไรว่าได้คิว', 'I sent a request online. How do I know my delivery is confirmed?', '在线提交申请后，怎么知道已确认？'],
    ['เลือกเมนูการจอง', 'Booking menu', '预约菜单', 'เลือกเมนูคำขอ', 'Request menu', '申请菜单'],
    ['จองคิวเทคอนกรีต | พันธุ์ทองรุ่งเรือง อ่างทอง', 'Book a Concrete Pour | Phanthong Rungruang, Ang Thong', '预约混凝土浇筑 | Phanthong Rungruang 红统府', 'ขอใบเสนอราคาคอนกรีต | พันธุ์ทองรุ่งเรือง อ่างทอง', 'Request a Concrete Quote | Phanthong Rungruang, Ang Thong', '混凝土报价申请 | Phanthong Rungruang 红统府'],
  ];
  /* คำสั้น "จองคิว" / "จอง": เมนูใช้คำเต็ม ส่วนปุ่มแถบล่างและปุ่มในตารางใช้คำสั้น */
  var BOOK_OLD = ['จองคิว', 'จอง', 'Book', '预约'];
  var BOOK_LONG = ['ขอใบเสนอราคา', 'Request a quote', '索取报价'];
  var BOOK_SHORT = ['ขอราคา', 'Get a quote', '询价'];

  var MAP = {};
  T.forEach(function (r) { for (var i = 0; i < 6; i++) MAP[r[i]] = r; });

  function lang() {
    var l = (document.documentElement.lang || 'th').slice(0, 2);
    return l === 'en' ? 1 : l === 'zh' ? 2 : 0;
  }
  function inAdmin(el) { return el && el.closest && el.closest('[data-noi18n]'); }

  function fix(s, el) {
    var t = s.trim();
    if (!t) return null;
    var L = lang(), out = null;
    var r = MAP[t];
    if (r) out = r[3 + L];
    else if (BOOK_OLD.indexOf(t) >= 0 || BOOK_LONG.indexOf(t) >= 0 || BOOK_SHORT.indexOf(t) >= 0) {
      var short = el && el.closest && el.closest('.callbar, .tbl-book');
      out = (short ? BOOK_SHORT : BOOK_LONG)[L];
    } else {
      var m = t.match(/^(?:จองคอนกรีต|ขอราคาคอนกรีต) (.+)$/) || t.match(/^Book (.+) concrete$/) ||
        t.match(/^Get a quote for (.+) concrete$/) || t.match(/^预约 (.+) 混凝土$/) || t.match(/^(.+) 混凝土询价$/);
      if (m) out = ['ขอราคาคอนกรีต ' + m[1], 'Get a quote for ' + m[1] + ' concrete', m[1] + ' 混凝土询价'][L];
    }
    if (out === null || out === t) return null;
    return s.replace(t, out);
  }

  var ATTRS = ['aria-label', 'placeholder', 'title'];
  function fixEl(el) {
    if (inAdmin(el)) return;
    for (var i = 0; i < ATTRS.length; i++) {
      var v = el.getAttribute(ATTRS[i]);
      if (v) { var n = fix(v, el); if (n !== null) el.setAttribute(ATTRS[i], n); }
    }
  }
  function walk(root) {
    if (root.nodeType === 3) {
      var p = root.parentNode;
      if (!p || inAdmin(p) || /^(SCRIPT|STYLE)$/.test(p.nodeName)) return;
      var n = fix(root.data, p);
      if (n !== null) root.data = n;
      return;
    }
    if (root.nodeType !== 1 || /^(SCRIPT|STYLE)$/.test(root.nodeName) || inAdmin(root)) return;
    fixEl(root);
    var tw = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
    var node;
    while ((node = tw.nextNode())) {
      if (node.nodeType === 1) fixEl(node);
      else walk(node);
    }
  }
  function title() {
    var n = fix(document.title, null);
    if (n !== null) document.title = n;
  }
  function all() { walk(document.body); title(); }

  function start() {
    all();
    new MutationObserver(function (list) {
      for (var i = 0; i < list.length; i++) {
        var m = list[i];
        if (m.type === 'childList') for (var j = 0; j < m.addedNodes.length; j++) walk(m.addedNodes[j]);
        else if (m.type === 'characterData') walk(m.target);
        else if (m.type === 'attributes') fixEl(m.target);
      }
      title();
    }).observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });
    new MutationObserver(all).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    var t = document.querySelector('title');
    if (t) new MutationObserver(title).observe(t, { childList: true, characterData: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
