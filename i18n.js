// EN / VI language switch.
// English is written in index.html (default, and what search engines read).
// Vietnamese is below, one entry per data-i18n key in index.html.
// A link can switch target with data-href-vi (the PDF button does).
// Choice is remembered in the browser; a link with ?lang=vi opens in Vietnamese.

const VI = {
  "role": "Kỹ sư hệ thống nhúng <span class=\"nowrap\">full-stack</span>",
  "foot": "TP. Hồ Chí Minh, Việt Nam. Nhận làm việc từ xa.",
  "act.pdf": "Tải CV (PDF)",
  "act.email": "Email",
  "kpi1.t": "Kinh nghiệm",
  "kpi1": "Hơn 6 năm làm nhúng",
  "kpi2.t": "Lĩnh vực",
  "kpi2": "ADAS ô tô, ISO 26262",
  "kpi3.t": "Đã làm cho",
  "kpi3": "3 công ty ở Mỹ và Việt Nam",
  "kpi4.t": "Phạm vi",
  "kpi4": "Phần cứng, firmware MCU, Linux nhúng, ứng dụng máy tính và điện thoại",

  "lede": "Tôi thiết kế và phát triển hệ thống nhúng hoàn chỉnh: kiến trúc hệ thống, firmware thời gian thực trên MCU, Linux nhúng và QNX, xử lý camera và thị giác máy, cùng các ứng dụng máy tính, điện thoại và web đi kèm. Hơn 6 năm kinh nghiệm trong ADAS ô tô (ISO 26262), IoT và điều khiển chuyển động.",
  "ov1": "Tại Ban Vien, tôi phát triển phần mềm camera ISP/IMP và ADAS cho nền tảng Renesas R-Car. Các dự án freelance gồm firmware IoT cho pin xe điện và pin mặt trời tại WE'EV, firmware điều khiển chuyển động và phần mềm máy tính cho đầu quay điều khiển từ xa của KFX Technology.",
  "ov2": "Tôi tập trung vào toàn hệ thống: phân chia công việc giữa vi điều khiển và vi xử lý, cách chúng giao tiếp (CAN, CANopen, UART, MQTT), và cách sản phẩm đáp ứng thời gian thực, xử lý lỗi và cập nhật ngoài hiện trường. Tôi bàn giao script build, test và tài liệu cùng với mã nguồn.",

  "h.experience": "Kinh nghiệm",
  "bv.when": "11/2021 – nay",
  "bv.where": "toàn thời gian, TP. Hồ Chí Minh",
  "bv.hook": "Phần mềm camera và ADAS cho nền tảng ô tô Renesas R-Car, theo ISO 26262.",
  "bv.1": "Phát triển phần mềm cho các module ảnh của R-Car, ISP (bộ xử lý tín hiệu ảnh) và IMP (bộ tăng tốc xử lý ảnh): từ dữ liệu RAW của cảm biến CMOS đến khung hình đã xử lý, độ trễ thấp.",
  "bv.2": "Làm trên nền tảng đa hệ điều hành, QNX và Linux nhúng chạy song song, gồm driver kernel và image Yocto riêng.",
  "bv.3": "Tham gia phát triển ADAS theo ISO 26262; tích hợp các module an toàn đến mức ASIL D.",
  "bv.4": "Làm theo đầy đủ quy trình ô tô: yêu cầu, thiết kế, lập trình, kiểm thử đơn vị và kiểm thử tích hợp.",
  "bv.m1": "mức an toàn ô tô cao nhất đã tích hợp",
  "bv.m2": "nhiều hệ điều hành trên một SoC",

  "we.when": "10/2024 – 11/2025",
  "we.where": "freelance, từ xa",
  "we.hook": "Firmware kết nối biến pin xe điện và pin mặt trời thành dữ liệu theo dõi và phân tích trực tiếp, cho một công ty năng lượng tái tạo ở Singapore và Việt Nam.",
  "we.1": "Thiết kế firmware IoT phân tích pin: thu thập dữ liệu, phát hiện bất thường ngay trên thiết bị và gửi dữ liệu lên cloud.",
  "we.2": "Tích hợp GPS, LTE, CAN, cảm biến và Modbus RTU trên cùng một thiết bị.",
  "we.3": "Xây dựng cập nhật firmware từ xa (OTA) để sửa thiết bị ngoài hiện trường mà không phải đến tận nơi.",
  "we.title": "Gateway IoT phân tích pin",

  "kfx.when": "03/2020 – 03/2021",
  "kfx.where": "freelance, làm từ xa cho Brooklyn, New York, Mỹ",
  "kfx.hook": "Đầu quay điều khiển từ xa KFX Aurora cho phim, truyền hình và sự kiện trực tiếp: chuyển động máy quay ổn định, lặp lại chính xác.",
  "kfx.1": "<b>Firmware bù backpan</b> (Backpan Compensation) trên NXP Kinetis KV5x với FreeRTOS: đọc cảm biến IMU Xsens MTi và triệt chuyển động của cần cẩu trên trục pan; node CANopen có bootloader để cập nhật tại hiện trường.",
  "kfx.2": "<b>Firmware hộp điều khiển</b> (bàn điều khiển của người quay) trên STM32L4: màn hình LCD, núm xoay chỉnh timecode và tốc độ khung hình, USB, lưu thẻ SD, CANopen.",
  "kfx.3": "<b>Ứng dụng Aurora trên máy tính</b> (C++, Qt/QML): ghi và phát lại chuyển động, keyframe, hiệu chỉnh trục, bám mặt trời/mặt trăng, nâng cấp firmware, bộ cài cho macOS, Windows và Linux.",
  "kfx.4": "Tối ưu hiệu năng thời gian thực, giảm độ trễ điều khiển và tăng độ ổn định tín hiệu; phụ trách bring-up và debug thiết bị.",
  "kfx.title": "Đầu quay điều khiển từ xa KFX Aurora",
  "kfx.m1": "bo mạch và ứng dụng PC trên một mạng CANopen",
  "kfx.m2": "bộ cài cho macOS, Windows và Linux",
  "kfx.m3": "phiên bản ứng dụng máy tính",

  "h.projects": "Dự án",
  "pr.intro": "Dự án cho khách hàng và dự án trong lab riêng của tôi. Bấm vào từng dòng để xem câu chuyện, số liệu và sơ đồ khối.",
  "nav.contact": "Liên hệ",
  "h.featured": "Dự án nổi bật",
  "h.about": "Về tôi",
  "ft.rcar": "mức an toàn",
  "ft.pi": "test tự động",
  "ft.kfx": "ứng dụng máy tính",
  "st.sensor": "Cảm biến",
  "st.app": "Ứng dụng",
  "ch.sensor": "Camera và xử lý ảnh",
  "ch.mcu": "Firmware thời gian thực",
  "ch.os": "Driver, BSP, ISO 26262",
  "ch.app": "Máy tính, điện thoại, web",
  "kind.own": "Dự án cá nhân",
  "kind.side": "Dự án phụ",

  "pi.title": "Xe điều khiển từ xa có thị giác máy",
  "pi.hook": "Trọn bộ sản phẩm, từ bo mạch tự thiết kế đến app điện thoại, làm theo cách một đội phát triển sản phẩm sẽ làm.",
  "pi.1": "<b>Linux Yocto 6.0 tự build</b> với layer riêng; bo mạch boot qua mạng (TFTP + NFS), nên bản build mới chạy trên phần cứng trong vài phút, không phải nạp thẻ SD.",
  "pi.2": "<b>Hai camera CSI</b> (OV5647, IMX219) qua libcamera; app Rust để xem trực tiếp, nhận diện người/xe bằng YOLOX, cảnh báo va chạm phía trước và giữ làn.",
  "pi.6": "<b>Bo carrier vẽ bằng KiCad</b>, ba phiên bản: nối Pi 5, XIAO RP2040, cảm biến ToF, cảm biến Hall, ESC, servo và nút dừng khẩn, có cổng phần cứng chặn tín hiệu ga.",
  "pi.4": "<b>Vi điều khiển an toàn</b>: firmware RP2040 viết bằng Rust (no_std) giữ watchdog, chế độ an toàn và xung PWM motor, nên Linux có treo thì motor cũng không chạy tiếp. App Flutter trên điện thoại lái xe qua Wi-Fi của Pi.",
  "pi.7": "<b>Hồ sơ an toàn</b> viết theo hướng ISO 26262 / ISO 21448: định nghĩa hạng mục, HARA, mục tiêu an toàn, điều kiện kích hoạt SOTIF, truy vết tới yêu cầu và test.",
  "pi.5": "<b>Phát triển cùng AI</b>: tôi thiết kế toàn bộ hệ thống (kiến trúc, phần cứng, phân chia phần an toàn, đặc tả và kiểm thử) và chỉ đạo các AI coding agent (Claude, Codex) viết code, duyệt từng thay đổi theo đặc tả và bộ test.",
  "pi.m1": "test tự động trên máy host, kèm kiểm thử đột biến",
  "pi.m2": "từ khung hình camera tới lệnh, thường gặp, đo trên Pi 5",
  "pi.m3": "camera thật, dùng 4,6% một nhân CPU",
  "pi.result": "Giữ làn và cảnh báo va chạm đã chạy đúng trên giả lập; motor chưa chạy thật lần nào. Nền tảng R&amp;D, không phải sản phẩm an toàn đã chứng nhận.",
  "fig.pi5": "Sơ đồ khối hệ thống",

  "rc.title": "Camera ISP và ADAS ô tô trên Renesas R-Car",
  "fig.rcar": "Đường đi của ảnh trên SoC (giản lược)",

  "anc.title": "Chống ồn chủ động trên một vi điều khiển",
  "anc.hook": "Xử lý âm thanh thích nghi thời gian thực trên Cortex-M33, không cần chip DSP riêng.",
  "anc.1": "Bộ lọc thích nghi FXLMS (128 tap) có ước lượng đường thứ cấp, trên NXP MCX N947 chạy 150 MHz.",
  "anc.2": "Phép tính FIR chuyển sang bộ tăng tốc PowerQuad; âm thanh vào ra qua SAI + EDMA, CPU không phải chép dữ liệu.",
  "anc.3": "Thiết kế task FreeRTOS, build CMake trên MCUXpresso SDK, unit test cho thuật toán.",
  "anc.m1": "tap của bộ lọc thích nghi",
  "anc.m2": "một nhân Cortex-M33, không cần chip DSP",
  "fig.anc": "Đường đi âm thanh qua MCU",
  "fig.kfx": "Hai bo mạch trên CANopen và ứng dụng máy tính",
  "fig.weev": "Từ pin lên cloud, cập nhật firmware từ xa",
  "fig.tel": "Từ thiết bị tới trình duyệt",

  "tel.title": "Telematics xe với video trực tiếp trên trình duyệt",
  "tel.hook": "GPS, dữ liệu xe và video camera từ Raspberry Pi 4, xem được từ bất cứ đâu.",
  "tel.1": "App C++ trên thiết bị, cross-compile bằng Yocto SDK: GPS và dữ liệu xe, quản lý nguồn theo mức pin, gửi dữ liệu qua HTTP.",
  "tel.2": "Backend: REST API Flask và cổng WebRTC Janus sau Nginx có TLS, tất cả chạy trong Docker.",
  "tel.3": "Giao diện web với video độ trễ thấp và dữ liệu trực tiếp; cả hệ thống deploy bằng một script.",

  "hub.title": "Quy trình nhiều AI cùng làm việc trong lab",
  "hub.1": "MCP server nhỏ cho Claude và Codex trên PC và máy lab dùng chung một bảng tin và lịch sử chat, tự che mật khẩu và token. Việc được chia theo luật: thiết kế cho Claude, viết code cho Codex, review cho ChatGPT, tìm kiếm cho Gemini.",
  "bot.title": "Bot tín hiệu thị trường",
  "bot.1": "Dịch vụ Python chấm điểm thị trường crypto futures trên tám khung thời gian và gửi tín hiệu giao dịch có xếp hạng qua Telegram. Có backtest, công cụ hiệu chỉnh, bộ test pytest, triển khai bằng Docker. Chỉ báo tín hiệu, không tự đặt lệnh.",

  "h.specs": "Kỹ năng",
  "sk.os": "Hệ điều hành và kernel",
  "sk.os.v": "driver kernel, BSP và bring-up bo mạch",
  "sk.os.at": "Đã dùng ở Ban Vien, KFX, xe thị giác máy",
  "sk.auto": "Ô tô và an toàn",
  "sk.auto.v": "ISO 26262 đến ASIL D, tích hợp ADAS, HARA và mục tiêu an toàn, SOTIF (ISO 21448)",
  "sk.auto.at": "Đã dùng ở Ban Vien, xe thị giác máy",
  "sk.vis": "Thị giác máy và truyền video",
  "sk.vis.v": "hiệu chỉnh camera bằng OpenCV",
  "sk.vis.at": "Đã dùng ở Ban Vien, xe thị giác máy, RPi 4",
  "sk.mcu": "MCU và giao thức",
  "sk.mcu.at": "Đã dùng ở WE'EV, KFX, ANC, xe thị giác máy",
  "sk.lang": "Ngôn ngữ lập trình",
  "sk.lang.v": "kể cả firmware no_std",
  "sk.tools": "Phần cứng và công cụ",
  "sk.tools.v": "AI coding agent",

  "h.work": "Cách tôi làm việc",
  "w.1": "<b>Thống nhất thế nào là \"xong\".</b> Một bản đặc tả ngắn và tiêu chí nghiệm thu trước khi viết code.",
  "w.2": "<b>Cho phần cứng chạy sớm.</b> Boot đầu tiên, khung CAN đầu tiên, khung hình camera đầu tiên ngay trong những ngày đầu, để phát hiện vấn đề sớm.",
  "w.3": "<b>Làm sao để lặp lại được.</b> Build và deploy bằng một lệnh, test tự động, phát hành có đánh số phiên bản.",
  "w.4": "<b>Bàn giao gọn gàng.</b> Sổ tay, ghi chú kiến trúc và lý do của từng quyết định, nằm ngay trong repository.",

  "h.contact": "Làm việc với tôi",
  "ct.1": "Bạn có bo mạch cần firmware, image Linux, pipeline camera hay ứng dụng điều khiển? Gửi email hoặc nhắn tin cho tôi qua LinkedIn.",
  "ct.mail": "Gửi email cho tôi",
  "ct.li": "Nhắn tin qua LinkedIn",
  "zoom.close": "Đóng"
};

