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
  '<td style="padding: 10px 16px; text-align: right"><a class="tbl-book" href="booking.html?strength=Lean" aria-label="ขอราคาคอนกรีต Lean" data-aria-th="ขอราคาคอนกรีต Lean" data-aria-en="Get a quote for Lean concrete" data-aria-zh="Lean 混凝土询价">ขอราคา</a></td></tr>';
const LEAN_OPTION = '<option>Lean</option>';

/* ช่องอีเมลในฟอร์มขอใบเสนอราคา (ไม่บังคับ) */
const EMAIL_FIELD =
  '<div class="bk-f"><label for="f-email"><span data-th="อีเมล (ถ้าต้องการรับใบเสนอราคาทางอีเมล)" ' +
  'data-en="Email (to receive the quote by email)" data-zh="电子邮件（如需通过邮件接收报价）">อีเมล (ถ้าต้องการรับใบเสนอราคาทางอีเมล)</span></label>' +
  '<input id="f-email" name="email" type="email" inputmode="email" autocomplete="email" maxlength="120" placeholder="name@example.com" aria-describedby="e-email">' +
  '<small id="e-email" class="bk-ferr"></small></div>';

/* ปุ่ม "จองคิวออนไลน์" ในหน้าแรก → "ขอใบเสนอราคา" (ยังไปหน้าจองคิวเหมือนเดิม) */
const QUOTE_LABEL =
  '<span data-th="ขอใบเสนอราคา" data-en="Request a quote" data-zh="索取报价">ขอใบเสนอราคา</span>';

