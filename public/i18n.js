/* ระบบ 3 ภาษา (ไทย / English / 中文) – พันธุ์ทองรุ่งเรือง
 * แปลข้อความบนหน้าเว็บจากพจนานุกรมด้านล่าง ต้นฉบับภาษาไทยอยู่ใน HTML ตามเดิม
 * แก้คำแปล: ค้นหาข้อความภาษาไทยในไฟล์นี้ แล้วแก้ข้อความ en / zh ที่อยู่คู่กัน
 */
(function(){
  var DICT = {
"พันธุ์ทองรุ่งเรือง | คอนกรีตผสมเสร็จ อ่างทอง": [
"Phanthong Rungruang | Ready-Mixed Concrete, Ang Thong",
"Phanthong Rungruang | 红统府预拌混凝土"
],
"พันธุ์ทองรุ่งเรือง (1996)": [
"Phanthong Rungruang (1996)",
"Phanthong Rungruang (1996)"
],
"คอนกรีตผสมเสร็จ อ่างทอง": [
"Ready-mixed concrete · Ang Thong",
"红统府 · 预拌混凝土"
],
"เมนู": [
"Menu",
"菜单"
],
"เมนูหลัก": [
"Main menu",
"主菜单"
],
"หน้าแรก": [
"Home",
"首页"
],
"สินค้าและราคา": [
"Products",
"产品"
],
"คำนวณคอนกรีต": [
"Concrete calculator",
"混凝土计算器"
],
"จองคิว": [
"Book",
"预约"
],
"แพลนท์ของเรา": [
"Our plant",
"我们的搅拌站"
],
"ผลงาน": [
"Projects",
"工程案例"
],
"สาขา/ติดต่อ": [
"Branches & contact",
"分店与联系"
],
"โทรสั่งคอนกรีต": [
"Call to order",
"电话订购"
],
"บริษัท พันธุ์ทองรุ่งเรือง (1996) จำกัด": [
"Phanthong Rungruang (1996) Co., Ltd.",
"Phanthong Rungruang (1996) 有限公司"
],
"หน้าโรงงานคอนกรีตพันธุ์ทองรุ่งเรือง ไซโลปูนสามต้นและรถโม่": [
"Phanthong Rungruang concrete plant with three cement silos and mixer trucks",
"Phanthong Rungruang 混凝土搅拌站，三座水泥筒仓与搅拌车"
],
"ยินดีต้อนรับ": [
"Welcome",
"欢迎"
],
"คอนกรีตผสมเสร็จ ส่งถึงหน้างานทั่วอ่างทอง": [
"Ready-mixed concrete delivered to your site anywhere in Ang Thong",
"预拌混凝土，红统府全境送达工地"
],
"ผลิตจากแพลนท์ของเราเอง ควบคุมสัดส่วนการผสมด้วยระบบคอมพิวเตอร์ทุกเที่ยว จัดส่งด้วยรถหกล้อและรถสิบล้อ ส่งฟรีตามเงื่อนไข ขั้นต่ำ 2 คิว": [
"Produced at our own plant, with every batch proportioned by computer. Delivered by 6-wheel and 10-wheel trucks. Free delivery on orders of 2 m³ or more (conditions apply).",
"自有搅拌站生产，每车均由电脑控制配比。使用六轮和十轮搅拌车配送。满 2 立方米免运费（按公司条件）。"
],
"จองคิวออนไลน์": [
"Book online",
"在线预约"
],
"ไม่รู้ว่าต้องใช้กี่คิว? คำนวณเลย →": [
"Not sure how much you need? Calculate now →",
"不知道需要多少方？立即计算 →"
],
"จุดเด่นของเรา": [
"Why choose us",
"我们的优势"
],
"ชั่งผสมด้วยคอมพิวเตอร์": [
"Computer-controlled batching",
"电脑配料"
],
"สัดส่วนตรงตามสูตรทุกครั้ง": [
"Exact mix proportions every time",
"每次配比精准"
],
"รถหกล้อและสิบล้อ": [
"6- and 10-wheel trucks",
"六轮与十轮搅拌车"
],
"เลือกขนาดรถให้เหมาะกับทางเข้าหน้างาน": [
"Truck size matched to your site access",
"按工地道路选择车型"
],
"ส่งฟรี ขั้นต่ำ 2 คิว": [
"Free delivery from 2 m³",
"满 2 方免运费"
],
"ตามเงื่อนไขของบริษัท": [
"Conditions apply",
"按公司条件"
],
"2 สาขาในอ่างทอง": [
"2 branches in Ang Thong",
"红统府 2 家分店"
],
"เมืองอ่างทอง และโพธิ์ทอง": [
"Mueang Ang Thong and Pho Thong",
"红统市区与 Pho Thong"
],
"เปิดทุกวัน": [
"Open every day",
"每天营业"
],
"08:00–17:00 น.": [
"08:00–17:00",
"08:00–17:00"
],
"สั่งคอนกรีตง่ายๆ 3 ขั้นตอน": [
"Order concrete in 3 easy steps",
"三步轻松订购混凝土"
],
"คำนวณปริมาณ": [
"Calculate the volume",
"计算方量"
],
"ใส่ขนาดงาน ระบบบอกทันทีว่าต้องสั่งกี่คิว": [
"Enter your dimensions and see instantly how many cubic metres to order",
"输入尺寸，立即知道需订购多少方"
],
"เปิดเครื่องคำนวณ": [
"Open calculator",
"打开计算器"
],
"จองคิวหรือโทรสั่ง": [
"Book or call",
"在线预约或电话订购"
],
"เลือกวันเท ใส่ที่อยู่หน้างาน หรือโทรคุยกับเจ้าหน้าที่ได้เลย": [
"Choose your pour date and site address, or call our team",
"选择浇筑日期并填写工地地址，或直接致电我们"
],
"รถส่งถึงหน้างาน": [
"Delivered to your site",
"送达工地"
],
"เจ้าหน้าที่โทรยืนยันคิวและราคา แล้วรถโม่ไปส่งตามวันเวลาที่นัด": [
"We call to confirm the booking and price, then the mixer truck arrives at the agreed time",
"我们会致电确认预约和价格，搅拌车按约定时间送达"
],
"อ่านคำถามที่พบบ่อย": [
"Read the FAQ",
"查看常见问题"
],
"เลือกกำลังอัดให้เหมาะกับงาน": [
"Choose the right strength for your job",
"按工程选择混凝土强度"
],
"ค่ากำลังอัดเป็น กก./ตร.ซม. (ksc) ตัวอย่างทรงลูกบาศก์ ตารางนี้เป็นแนวทางทั่วไป งานโครงสร้างควรใช้ตามที่วิศวกรกำหนด": [
"Compressive strength in kg/cm² (ksc), cube specimens. This table is a general guide; structural work should follow your engineer's specification.",
"抗压强度单位为 kg/cm²（ksc），立方体试块。本表仅供参考，结构工程请按工程师要求选用。"
],
"กำลังอัด": [
"Strength",
"强度"
],
"เหมาะกับงาน": [
"Suitable for",
"适用工程"
],
"สั่ง": [
"Order",
"下单"
],
"ทางเดิน งานเทปรับพื้น พื้นที่ไม่รับน้ำหนักมาก": [
"Walkways, levelling pours, light-load areas",
"人行道、找平层、轻载区域"
],
"จองคอนกรีต 180 ksc": [
"Book 180 ksc concrete",
"预约 180 ksc 混凝土"
],
"จอง": [
"Book",
"预约"
],
"พื้นบ้าน ลานจอดรถยนต์ส่วนตัว": [
"House floors, private driveways",
"住宅地面、私家车位"
],
"จองคอนกรีต 210 ksc": [
"Book 210 ksc concrete",
"预约 210 ksc 混凝土"
],
"เสา คาน ฐานราก พื้นอาคารทั่วไป": [
"Columns, beams, footings, general building floors",
"柱、梁、基础、一般建筑楼面"
],
"จองคอนกรีต 240 ksc": [
"Book 240 ksc concrete",
"预约 240 ksc 混凝土"
],
"ถนนในหมู่บ้าน โครงสร้างอาคารหลายชั้น": [
"Village roads, multi-storey structures",
"村道、多层建筑结构"
],
"จองคอนกรีต 280 ksc": [
"Book 280 ksc concrete",
"预约 280 ksc 混凝土"
],
"ถนนรถบรรทุก ลานโกดัง งานรับน้ำหนักสูง": [
"Truck roads, warehouse yards, heavy-load work",
"货车道路、仓库场地、重载工程"
],
"จองคอนกรีต 320 ksc": [
"Book 320 ksc concrete",
"预约 320 ksc 混凝土"
],
"ราคาขึ้นอยู่กับระยะทางและปริมาณ โทร 089-221-6221 เพื่อรับใบเสนอราคา": [
"Prices depend on distance and volume. Call 089-221-6221 for a quotation.",
"价格视距离和方量而定，请致电 089-221-6221 获取报价。"
],
"ไม่แน่ใจว่าต้องสั่งกี่คิว?": [
"Not sure how much to order?",
"不确定要订多少方？"
],
"ใส่ขนาดพื้น ถนน เสา หรือฐานราก แล้วรู้ทันทีว่าควรสั่งคอนกรีตเท่าไร": [
"Enter the size of your slab, road, column or footing and find out instantly how much concrete to order",
"输入地面、道路、柱子或基础的尺寸，立即知道需订购多少混凝土"
],
"เปิดเครื่องคำนวณ →": [
"Open calculator →",
"打开计算器 →"
],
"แพลนท์และรถของเรา": [
"Our plant and trucks",
"我们的搅拌站与车队"
],
"ไซโลปูนสามต้น ลานกองหินทรายในร่ม และรถโม่พร้อมออกงานทุกวัน": [
"Three cement silos, a covered aggregate yard and mixer trucks ready every day",
"三座水泥筒仓、室内砂石堆场，搅拌车每天待命"
],
"ลานแพลนท์คอนกรีตกับรถโม่จอดเรียง": [
"Concrete plant yard with mixer trucks lined up",
"搅拌站场地与整齐排列的搅拌车"
],
"ผลงานที่ผ่านมา": [
"Past projects",
"工程案例"
],
"งานฐานรากอาคารฟาร์ม": [
"Farm building foundations",
"农场建筑基础工程"
],
"ตำบลบางจัก อำเภอวิเศษชัยชาญ จังหวัดอ่างทอง": [
"Bang Chak, Wiset Chai Chan, Ang Thong",
"红统府 Wiset Chai Chan 县 Bang Chak"
],
"จัดส่งคอนกรีตผสมเสร็จเข้าหน้างานก่อสร้างอาคารฟาร์ม สำหรับงานฐานรากและคานคอดิน รถโม่ของเราเข้าถึงหน้างานได้แม้พื้นที่เป็นดินโคลน": [
"Ready-mixed concrete delivered to a farm building site for footings and ground beams. Our mixer trucks reached the site even on muddy ground.",
"为农场建筑工地供应预拌混凝土，用于基础和地梁。即使场地泥泞，我们的搅拌车也能直达。"
],
"งานฐานรากอาคารฟาร์ม มีรถขุดและคนงานกำลังทำงาน": [
"Farm building foundation work with an excavator and workers",
"农场建筑基础施工，挖掘机与工人作业中"
],
"แบบหล่อคานคอดินที่หน้างานอาคารฟาร์ม": [
"Ground beam formwork at the farm building site",
"农场建筑工地的地梁模板"
],
"รถโม่คอนกรีตพันธุ์ทองรุ่งเรืองเข้าหน้างาน": [
"Phanthong Rungruang mixer truck arriving on site",
"Phanthong Rungruang 搅拌车进入工地"
],
"งานสะพานข้ามคลอง": [
"Canal bridge",
"跨河桥梁工程"
],
"วัดจุฬามณี อำเภอโพธิ์ทอง จังหวัดอ่างทอง": [
"Wat Chulamani, Pho Thong, Ang Thong",
"红统府 Pho Thong 县 Chulamani 寺"
],
"จัดส่งคอนกรีตผสมเสร็จให้ผู้รับเหมาสำหรับงานสะพานข้ามคลองริมถนน รถโม่จอดริมทางแล้วเทคอนกรีตผ่านรางลงหน้างานได้โดยตรง": [
"Ready-mixed concrete supplied to a contractor for a roadside canal bridge. The mixer truck parked by the road and poured straight onto the site through a chute.",
"为承包商的路边跨河桥梁供应预拌混凝土。搅拌车停在路边，通过溜槽直接浇筑。"
],
"รถโม่พันธุ์ทองรุ่งเรืองจอดริมถนน ข้างงานสะพาน": [
"Phanthong Rungruang mixer truck parked by the road next to the bridge works",
"Phanthong Rungruang 搅拌车停在桥梁工地旁的路边"
],
"รถโม่เทคอนกรีตผ่านรางลงหน้างานสะพาน": [
"Mixer truck pouring concrete through a chute onto the bridge",
"搅拌车通过溜槽向桥面浇筑混凝土"
],
"แบบหล่อและค้ำยันพื้นสะพานข้ามคลอง": [
"Formwork and shoring for the canal bridge deck",
"跨河桥面的模板与支撑"
],
"งานพื้นทางเดินรอบอาคาร": [
"Walkway slab around a building",
"建筑周边人行道地面"
],
"ตำบลบ้านใหม่ อำเภอมหาราช จังหวัดพระนครศรีอยุธยา": [
"Ban Mai, Maha Rat, Phra Nakhon Si Ayutthaya",
"大城府 Maha Rat 县 Ban Mai"
],
"จัดส่งคอนกรีตผสมเสร็จสำหรับงานเทพื้นทางเดินรอบอาคารที่ปูตะแกรงเหล็กไว้แล้ว รถโม่เข้าชิดอาคารและเทลงรถเข็นต่อได้ทันทีในพื้นที่แคบ": [
"Ready-mixed concrete for a walkway slab around a building, with steel mesh already laid. The mixer truck pulled up beside the building and poured straight into wheelbarrows in a tight space.",
"为建筑周边已铺好钢筋网的人行道供应预拌混凝土。搅拌车紧贴建筑停靠，在狭窄空间直接卸料到手推车。"
],
"รถโม่พันธุ์ทองรุ่งเรืองเทคอนกรีตลงรถเข็นข้างอาคาร": [
"Phanthong Rungruang mixer truck pouring into a wheelbarrow beside the building",
"Phanthong Rungruang 搅拌车在建筑旁向手推车卸料"
],
"แนวพื้นทางเดินรอบอาคารที่ปูตะแกรงเหล็กเตรียมเทคอนกรีต": [
"Walkway with steel mesh laid, ready for the pour",
"铺好钢筋网、准备浇筑的人行道"
],
"คอนกรีตไหลจากรางลงรถเข็นบนตะแกรงเหล็ก": [
"Concrete flowing from the chute into a wheelbarrow on steel mesh",
"混凝土从溜槽流入钢筋网上的手推车"
],
"งานลานคอนกรีตพื้นที่สาธารณะ": [
"Public concrete plaza",
"公共区域混凝土广场"
],
"บริเวณศาลากลางจังหวัดอ่างทอง ริมแม่น้ำเจ้าพระยา": [
"Ang Thong Provincial Hall area, on the Chao Phraya River",
"红统府府政厅一带，湄南河畔"
],
"จัดส่งคอนกรีตผสมเสร็จสำหรับงานเทลานคอนกรีตพื้นที่สาธารณะ ต่อรางยาวลอดใต้ต้นไม้ใหญ่เพื่อเทถึงจุดที่รถเข้าไม่ได้ โดยไม่ต้องตัดต้นไม้": [
"Ready-mixed concrete for a public plaza. We ran a long chute under large trees to reach areas trucks couldn't access, without cutting any trees.",
"为公共广场供应预拌混凝土。接长溜槽从大树下穿过，浇筑到车辆无法进入的位置，无需砍树。"
],
"รถโม่พันธุ์ทองรุ่งเรืองเทคอนกรีตผ่านรางยาวใต้ต้นไม้ งานลานศาลากลาง": [
"Phanthong Rungruang mixer truck pouring through a long chute under trees, provincial hall plaza",
"Phanthong Rungruang 搅拌车通过长溜槽从树下浇筑，府政厅广场"
],
"คนงานเกลี่ยและปาดผิวลานคอนกรีต": [
"Workers spreading and screeding the concrete plaza",
"工人摊铺并刮平混凝土广场"
],
"รางเทคอนกรีตต่อยาวไปยังลานที่กำลังเท": [
"Extended chute reaching the area being poured",
"接长的溜槽通往正在浇筑的区域"
],
"รถโม่จอดข้างต้นไม้ระหว่างเทคอนกรีต": [
"Mixer truck parked beside a tree during the pour",
"浇筑期间停在树旁的搅拌车"
],
"คำถามที่พบบ่อย": [
"Frequently asked questions",
"常见问题"
],
"เปิดกี่โมง วันหยุดเปิดไหม": [
"What are your opening hours? Are you open on holidays?",
"营业时间？节假日营业吗？"
],
"เปิดทุกวัน 08:00–17:00 น. รวมวันเสาร์และอาทิตย์ ช่วงเทศกาลอาจมีการเปลี่ยนแปลง โทรสอบถามได้ ส่วนการจองออนไลน์ทำได้ตลอด 24 ชั่วโมง เจ้าหน้าที่จะโทรยืนยันในเวลาทำการ": [
"Open every day 08:00–17:00, including Saturdays and Sundays. Hours may change during festivals, so please call to check. Online booking is open 24 hours; our team will call to confirm during opening hours.",
"每天 08:00–17:00 营业，含周六日。节日期间可能调整，请致电确认。在线预约 24 小时开放，我们会在营业时间内致电确认。"
],
"สั่งขั้นต่ำกี่คิว ส่งฟรีไหม": [
"What is the minimum order? Is delivery free?",
"最低订购量是多少？免运费吗？"
],
"ส่งฟรีตามเงื่อนไขของบริษัท สำหรับการสั่งตั้งแต่ 2 คิวขึ้นไป ถ้าสั่งน้อยกว่านั้น โทรสอบถามค่าจัดส่งได้เลย": [
"Delivery is free (conditions apply) for orders of 2 m³ or more. For smaller orders, please call to ask about the delivery charge.",
"订购 2 立方米以上免运费（按公司条件）。少于此量请致电询问运费。"
],
"ไม่รู้ว่าต้องใช้กี่คิว ทำอย่างไร": [
"How do I work out how much I need?",
"不知道需要多少方怎么办？"
],
"ใช้": [
"Use the ",
"使用"
],
"เครื่องคำนวณปริมาณคอนกรีต": [
"concrete volume calculator",
"混凝土方量计算器"
],
"ใส่ความกว้าง ยาว และหนาของงาน ระบบจะบอกจำนวนคิวที่ควรสั่ง และกดจองต่อได้ทันที": [
" — enter the width, length and thickness of your job; it tells you how many cubic metres to order, and you can book straight away.",
"\b，输入工程的宽、长、厚，系统会告诉您应订多少方，并可直接预约。"
],
"ควรเลือกคอนกรีตกำลังอัดเท่าไร": [
"Which concrete strength should I choose?",
"应该选择哪种强度的混凝土？"
],
"ดูแนวทางได้จาก": [
"See the ",
"请参考"
],
"ตารางกำลังอัด": [
"strength table",
"强度表"
],
"ถ้างานมีแบบก่อสร้าง ให้ใช้ตามที่วิศวกรกำหนด ไม่แน่ใจเลือก “ให้เจ้าหน้าที่แนะนำ” ตอนจองได้": [
"\b. If your job has construction drawings, follow the engineer's specification. Not sure? Choose “Not sure — ask our staff to recommend” when booking.",
"\b。如有施工图纸，请按工程师要求。不确定可在预约时选择“不确定，请工作人员推荐”。"
],
"บ้านอยู่ในซอยแคบ รถเข้าได้ไหม": [
"I live on a narrow lane. Can the truck get in?",
"住在窄巷里，搅拌车能进去吗？"
],
"เรามีทั้งรถหกล้อและรถสิบล้อ ระบุในช่องหมายเหตุตอนจองว่าซอยแคบ หรือโทรบอกเจ้าหน้าที่ เพื่อจัดรถให้เหมาะกับทางเข้า": [
"We have both 6-wheel and 10-wheel trucks. Mention the narrow lane in the notes when booking, or tell our staff by phone, so we can send a suitable truck.",
"我们有六轮和十轮搅拌车。预约时请在备注中注明巷子狭窄，或电话告知，我们会安排合适的车辆。"
],
"จองออนไลน์แล้ว จะรู้ได้อย่างไรว่าได้คิว": [
"I booked online. How do I know my booking is confirmed?",
"在线预约后，怎么知道已确认？"
],
"เจ้าหน้าที่จะโทรกลับเพื่อยืนยันคิวและราคา และคุณดูสถานะได้ที่หน้า": [
"Our team will call you back to confirm the booking and price, and you can check the status on the ",
"我们会致电确认预约和价格，您也可以在"
],
"การจองของฉัน": [
"My bookings",
"我的预约"
],
"ว่ารอยืนยัน ยืนยันแล้ว หรือจัดส่งแล้ว": [
"page: pending, confirmed or delivered.",
"\b页面查看状态：待确认、已确认或已送达。"
],
"ไม่มี LINE จองได้ไหม": [
"Can I book without LINE?",
"没有 LINE 可以预约吗？"
],
"ได้ครับ โทรสั่งได้ที่": [
"Yes. Call us on",
"可以，请致电"
],
"เจ้าหน้าที่จะลงคิวให้": [
"and our staff will book it for you.",
"\b，工作人员会为您登记。"
],
"ส่งพื้นที่ไหนบ้าง": [
"Which areas do you deliver to?",
"送货范围是哪里？"
],
"ส่งทั่วจังหวัดอ่างทอง และพื้นที่ใกล้เคียง เช่น บางอำเภอของพระนครศรีอยุธยา จาก 2 สาขา คือเมืองอ่างทองและโพธิ์ทอง โทรสอบถามพื้นที่ของคุณได้": [
"We deliver throughout Ang Thong province and nearby areas, such as some districts of Phra Nakhon Si Ayutthaya, from our 2 branches in Mueang Ang Thong and Pho Thong. Call to check your area.",
"我们从红统市区和 Pho Thong 两家分店出发，送货覆盖红统府全境及周边地区，例如大城府部分县区。欢迎致电确认您所在地区。"
],
"สาขาและการติดต่อ": [
"Branches & contact",
"分店与联系方式"
],
"สาขาเมืองอ่างทอง": [
"Mueang Ang Thong branch",
"红统市区分店"
],
"106 ถนนอยุธยา–อ่างทอง ตำบลโพสะ อำเภอเมืองอ่างทอง จังหวัดอ่างทอง 14000": [
"106 Ayutthaya–Ang Thong Rd., Pho Sa, Mueang Ang Thong, Ang Thong 14000",
"106 Ayutthaya–Ang Thong 路, Pho Sa, Mueang Ang Thong, 红统府 14000"
],
"บริเวณสี่แยกโพสะ": [
"Near Pho Sa intersection",
"Pho Sa 十字路口附近"
],
"เปิดแผนที่": [
"Open map",
"打开地图"
],
"สาขาโพธิ์ทอง": [
"Pho Thong branch",
"Pho Thong 分店"
],
"17 หมู่ 4 ตำบลอ่างแก้ว อำเภอโพธิ์ทอง จังหวัดอ่างทอง 14120": [
"17 Moo 4, Ang Kaeo, Pho Thong, Ang Thong 14120",
"17 Moo 4, Ang Kaeo, Pho Thong, 红统府 14120"
],
"ทางไปอำเภอแสวงหา": [
"On the road to Sawaeng Ha",
"往 Sawaeng Ha 县方向"
],
"โทรสั่งหรือสอบถาม": [
"Call to order or ask",
"电话订购或咨询"
],
"เปิดทุกวัน 08:00–17:00 น.": [
"Open every day 08:00–17:00",
"每天营业 08:00–17:00"
],
"Facebook: พันธุ์ทองรุ่งเรือง สาขาอ่างทอง": [
"Facebook: Phanthong Rungruang, Ang Thong branch",
"Facebook：Phanthong Rungruang 红统分店"
],
"บริษัท พันธุ์ทองรุ่งเรือง (1996) จำกัด ผลิตและจำหน่ายคอนกรีตผสมเสร็จและวัสดุก่อสร้าง จังหวัดอ่างทอง • เปิดทุกวัน 08:00–17:00": [
"Phanthong Rungruang (1996) Co., Ltd. — producer and supplier of ready-mixed concrete and building materials, Ang Thong • Open every day 08:00–17:00",
"Phanthong Rungruang (1996) 有限公司 — 红统府预拌混凝土及建材生产销售 • 每天营业 08:00–17:00"
],
"นโยบายความเป็นส่วนตัว": [
"Privacy policy",
"隐私政策"
],
"กลับขึ้นด้านบน": [
"Back to top",
"返回顶部"
],
"เลือกเบอร์ที่ต้องการโทร": [
"Choose a number to call",
"请选择拨打的号码"
],
"เปิดทุกวัน 08:00–17:00": [
"Open every day 08:00–17:00",
"每天营业 08:00–17:00"
],
"มือถือ": [
"Mobile",
"手机"
],
"สำนักงาน": [
"Office",
"办公室"
],
"ยกเลิก": [
"Cancel",
"取消"
],
"ติดต่อด่วน": [
"Quick contact",
"快速联系"
],
"โทรสั่ง": [
"Call",
"致电"
],
"คำนวณ": [
"Calculate",
"计算"
],
"คำนวณปริมาณคอนกรีต | พันธุ์ทองรุ่งเรือง อ่างทอง": [
"Concrete Volume Calculator | Phanthong Rungruang, Ang Thong",
"混凝土方量计算器 | Phanthong Rungruang 红统府"
],
"ตำแหน่งหน้า": [
"Breadcrumb",
"页面位置"
],
"คำนวณปริมาณคอนกรีต": [
"Concrete volume calculator",
"混凝土方量计算"
],
"ใส่ขนาดงาน แล้วดูว่าต้องสั่งกี่คิว": [
"Enter your job dimensions to see how many cubic metres to order",
"输入工程尺寸，查看需订购多少方"
],
"ประเภทงาน": [
"Job type",
"工程类型"
],
"พื้น / ลาน / ถนน": [
"Slab / yard / road",
"地面 / 场地 / 道路"
],
"เสา / คาน / ฐานราก": [
"Column / beam / footing",
"柱 / 梁 / 基础"
],
"ความยาว (เมตร)": [
"Length (m)",
"长度（米）"
],
"ความกว้าง (เมตร)": [
"Width (m)",
"宽度（米）"
],
"ความหนา (ซม.)": [
"Thickness (cm)",
"厚度（厘米）"
],
"ความหนาที่ใช้บ่อย": [
"Common thicknesses",
"常用厚度"
],
"หน้ากว้าง (ซม.)": [
"Width (cm)",
"截面宽（厘米）"
],
"หน้าลึก (ซม.)": [
"Depth (cm)",
"截面深（厘米）"
],
"ความยาว/สูง (เมตร)": [
"Length/height (m)",
"长度/高度（米）"
],
"จำนวน (ต้น)": [
"Quantity (pcs)",
"数量（根）"
],
"เผื่อหกหล่น (%)": [
"Wastage allowance (%)",
"损耗余量（%）"
],
"ควรสั่งประมาณ": [
"Order about",
"建议订购约"
],
"คิว": [
"m³",
"立方米"
],
"ปริมาตรจริง": [
"Actual volume",
"实际体积"
],
"ลบ.ม. รวมเผื่อแล้ว": [
"m³, with allowance",
"立方米，含余量"
],
"ลบ.ม. (ปัดขึ้นทีละครึ่งคิว)": [
"m³ (rounded up to the nearest 0.5 m³)",
"立方米（按 0.5 方向上取整）"
],
"โทรสั่งจำนวนนี้": [
"Call to order this amount",
"电话订购此数量"
],
"จองคิวจำนวนนี้": [
"Book this amount",
"预约此数量"
],
"1 คิว = 1 ลูกบาศก์เมตร ผลคำนวณเป็นค่าประมาณ": [
"Volumes are in cubic metres (1 “คิว” = 1 m³). Results are estimates.",
"单位为立方米（泰语“คิว”= 1 立方米），结果为估算值。"
],
"วัดขนาดอย่างไรให้แม่น": [
"How to measure accurately",
"如何准确测量"
],
"พื้น ลาน ถนน": [
"Slabs, yards, roads",
"地面、场地、道路"
],
"วัดความกว้างและความยาวเป็นเมตร ส่วนความหนาวัดเป็นเซนติเมตร ถ้าพื้นมีหลายส่วน ให้คำนวณทีละส่วนแล้วรวมกัน": [
"Measure width and length in metres and thickness in centimetres. If the slab has several sections, calculate each one and add them up.",
"宽度和长度以米为单位，厚度以厘米为单位。如地面分多块，请逐块计算后相加。"
],
"เสา คาน ฐานราก": [
"Columns, beams, footings",
"柱、梁、基础"
],
"ใส่หน้าตัดเป็นเซนติเมตร ความยาวหรือความสูงเป็นเมตร แล้วใส่จำนวนต้นที่ขนาดเท่ากัน ขนาดต่างกันให้คำนวณแยก": [
"Enter the cross-section in centimetres and the length or height in metres, then the number of identical pieces. Calculate different sizes separately.",
"截面以厘米输入，长度或高度以米输入，再填写相同尺寸的数量。不同尺寸请分别计算。"
],
"เผื่อไว้เท่าไรดี": [
"How much allowance?",
"余量留多少合适？"
],
"ทั่วไปเผื่อ 5–10% สำหรับคอนกรีตที่หกหล่นและพื้นดินไม่เรียบ ก่อนสั่งจริงควรให้ช่างหรือวิศวกรตรวจขนาดอีกครั้ง": [
"Typically 5–10% for spillage and uneven ground. Have your builder or engineer check the dimensions before ordering.",
"一般留 5–10%，以应对洒漏和地面不平。正式订购前请让施工方或工程师再次核对尺寸。"
],
"ได้ตัวเลขแล้ว โทรสั่งหรือสอบถามราคาได้เลย": [
"Got your number? Call us to order or ask for a price.",
"算好了？欢迎致电订购或询价。"
],
"โทรสั่ง / สอบถาม": [
"Call to order / ask",
"电话订购 / 咨询"
],
"ดูกำลังอัดคอนกรีต": [
"See concrete strengths",
"查看混凝土强度"
],
"จองคิวเทคอนกรีต | พันธุ์ทองรุ่งเรือง อ่างทอง": [
"Book a Concrete Pour | Phanthong Rungruang, Ang Thong",
"预约混凝土浇筑 | Phanthong Rungruang 红统府"
],
"จองคิวเทคอนกรีต": [
"Book a concrete pour",
"预约混凝土浇筑"
],
"กรอกข้อมูลหน้างาน เจ้าหน้าที่จะโทรกลับเพื่อยืนยันคิว ราคา และเวลาจัดส่ง": [
"Enter your site details and we'll call you back to confirm the booking, price and delivery time",
"填写工地信息，我们会致电确认预约、价格和送货时间"
],
"โหมดทดลอง: ยังไม่ได้เชื่อมกับ LINE และ Google Sheets กดปุ่มเข้าสู่ระบบเพื่อทดลองได้ ข้อมูลที่กรอกจะไม่ถูกส่งจริง": [
"Demo mode: not yet connected to LINE and Google Sheets. You can press the sign-in button to try it; nothing you enter will be sent.",
"演示模式：尚未连接 LINE 和 Google Sheets。可点击登录按钮试用，填写的信息不会真正提交。"
],
"กำลังตรวจสอบการเข้าสู่ระบบ...": [
"Checking sign-in…",
"正在检查登录状态…"
],
"เข้าสู่ระบบด้วย LINE": [
"Sign in with LINE",
"使用 LINE 登录"
],
"เพื่อจองคิวและดูประวัติการจองของคุณ เข้าสู่ระบบครั้งเดียว เครื่องนี้จะจำไว้ 90 วัน": [
"Sign in once to book and see your bookings. This device will remember you for 90 days.",
"登录一次即可预约并查看您的预约记录，本设备将记住 90 天。"
],
"จำการเข้าสู่ระบบในเครื่องนี้": [
"Remember me on this device",
"在本设备上保持登录"
],
"เราได้รับเฉพาะชื่อและรูปโปรไฟล์ LINE ของคุณ ไม่ได้รับเบอร์โทร รายชื่อเพื่อน หรือแชต •": [
"We only receive your LINE name and profile picture — not your phone number, friends list or chats •",
"我们只获取您的 LINE 名称和头像，不会获取电话号码、好友列表或聊天记录 •"
],
"ไม่สะดวกใช้ LINE?": [
"Prefer not to use LINE?",
"不方便使用 LINE？"
],
"จองโดยไม่ใช้ LINE": [
"Book without LINE",
"不用 LINE 预约"
],
"เช็กการจองด้วยเบอร์โทร": [
"Check a booking by phone number",
"用电话号码查询预约"
],
"สวัสดี คุณ": [
"Hello, ",
"您好，"
],
"คุณกำลังใช้งาน": [
"You are using the site ",
"您正在"
],
"โดยไม่เข้าสู่ระบบ LINE": [
"without signing in to LINE",
"未登录 LINE 的状态下使用"
],
"ออกจากระบบ": [
"Sign out",
"退出登录"
],
"เข้าสู่ระบบด้วย LINE แทน": [
"Sign in with LINE instead",
"改用 LINE 登录"
],
"เลือกเมนูการจอง": [
"Booking menu",
"预约菜单"
],
"จองคิวใหม่": [
"New booking",
"新预约"
],
"งานที่ต้องการ": [
"Your job",
"工程需求"
],
"— เลือกประเภทงาน —": [
"— Select job type —",
"— 选择工程类型 —"
],
"พื้นบ้าน / พื้นอาคาร": [
"House / building floor",
"住宅 / 建筑地面"
],
"ลานจอดรถ / ลานบ้าน": [
"Car park / yard",
"停车场 / 院子"
],
"ถนน / ทางเข้า": [
"Road / driveway",
"道路 / 入口"
],
"ฐานราก / เสา / คาน": [
"Footing / column / beam",
"基础 / 柱 / 梁"
],
"รั้ว / กำแพง": [
"Fence / wall",
"围栏 / 墙"
],
"งานฟาร์ม / โรงงาน": [
"Farm / factory",
"农场 / 工厂"
],
"อื่นๆ": [
"Other",
"其他"
],
"จำนวน (คิว)": [
"Volume (m³)",
"方量（立方米）"
],
"เช่น 3": [
"e.g. 3",
"例如 3"
],
"1 คิว = 1 ลูกบาศก์เมตร •": [
"In cubic metres •",
"单位：立方米 •"
],
"ไม่รู้กี่คิว? คำนวณเลย": [
"Not sure? Calculate",
"不确定？立即计算"
],
"กำลังอัดคอนกรีต": [
"Concrete strength",
"混凝土强度"
],
"ไม่แน่ใจ ให้เจ้าหน้าที่แนะนำ": [
"Not sure — ask our staff to recommend",
"不确定，请工作人员推荐"
],
"ไม่แน่ใจก็เลือกข้อแรกได้ •": [
"If unsure, choose the first option •",
"不确定可选第一项 •"
],
"ดูว่าแบบไหนเหมาะกับงาน": [
"Which suits my job?",
"哪种适合我的工程？"
],
"วันที่ต้องการเท": [
"Pour date",
"浇筑日期"
],
"เลือกวันด่วน": [
"Quick date",
"快速选择日期"
],
"พรุ่งนี้": [
"Tomorrow",
"明天"
],
"มะรืนนี้": [
"Day after tomorrow",
"后天"
],
"อีก 1 สัปดาห์": [
"In 1 week",
"一周后"
],
"ช่วงเวลา": [
"Time slot",
"时段"
],
"เช้า (08:00–10:00)": [
"Morning (08:00–10:00)",
"上午 (08:00–10:00)"
],
"สาย (10:00–12:00)": [
"Late morning (10:00–12:00)",
"中午前 (10:00–12:00)"
],
"บ่าย (13:00–17:00)": [
"Afternoon (13:00–17:00)",
"下午 (13:00–17:00)"
],
"ให้เจ้าหน้าที่นัดเวลา": [
"Let our staff schedule it",
"由工作人员安排时间"
],
"หน้างาน": [
"Site",
"工地"
],
"ที่อยู่หน้างาน": [
"Site address",
"工地地址"
],
"บ้านเลขที่ ซอย ถนน ตำบล อำเภอ จุดสังเกต": [
"House no., lane, road, subdistrict, district, landmark",
"门牌号、巷、路、乡、县、地标"
],
"ตำแหน่งบนแผนที่": [
"Location on map",
"地图位置"
],
"(ไม่บังคับ แต่ช่วยให้รถหาหน้างานเจอเร็วขึ้น)": [
"(optional, but helps the driver find your site faster)",
"（选填，但能帮助司机更快找到工地）"
],
"📍 ปักหมุดบนแผนที่": [
"📍 Pin on map",
"📍 在地图上标记"
],
"ใช้ตำแหน่งปัจจุบัน": [
"Use my current location",
"使用当前位置"
],
"ค้นใน Google Maps": [
"Search in Google Maps",
"在 Google 地图中搜索"
],
"หรือวางลิงก์ที่แชร์จาก Google Maps": [
"or paste a link shared from Google Maps",
"或粘贴 Google 地图分享链接"
],
"เปิดดู": [
"View",
"查看"
],
"ลบ": [
"Remove",
"删除"
],
"หมายเหตุ": [
"Notes",
"备注"
],
"(ไม่บังคับ)": [
"(optional)",
"（选填）"
],
"เช่น ซอยแคบ ต้องใช้รถหกล้อ, ต้องการรถปั๊ม": [
"e.g. narrow lane, needs a 6-wheel truck, need a pump truck",
"例如：巷子窄需六轮车、需要泵车"
],
"ผู้ติดต่อ": [
"Contact person",
"联系人"
],
"ชื่อผู้จอง / ชื่อบริษัท": [
"Name / company",
"姓名 / 公司名称"
],
"เบอร์โทรที่ติดต่อได้ในวันเท": [
"Phone number reachable on the pour day",
"浇筑当天可联系的电话"
],
"เว็บไซต์": [
"Website",
"网站"
],
"ข้าพเจ้ายินยอมให้บริษัท พันธุ์ทองรุ่งเรือง (1996) จำกัด เก็บและใช้ชื่อ เบอร์โทร และที่อยู่หน้างาน เพื่อติดต่อยืนยันและจัดส่งคอนกรีต ตาม": [
"I consent to Phanthong Rungruang (1996) Co., Ltd. collecting and using my name, phone number and site address to confirm and deliver my concrete order, in accordance with the ",
"本人同意 Phanthong Rungruang (1996) 有限公司收集并使用我的姓名、电话和工地地址，用于确认及配送混凝土订单，详见"
],
"ส่งคำขอจองคิว": [
"Send booking request",
"提交预约申请"
],
"การจองจะสมบูรณ์เมื่อเจ้าหน้าที่โทรยืนยัน": [
"Your booking is complete once our staff confirm by phone",
"工作人员电话确认后，预约才算完成"
],
"ส่งคำขอจองแล้ว": [
"Booking request sent",
"预约申请已提交"
],
"เลขที่จอง": [
"Booking no.",
"预约编号"
],
"เจ้าหน้าที่จะโทรกลับเพื่อยืนยันคิว หากต้องการด่วนโทรหาเราได้เลย": [
"Our team will call you back to confirm. If it's urgent, call us now.",
"工作人员会致电确认。如有急需，请直接致电我们。"
],
"ดูการจองของฉัน": [
"View my bookings",
"查看我的预约"
],
"จองคิวอีกรายการ": [
"Make another booking",
"再预约一单"
],
"รีเฟรช": [
"Refresh",
"刷新"
],
"เบอร์โทรที่ใช้จอง": [
"Phone number used to book",
"预约时使用的电话"
],
"เช็กการจอง": [
"Check booking",
"查询预约"
],
"เพื่อความเป็นส่วนตัว ระบบแสดงชื่อและที่อยู่เพียงบางส่วน เข้าสู่ระบบด้วย LINE เพื่อดูรายละเอียดเต็ม": [
"For privacy, names and addresses are partly hidden. Sign in with LINE to see full details.",
"为保护隐私，姓名和地址仅部分显示。使用 LINE 登录可查看完整信息。"
],
"สำหรับเจ้าหน้าที่": [
"Staff only",
"员工入口"
],
"ปักหมุดตำแหน่งหน้างาน": [
"Pin your site location",
"标记工地位置"
],
"ค้นหา เช่น ชื่อวัด ตำบล อำเภอ": [
"Search, e.g. temple, subdistrict, district",
"搜索，例如寺庙、乡、县名称"
],
"ค้นหาสถานที่": [
"Search places",
"搜索地点"
],
"ค้นหา": [
"Search",
"搜索"
],
"ปิดแผนที่": [
"Close map",
"关闭地图"
],
"◎ ตำแหน่งปัจจุบัน": [
"◎ My location",
"◎ 当前位置"
],
"ใช้ตำแหน่งนี้": [
"Use this location",
"使用此位置"
],
"ตำแหน่งรถ": [
"Truck location",
"车辆位置"
],
"ปิด": [
"Close",
"关闭"
],
"นโยบายความเป็นส่วนตัว | พันธุ์ทองรุ่งเรือง อ่างทอง": [
"Privacy Policy | Phanthong Rungruang, Ang Thong",
"隐私政策 | Phanthong Rungruang 红统府"
],
"มีผลตั้งแต่วันที่ 26 ตุลาคม 2569": [
"Effective 26 October 2026",
"自 2026 年 10 月 26 日起生效"
],
"บริษัท พันธุ์ทองรุ่งเรือง (1996) จำกัด (“บริษัทฯ”) ให้ความสำคัญกับข้อมูลส่วนบุคคลของลูกค้า นโยบายนี้อธิบายว่าบริษัทฯ เก็บ ใช้ และดูแลข้อมูลของคุณอย่างไร ตามพระราชบัญญัติคุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562": [
"Phanthong Rungruang (1996) Co., Ltd. (“the Company”) values the personal data of its customers. This policy explains how the Company collects, uses and looks after your data under the Personal Data Protection Act B.E. 2562 (2019).",
"Phanthong Rungruang (1996) 有限公司（“本公司”）重视客户的个人数据。本政策说明本公司如何依据泰国《个人数据保护法》（佛历 2562 年，即 2019 年）收集、使用和保管您的数据。"
],
"1. ผู้ควบคุมข้อมูลส่วนบุคคล": [
"1. Data controller",
"1. 个人数据控制者"
],
"โทร": [
"Tel.",
"电话"
],
"• อีเมล": [
"• Email",
"• 邮箱"
],
"2. ข้อมูลที่เราเก็บ": [
"2. Data we collect",
"2. 我们收集的数据"
],
"เมื่อคุณเข้าสู่ระบบด้วย LINE เราได้รับรหัสผู้ใช้ LINE (User ID) ชื่อที่แสดง และรูปโปรไฟล์ของคุณ เราไม่ได้รับเบอร์โทร อีเมล รายชื่อเพื่อน หรือข้อความแชตของคุณจาก LINE": [
"When you sign in with LINE, we receive your LINE user ID, display name and profile picture. We do not receive your phone number, email, friends list or chat messages from LINE.",
"当您使用 LINE 登录时，我们会获得您的 LINE 用户 ID、显示名称和头像。我们不会从 LINE 获取您的电话号码、电子邮件、好友列表或聊天内容。"
],
"เมื่อคุณจองคิวผ่านเว็บไซต์ เราเก็บข้อมูลที่คุณกรอก ได้แก่ ชื่อผู้จองหรือชื่อบริษัท เบอร์โทรศัพท์ จำนวนและชนิดคอนกรีต วันและช่วงเวลาที่ต้องการ ที่อยู่หน้างาน ตำแหน่งบนแผนที่ (เฉพาะเมื่อคุณกดใช้ตำแหน่งปัจจุบันหรือวางลิงก์เอง) และหมายเหตุ": [
"When you book through the website, we collect the information you enter: name or company name, phone number, concrete volume and type, preferred date and time, site address, map location (only if you use your current location or paste a link yourself) and notes.",
"当您通过网站预约时，我们会收集您填写的信息：姓名或公司名称、电话号码、混凝土方量与类型、期望日期与时段、工地地址、地图位置（仅在您使用当前位置或自行粘贴链接时）以及备注。"
],
"เว็บไซต์ไม่ใช้คุกกี้ติดตามหรือเครื่องมือโฆษณา หากคุณเลือก “จำการเข้าสู่ระบบในเครื่องนี้” เบราว์เซอร์จะเก็บรหัสการเข้าสู่ระบบไว้ในเครื่องของคุณนานสูงสุด 90 วัน คุณยกเลิกได้ทุกเมื่อด้วยการกด “ออกจากระบบ” หรือล้างข้อมูลเว็บไซต์ในเบราว์เซอร์ หากจองหรือเช็กการจองโดยไม่ใช้ LINE เบราว์เซอร์จะจำเบอร์โทรนั้นไว้ในเครื่องของคุณเพื่อกรอกให้อัตโนมัติครั้งถัดไป ผู้ให้บริการโฮสต์เว็บไซต์อาจบันทึกข้อมูลทางเทคนิค เช่น หมายเลข IP เพื่อความปลอดภัยของระบบ": [
"The website does not use tracking cookies or advertising tools. If you choose “Remember me on this device”, your browser stores a sign-in code on your device for up to 90 days. You can cancel this at any time by pressing “Sign out” or clearing the site data in your browser. If you book or check a booking without LINE, your browser remembers that phone number on your device to fill it in next time. Our website host may record technical data such as IP addresses for security.",
"本网站不使用追踪 Cookie 或广告工具。若您选择“在本设备上保持登录”，浏览器会在您的设备上保存登录凭证，最长 90 天。您可随时点击“退出登录”或在浏览器中清除网站数据来取消。若您不使用 LINE 预约或查询，浏览器会在您的设备上记住该电话号码，以便下次自动填写。网站托管服务商可能出于安全目的记录 IP 地址等技术数据。"
],
"3. วัตถุประสงค์และฐานทางกฎหมาย": [
"3. Purposes and legal bases",
"3. 使用目的与法律依据"
],
"ติดต่อยืนยันคิว เสนอราคา นัดเวลา และจัดส่งคอนกรีตถึงหน้างาน เพื่อปฏิบัติตามคำขอและสัญญาซื้อขายกับคุณ": [
"To confirm bookings, quote prices, schedule and deliver concrete to your site, in order to fulfil your request and our sales contract with you",
"确认预约、报价、安排时间并将混凝土送达工地，以履行您的请求及与您的买卖合同"
],
"จัดทำเอกสารการขาย ใบกำกับภาษี และบัญชี เพื่อปฏิบัติตามกฎหมาย": [
"To prepare sales documents, tax invoices and accounts, as required by law",
"依法制作销售单据、税务发票和账目"
],
"ยืนยันตัวตนของคุณผ่าน LINE เพื่อให้คุณดูประวัติและสถานะการจองของตนเองได้ และกรอกข้อมูลจากการจองครั้งก่อนให้อัตโนมัติ": [
"To verify your identity via LINE so you can view your own booking history and status, and to pre-fill details from your previous booking",
"通过 LINE 验证您的身份，以便您查看自己的预约记录和状态，并自动填写上次预约的信息"
],
"เราใช้ข้อมูลตามความยินยอมที่คุณให้ไว้ตอนจอง และตามความจำเป็นในการปฏิบัติตามสัญญาและกฎหมาย เราไม่ขายข้อมูลของคุณ และไม่ใช้เพื่อโฆษณาโดยไม่ได้รับความยินยอมเพิ่มเติม": [
"We use your data based on the consent you give when booking and as necessary to perform our contract and comply with the law. We do not sell your data or use it for advertising without your further consent.",
"我们依据您在预约时给予的同意，以及履行合同和遵守法律所需来使用数据。未经您另行同意，我们不会出售您的数据，也不会将其用于广告。"
],
"4. ผู้ที่เข้าถึงข้อมูล": [
"4. Who can access the data",
"4. 数据访问权限"
],
"ข้อมูลเข้าถึงได้เฉพาะเจ้าหน้าที่ของบริษัทฯ ที่เกี่ยวข้องกับการรับจองและจัดส่ง รวมถึงพนักงานขับรถที่ต้องทราบที่อยู่และเบอร์ติดต่อหน้างาน": [
"Only Company staff involved in taking bookings and deliveries can access the data, including drivers who need the site address and contact number.",
"只有负责接单和配送的本公司员工可访问数据，包括需要工地地址和联系电话的司机。"
],
"เราใช้บริการของผู้ให้บริการภายนอกในการเก็บและแสดงข้อมูล ได้แก่ LY Corporation ผู้ให้บริการ LINE (ยืนยันตัวตนเมื่อเข้าสู่ระบบ) Google (จัดเก็บรายการจองใน Google Sheets และส่งอีเมลแจ้งเตือน) Netlify (โฮสต์เว็บไซต์) และ OpenStreetMap (แสดงแผนที่และค้นหาสถานที่ เฉพาะเมื่อคุณใช้ปุ่มปักหมุดบนแผนที่) ซึ่งอาจเก็บข้อมูลบนเซิร์ฟเวอร์นอกประเทศไทย ผู้ให้บริการเหล่านี้มีมาตรการคุ้มครองข้อมูลตามมาตรฐานสากล": [
"We use third-party service providers to store and display data: LY Corporation, provider of LINE (identity verification at sign-in); Google (storing bookings in Google Sheets and sending email notifications); Netlify (website hosting); and OpenStreetMap (map display and place search, only when you use the pin-on-map button). These providers may store data on servers outside Thailand and apply data protection measures in line with international standards.",
"我们使用以下第三方服务商存储和显示数据：LINE 的提供方 LY Corporation（登录时验证身份）、Google（在 Google Sheets 中保存预约并发送邮件通知）、Netlify（网站托管）以及 OpenStreetMap（仅在您使用地图标记功能时显示地图和搜索地点）。这些服务商可能将数据存储在泰国境外的服务器上，并采取符合国际标准的数据保护措施。"
],
"5. การดูประวัติการจอง": [
"5. Viewing booking history",
"5. 查看预约记录"
],
"หากคุณเข้าสู่ระบบด้วย LINE จะเห็นรายละเอียดเต็มเฉพาะการจองของบัญชี LINE นั้น": [
"If you sign in with LINE, you see full details only of bookings made with that LINE account.",
"若您使用 LINE 登录，只能看到该 LINE 账户所做预约的完整信息。"
],
"สำหรับลูกค้าที่ไม่ใช้ LINE ระบบให้เช็กการจองด้วยเบอร์โทรได้ ผู้ที่ทราบเบอร์โทรจึงเห็นรายการจองของเบอร์นั้น เพื่อความเป็นส่วนตัว ระบบแสดงชื่อและที่อยู่เพียงบางส่วน และไม่แสดงเบอร์โทร หมายเหตุ หรือตำแหน่งบนแผนที่": [
"Customers who don't use LINE can check bookings by phone number, so anyone who knows the number can see its bookings. For privacy, names and addresses are partly hidden, and phone numbers, notes and map locations are not shown.",
"不使用 LINE 的客户可用电话号码查询预约，因此知道该号码的人也能看到相应预约。为保护隐私，姓名和地址仅部分显示，且不显示电话号码、备注和地图位置。"
],
"เมื่อรถออกไปส่งงานของคุณ ผู้ที่เข้าสู่ระบบด้วย LINE ของการจองนั้นจะเห็นตำแหน่งรถบนแผนที่ ส่วนการเช็กด้วยเบอร์โทรจะเห็นเพียงระยะห่างโดยประมาณ ระบบเก็บเฉพาะตำแหน่งล่าสุดของรถไว้ไม่เกิน 6 ชั่วโมง และบันทึกตำแหน่งเฉพาะช่วงที่พนักงานขับรถกำลังเดินทางไปส่งงาน": [
"When a truck is on its way to your job, people signed in with the LINE account of that booking can see the truck on a map; checking by phone number shows only the approximate distance. The system keeps only the truck's latest position, for no more than 6 hours, and records it only while the driver is travelling to deliver.",
"当车辆前往您的工地时，使用该预约的 LINE 账户登录者可在地图上看到车辆位置；用电话号码查询只显示大致距离。系统只保存车辆的最新位置，最长 6 小时，且仅在司机前往送货途中记录。"
],
"6. ระยะเวลาเก็บข้อมูล": [
"6. Retention period",
"6. 数据保存期限"
],
"เราเก็บข้อมูลการจองไว้ 2 ปีนับจากวันจองครั้งล่าสุดของคุณ เว้นแต่ข้อมูลที่เป็นส่วนหนึ่งของเอกสารบัญชีและภาษี ซึ่งต้องเก็บตามระยะเวลาที่กฎหมายกำหนด เมื่อพ้นระยะเวลาแล้ว เราจะลบหรือทำให้ข้อมูลไม่สามารถระบุตัวคุณได้": [
"We keep booking data for 2 years from your most recent booking, except data that forms part of accounting and tax records, which is kept for the period required by law. After that, we delete it or make it no longer able to identify you.",
"我们将预约数据保存至您最近一次预约后的 2 年，但属于会计和税务记录的数据按法律规定期限保存。期满后，我们将删除数据或使其无法识别您的身份。"
],
"7. สิทธิของคุณ": [
"7. Your rights",
"7. 您的权利"
],
"คุณมีสิทธิขอเข้าถึงและขอสำเนาข้อมูล ขอแก้ไขให้ถูกต้อง ขอให้ลบหรือระงับการใช้ข้อมูล คัดค้านการใช้ข้อมูล ขอรับหรือโอนย้ายข้อมูล และถอนความยินยอมได้ทุกเมื่อ การถอนความยินยอมไม่กระทบการใช้ข้อมูลที่เกิดขึ้นก่อนหน้า แต่อาจทำให้เราดำเนินการจองที่ยังค้างอยู่ต่อไม่ได้": [
"You have the right to access and obtain a copy of your data, have it corrected, request its deletion or restriction, object to its use, receive or transfer your data, and withdraw consent at any time. Withdrawing consent does not affect use made before, but we may then be unable to complete pending bookings.",
"您有权访问并获取数据副本、要求更正、要求删除或限制使用、反对使用、接收或转移数据，并可随时撤回同意。撤回同意不影响此前的使用，但可能导致我们无法继续处理尚未完成的预约。"
],
"แจ้งคำขอได้ทางโทรศัพท์หรืออีเมลในข้อ 1 โดยระบุเบอร์โทรที่ใช้จองหรือเลขที่จอง คุณสามารถยกเลิกการเชื่อมต่อเว็บไซต์นี้กับบัญชี LINE ได้ในแอป LINE ที่ การตั้งค่า › บัญชี › แอปที่ได้รับอนุญาต เราจะตอบกลับภายใน 30 วัน หากคุณเห็นว่าเราไม่ปฏิบัติตามกฎหมาย คุณมีสิทธิร้องเรียนต่อสำนักงานคณะกรรมการคุ้มครองข้อมูลส่วนบุคคล (สคส.)": [
"Send requests by phone or email as in section 1, quoting the phone number used to book or the booking number. You can disconnect this website from your LINE account in the LINE app under Settings › Account › Authorized apps. We will reply within 30 days. If you believe we have not complied with the law, you may complain to the Office of the Personal Data Protection Committee (PDPC).",
"请按第 1 条的电话或邮箱提出请求，并注明预约所用电话或预约编号。您可在 LINE 应用的“设置 › 账号 › 已授权的应用”中解除本网站与 LINE 账户的连接。我们将在 30 天内回复。若您认为我们未遵守法律，可向个人数据保护委员会办公室（PDPC）投诉。"
],
"8. การรักษาความปลอดภัย": [
"8. Security",
"8. 安全措施"
],
"เว็บไซต์รับส่งข้อมูลผ่านการเชื่อมต่อที่เข้ารหัส (HTTPS) รายการจองเข้าถึงได้เฉพาะบัญชีของบริษัทฯ และเจ้าหน้าที่ที่มีรหัสผ่าน รหัสการเข้าสู่ระบบของลูกค้าถูกเก็บในระบบแบบเข้ารหัสทางเดียว (hash)": [
"The website transmits data over an encrypted connection (HTTPS). Bookings are accessible only to the Company's account and staff with a password. Customer sign-in codes are stored using one-way encryption (hashing).",
"本网站通过加密连接（HTTPS）传输数据。预约信息仅限本公司账户和持有密码的员工访问。客户登录凭证以单向加密（哈希）方式存储。"
],
"9. การเปลี่ยนแปลงนโยบาย": [
"9. Changes to this policy",
"9. 政策变更"
],
"บริษัทฯ อาจปรับปรุงนโยบายนี้เป็นครั้งคราว โดยจะแสดงฉบับล่าสุดและวันที่มีผลไว้ที่หน้านี้": [
"The Company may update this policy from time to time and will show the latest version and its effective date on this page.",
"本公司可能不时更新本政策，并在本页显示最新版本及生效日期。"
],
"ไม่พบหน้านี้ | พันธุ์ทองรุ่งเรือง": [
"Page not found | Phanthong Rungruang",
"页面未找到 | Phanthong Rungruang"
],
"ไม่พบหน้าที่คุณกำลังหา": [
"We can't find the page you're looking for",
"找不到您要访问的页面"
],
"ลิงก์อาจพิมพ์ผิดหรือหน้านี้ถูกย้ายแล้ว ลองไปที่หน้าด้านล่าง หรือโทรหาเราได้เลย": [
"The link may be mistyped or the page has moved. Try one of the pages below, or give us a call.",
"链接可能有误，或页面已移动。请尝试下方页面，或直接致电我们。"
],
"กลับหน้าแรก": [
"Back to home",
"返回首页"
],
"เปิดทุกวัน 08:00–17:00 • โทร": [
"Open every day 08:00–17:00 • Tel.",
"每天营业 08:00–17:00 • 电话"
],
"ใส่ขนาดงานเพื่อดูผล": [
"Enter dimensions to see the result",
"输入尺寸查看结果"
],
"ถึงขั้นต่ำ 2 คิว เข้าเงื่อนไขจัดส่งฟรี (ตามเงื่อนไขบริษัท)": [
"Meets the 2 m³ minimum for free delivery (conditions apply)",
"已达 2 方，可享免运费（按公司条件）"
],
"ต่ำกว่า 2 คิว โทรสอบถามค่าจัดส่ง": [
"Under 2 m³ — call to ask about delivery charges",
"不足 2 方，请致电询问运费"
],
"ลูกค้าทดลอง": [
"Demo customer",
"演示客户"
],
"กรุณาเข้าสู่ระบบด้วย LINE อีกครั้ง": [
"Please sign in with LINE again",
"请重新使用 LINE 登录"
],
"ตัวอย่าง 70-1234": [
"Sample 70-1234",
"示例 70-1234"
],
"กำลังไป": [
"On the way",
"前往中"
],
"รอยืนยัน": [
"Pending",
"待确认"
],
"คำสั่งไม่ถูกต้อง": [
"Invalid request",
"请求无效"
],
"ลูกค้า": [
"Customer",
"客户"
],
"เข้าสู่ระบบไม่สำเร็จ": [
"Sign-in failed",
"登录失败"
],
"ระบบ LINE ยังโหลดไม่เสร็จ กรุณาลองใหม่อีกครั้ง": [
"LINE hasn't finished loading. Please try again.",
"LINE 尚未加载完成，请重试。"
],
"โหลดระบบ LINE ไม่สำเร็จ กรุณารีเฟรชหน้า หรือโทรสั่งโดยตรง": [
"Couldn't load LINE. Refresh the page or call to order.",
"无法加载 LINE，请刷新页面或致电订购。"
],
"เชื่อมต่อ LINE ไม่สำเร็จ กรุณาลองใหม่อีกครั้ง": [
"Couldn't connect to LINE. Please try again.",
"无法连接 LINE，请重试。"
],
"เลือกประเภทงาน": [
"Select a job type",
"请选择工程类型"
],
"ใส่จำนวนคิว 0.5–200 (ไม่รู้ กดลิงก์คำนวณด้านล่างช่อง)": [
"Enter a volume of 0.5–200 m³ (not sure? use the calculator link below the field)",
"请输入 0.5–200 方（不确定可点击下方计算链接）"
],
"เลือกวันที่ตั้งแต่วันนี้เป็นต้นไป": [
"Choose a date from today onwards",
"请选择今天或之后的日期"
],
"กรอกที่อยู่หน้างาน อย่างน้อยตำบลและอำเภอ": [
"Enter the site address, at least the subdistrict and district",
"请填写工地地址，至少包括乡和县"
],
"กรอกชื่อผู้จองหรือชื่อบริษัท": [
"Enter your name or company name",
"请填写姓名或公司名称"
],
"เบอร์โทร 9–10 หลัก ขึ้นต้นด้วย 0 เช่น 089-221-6221": [
"Phone number must be 9–10 digits starting with 0, e.g. 089-221-6221",
"电话号码须为 0 开头的 9–10 位数字，例如 089-221-6221"
],
"กรุณาติ๊กยินยอมให้เก็บข้อมูลก่อนส่ง": [
"Please tick the consent box before sending",
"提交前请勾选同意"
],
"กำลังส่ง...": [
"Sending…",
"提交中…"
],
"ส่งไม่สำเร็จ": [
"Couldn't send",
"提交失败"
],
"ยืนยันแล้ว": [
"Confirmed",
"已确认"
],
"จัดส่งแล้ว": [
"Delivered",
"已送达"
],
"อัปเดตเมื่อสักครู่": [
"Updated just now",
"刚刚更新"
],
"ถึงหน้างาน": [
"Arrived on site",
"已到达工地"
],
"📍 รถถึงหน้างานแล้ว": [
"📍 The truck has arrived on site",
"📍 车辆已到达工地"
],
"🚚 รถกำลังไปหน้างาน": [
"🚚 The truck is on its way",
"🚚 车辆正在前往工地"
],
"กำลังโหลดแผนที่...": [
"Loading map…",
"正在加载地图…"
],
"โหลดแผนที่ไม่สำเร็จ": [
"Couldn't load the map",
"地图加载失败"
],
"ยังไม่มีการจอง": [
"No bookings yet",
"暂无预约"
],
"ใส่เบอร์โทรที่ใช้จอง 9–10 หลัก": [
"Enter the 9–10 digit phone number used to book",
"请输入预约时使用的 9–10 位电话号码"
],
"กำลังค้นหา...": [
"Searching…",
"搜索中…"
],
"ค้นหาไม่สำเร็จ": [
"Search failed",
"查询失败"
],
"ไม่พบการจองของเบอร์นี้ ถ้าเพิ่งโทรจอง เจ้าหน้าที่อาจยังไม่ได้ลงระบบ": [
"No bookings found for this number. If you just booked by phone, our staff may not have entered it yet.",
"未找到该号码的预约。如果您刚通过电话预约，工作人员可能尚未录入系统。"
],
"กำลังโหลด...": [
"Loading…",
"加载中…"
],
"โหลดประวัติไม่สำเร็จ": [
"Couldn't load your bookings",
"预约记录加载失败"
],
"จองคิวหรือเช็กการจอง": [
"Book or check a booking",
"预约或查询"
],
"จองคิวด้วยเบอร์โทร แล้วเจ้าหน้าที่จะโทรยืนยันคิว ราคา และเวลาจัดส่ง": [
"Book with your phone number and our staff will call to confirm the booking, price and delivery time",
"用电话号码预约，工作人员会致电确认预约、价格和送货时间"
],
"เลือกสิ่งที่ต้องการ": [
"What would you like to do?",
"请选择操作"
],
"มีลิงก์ Google Maps แล้ว": [
"Google Maps link added",
"已添加 Google 地图链接"
],
"ลิงก์นี้ไม่ใช่ Google Maps กรุณาตรวจสอบ": [
"This isn't a Google Maps link — please check",
"这不是 Google 地图链接，请检查"
],
"อุปกรณ์นี้ไม่รองรับการระบุตำแหน่ง": [
"This device doesn't support location",
"此设备不支持定位"
],
"กำลังหาตำแหน่ง...": [
"Finding your location…",
"正在定位…"
],
"ใส่ตำแหน่งปัจจุบันแล้ว (ใช้ได้เมื่อคุณอยู่ที่หน้างาน)": [
"Current location added (only useful if you are at the site)",
"已填入当前位置（仅在您位于工地时适用）"
],
"หาตำแหน่งไม่ได้ กรุณาอนุญาตการเข้าถึงตำแหน่ง หรือปักหมุดบนแผนที่แทน": [
"Couldn't get your location. Please allow location access, or pin it on the map instead",
"无法获取位置。请允许定位权限，或改为在地图上标记"
],
"เลื่อนแผนที่ให้หมุดสีส้มอยู่ตรงหน้างาน แล้วกด “ใช้ตำแหน่งนี้”": [
"Move the map so the orange pin is on your site, then press “Use this location”",
"移动地图，使橙色标记位于工地，然后点击“使用此位置”"
],
"โหลดแผนที่ไม่สำเร็จ กรุณาตรวจอินเทอร์เน็ต หรือกด “ค้นใน Google Maps” แล้ววางลิงก์แทน": [
"Couldn't load the map. Check your internet, or press “Search in Google Maps” and paste the link instead",
"地图加载失败。请检查网络，或点击“在 Google 地图中搜索”后粘贴链接"
],
"กำลังหาตำแหน่งปัจจุบัน...": [
"Finding your current location…",
"正在获取当前位置…"
],
"ย้ายไปตำแหน่งปัจจุบันแล้ว ปรับหมุดให้ตรงหน้างานได้": [
"Moved to your current location. Adjust the pin to your site.",
"已移至当前位置，请将标记调整到工地。"
],
"หาตำแหน่งไม่ได้ กรุณาอนุญาตการเข้าถึงตำแหน่ง": [
"Couldn't get your location. Please allow location access",
"无法获取位置，请允许定位权限"
],
"ไม่พบสถานที่นี้ ลองพิมพ์ชื่อตำบล อำเภอ วัด หรือโรงเรียนใกล้หน้างาน": [
"Place not found. Try the name of a subdistrict, district, temple or school near your site",
"未找到该地点。请尝试输入工地附近的乡、县、寺庙或学校名称"
],
"ปรับหมุดให้ตรงหน้างานจริง แล้วกด “ใช้ตำแหน่งนี้”": [
"Adjust the pin to your exact site, then press “Use this location”",
"将标记调整到工地的准确位置，然后点击“使用此位置”"
],
"ค้นหาไม่สำเร็จ ลองใหม่อีกครั้ง หรือเลื่อนแผนที่เอง": [
"Search failed. Try again or move the map yourself",
"搜索失败，请重试或手动移动地图"
],
"ปักหมุดแล้ว คนขับจะเปิดตำแหน่งนี้ใน Google Maps ได้ทันที": [
"Pinned. The driver can open this location in Google Maps.",
"已标记，司机可在 Google 地图中直接打开此位置。"
],
"ปักหมุดแล้ว และใส่ที่อยู่โดยประมาณให้ กรุณาเติมบ้านเลขที่และจุดสังเกต": [
"Pinned, and an approximate address was added. Please add your house number and a landmark.",
"已标记并填入大致地址，请补充门牌号和地标。"
],
"กรุณากรอกชื่อผู้จอง": [
"Please enter the booking name",
"请填写预约人姓名"
],
"เบอร์โทรไม่ถูกต้อง": [
"Invalid phone number",
"电话号码无效"
],
"จำนวนคิวไม่ถูกต้อง": [
"Invalid volume",
"方量无效"
],
"วันที่ไม่ถูกต้อง": [
"Invalid date",
"日期无效"
],
"กรุณากรอกที่อยู่หน้างาน": [
"Please enter the site address",
"请填写工地地址"
],
"กรุณาติ๊กยินยอมให้เก็บข้อมูลเพื่อดำเนินการจอง": [
"Please tick the consent box to proceed with the booking",
"请勾选同意以继续预约"
],
"ระบบขัดข้อง กรุณาโทรสั่งโดยตรง": [
"System error — please call to order",
"系统出错，请直接致电订购"
],
"มีการใช้งานถี่เกินไป กรุณารอสักครู่ หรือโทรหาเจ้าหน้าที่": [
"Too many requests. Please wait a moment or call our staff",
"操作过于频繁，请稍候或致电工作人员"
],
"การเข้าสู่ระบบ LINE หมดอายุ กรุณากดเข้าสู่ระบบอีกครั้ง": [
"Your LINE sign-in has expired. Please sign in again",
"LINE 登录已过期，请重新登录"
],
"ไม่พบข้อมูลการเข้าสู่ระบบ LINE": [
"LINE sign-in information not found",
"未找到 LINE 登录信息"
],
"ยังไม่ได้ตั้งค่า LINE Channel ID ในโค้ด Apps Script": [
"LINE sign-in is not set up yet",
"LINE 登录尚未设置"
],
"ฉบับภาษาไทยเป็นฉบับที่มีผลบังคับ หน้านี้เป็นคำแปลเพื่อความสะดวก": [
"This is a translation provided for convenience. The Thai version is the legally binding version.",
"本页为方便阅读的译文，以泰文版本为准。"
],
"ภาษา": [
"Language",
"语言"
],
"แชตกับเรา": [
"Chat with us",
"在线咨询"
],
"ตอบทาง LINE 08:00–17:00 น.": [
"Replies on LINE, 8:00–17:00",
"LINE回复 08:00–17:00"
],
"แชตกับเจ้าหน้าที่ทาง LINE": [
"Chat with our staff on LINE",
"通过LINE与客服聊天"
],
"แอดไลน์": [
"Add LINE",
"加LINE好友"
],
"เพิ่มเพื่อน LINE Official Account ของบริษัท": [
"Add our LINE Official Account",
"添加我们的LINE官方账号"
],
"รอสัญญาณตำแหน่ง": [
"Waiting for GPS signal",
"等待定位信号"
],
"ลองใหม่อีกครั้ง หรือโทรสั่งโดยตรง": [
"please try again or call to order",
"请重试或直接致电订购"
],
"ลองใหม่อีกครั้ง": [
"please try again",
"请重试"
],
"กดรีเฟรชเพื่อลองใหม่": [
"press Refresh to try again",
"请点击刷新重试"
],
"ดูตำแหน่งรถบนแผนที่": [
"See the truck on the map",
"在地图上查看车辆"
],
"แผนที่": [
"Map",
"地图"
]
};
  var STATUS = {"รอยืนยัน": ["Pending", "待确认"], "ยืนยันแล้ว": ["Confirmed", "已确认"], "จัดส่งแล้ว": ["Delivered", "已送达"], "ยกเลิก": ["Cancelled", "已取消"]};
  var LANGS = ['th','en','zh'];
  var MON_TH = ['ม.ค.','ก.พ.','มี.ค.','เม.ย.','พ.ค.','มิ.ย.','ก.ค.','ส.ค.','ก.ย.','ต.ค.','พ.ย.','ธ.ค.'];
  var MON_EN = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  var TH = /[฀-๿]/;
  var ATTRS = ['placeholder','aria-label','alt','title'];
  var lang = 'th';

  function pick(entry){ return entry ? entry[lang==='en'?0:1] : null; }
  function norm(s){ return s.replace(/\s+/g,' ').trim(); }
  function esc(s){ return s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'); }
  var DATE_RE = new RegExp('^(\\d{1,2}) ('+MON_TH.map(esc).join('|')+') (\\d{4})(?: (.+))?$');

  var PATTERNS = [
    [/^ยังส่งไม่ได้ มี (\d+) ข้อที่ต้องแก้ไข \(ดูข้อความสีแดงใต้แต่ละช่อง\)$/, ['Not sent yet: $1 item(s) need fixing (see the red messages under each field)','尚未提交：有 $1 项需要修改（请查看各栏下方的红色提示）']],
    [/^([\d.,]+) คิว$/, ['$1 m³','$1 立方米']],
    [/^อัปเดต (\d+) นาทีที่แล้ว$/, ['Updated $1 min ago','$1 分钟前更新']],
    [/^ห่างประมาณ ([\d.,]+) กม\.$/, ['About $1 km away','距离约 $1 公里']],
    [/^วันที่เท (.+)$/, ['Pour date: $1','浇筑日期：$1']],
    [/^จองเมื่อ (.+)$/, ['Booked: $1','预约时间：$1']],
    [/^รถที่จัดส่ง: (.+)$/, ['Delivery truck: $1','送货车辆：$1']],
    [/^หมายเหตุ: ([\s\S]+)$/, ['Notes: $1','备注：$1'], true],
    [/^รถ (.+?) ห่างหน้างานประมาณ ([\d.,]+) กม\. \(เส้นตรง\)$/, ['Truck $1 is about $2 km from the site (straight line)','车辆 $1 距工地约 $2 公里（直线距离）'], true],
    [/^ปักหมุดแล้ว (-?[\d.]+, -?[\d.]+)$/, ['Pinned $1','已标记 $1'], true]
  ];

  function tr(s){
    if(lang==='th' || !s || !TH.test(s)) return null;
    var core = norm(s);
    var hit = pick(DICT[core]);
    if(hit != null) return hit;
    for(var i=0;i<PATTERNS.length;i++){
      var p=PATTERNS[i], m=core.match(p[0]);
      if(!m) continue;
      var out = p[1][lang==='en'?0:1];
      return out.replace(/\$(\d)/g,function(_,n){ var g=m[+n]||''; return p[2]?g:(tr(g)||g); });
    }
    var seps=[' • ',' — '];
    for(var j=0;j<seps.length;j++){
      if(core.indexOf(seps[j])>0){
        var changed=false, parts=core.split(seps[j]).map(function(x){ var t=tr(x); if(t!=null){changed=true; return t.replace(/^\u0008/,'');} return x; });
        if(changed) return parts.join(seps[j]);
      }
    }
    var d = core.match(DATE_RE);
    if(d){
      var mi = MON_TH.indexOf(d[2]), y=(+d[3])-543;
      var ds = lang==='en' ? (+d[1])+' '+MON_EN[mi]+' '+y : y+'年'+(mi+1)+'月'+(+d[1])+'日';
      return ds + (d[4] ? ' '+(tr(d[4])||d[4]) : '');
    }
    if(/\(คนขับ [^)]*\)/.test(core)){
      return core.replace(/\(คนขับ ([^)]*)\)/g, lang==='en'?'(driver $1)':'（司机 $1）');
    }
    return null;
  }

  /* ---------- DOM ---------- */
  var textRec = new WeakMap();   // text node -> {orig, shown}
  var attrRec = new WeakMap();   // element -> {attr: {orig, shown}}

  function skip(el, attrsOnly){
    for(var e=el; e && e.nodeType===1; e=e.parentNode){
      if(e.hasAttribute('data-noi18n')) return true;
      var t=e.tagName;
      if(t==='SCRIPT'||t==='STYLE'||t==='NOSCRIPT') return true;
      if(t==='TEXTAREA' && !(attrsOnly && e===el)) return true;
    }
    return false;
  }
  function applyText(node){
    var p=node.parentNode; if(!p || p.nodeType!==1 || skip(p)) return;
    var rec=textRec.get(node);
    if(!rec || node.data!==rec.shown){
      if(!TH.test(node.data)){ if(rec) textRec.delete(node); return; }
      rec={orig:node.data,shown:null}; textRec.set(node,rec);
    }
    var o=rec.orig, out=o;
    if(lang!=='th'){
      var st = p.classList && p.classList.contains('bk-badge') ? pick(STATUS[norm(o)]) : null;
      var t = st!=null ? st : tr(o);
      if(t!=null){
        var lead=o.match(/^\s*/)[0], trail=o.match(/\s*$/)[0];
        if(t.charAt(0)==='\u0008'){ lead=''; t=t.slice(1); }
        out = lead+t+trail;
      }
    }
    rec.shown=out;
    if(node.data!==out) node.data=out;
  }
  function applyAttrs(el){
    if(skip(el,true)) return;
    var recs=attrRec.get(el);
    for(var i=0;i<ATTRS.length;i++){
      var a=ATTRS[i]; if(!el.hasAttribute(a)) continue;
      var v=el.getAttribute(a), r=recs&&recs[a];
      if(!r || v!==r.shown){ if(!TH.test(v)) continue; r={orig:v,shown:null}; recs=recs||{}; recs[a]=r; attrRec.set(el,recs); }
      var t = lang==='th' ? null : tr(r.orig);
      var out = t!=null ? t.replace(/^\u0008/,'') : r.orig;
      r.shown=out; if(v!==out) el.setAttribute(a,out);
    }
  }
  function walk(root){
    if(root.nodeType===3){ applyText(root); return; }
    if(root.nodeType!==1) return;
    if(root.tagName==='OPTION' && !root.hasAttribute('value')) root.setAttribute('value', root.textContent);
    applyAttrs(root);
    if(skip(root)) return;
    var tw=document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT, null), n;
    while((n=tw.nextNode())){
      if(n.nodeType===3) applyText(n);
      else { if(n.tagName==='OPTION' && !n.hasAttribute('value')) n.setAttribute('value', n.textContent); applyAttrs(n); }
    }
  }

  var busy=false;
  var mo = new MutationObserver(function(list){
    if(busy) return;
    busy=true;
    try{
      list.forEach(function(m){
        if(m.type==='childList') m.addedNodes.forEach(walk);
        else if(m.type==='characterData') applyText(m.target);
        else if(m.type==='attributes') applyAttrs(m.target);
      });
    } finally { busy=false; }
  });

  function setLang(l, save){
    if(LANGS.indexOf(l)<0) l='th';
    lang=l;
    document.documentElement.lang = l==='zh' ? 'zh-Hans' : l;
    if(save){ try{ localStorage.setItem('ptr_lang',l); }catch(e){} }
    busy=true; try{ walk(document.documentElement); } finally { busy=false; }
    var sel=document.getElementById('lang-sel'); if(sel) sel.value=l;
    document.documentElement.classList.remove('i18n-wait');
  }
  window.ptrSetLang = function(l){ setLang(l,true); };
  window.ptrLang = function(){ return lang; };

  var start='th';
  try{
    var q=new URLSearchParams(location.search).get('lang');
    if(q && LANGS.indexOf(q)>=0){ start=q; localStorage.setItem('ptr_lang',q); }
    else start=localStorage.getItem('ptr_lang')||'th';
  }catch(e){}
  setLang(start,false);
  mo.observe(document.documentElement,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:ATTRS});
  var sel=document.getElementById('lang-sel');
  if(sel) sel.addEventListener('change',function(){ setLang(sel.value,true); });
})();
