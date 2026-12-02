# เว็บไซต์ ptrconcrete.com

บริษัท พันธุ์ทองรุ่งเรือง (1996) จำกัด

- ไฟล์เว็บทั้งหมดอยู่ในโฟลเดอร์ `public/` (รูปภาพอยู่ใน `public/images/`)
- Cloudflare Worker ชื่อ `ptrconcrete` จะ deploy อัตโนมัติเมื่อมีการเปลี่ยนแปลงใน branch `main`
- ข้อมูลการจองเก็บใน Google Sheets ผ่าน Google Apps Script (ไม่ได้อยู่ใน repository นี้)
- ย้อนกลับเวอร์ชันก่อนหน้าได้ที่ Cloudflare › Workers › ptrconcrete › Deployments