/* แบ่งเว็บเป็นหน้า: ทุกหน้าสร้างจาก index.html โดยเก็บเฉพาะส่วนที่ระบุ */
const SITE = 'https://ptrconcrete.com';
const PAGES = {
  '/': {
    keep: ['top', 'highlights', 'how', 'calc-cta'],
  },
  '/products': {
    name: 'สินค้าและราคา',
    keep: ['products', 'calc-cta', 'faq'],
    title: 'สินค้าและกำลังอัดคอนกรีต | พันธุ์ทองรุ่งเรือง (1996)',
    desc: 'คอนกรีตผสมเสร็จ Lean และกำลังอัด 180–320 ksc เลือกให้เหมาะกับงาน พร้อมคำถามที่พบบ่อย ขอใบเสนอราคาออนไลน์ได้ทันที',
  },
  '/plant': {
    name: 'แพลนท์ของเรา',
    keep: ['plant', 'branches'],
    title: 'แพลนท์และรถของเรา | พันธุ์ทองรุ่งเรือง (1996)',
    desc: 'แพลนท์คอนกรีตผสมเสร็จของพันธุ์ทองรุ่งเรือง ควบคุมสัดส่วนการผสมด้วยระบบคอมพิวเตอร์ จัดส่งด้วยรถหกล้อและรถสิบล้อ พร้อมที่ตั้ง 2 สาขาในจังหวัดอ่างทอง',
  },
  '/projects': {
    name: 'ผลงาน',
    keep: ['projects'],
    title: 'ผลงานของเรา | พันธุ์ทองรุ่งเรือง (1996)',
    desc: 'ตัวอย่างงานเทคอนกรีตผสมเสร็จของพันธุ์ทองรุ่งเรือง ในจังหวัดอ่างทองและใกล้เคียง',
  },
  '/contact': {
    name: 'สาขา/ติดต่อ',
    keep: ['branches'],
    title: 'สาขาและติดต่อเรา | พันธุ์ทองรุ่งเรือง (1996)',
    desc: 'สาขาเมืองอ่างทองและโพธิ์ทอง แผนที่ เวลาทำการ เบอร์โทร 089-221-6221',
  },
};
/* ลิงก์เดิมแบบ #ส่วน → หน้าใหม่ */
const LINKS = {
  '#top': '/', 'index.html#top': '/', 'index.html': '/',
  '#products': '/products', 'index.html#products': '/products',
  '#plant': '/plant', 'index.html#plant': '/plant',
  '#projects': '/projects', 'index.html#projects': '/projects',
  '#branches': '/contact', 'index.html#branches': '/contact',
  '#faq': '/products#faq', 'index.html#faq': '/products#faq',
  '#how': '/#how', 'index.html#how': '/#how',
  '#calc-cta': '/products#calc-cta',
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    let path = url.pathname.replace(/\/+$/, '') || '/';
    if (path === '/index.html' || path === '/index') path = '/';
    const page = PAGES[path];
    const res = page && path !== '/'
      ? await env.ASSETS.fetch(new Request(new URL('/', url), request))
      : await env.ASSETS.fetch(request);
    try {
      const type = res.headers.get('content-type') || '';
      if (!type.includes('text/html')) return res;
      let rw = new HTMLRewriter();
      if (page) rw = splitPage(rw, page, path);
      if (path === '/booking' || path === '/booking.html') {
        rw = rw.on('head', {
          element(el) {
            el.append('<script src="/admin-quote.js" defer></script>', { html: true });
            el.append('<script src="/booking-email.js"></script>', { html: true });
          },
        });
        rw = rw.on('#bk-form label.bk-hp', {
          element(el) {
            el.before(EMAIL_FIELD, { html: true });
          },
        });
        rw = rw.on('meta[name="description"]', {
          element(el) {
            el.setAttribute('content', 'ขอใบเสนอราคาคอนกรีตผสมเสร็จออนไลน์ กรอกจำนวนคิว ที่อยู่หน้างาน และเบอร์โทร เจ้าหน้าที่โทรกลับพร้อมราคาและยืนยันคิว พันธุ์ทองรุ่งเรือง อ่างทอง');
          },
        });
      }
      return rw
        .on('head', {
          element(el) {
            el.append('<link rel="stylesheet" href="/site.css">', { html: true });
            el.append('<script src="/line-fix.js" defer></script>', { html: true });
            el.append('<script src="/site.js" defer></script>', { html: true });
            el.append('<script src="/quote-wording.js" defer></script>', { html: true });
          },
        })
        .on('.site-header .hwrap > a:first-child', {
          element(el) {
            el.setInnerContent('<span class="ptr-wordmark">PTRconcrete</span>', { html: true });
            el.setAttribute('aria-label', 'PTRconcrete');
            el.setAttribute('data-noi18n', '');
          },
        })
        .on('.hero-acts a.btn-primary', {
          element(el) {
            el.setInnerContent(QUOTE_LABEL, { html: true });
          },
        })
        .on('.how-list a[href="booking.html"]', {
          element(el) {
            el.setInnerContent(QUOTE_LABEL, { html: true });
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
        .on('nav[aria-label="ตำแหน่งหน้า"] > span[aria-hidden]', {
          element(el) {
            el.setInnerContent('&gt;', { html: true });
          },
        })
        .on('a[href]', {
          element(el) {
            const to = LINKS[el.getAttribute('href')];
            if (to) el.setAttribute('href', to);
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

function splitPage(rw, page, path) {
  const keep = new Set(page.keep);
  rw = rw
    .on('section', {
      element(el) {
        const id = el.getAttribute('id') || (el.getAttribute('aria-label') === 'จุดเด่นของเรา' ? 'highlights' : '');
        if (id && !keep.has(id)) el.remove();
      },
    });
  if (path !== '/') {
    rw = rw
      .on('title', { element(el) { el.setInnerContent(page.title); } })
      .on('meta[name="description"]', { element(el) { el.setAttribute('content', page.desc); } })
      .on('meta[property="og:title"]', { element(el) { el.setAttribute('content', page.title); } })
      .on('meta[property="og:url"]', { element(el) { el.setAttribute('content', SITE + path); } })
      .on('link[rel="canonical"]', { element(el) { el.setAttribute('href', SITE + path); } })
      .on('script[type="application/ld+json"]', { element(el) { el.remove(); } })
      .on('header.site-header', {
        element(el) {
          el.after(
            '<nav aria-label="ตำแหน่งหน้า" class="ptr-crumb"><a href="/">หน้าแรก</a> ' +
              '<span aria-hidden="true">&gt;</span> <span aria-current="page">' + page.name + '</span></nav>',
            { html: true }
          );
        },
      });
  }
  return rw;
}
