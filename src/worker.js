/**
 * ptrconcrete.com – ส่งไฟล์เว็บจากโฟลเดอร์ public/
 * และแทรก /site.css ท้าย <head> ของทุกหน้า HTML
 * เพื่อให้ปรับสีหรือหน้าตาเว็บได้จากไฟล์ site.css ไฟล์เดียว
 * และให้ปุ่ม "แชตกับเรา" เปิดห้องแชต LINE OA (@730pocqh) โดยตรง
 * และแทรก /line-fix.js (มือถือนอกแอป LINE: ปุ่มล็อกอินเปิดแอป LINE แทน)
 * และ /site.js (แปลข้อความที่เพิ่มจากที่นี่) พร้อมเพิ่มคอนกรีต Lean ในตารางและฟอร์มจอง
 * และเปลี่ยนโลโก้มุมซ้ายบนเป็นตัวอักษร PTRconcrete
 */
const LINE_CHAT_URL = 'https://line.me/R/oaMessage/%40730pocqh/';

/* คอนกรีต Lean: แถวในตาราง "เลือกกำลังอัด" (หน้าแรก) และตัวเลือกในฟอร์มจอง */
const LEAN_ROW =
  '<tr style="border-top: 1px solid #E3E5E1">' +
  '<td style="padding: 14px 20px; font-family: \'Chakra Petch\', sans-serif; font-weight: 700; font-size: 20px; white-space: nowrap">Lean</td>' +
  '<td style="padding: 14px 20px" data-th="เทรองพื้นใต้ฐานรากและคานคอดิน งานปรับระดับ ไม่ใช้รับน้ำหนักโครงสร้าง" ' +
  'data-en="Blinding under footings and ground beams, levelling. Not for structural loads" ' +
  'data-zh="基础及地梁下方垫层、找平，不用于承重结构">เทรองพื้นใต้ฐานรากและคานคอดิน งานปรับระดับ ไม่ใช้รับน้ำหนักโครงสร้าง</td>' +
  '<td style="padding: 10px 16px; text-align: right"><a class="tbl-book" href="booking.html?strength=Lean" aria-label="จองคอนกรีต Lean" data-aria-th="จองคอนกรีต Lean" data-aria-en="Book Lean concrete" data-aria-zh="预约 Lean 混凝土">จอง</a></td></tr>';
const LEAN_OPTION = '<option>Lean</option>';

export default {
  async fetch(request, env) {
    const res = await env.ASSETS.fetch(request);
    try {
      const type = res.headers.get('content-type') || '';
      if (!type.includes('text/html')) return res;
      return new HTMLRewriter()
        .on('head', {
          element(el) {
            el.append('<link rel="stylesheet" href="/site.css">', { html: true });
            el.append('<script src="/line-fix.js" defer></script>', { html: true });
            el.append('<script src="/site.js" defer></script>', { html: true });
          },
        })
        .on('.site-header .hwrap > a:first-child', {
          element(el) {
            el.setInnerContent('<span class="ptr-wordmark">PTRconcrete</span>', { html: true });
            el.setAttribute('aria-label', 'PTRconcrete');
            el.setAttribute('data-noi18n', '');
          },
        })
        .on('tbody', {
          element(el) {
            el.prepend(LEAN_ROW, { html: true });
          },
        })
        .on('#f-strength option:first-child', {
          element(el) {
            el.after(LEAN_OPTION, { html: true });
          },
        })
        .on('a.line-fab', {
          element(el) {
            el.setAttribute('href', LINE_CHAT_URL);
          },
        })
        .transform(res);
    } catch (e) {
      return res;
    }
  },
};
