/**
 * ptrconcrete.com – ส่งไฟล์เว็บจากโฟลเดอร์ public/
 * และแทรก /site.css ท้าย <head> ของทุกหน้า HTML
 * เพื่อให้ปรับสีหรือหน้าตาเว็บได้จากไฟล์ site.css ไฟล์เดียว
 * และให้ปุ่ม "แชตกับเรา" เปิดห้องแชต LINE OA (@730pocqh) โดยตรง
 * และแทรก /line-fix.js (มือถือนอกแอป LINE: ปุ่มล็อกอินเปิดแอป LINE แทน)
 */
const LINE_CHAT_URL = 'https://line.me/R/oaMessage/%40730pocqh/';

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