const META = {
  en: { title: document.title },
  vi: { title: "Mao Huynh — Kỹ sư phần mềm nhúng" }
};

const i18nNodes = document.querySelectorAll("[data-i18n]");
const i18nEN = new Map();
i18nNodes.forEach(n => i18nEN.set(n, n.innerHTML));
const hrefNodes = document.querySelectorAll("[data-href-vi]");
hrefNodes.forEach(n => { n.dataset.hrefEn = n.getAttribute("href"); });

function setLang(lang) {
  if (lang !== "vi") lang = "en";
  i18nNodes.forEach(n => {
    const vi = VI[n.dataset.i18n];
    n.innerHTML = (lang === "vi" && vi) ? vi : i18nEN.get(n);
  });
  hrefNodes.forEach(n => n.setAttribute("href", lang === "vi" ? n.dataset.hrefVi : n.dataset.hrefEn));
  document.documentElement.lang = lang;
  document.title = META[lang].title;
  document.querySelectorAll("[data-set-lang]").forEach(b =>
    b.setAttribute("aria-pressed", String(b.dataset.setLang === lang)));
  try { localStorage.setItem("lang", lang); } catch (e) {}
}

document.querySelectorAll("[data-set-lang]").forEach(b =>
  b.addEventListener("click", () => setLang(b.dataset.setLang)));

{
  const fromUrl = new URLSearchParams(location.search).get("lang");
  let saved = null;
  try { saved = localStorage.getItem("lang"); } catch (e) {}
  setLang(fromUrl || saved || "en");
}
