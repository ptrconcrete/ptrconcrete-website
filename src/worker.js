/**
 * ptrconcrete.com – ส่งไฟล์เว็บจากโฟลเดอร์ public/
 * และแทรก /site.css ท้าย <head> ของทุกหน้า HTML
 * เพื่อให้ปรับสีหรือหน้าตาเว็บได้จากไฟล์ site.css ไฟล์เดียว
 */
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
          },
        })
        .transform(res);
    } catch (e) {
      return res;
    }
  },
};
