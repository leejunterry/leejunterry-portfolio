const root = document.documentElement;
const themeToggle = document.getElementById('theme-toggle');
const menuToggle = document.getElementById('menu-toggle');
const mobileNav = document.getElementById('mobile-nav');
let menuCloseTimer;

function updateThemeControl() {
  const isLight = root.dataset.theme === 'light';
  themeToggle.setAttribute('aria-pressed', String(isLight));
  themeToggle.setAttribute('aria-label', isLight ? 'Switch to dark theme' : 'Switch to light theme');
}

function setTheme(theme) {
  root.dataset.theme = theme;
  updateThemeControl();
  try {
    localStorage.setItem('journey-theme', theme);
  } catch (error) {
    // Theme changes still work when browser storage is unavailable.
  }
}

themeToggle.addEventListener('click', () => {
  setTheme(root.dataset.theme === 'light' ? 'dark' : 'light');
});
updateThemeControl();

function closeMobileNav(restoreFocus) {
  if (mobileNav.hidden) return;
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open navigation');
  mobileNav.setAttribute('aria-hidden', 'true');
  mobileNav.inert = true;
  mobileNav.classList.remove('open');
  window.clearTimeout(menuCloseTimer);
  menuCloseTimer = window.setTimeout(() => {
    mobileNav.hidden = true;
  }, 220);
  if (restoreFocus) menuToggle.focus();
}

menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  if (isOpen) {
    closeMobileNav(true);
    return;
  }
  window.clearTimeout(menuCloseTimer);
  mobileNav.hidden = false;
  mobileNav.inert = false;
  mobileNav.setAttribute('aria-hidden', 'false');
  window.requestAnimationFrame(() => mobileNav.classList.add('open'));
  menuToggle.setAttribute('aria-expanded', 'true');
  menuToggle.setAttribute('aria-label', 'Close navigation');
  mobileNav.querySelector('a').focus();
});

mobileNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    const href = link.getAttribute('href');
    const target = href.startsWith('#') ? document.querySelector(href) : null;
    closeMobileNav(false);
    if (target) {
      window.setTimeout(() => target.focus({ preventScroll: true }), 0);
    }
  });
});

document.addEventListener('pointerdown', event => {
  if (menuToggle.getAttribute('aria-expanded') !== 'true') return;
  if (mobileNav.contains(event.target) || menuToggle.contains(event.target)) return;
  closeMobileNav(false);
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
    closeMobileNav(true);
  }
});

window.addEventListener('resize', () => {
  if (window.innerWidth <= 1120 || menuToggle.getAttribute('aria-expanded') !== 'true') return;
  closeMobileNav(false);
  document.querySelector('.desktop-nav a').focus();
});

const taiwanSystemsData = [
  {
    id: 'taipei',
    name: 'Taipei Metro',
    nameZh: '臺北捷運',
    en: 'https://en.wikipedia.org/wiki/Taipei_Metro',
    zh: 'https://zh.wikipedia.org/wiki/%E8%87%BA%E5%8C%97%E6%8D%B7%E9%81%8B',
    lines: [
      { code: 'BR', name: 'Wenhu Line', zh: '文湖線', termini: 'Taipei Zoo — Nangang Exhibition Center', terminiZh: '動物園 — 南港展覽館', color: '#9b7a4d', summary: 'Driverless, rubber-tyred medium-capacity metro.', summaryZh: '無人駕駛膠輪中運量捷運。' },
      { code: 'R', name: 'Tamsui–Xinyi Line', zh: '淡水信義線', termini: 'Tamsui — Xiangshan', terminiZh: '淡水 — 象山', color: '#e53935', summary: 'North–south heavy-capacity line through central Taipei.', summaryZh: '貫穿臺北市中心的南北向高運量路線。' },
      { code: 'G', name: 'Songshan–Xindian Line', zh: '松山新店線', termini: 'Songshan — Xindian', terminiZh: '松山 — 新店', color: '#008b72', summary: 'East–west urban line linking Songshan with Xindian.', summaryZh: '連結松山與新店的東西向市區路線。' },
      { code: 'O', name: 'Zhonghe–Xinlu Line', zh: '中和新蘆線', termini: 'Luzhou / Huilong — Nanshijiao', terminiZh: '蘆洲／迴龍 — 南勢角', color: '#f39b22', summary: 'Branching line serving Sanchong, Luzhou, Xinzhuang and Zhonghe.', summaryZh: '分支路線，服務三重、蘆洲、新莊與中和。' },
      { code: 'BL', name: 'Bannan Line', zh: '板南線', termini: 'Dingpu — Nangang Exhibition Center', terminiZh: '頂埔 — 南港展覽館', color: '#0877bd', summary: 'High-demand west–east corridor across the metropolitan area.', summaryZh: '橫跨都會區、運量高的東西向走廊。' },
      { code: 'Y', name: 'Circular Line', zh: '環狀線', termini: 'New Taipei Industrial Park — Dapinglin', terminiZh: '新北產業園區 — 大坪林', color: '#e6c528', summary: 'Automated cross-town line connecting several metro corridors.', summaryZh: '無人駕駛橫向路線，串聯多條捷運走廊。' }
    ],
    stock: [
      { id: 'tp-c301', name: 'C301', zh: '臺北捷運301型電聯車', article: 'Taipei_Metro_C301', manufacturer: 'Union Carriage & Wagon / Siemens', year: '1997', maxSpeed: '80 km/h', lines: ['R', 'G'], cars: 6, consist: ['DM', 'T', 'M', '+', 'M', 'T', 'DM'], formation: '6 cars: DM–T–M + M–T–DM (two coupled 3-car EMU units).', specs: '750 V DC third rail; steel-wheel, high-capacity EMU.', photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/40/%E5%8F%B0%E5%8C%97%E6%8D%B7%E9%81%8B%E6%B7%A1%E6%B0%B4%E4%BF%A1%E7%BE%A9%E7%B7%9A_C301%2C_%E5%8C%97%E6%8A%95%E7%AB%99_%2820240901%29.jpg/960px-%E5%8F%B0%E5%8C%97%E6%8D%B7%E9%81%8B%E6%B7%A1%E6%B0%B4%E4%BF%A1%E7%BE%A9%E7%B7%9A_C301%2C_%E5%8C%97%E6%8A%95%E7%AB%99_%2820240901%29.jpg', file: '臺北捷運淡水信義線 C301, 北投站 (20240901).jpg' },
      { id: 'tp-c321', name: 'C321', zh: '臺北捷運321型電聯車', article: 'Taipei_Metro_C321', manufacturer: 'Siemens / Union Carriage & Wagon', year: '2000', maxSpeed: '80 km/h', lines: ['BL'], cars: 6, consist: ['DM', 'T', 'M', '+', 'M', 'T', 'DM'], formation: '6 cars: DM–T–M + M–T–DM.', specs: '750 V DC third rail; open-gangway high-capacity EMU.', photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/C321_modern_version_at_Ximen_Station_20250718_T1445.jpg/960px-C321_modern_version_at_Ximen_Station_20250718_T1445.jpg', file: 'C321 modern version at Ximen Station 20250718 T1445.jpg' },
      { id: 'tp-c341', name: 'C341', zh: '臺北捷運341型電聯車', article: 'Taipei_Metro_C341', manufacturer: 'Siemens / Union Carriage & Wagon', year: '2003', maxSpeed: '80 km/h', lines: ['R', 'G', 'O'], cars: 6, consist: ['DM', 'T', 'M', '+', 'M', 'T', 'DM'], formation: '6 cars: DM–T–M + M–T–DM.', specs: '750 V DC third rail; high-capacity EMU.', photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/C341_1201_at_Ximen_Station_20060531.jpg/960px-C341_1201_at_Ximen_Station_20060531.jpg', file: 'C341 1201 at Ximen Station 20060531.jpg' },
      { id: 'tp-c371', name: 'C371', zh: '臺北捷運371型電聯車', article: 'Taipei_Metro_C371', manufacturer: 'Kawasaki Heavy Industries / Siemens', year: '2006', maxSpeed: '80 km/h', lines: ['R', 'G', 'O', 'BL'], cars: 6, consist: ['DM', 'T', 'M', '+', 'M', 'T', 'DM'], formation: '6 cars: DM–T–M + M–T–DM; some branch-line sets operate as a single 3-car unit.', specs: '750 V DC third rail; high-capacity EMU.', photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/49/C371_on_Tamsui_Line_20090221.jpg/960px-C371_on_Tamsui_Line_20090221.jpg', file: 'C371 on Tamsui Line 20090221.jpg' },
      { id: 'tp-c381', name: 'C381', zh: '臺北捷運381型電聯車', article: 'Taipei_Metro_C381', manufacturer: 'Kawasaki Heavy Industries / Taiwan Rolling Stock Company', year: '2012', maxSpeed: '80 km/h', lines: ['R', 'G', 'O', 'BL'], cars: 6, consist: ['DM', 'T', 'M', '+', 'M', 'T', 'DM'], formation: '6 cars: DM–T–M + M–T–DM.', specs: '750 V DC third rail; train supervision information system.', photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/25/Taipei_Metro_train_for_Xiangshan_approaching_Guandu_20250814.jpg/960px-Taipei_Metro_train_for_Xiangshan_approaching_Guandu_20250814.jpg', file: 'Taipei Metro train for Xiangshan approaching Guandu 20250814.jpg' },
      { id: 'tp-val256', name: 'VAL 256', zh: 'VAL 256型電聯車', article: 'Taipei_Metro_VAL256', manufacturer: 'Matra', year: '1996', maxSpeed: '70 km/h', lines: ['BR'], cars: 4, consist: ['C1', 'C2', 'C3', 'C4'], formation: '4 cars: two coupled 2-car EMU sets; the overview article does not specify the motor/trailer order.', specs: '1,880 mm broad gauge; rubber tyres; 750 V DC third rail; automated operation.', photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/Matra_VAL256%2C_Taipei_Metro_20210509.jpg/960px-Matra_VAL256%2C_Taipei_Metro_20210509.jpg', file: 'Matra VAL256, Taipei Metro 20210509.jpg' },
      { id: 'tp-apm256', name: 'INNOVIA APM 256 / C370', zh: 'INNOVIA APM 256／370型電聯車', article: 'Innovia_APM_256', manufacturer: 'Bombardier Transportation', year: '2009', maxSpeed: '70 km/h', lines: ['BR'], cars: 4, consist: ['C1', 'C2', 'C3', 'C4'], formation: '4 cars: two coupled 2-car EMU sets; individual motor/trailer positions are not specified in the system overview.', specs: 'Rubber-tyred automated people mover; 750 V DC third rail; CITYFLO 650 CBTC.', photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/ff/Bombardier_INNOVIA_APM_256_approaching_Daan_Station_20210418.jpg/960px-Bombardier_INNOVIA_APM_256_approaching_Daan_Station_20210418.jpg', file: 'Bombardier INNOVIA APM 256 approaching Daan Station 20210418.jpg' },
      { id: 'tp-cr381a', name: 'CR381A', zh: 'CR381A型高運量電聯車', article: 'Taipei_Metro', manufacturer: 'Hyundai Rotem', year: '2026 (first set delivered; service planned for 2027)', maxSpeed: '90 km/h design speed', lines: ['R'], cars: 6, consist: ['Car 1', 'Car 2', 'Car 3', 'Car 4', 'Car 5', 'Car 6'], formation: '6-car fixed set; the cited procurement and news reports do not publish the motor/trailer sequence.', specs: '10 trainsets (60 cars) ordered for the Tamsui–Xinyi Line; 750 V DC third rail.', status: 'Incoming / passenger service planned for 2027', photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/CR381A_at_Beitou_Depot_TTK_20260731.jpg/960px-CR381A_at_Beitou_Depot_TTK_20260731.jpg', file: 'CR381A at Beitou Depot TTK 20260731.jpg', credit: 'Sinsyuan (CC BY-SA 4.0)', photoAlt: 'CR381A train on the test track at Beitou Depot' }
    ]
  },
  {
    id: 'new-taipei',
    name: 'New Taipei Metro',
    nameZh: '新北捷運',
    en: 'https://en.wikipedia.org/wiki/New_Taipei_Metro',
    zh: 'https://zh.wikipedia.org/wiki/%E6%96%B0%E5%8C%97%E6%8D%B7%E9%81%8B',
    lines: [
      { code: 'V', name: 'Danhai Light Rail', zh: '淡海輕軌', termini: 'Hongshulin — Kanding / Fisherman’s Wharf', terminiZh: '紅樹林 — 崁頂／漁人碼頭', color: '#66a84f', summary: 'Two light-rail routes serving Tamsui and the Danhai New Town.', summaryZh: '服務淡水及淡海新市鎮的兩條輕軌路線。' },
      { code: 'K', name: 'Ankeng Light Rail', zh: '安坑輕軌', termini: 'Shisizhang — Shuangcheng', terminiZh: '十四張 — 雙城', color: '#1e8fa7', summary: 'Light rail linking Ankeng with the Circular Line.', summaryZh: '連接安坑與環狀線的輕軌路線。' },
      { code: 'Y', name: 'Circular Line', zh: '環狀線', termini: 'New Taipei Industrial Park — Dapinglin', terminiZh: '新北產業園區 — 大坪林', color: '#e6c528', summary: 'Automated medium-capacity metro route across New Taipei.', summaryZh: '橫越新北市的無人駕駛中運量捷運路線。' },
      { code: 'LB', name: 'Sanying Line', zh: '三鶯線', termini: 'Dingpu — Yingge', terminiZh: '頂埔 — 鶯歌', color: '#26a3bd', summary: 'Automated rapid-transit line serving Sanxia and Yingge.', summaryZh: '服務三峽與鶯歌的自動化捷運路線。' }
    ],
    stock: [
      { id: 'nt-danhai-lrv', name: 'Danhai LRV', zh: '淡海輕軌電聯車', article: 'Danhai_LRV', manufacturer: 'Taiwan Rolling Stock Company / Voith Engineering Services', year: '2018', maxSpeed: '70 km/h under overhead; 50 km/h battery operation', lines: ['V'], cars: 5, consist: ['Mc1', 'S1', 'T', 'S2', 'Mc2'], formation: '5 modules: Mc1–S1–T–S2–Mc2; powered bogies on modules 1 and 5, unpowered bogie on module 3.', specs: '34.45 m; 62 seated / 265 total capacity; standard gauge.', photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/New_Taipei_Metro_Danhai_Light_Rail_Train_2018-12-29.jpg/960px-New_Taipei_Metro_Danhai_Light_Rail_Train_2018-12-29.jpg', file: 'New Taipei Metro Danhai Light Rail Train 2018-12-29.jpg' },
      { id: 'nt-ankeng-lrv', name: 'Ankeng LRV', zh: '安坑輕軌電聯車', article: 'Ankeng_LRT', articleUrl: 'https://zh.wikipedia.org/wiki/%E6%96%B0%E5%8C%97%E6%8D%B7%E9%81%8B%E5%AE%89%E5%9D%91%E8%BC%95%E8%BB%8C%E9%9B%BB%E8%81%AF%E8%BB%8A', manufacturer: 'Taiwan Rolling Stock Company / Voith Engineering Services', year: '2023', maxSpeed: '70 km/h under overhead; 50 km/h battery operation', lines: ['K'], cars: 5, consist: ['Mc1', 'S1', 'T', 'S2', 'Mc2'], formation: '5 modules: Mc1–S1–T–S2–Mc2; powered bogies on modules 1 and 5, unpowered bogie on module 3.', specs: '34.45 m; 265 passenger capacity; standard gauge; modules 2 and 4 have no bogies.', photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/New_Taipei_Ankang_LRT%2C_Shuangcheng_%2820240114b%29_%2853560453072%29.jpg/960px-New_Taipei_Ankang_LRT%2C_Shuangcheng_%2820240114b%29_%2853560453072%29.jpg', file: 'New Taipei Ankang LRT, Shuangcheng (20240114b) (53560453072).jpg' },
      { id: 'nt-c610', name: 'C610 / Circular Line EMU', zh: '新北捷運環狀線電聯車（C610）', article: 'New_Taipei_Metro_C610', manufacturer: 'Hitachi Rail Italy / Taiwan Rolling Stock Company', year: '2020', maxSpeed: '90 km/h design; 80 km/h service', lines: ['Y'], cars: 4, consist: ['A', 'C', 'D', 'B'], formation: '4 cars: A–C–D–B; two permanently coupled identical 2-car units, with open gangways.', specs: 'Standard gauge; driverless operation; 17 trainsets / 68 cars.', photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/54/TRTC_Circular_Line_EMU_train_by_ntpcdorts.jpg/960px-TRTC_Circular_Line_EMU_train_by_ntpcdorts.jpg', file: 'TRTC Circular Line EMU train by ntpcdorts.jpg' },
      { id: 'nt-sanying-emu', name: 'Sanying Line EMU', zh: '三鶯線電聯車', article: 'Sanying_line', manufacturer: 'Hitachi Rail Italy', year: '2026 (planned / initial fleet built from 2023)', maxSpeed: '90 km/h design; 80 km/h service', lines: ['LB'], cars: 4, consist: ['C1', 'C2', 'C3', 'C4'], formation: '4-car open-gangway EMU; detailed motor/trailer order is not published in the system fleet table.', specs: '58 cars planned for the line; standard gauge.', status: 'New fleet / service rollout', photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/58/Sanying_Line_EMU_%40LB01_20260630%2810%29.jpg/960px-Sanying_Line_EMU_%40LB01_20260630%2810%29.jpg', file: 'Sanying Line EMU @LB01 20260630(10).jpg', credit: 'Sinsyuan (CC BY-SA 4.0)', photoAlt: 'Sanying Line EMU at Dingpu Station' }
    ]
  },
  {
    id: 'taoyuan',
    name: 'Taoyuan MRT',
    nameZh: '桃園捷運',
    en: 'https://en.wikipedia.org/wiki/Taoyuan_Metro',
    zh: 'https://zh.wikipedia.org/wiki/%E6%A1%83%E5%9C%92%E6%8D%B7%E9%81%8B',
    lines: [
      { code: 'A', name: 'Airport MRT', zh: '機場捷運', termini: 'Taipei Main Station — Laojie River', terminiZh: '臺北車站 — 老街溪', color: '#6f2da8', summary: 'Purple airport-rail corridor with commuter and express services.', summaryZh: '紫色機場聯絡鐵路，提供普通與直達列車服務。' }
    ],
    stock: [
      { id: 'ty-1000', name: '1000 Series (Commuter)', zh: '1000型普通車', article: 'Taoyuan_Metro_1000_series', manufacturer: 'Kawasaki Heavy Industries / Taiwan Rolling Stock Company', year: '2017', maxSpeed: '100 km/h', lines: ['A'], cars: 4, consist: ['DM1', 'M1', 'M2', 'DM2'], formation: '4-car all-motor formation: DM1–M1–M2–DM2.', specs: 'Standard gauge; 750 V DC third rail; commuter stopping pattern.', photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Taoyuan_Metro_Commuter_Train_2017-02-25.jpg/960px-Taoyuan_Metro_Commuter_Train_2017-02-25.jpg', file: 'Taoyuan Metro Commuter Train 2017-02-25.jpg' },
      { id: 'ty-2000', name: '2000 Series (Express)', zh: '2000型直達車', article: 'Taoyuan_Metro_2000_series', manufacturer: 'Kawasaki Heavy Industries', year: '2017', maxSpeed: '110 km/h', lines: ['A'], cars: 5, consist: ['DM1', 'M1', 'M2', 'M3', 'DM2'], formation: '5-car all-motor formation: DM1–M1–M2–M3–DM2 (4 passenger cars and 1 baggage car).', specs: 'Standard gauge; 750 V DC third rail; airport express service.', photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/Express_Train%2C_Taoyuan_Metro_2021-05-09.jpg/960px-Express_Train%2C_Taoyuan_Metro_2021-05-09.jpg', file: 'Express Train, Taoyuan Metro 2021-05-09.jpg' }
    ]
  },
  {
    id: 'taiwan-railway',
    name: 'Taiwan Railway',
    nameZh: '臺灣鐵路',
    en: 'https://en.wikipedia.org/wiki/Taiwan_Railway',
    zh: 'https://zh.wikipedia.org/wiki/%E8%87%BA%E7%81%A3%E9%90%B5%E8%B7%AF',
    lines: [
      { code: 'WL', name: 'Western Trunk Line', zh: '西部幹線', termini: 'Keelung — Pingtung', terminiZh: '基隆 — 屏東', color: '#406b9a', summary: 'Main north–south corridor; includes the coastal route between Zhunan and Changhua.', summaryZh: '主要南北幹線，含竹南至彰化的海線。' },
      { code: 'EL', name: 'Eastern Trunk Line', zh: '東部幹線', termini: 'Badu — Taitung', terminiZh: '八堵 — 臺東', color: '#36866b', summary: 'Eastern corridor including Yilan and the eastern coast; includes the Su’ao branch.', summaryZh: '東部走廊，包含宜蘭及東海岸路段，並連接蘇澳支線。' },
      { code: 'SL', name: 'South-link Line', zh: '南迴線', termini: 'Fangliao — Taitung', terminiZh: '枋寮 — 臺東', color: '#d4873a', summary: 'Southern link connecting the western and eastern railway networks.', summaryZh: '連接西部與東部鐵路網的南部聯絡線。' },
      { code: 'PX', name: 'Pingxi Line', zh: '平溪線', termini: 'Sandiaoling — Jingtong', terminiZh: '三貂嶺 — 菁桐', color: '#bd8b3c', summary: 'Scenic branch railway in the Keelung River valley.', summaryZh: '行經基隆河谷的觀光支線。' },
      { code: 'LJ', name: 'Liujia Line', zh: '六家線', termini: 'Zhuzhong — Liujia', terminiZh: '竹中 — 六家', color: '#7d6aa8', summary: 'Feeder branch connecting Hsinchu’s rail network with HSR Hsinchu.', summaryZh: '連接新竹鐵路網與高鐵新竹站的支線。' },
      { code: 'NW', name: 'Neiwan Line', zh: '內灣線', termini: 'North Hsinchu — Neiwan', terminiZh: '北新竹 — 內灣', color: '#4c8f76', summary: 'Regional branch serving Hsinchu County communities.', summaryZh: '服務新竹縣沿線聚落的區域支線。' },
      { code: 'CZ', name: 'Chengzhui Line', zh: '成追線', termini: 'Chenggong — Zhuifen', terminiZh: '成功 — 追分', color: '#ae7651', summary: 'Short linking line between the coastal and mountain routes.', summaryZh: '連接海線與山線的短程聯絡線。' },
      { code: 'SA', name: 'Shen’ao Line', zh: '深澳線', termini: 'Ruifang — Badouzi', terminiZh: '瑞芳 — 八斗子', color: '#428e98', summary: 'Coastal branch serving the northeast shore.', summaryZh: '服務東北角海岸的支線。' },
      { code: 'SH', name: 'Shalun Line', zh: '沙崙線', termini: 'Zhongzhou — Shalun', terminiZh: '中洲 — 沙崙', color: '#c27370', summary: 'Tainan branch providing access to HSR Tainan.', summaryZh: '臺南支線，連接臺鐵與高鐵臺南站。' },
      { code: 'JJ', name: 'Jiji Line', zh: '集集線', termini: 'Ershui — Checheng', terminiZh: '二水 — 車埕', color: '#68914a', summary: 'Mountain branch railway in Nantou County.', summaryZh: '行經南投縣山區的支線鐵路。' },
      { code: 'YL', name: 'Yilan Line', zh: '宜蘭線', termini: 'Badu — Su’ao', terminiZh: '八堵 — 蘇澳', color: '#397e92', summary: 'Northeast-coast route between Badu and the Su’ao area.', summaryZh: '連接八堵與蘇澳地區的東北海岸路線。' },
      { code: 'NL', name: 'North-link Line', zh: '北迴線', termini: 'Suaoxin — Hualien', terminiZh: '蘇澳新 — 花蓮', color: '#8b6d4d', summary: 'Mountain and coastal corridor linking Yilan with Hualien.', summaryZh: '連接宜蘭與花蓮的山海鐵路走廊。' }
    ],
    stock: [
      { id: 'tr-emu500', name: 'EMU500', zh: 'EMU500型電聯車', article: 'EMU500_series', manufacturer: 'Daewoo Heavy Industries', year: '1995', maxSpeed: '110 km/h', lines: ['WL', 'EL', 'PX', 'LJ', 'NW', 'JJ'], cars: 4, consist: ['EMC', 'EP', 'ET', 'EM'], formation: '4-car set: EMC–EP–ET–EM; 2M2T (driving motor car, power trailer, trailer, motor car).', specs: '1,067 mm gauge; 25 kV AC overhead; local service.', photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/eb/TRA_EMU500_running_a_local_train_service_on_the_Yilan_Line_approaching_Yilan_Station.jpg/960px-TRA_EMU500_running_a_local_train_service_on_the_Yilan_Line_approaching_Yilan_Station.jpg', file: 'TRA EMU500 running a local train service on the Yilan Line approaching Yilan Station.jpg' },
      { id: 'tr-emu700', name: 'EMU700', zh: 'EMU700型電聯車', article: 'EMU700_series', manufacturer: 'Nippon Sharyo / Taiwan Rolling Stock Company', year: '2007', maxSpeed: '110 km/h service (120 km/h design)', lines: ['WL', 'EL'], cars: 8, consist: ['EMC', 'EP', 'ET', 'EM', '+', 'EM', 'ET', 'EP', 'EMC'], formation: '8 cars: EMC–EP–ET–EM + EM–ET–EP–EMC; 4M4T in two coupled 4-car units.', specs: '1,067 mm gauge; 25 kV AC overhead; local service.', photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/24/EMU707_on_the_Taichung_Line_01.jpg/960px-EMU707_on_the_Taichung_Line_01.jpg', file: 'EMU707 on the Taichung Line 01.jpg' },
      { id: 'tr-emu800', name: 'EMU800', zh: 'EMU800型電聯車', article: 'EMU800_series', manufacturer: 'Nippon Sharyo / Taiwan Rolling Stock Company', year: '2014', maxSpeed: '130 km/h service (140 km/h design)', lines: ['WL', 'EL'], cars: 8, consist: ['ED', 'EM-A', 'EP', 'EM-B', '+', 'EM-B', 'EP', 'EM-A', 'ED'], formation: '8 cars: ED–EM-A–EP–EM-B + EM-B–EP–EM-A–ED; 4M4T in two coupled 4-car units.', specs: '1,067 mm gauge; 25 kV AC overhead; local and regional service.', photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/EMU884_at_Tai%27an_%28Sep_21%2C_2020%29.jpg/960px-EMU884_at_Tai%27an_%28Sep_21%2C_2020%29.jpg', file: 'EMU884 at Tai’an (Sep 21, 2020).jpg' },
      { id: 'tr-emu900', name: 'EMU900', zh: 'EMU900型電聯車', article: 'EMU900_series', manufacturer: 'Hyundai Rotem', year: '2021', maxSpeed: '130 km/h', lines: ['WL', 'EL'], cars: 10, consist: ['ED1', 'EM1', 'EP1', 'EM2', 'EM3', 'EP2', 'EM4', 'EP3', 'EM5', 'ED2'], formation: '10 cars: ED1–EM1–EP1–EM2–EM3–EP2–EM4–EP3–EM5–ED2; 5M5T.', specs: '1,067 mm gauge; 25 kV AC overhead; local service.', photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/Taiwan_EMU900_Commuter%2C_Qidu_%2820240114b%29_%2853561757230%29.jpg/960px-Taiwan_EMU900_Commuter%2C_Qidu_%2820240114b%29_%2853561757230%29.jpg', file: 'Taiwan EMU900 Commuter, Qidu (20240114b) (53561757230).jpg' },
      { id: 'tr-emu3000', name: 'EMU3000', zh: 'EMU3000型電聯車', article: 'EMU3000_series', manufacturer: 'Hitachi Rail', year: '2021', maxSpeed: '130 km/h', lines: ['WL', 'EL', 'SL', 'YL', 'NL'], cars: 12, consist: ['ED1', 'EM1', 'EP1', 'EM2', 'ET1', 'EM3', 'EP2', 'EM4', 'EM5', 'EP3', 'EM6', 'ED2'], formation: '12 cars: ED1–EM1–EP1–EM2–ET1–EM3–EP2–EM4–EM5–EP3–EM6–ED2; 6M6T.', specs: '1,067 mm gauge; 25 kV AC overhead; intercity Tze-chiang Express.', photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/TRA_EMU3011_trial_run_between_Shanjia-Yingge_20210819.jpg/960px-TRA_EMU3011_trial_run_between_Shanjia-Yingge_20210819.jpg', file: 'TRA EMU3011 trial run between Shanjia-Yingge 20210819.jpg' },
      { id: 'tr-temu1000', name: 'TEMU1000 / Taroko Express', zh: 'TEMU1000型／太魯閣號', article: 'TEMU1000', manufacturer: 'Hitachi Rail', year: '2007', maxSpeed: '130 km/h service (160 km/h design)', lines: ['EL', 'YL', 'NL'], cars: 8, consist: ['TED', 'TEM', 'TEP', 'TEM', '+', 'TEM', 'TEP', 'TEM', 'TED'], formation: '8 cars: two coupled 4-car units; each unit uses TED–TEM–TEP–TEM; 4M4T.', specs: '1,067 mm gauge; tilting intercity EMU.', photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/29/TRA_TEMU1011%2C_TEMU1012_in_Qidu%2C_Keelung_2022-11-18.jpg/960px-TRA_TEMU1011%2C_TEMU1012_in_Qidu%2C_Keelung_2022-11-18.jpg', file: 'TRA TEMU1011, TEMU1012 in Qidu, Keelung 2022-11-18.jpg' },
      { id: 'tr-temu2000', name: 'TEMU2000 / Puyuma Express', zh: 'TEMU2000型／普悠瑪號', article: 'TEMU2000', manufacturer: 'Nippon Sharyo', year: '2013', maxSpeed: '150 km/h', lines: ['WL', 'EL', 'SL', 'YL', 'NL'], cars: 8, consist: ['TED', 'TEMA', 'TEP', 'TEMB', 'TEMB', 'TEP', 'TEMA', 'TED'], formation: '8 cars: TED–TEMA–TEP–TEMB–TEMB–TEP–TEMA–TED; 4M4T.', specs: '1,067 mm gauge; tilting intercity EMU.', photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1f/TRA_TEMU2000_on_the_Yilan_Line.jpg/960px-TRA_TEMU2000_on_the_Yilan_Line.jpg', file: 'TRA TEMU2000 on the Yilan Line.jpg' },
      { id: 'tr-dr3100', name: 'DR3100', zh: 'DR3100型柴聯車', article: 'DR3100_series', manufacturer: 'Nippon Sharyo / Tang Eng Iron Works', year: '1998', maxSpeed: '110 km/h', lines: ['WL', 'EL'], cars: 3, consist: ['DR3100', 'DR3150', 'DR3100'], formation: '3-car set: powered DR3100–generator trailer DR3150–powered DR3100; up to five sets may be coupled.', specs: 'Diesel-electric intercity DMU; legacy fleet, retained as a notable previous type.', photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/86/%E6%9F%B4%E8%81%AF%E8%87%AA%E5%BC%B7_DR3100%2C_%E6%B1%90%E6%AD%A2%E8%BB%8A%E7%AB%99_%2820250216%29.jpg/960px-%E6%9F%B4%E8%81%AF%E8%87%AA%E5%BC%B7_DR3100%2C_%E6%B1%90%E6%AD%A2%E8%BB%8A%E7%AB%99_%2820250216%29.jpg', file: '柴聯自強 DR3100, 汐止車站 (20250216).jpg', status: 'Legacy / retirement in progress' },
      { id: 'tr-dr1000', name: 'DR1000', zh: 'DR1000型柴油客車', article: '45DR1000', manufacturer: 'Nippon Sharyo / Tang Eng Iron Works', year: '1998', maxSpeed: '100 km/h', lines: ['PX', 'LJ', 'NW', 'SA', 'SH', 'JJ'], cars: 2, consist: ['DM', 'DM'], formation: 'Self-propelled single-car units commonly coupled as 2- or 3-car consists; exact consist varies by service.', specs: 'Diesel branch-line DMU; standard passenger cars are individually powered.', photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/54/A_TRA_DR1000_train_at_the_south_end_of_Hsinchu_Station.jpg/960px-A_TRA_DR1000_train_at_the_south_end_of_Hsinchu_Station.jpg', file: 'A TRA DR1000 train at the south end of Hsinchu Station.jpg' },
      { id: 'tr-emu600', name: 'EMU600', zh: 'EMU600型電聯車', article: 'EMU600_series', articleUrl: 'https://zh.wikipedia.org/wiki/%E5%8F%B0%E9%90%B5EMU600%E5%9E%8B%E9%9B%BB%E8%81%AF%E8%BB%8A', manufacturer: 'KOROS (now Hyundai Rotem); Tang Eng Iron Works assembly', year: '2001', maxSpeed: '110 km/h', lines: ['WL', 'EL', 'PX', 'LJ', 'NW', 'JJ', 'YL'], cars: 4, consist: ['EMC', 'EP', 'ET', 'EM'], formation: '4-car set: EMC–EP–ET–EM; 2M2T (two motor cars and two trailers).', specs: '1,067 mm gauge; 25 kV AC overhead; commuter EMU. Traditional Chinese article identifies a planned fleet retirement.', photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/03/Taiwan_EMU600_Commuter%2C_Badu_%2820190102%29_%2853567450190%29.jpg/960px-Taiwan_EMU600_Commuter%2C_Badu_%2820190102%29_%2853567450190%29.jpg', file: 'Taiwan EMU600 Commuter, Badu (20190102) (53567450190).jpg', status: 'Active; retirement planned' },
      { id: 'tr-e1000', name: 'E1000 push-pull train', zh: 'E1000型推拉式列車', article: 'E1000_series', manufacturer: 'Union Carriage & Wagon / GEC-Alsthom (locomotives); Hyundai Precision / Tang Eng (coaches)', year: '1996', maxSpeed: '130 km/h', lines: ['WL', 'EL', 'SL'], cars: 14, consist: ['Loco', 'P1', 'P2', 'P3', 'P4', 'P5', 'P6', 'P7', 'P8', 'P9', 'P10', 'P11', 'P12', 'Loco'], formation: 'Push-pull set with a locomotive at each end and 12–15 passenger coaches; diagram shows a representative 12-coach set.', specs: '1,067 mm gauge; 25 kV AC; Tze-chiang Express coaches retained with replacement locomotives.', status: 'E1000 coaches remain active; locomotives being replaced by E500' },
      { id: 'tr-e500', name: 'E500 electric locomotive', zh: 'E500型電力機車', article: 'Taiwan_Railway', articleUrl: 'https://zh.wikipedia.org/wiki/%E5%8F%B0%E9%90%B5E500%E5%9E%8B%E9%9B%BB%E5%8A%9B%E6%A9%9F%E8%BB%8A', manufacturer: 'Toshiba', year: '2024', maxSpeed: 'Maximum speed not stated in the linked article overview', lines: ['WL', 'EL', 'SL'], cars: 1, consist: ['E500'], formation: 'Single Co′Co′ electric locomotive; operates with variable-length passenger or freight consists.', specs: '25 kV AC electric locomotive; used with passenger and freight trains.', photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/TRA_E506_at_Changhua_Station_20240410.jpg/960px-TRA_E506_at_Changhua_Station_20240410.jpg', file: 'TRA E506 at Changhua Station 20240410.jpg' },
      { id: 'tr-r200', name: 'R200 diesel-electric locomotive', zh: 'R200型柴電機車', article: 'Taiwan_Railway_R200', manufacturer: 'Stadler Rail', year: '2023', maxSpeed: '120 km/h', lines: ['WL', 'EL', 'SL'], cars: 1, consist: ['R200'], formation: 'Single locomotive; hauling formation varies by freight or passenger assignment.', specs: 'Diesel-electric locomotive; no fixed passenger-car formation.', status: 'Active locomotive fleet' },
      { id: 'tr-dr3200', name: 'DR3200', zh: 'DR3200型柴油客車', article: 'Taiwan_Railway', articleUrl: 'https://zh.wikipedia.org/wiki/%E8%87%BA%E9%90%B5%E6%9F%B4%E8%81%AF%E8%BB%8A', manufacturer: 'Taiwan Rolling Stock Company', year: '2026 (planned first-set rollout)', maxSpeed: 'Not stated in the linked Traditional Chinese article', lines: ['PX', 'NW', 'JJ'], cars: 4, consist: ['Car 1', 'Car 2', 'Car 3', 'Car 4'], formation: '4-car fixed DMU set; the cited Traditional Chinese article does not specify the motor/trailer order.', specs: '60 cars ordered as 15 fixed sets for branch-line service; the first set was scheduled to roll out in 2026.', status: 'On order / first-set rollout planned for 2026; service entry unconfirmed' }
    ]
  },
  {
    id: 'thsr',
    name: 'Taiwan High Speed Rail',
    nameZh: '台灣高鐵',
    en: 'https://en.wikipedia.org/wiki/Taiwan_High_Speed_Rail',
    zh: 'https://zh.wikipedia.org/wiki/%E5%8F%B0%E7%81%A3%E9%AB%98%E9%90%B5',
    lines: [
      { code: 'THSR', name: 'Taiwan High Speed Rail', zh: '台灣高速鐵路', termini: 'Nangang — Zuoying', terminiZh: '南港 — 左營', color: '#e7a24b', summary: 'Dedicated high-speed corridor along western Taiwan.', summaryZh: '沿臺灣西部行駛的專用高速鐵路。' }
    ],
    stock: [
      { id: 'thsr-700t', name: 'THSR 700T', zh: '台灣高鐵700T型電聯車', article: 'THSR_700T', manufacturer: 'Kawasaki Heavy Industries-led consortium (Kawasaki, Hitachi, Nippon Sharyo)', year: '2007', maxSpeed: '300 km/h in passenger service', lines: ['THSR'], cars: 12, consist: ['Tc', 'M2', 'MP', 'M1', 'T', 'M1s', 'MP', 'M2', 'M1', 'MP', 'M2', 'Tc'], formation: '12 cars: Tc–M2–MP–M1–T–M1s–MP–M2–M1–MP–M2–Tc (9M3T; pantographs on cars 4 and 9).', specs: '25 kV AC overhead; 30 original sets plus 4 additional sets; standard gauge.', photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/THSR_700T_Front_view.jpg/960px-THSR_700T_Front_view.jpg', file: 'THSR 700T Front view.jpg' },
      { id: 'thsr-n700st', name: 'N700ST', zh: 'N700ST型', article: 'Taiwan_High_Speed_Rail', manufacturer: 'Hitachi Toshiba Supreme Consortium (Hitachi / Toshiba and partners)', year: '2026 shipment; passenger service pending', maxSpeed: '300 km/h', lines: ['THSR'], cars: 12, consist: ['C1', 'C2', 'C3', 'C4', 'C5', 'C6', '+', 'C7', 'C8', 'C9', 'C10', 'C11', 'C12'], formation: '12-car N700S-derived set; Taiwan-specific motor/trailer car order is not yet published.', specs: '24 trainsets (288 cars) ordered in two contracts; the first set shipped in July 2026, with the additional 12 sets scheduled from 2028.', status: 'Incoming / on order', photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f3/%E8%87%BA%E7%81%A3%E9%AB%98%E9%90%B5N700ST%E5%9E%8B%E9%9B%BB%E8%81%AF%E8%BB%8A%E6%96%BC%E9%AB%98%E9%9B%84%E6%B8%AF_20260815.jpg/960px-%E8%87%BA%E7%81%A3%E9%AB%98%E9%90%B5N700ST%E5%9E%8B%E9%9B%BB%E8%81%AF%E8%BB%8A%E6%96%BC%E9%AB%98%E9%9B%84%E6%B8%AF_20260815.jpg', file: '臺灣高鐵N700ST型電聯車於高雄港 20260815.jpg', credit: 'Kaohsiung City Government', photoAlt: 'N700ST train being unloaded at Kaohsiung Port' }
    ]
  },
  {
    id: 'taichung',
    name: 'Taichung Metro',
    nameZh: '臺中捷運',
    en: 'https://en.wikipedia.org/wiki/Taichung_MRT',
    zh: 'https://zh.wikipedia.org/wiki/%E8%87%BA%E4%B8%AD%E6%8D%B7%E9%81%8B',
    lines: [
      { code: 'G', name: 'Green Line', zh: '綠線', termini: 'Beitun Main — HSR Taichung', terminiZh: '北屯總站 — 高鐵臺中站', color: '#63c993', summary: 'The currently operating line; automated medium-capacity metro.', summaryZh: '目前營運路線，採無人駕駛中運量系統。' }
    ],
    stock: [
      { id: 'tc-500', name: 'Green Line EMU', zh: '臺中捷運綠線電聯車', article: 'Taichung_MRT_Green_Line_EMU', manufacturer: 'Kawasaki Heavy Industries / Taiwan Rolling Stock Company', year: '2021', maxSpeed: '80 km/h', lines: ['G'], cars: 2, consist: ['M1', 'M2'], formation: '2-car set: two powered cars (2M), each with traction equipment; no trailer car.', specs: '750 V DC third rail; Mitsubishi VVVF traction motors; driverless CBTC.', photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/%E8%87%BA%E4%B8%AD%E6%8D%B7%E9%81%8B%E5%8C%97%E5%B1%AF%E6%A9%9F%E5%BB%A0%E8%BB%8A%E6%A3%9A.jpg/960px-%E8%87%BA%E4%B8%AD%E6%8D%B7%E9%81%8B%E5%8C%97%E5%B1%AF%E6%A9%9F%E5%BB%A0%E8%BB%8A%E6%A3%9A.jpg', file: '臺中捷運北屯機廠車棚.jpg' }
    ]
  },
  {
    id: 'kaohsiung',
    name: 'Kaohsiung Metro',
    nameZh: '高雄捷運',
    en: 'https://en.wikipedia.org/wiki/Kaohsiung_Metro',
    zh: 'https://zh.wikipedia.org/wiki/%E9%AB%98%E9%9B%84%E6%8D%B7%E9%81%8B',
    lines: [
      { code: 'R', name: 'Red Line', zh: '紅線', termini: 'Gangshan South — Siaogang', terminiZh: '岡山高醫 — 小港', color: '#c44755', summary: 'North–south heavy-rail metro corridor.', summaryZh: '南北向高運量捷運走廊。' },
      { code: 'O', name: 'Orange Line', zh: '橘線', termini: 'Sizihwan — Daliao', terminiZh: '西子灣 — 大寮', color: '#ed8b2f', summary: 'East–west heavy-rail metro corridor.', summaryZh: '東西向高運量捷運走廊。' },
      { code: 'C', name: 'Circular Light Rail', zh: '環狀輕軌', termini: 'Hamasen — Cianjhen Star', terminiZh: '哈瑪星 — 籬仔內', color: '#58a99b', summary: 'Modern low-floor tramway operating around the harbor and city core.', summaryZh: '環繞港區與市中心營運的現代低地板輕軌。' }
    ],
    stock: [
      { id: 'kh-siemens', name: 'Siemens Modular Metro', zh: '西門子模組化捷運列車', article: 'Siemens_Modular_Metro_(Kaohsiung)', manufacturer: 'Siemens Mobility', year: '2008', maxSpeed: '80 km/h', lines: ['R', 'O'], cars: 3, consist: ['DM1', 'T', 'DM2'], formation: '3-car trainset: DM1–T–DM2 (two driving motor cars and one trailer); trainsets can be coupled for up to 6 cars.', specs: '750 V DC third rail; AC traction motors with IGBT-VVVF inverters.', photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Kaohsiung_MRT_Red_Line_Train.jpg/960px-Kaohsiung_MRT_Red_Line_Train.jpg', file: 'Kaohsiung MRT Red Line Train.jpg' },
      { id: 'kh-urbos3', name: 'CAF Urbos 3 LRV', zh: 'CAF Urbos 3輕軌電聯車', article: 'Circular_light_rail', articleUrl: 'https://zh.wikipedia.org/wiki/%E9%AB%98%E9%9B%84%E6%8D%B7%E9%81%8B%E7%92%B0%E7%8B%80%E8%BC%95%E8%BB%8CCAF_Urbos_3%E7%B3%BB%E9%9B%BB%E8%81%AF%E8%BB%8A', manufacturer: 'CAF', year: '2015', maxSpeed: '70 km/h', lines: ['C'], cars: 5, consist: ['Mc1', 'S1', 'T', 'S2', 'Mc2'], formation: '5 modules: Mc1–S1–T–S2–Mc2; powered bogies on modules 1 and 5, unpowered bogie on module 3.', specs: 'Supercapacitor energy storage; catenary-free operation on selected sections.', photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/99/Urbos_3_of_Kaohsiung_LRT_2018-01-01.jpg/960px-Urbos_3_of_Kaohsiung_LRT_2018-01-01.jpg', file: 'Urbos 3 of Kaohsiung LRT 2018-01-01.jpg' },
      { id: 'kh-citadis', name: 'Alstom Citadis X-05 305', zh: '阿爾斯通Citadis X-05 305系電聯車', article: 'Circular_light_rail', articleUrl: 'https://zh.wikipedia.org/wiki/%E9%AB%98%E9%9B%84%E6%8D%B7%E9%81%8B%E7%92%B0%E7%8B%80%E8%BC%95%E8%BB%8CCitadis_X-05_305%E7%B3%BB%E9%9B%BB%E8%81%AF%E8%BB%8A', manufacturer: 'Alstom / China Steel Corporation', year: '2020', maxSpeed: '70 km/h', lines: ['C'], cars: 5, consist: ['Mc1', 'S1', 'T', 'S2', 'Mc2'], formation: '5 modules: Mc1–S1–T–S2–Mc2; powered bogies on modules 1 and 5, unpowered bogie on module 3.', specs: 'Supercapacitor energy storage; catenary-free operation on selected sections.', photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7d/Kaohsiung_Light_Rail_Alstom_Citadis%2C_Pier-2_Art_Center_%2820240316a%29_%2853607047337%29_-_cropped.jpg/960px-Kaohsiung_Light_Rail_Alstom_Citadis%2C_Pier-2_Art_Center_%2820240316a%29_%2853607047337%29_-_cropped.jpg', file: 'Kaohsiung Light Rail Alstom Citadis, Pier-2 Art Center (20240316a) (53607047337) - cropped.jpg' }
    ]
  }
];

const taiwanStockById = new Map(taiwanSystemsData.flatMap(system => system.stock.map(stock => [stock.id, { ...stock, system }])));

function createTaiwanLink(url, label, className = '') {
  const link = document.createElement('a');
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.textContent = label;
  if (className) link.className = className;
  return link;
}

function getTaiwanModelUrl(stock) {
  return stock.articleUrl || `https://en.wikipedia.org/wiki/${stock.article}`;
}

function createTaiwanPhoto(stock, modal = false) {
  const figure = document.createElement(modal ? 'figure' : 'div');
  figure.className = modal ? 'taiwan-modal-photo' : 'taiwan-stock-photo';
  const fallback = document.createElement('span');
  fallback.className = 'taiwan-photo-fallback';
  fallback.textContent = 'WIKIMEDIA PHOTO UNAVAILABLE';
  if (stock.photo) {
    const image = document.createElement('img');
    image.src = stock.photo;
    image.alt = stock.photoAlt || `${stock.name} (${stock.zh}) operating on ${stock.system.name}`;
    image.loading = 'lazy';
    image.addEventListener('error', () => {
      image.hidden = true;
      fallback.hidden = false;
    });
    fallback.hidden = true;
    figure.append(image, fallback);
  } else {
    fallback.textContent = 'NO MODEL PHOTO FOUND — representative photo unavailable';
    figure.append(fallback);
  }
  if (modal) {
    const caption = document.createElement('figcaption');
    if (stock.file) {
      const credit = stock.credit ? `Photo: ${stock.credit} · Wikimedia Commons` : 'Photo via Wikimedia Commons';
      caption.append(createTaiwanLink(`https://commons.wikimedia.org/wiki/File:${encodeURIComponent(stock.file).replace(/%20/g, '_')}`, credit));
    } else {
      caption.textContent = 'Photo fallback: no model-specific Wikimedia image listed.';
    }
    figure.append(caption);
  }
  return figure;
}

function createTaiwanConsist(stock) {
  const consist = document.createElement('div');
  consist.className = 'taiwan-consist';
  consist.setAttribute('aria-label', `Train consist, ${stock.cars} cars: ${stock.formation}`);
  stock.consist.forEach(part => {
    const badge = document.createElement('span');
    badge.className = part === '+' ? 'taiwan-consist-plus' : 'taiwan-consist-badge';
    badge.textContent = part;
    consist.append(badge);
  });
  return consist;
}

function renderTaiwanSystems() {
  const container = document.getElementById('taiwan-systems-container');
  if (!container) return;
  const sections = taiwanSystemsData.map(system => {
    const section = document.createElement('section');
    section.className = 'system-block taiwan-system';
    section.dataset.taiwanSystem = system.id;
    section.setAttribute('aria-labelledby', `taiwan-system-${system.id}`);

    const heading = document.createElement('div');
    heading.className = 'system-heading taiwan-system-heading';
    const badge = document.createElement('span');
    badge.className = 'line-badge';
    badge.style.setProperty('--line-color', system.lines[0].color);
    badge.textContent = system.id === 'taiwan-railway' ? 'TR' : system.id === 'thsr' ? 'THSR' : system.id.toUpperCase().replace('-', ' ');
    const title = document.createElement('h3');
    title.id = `taiwan-system-${system.id}`;
    title.textContent = system.name;
    const titleZh = document.createElement('span');
    titleZh.className = 'taiwan-line-zh';
    titleZh.lang = 'zh-Hant';
    titleZh.textContent = system.nameZh;
    const description = document.createElement('p');
    description.textContent = `${system.lines.length} operational ${system.lines.length === 1 ? 'line' : 'lines'} · ${system.stock.length} rolling-stock profiles`;
    const sources = document.createElement('div');
    sources.className = 'taiwan-system-sources';
    sources.append(createTaiwanLink(system.en, 'English Wikipedia'), createTaiwanLink(system.zh, '繁體中文維基百科'));
    heading.append(badge, title, titleZh, description, sources);

    const lines = document.createElement('div');
    lines.className = 'taiwan-lines';
    system.lines.forEach(line => {
      const card = document.createElement('article');
      card.className = 'taiwan-line-card';
      const lineTitle = document.createElement('div');
      lineTitle.className = 'taiwan-line-title';
      const lineBadge = document.createElement('span');
      lineBadge.className = 'line-badge';
      lineBadge.style.setProperty('--line-color', line.color);
      lineBadge.textContent = line.code;
      const heading = document.createElement('h4');
      heading.textContent = line.name;
      lineTitle.append(lineBadge, heading);
      const nameZh = document.createElement('p');
      nameZh.className = 'taiwan-line-zh';
      nameZh.lang = 'zh-Hant';
      nameZh.textContent = line.zh;
      const termini = document.createElement('p');
      termini.className = 'taiwan-line-termini';
      termini.innerHTML = '<strong>Termini / 起訖站</strong> ';
      termini.append(document.createTextNode(`${line.termini} · ${line.terminiZh}`));
      const summary = document.createElement('p');
      summary.className = 'taiwan-line-summary';
      summary.innerHTML = '<strong>About / 簡介</strong> ';
      summary.append(document.createTextNode(`${line.summary} ${line.summaryZh}`));
      card.append(lineTitle, nameZh, termini, summary);
      lines.append(card);
    });

    const stockGrid = document.createElement('div');
    stockGrid.className = 'rolling-stock-grid';
    system.stock.forEach(stock => {
      const card = document.createElement('article');
      card.className = 'rolling-stock-card taiwan-stock-card';
      card.append(createTaiwanPhoto({ ...stock, system }));
      const copy = document.createElement('div');
      copy.className = 'train-card-copy taiwan-stock-copy';
      const meta = document.createElement('div');
      meta.className = 'train-card-meta';
      meta.append(document.createTextNode(`${system.name} · ROLLING STOCK`));
      if (stock.status) {
        const status = document.createElement('span');
        status.textContent = stock.status.toUpperCase();
        meta.append(status);
      }
      const modelTitle = document.createElement('h4');
      modelTitle.className = 'train-card-title';
      modelTitle.append(document.createTextNode(stock.name));
      const modelZh = document.createElement('small');
      modelZh.lang = 'zh-Hant';
      modelZh.textContent = stock.zh;
      modelTitle.append(modelZh);
      const lineNames = stock.lines.map(code => {
        const line = system.lines.find(item => item.code === code);
        return line ? `${line.code} ${line.name} / ${line.zh}` : code;
      }).join(' · ');
      const served = document.createElement('p');
      served.className = 'taiwan-stock-lines';
      served.textContent = `System & line(s) / 系統與路線: ${system.nameZh} · ${lineNames}`;
      const highlights = document.createElement('ul');
      highlights.className = 'train-highlights';
      [`${stock.manufacturer} · ${stock.year}`, `${stock.cars}-car formation · ${stock.maxSpeed}`, stock.formation].forEach(text => {
        const item = document.createElement('li');
        item.textContent = text;
        highlights.append(item);
      });
      const consist = createTaiwanConsist(stock);
      const actions = document.createElement('div');
      actions.className = 'taiwan-stock-actions';
      const button = document.createElement('button');
      button.className = 'specifications-button';
      button.type = 'button';
      button.dataset.specifications = `taiwan-${stock.id}`;
      button.dataset.taiwanStock = stock.id;
      button.setAttribute('aria-controls', 'specifications-dialog');
      button.textContent = 'View Specifications';
      actions.append(button);
      copy.append(meta, modelTitle, served, highlights, consist, actions);
      if (stock.article) {
        const modelSource = createTaiwanLink(getTaiwanModelUrl(stock), 'Model article · Wikipedia', 'taiwan-stock-source');
        copy.append(modelSource);
      }
      card.append(copy);
      stockGrid.append(card);
    });

    section.append(heading, lines, stockGrid);
    return section;
  });
  container.replaceChildren(...sections);
}

renderTaiwanSystems();

const editionFilters = document.querySelectorAll('[data-edition-filter]');
const editionGroups = document.querySelectorAll('[data-edition-group]');
const taiwanFilters = document.querySelectorAll('[data-taiwan-filter]');
const taiwanSubseries = document.querySelectorAll('[data-taiwan-system]');

function setFilterVisibility(element, isVisible) {
  if (!isVisible) {
    element.hidden = true;
    element.classList.remove('filter-enter');
    return;
  }
  element.hidden = false;
  element.classList.remove('filter-enter');
  void element.offsetWidth;
  element.classList.add('filter-enter');
}

editionFilters.forEach(filter => {
  filter.addEventListener('click', () => {
    const selectedEdition = filter.dataset.editionFilter;
    editionFilters.forEach(button => {
      button.setAttribute('aria-pressed', String(button === filter));
    });
    taiwanFilters.forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.taiwanFilter === 'all'));
    });
    taiwanSubseries.forEach(series => setFilterVisibility(series, true));
    editionGroups.forEach(group => {
      setFilterVisibility(group, selectedEdition === 'all' || group.dataset.editionGroup === selectedEdition);
    });
  });
});

taiwanFilters.forEach(filter => {
  filter.addEventListener('click', () => {
    const selectedSeries = filter.dataset.taiwanFilter;
    taiwanFilters.forEach(button => {
      button.setAttribute('aria-pressed', String(button === filter));
    });
    taiwanSubseries.forEach(series => {
      setFilterVisibility(series, selectedSeries === 'all' || series.dataset.taiwanSystem === selectedSeries);
    });
  });
});

const rollingStockSpecifications = {
  'dubai-red-kinki': [
    ['Manufacturer', 'Kinki Sharyo'],
    ['Formation', '5 cars (85.5 m)'],
    ['Track Gauge', '1,435 mm standard gauge'],
    ['Electrification', '750 V DC third rail'],
    ['Max Speed', '95 km/h'],
    ['Passenger Capacity', '643 (Silver, Women & Children, Gold Class)']
  ],
  'dubai-green-alstom': [
    ['Manufacturer', 'Alstom'],
    ['Formation', '5 cars (85.5 m)'],
    ['Track Gauge', '1,435 mm standard gauge'],
    ['Electrification', '750 V DC third rail'],
    ['Max Speed', '95 km/h'],
    ['Passenger Capacity', '696–700 (wide gangways, dynamic route maps, Gold/Silver/Family cabins)']
  ],
  'dubai-tram-citadis': [
    ['Manufacturer', 'Alstom'],
    ['Formation', '7 modules (44 m length)'],
    ['Track Gauge', '1,435 mm standard gauge'],
    ['Electrification', '750 V DC Alstom APS ground-level power supply (catenary-free)'],
    ['Max Speed', '50 km/h (20 km/h operational average)'],
    ['Passenger Capacity', '408']
  ],
  'dubai-palm-monorail': [
    ['Manufacturer', 'Hitachi Monorail'],
    ['Formation', '3 cars (automated driverless)'],
    ['Guideway', 'Elevated concrete straddle-beam'],
    ['Max Speed', '70 km/h (35 km/h average)'],
    ['End-to-End Journey', '~9 minutes']
  ],
  'mrt-blue-ibl': [
    ['Line Length', '46.91 km operational (38 stations)'],
    ['Formation', '3 cars'],
    ['Manufacturer', 'Siemens'],
    ['Fleet', '19 sets'],
    ['Gauge', '1,435 mm standard gauge'],
    ['Electrification', '750 V DC third rail'],
    ['Max Speed', '80 km/h'],
    ['Signaling', 'Siemens Trainguard LZB700M ATC (GoA 2 STO)']
  ],
  'mrt-blue-ble': [
    ['Line Length', '46.91 km operational (38 stations)'],
    ['Formation', '3 cars'],
    ['Manufacturer', 'Siemens'],
    ['Fleet', '35 sets'],
    ['Gauge', '1,435 mm standard gauge'],
    ['Electrification', '750 V DC third rail'],
    ['Max Speed', '80 km/h'],
    ['Signaling', 'Siemens Trainguard LZB700M ATC (GoA 2 STO)']
  ],
  'mrt-purple-jtrec': [
    ['Line Length', '20.92 km operational (16 stations, Khlong Bang Phai–Tao Poon)'],
    ['Formation', '3 cars'],
    ['Manufacturer', 'J-TREC (Sustina S24-EMU)'],
    ['Fleet', '21 sets'],
    ['Gauge', '1,435 mm standard gauge'],
    ['Electrification', '750 V DC third rail'],
    ['Max Speed', '80 km/h'],
    ['Signaling', 'Bombardier CITYFLO 650 CBTC (GoA 2 STO)']
  ],
  'mrt-yellow': [
    ['Official Name', 'Nakkhara Phiphat Line'],
    ['Line Length', '28.62 km (23 stations, Lat Phrao–Samrong)'],
    ['Formation', '4 cars'],
    ['Manufacturer', 'Alstom / Bombardier (Innovia Monorail 300)'],
    ['Fleet', '28 sets'],
    ['Guideway', '690 mm concrete straddle-beam'],
    ['Electrification', '750 V DC'],
    ['Max Speed', '80 km/h'],
    ['Signaling', 'Bombardier CITYFLO 650 CBTC (GoA 4 driverless)']
  ],
  'mrt-pink': [
    ['Line Length', '36.55 km (32 stations)'],
    ['Formation', '4 cars'],
    ['Manufacturer', 'Alstom / Bombardier (Innovia Monorail 300)'],
    ['Fleet', '42 sets'],
    ['Guideway', '690 mm concrete straddle-beam'],
    ['Electrification', '750 V DC'],
    ['Max Speed', '80 km/h'],
    ['Signaling', 'Bombardier CITYFLO 650 CBTC (GoA 4 driverless)']
  ],
  'bts-gold-line': [
    ['Operator', 'BTSC (30-year contract)'],
    ['Rolling Stock', 'Alstom / Bombardier Innovia APM 300'],
    ['Line Length', '1.8 km (3 stations)'],
    ['Electrification', '750 V DC third rail'],
    ['Max Speed', '80 km/h'],
    ['Signaling', 'Bombardier CITYFLO 650 CBTC (ATO GoA 3)']
  ],
  'srt-red-lines': [
    ['Operator', 'SRT Electrified Train Co., Ltd.'],
    ['Line Length', '41.26 km operational (Dark Red: Bang Sue–Rangsit; Light Red: Bang Sue–Taling Chan)'],
    ['Rolling Stock', 'Hitachi AT100 (1000 series Dark Red / 2000 series Light Red)'],
    ['Fleet', '25 sets (130 cars total)'],
    ['Track Gauge', '1,000 mm metre gauge'],
    ['Electrification', '25 kV 50 Hz AC overhead catenary'],
    ['Max Speed', '160 km/h (120 km/h average)']
  ],
  'airport-rail-link': [
    ['Operator', 'Asia Era One (since 2021)'],
    ['Line Length', '28.6 km (8 stations)'],
    ['Rolling Stock', 'Siemens Desiro Class 360/3'],
    ['Track Gauge', '1,435 mm standard gauge'],
    ['Electrification', '25 kV 50 Hz AC overhead catenary'],
    ['Max Speed', '160 km/h design (120 km/h operational)']
  ],
  'malaysia-ktm-class-92': [
    ['Operator', 'KTMB'],
    ['Lines', '1 (Batu Caves–Pulau Sebang) & 2 (Tanjung Malim–Port Klang)'],
    ['Fleet', '37 6-car sets (CRRC Zhuzhou)'],
    ['Gauge', '1,000 mm metre gauge'],
    ['Electrification', '25 kV 50 Hz AC overhead catenary']
  ],
  'malaysia-lrt-amy': [
    ['Operator', 'Rapid Rail (Rapid KL)'],
    ['Fleet', '50 6-car sets (300 cars)'],
    ['Gauge', '1,435 mm standard gauge'],
    ['Electrification', '750 V DC third rail']
  ],
  'malaysia-lrt-innovia-300': [
    ['Operator', 'Rapid Rail (Rapid KL)'],
    ['Rolling Stock', 'Bombardier Innovia Metro 300 (plus Innovia ART 200 fleet)'],
    ['Formation', '4 cars'],
    ['Gauge', '1,435 mm standard gauge'],
    ['Electrification', '750 V DC third rail (Linear Induction Motor)']
  ],
  'malaysia-erl-desiro-et425m': [
    ['Operator', 'Express Rail Link (ERL)'],
    ['Formation', '4 cars'],
    ['Gauge', '1,435 mm standard gauge'],
    ['Electrification', '25 kV 50 Hz AC overhead catenary'],
    ['Max Speed', '160 km/h']
  ],
  'malaysia-erl-equator': [
    ['Operator', 'Express Rail Link (ERL)'],
    ['Formation', '4 cars'],
    ['Gauge', '1,435 mm standard gauge'],
    ['Electrification', '25 kV 50 Hz AC overhead catenary'],
    ['Max Speed', '160 km/h']
  ],
  'malaysia-kl-monorail-scomi': [
    ['Operator', 'Rapid Rail (Rapid KL)'],
    ['Fleet', '9 4-car sets (36 cars)'],
    ['System', 'Elevated straddle-beam monorail'],
    ['Electrification', '750 V DC']
  ],
  'malaysia-mrt-kajang-inspiro': [
    ['Operator', 'Rapid Rail (Rapid KL)'],
    ['Fleet', '58 4-car sets (232 cars)'],
    ['Manufacturers', 'Siemens / CRRC Nanjing Puzhen / SMH Rail'],
    ['Gauge', '1,435 mm standard gauge'],
    ['Electrification', '750 V DC third rail']
  ],
  'malaysia-lrt3-pingu': [
    ['Operator', 'Rapid Rail (Rapid KL)'],
    ['Fleet', '22 3-car sets (66 cars)'],
    ['Status', 'Phase 1 opened June 2026 — awaiting future trip documentation']
  ],
  'malaysia-mrt-putrajaya': [
    ['Operator', 'Rapid Rail (Rapid KL)'],
    ['Formation', '4 cars'],
    ['Gauge', '1,435 mm standard gauge'],
    ['Electrification', '750 V DC third rail']
  ],
  'malaysia-brt-sunway': [
    ['Operator', 'Rapid Bus (Rapid KL)'],
    ['Fleet', 'BYD K9 battery-electric buses'],
    ['Note', 'Dedicated elevated guideway connecting KTM Setia Jaya (SB1) and LRT USJ 7 (SB7)']
  ],
  'malaysia-ets-class-91': [
    ['Manufacturer', 'Hyundai Rotem & Mitsubishi Electric'],
    ['Fleet', '5 6-car sets (30 cars)'],
    ['Gauge', '1,000 mm metre gauge'],
    ['Electrification', '25 kV 50 Hz AC'],
    ['Max Service Speed', '140 km/h'],
    ['Photo Credit', 'Wikimedia Commons'],
    ['Video', 'To be filmed / explored'],
    ['Reference', 'Wikipedia (KTM ETS / Class 91)']
  ],
  'malaysia-ets-class-93': [
    ['Manufacturer', 'CRRC Zhuzhou & Batu Gajah'],
    ['Fleet', '19 6-car sets (114 cars)'],
    ['Gauge', '1,000 mm metre gauge'],
    ['Electrification', '25 kV 50 Hz AC'],
    ['Max Service Speed', '140 km/h'],
    ['Entered Service', 'Sept 2015 (93/1), Oct 2019 (93/2)'],
    ['Photo Credit', 'Wikimedia Commons'],
    ['Video', 'To be filmed / explored'],
    ['Reference', 'Wikipedia (KTM ETS / Class 93)']
  ],
  'malaysia-ets-class-94': [
    ['Manufacturer', 'CRRC Zhuzhou & Batu Gajah'],
    ['Fleet', '10 6-car sets (60 cars)'],
    ['Gauge', '1,000 mm metre gauge'],
    ['Electrification', '25 kV 50 Hz AC'],
    ['Entered Service', '30 Aug 2025 (all 10 in service as of Feb 2026)'],
    ['Photo Credit', 'Wikimedia Commons'],
    ['Video', 'To be filmed / explored'],
    ['Reference', 'Wikipedia (KTM ETS / Class 94)']
  ],
  'singapore-c151': [
    ['Manufacturer', 'Kawasaki Heavy Industries'],
    ['Fleet', '66 6-car sets'],
    ['Gauge', '1,435 mm'],
    ['Electrification', '750 V DC third rail'],
    ['Service Span', '1987–Sept 2025']
  ],
  'singapore-c651': [
    ['Manufacturer', 'Siemens'],
    ['Fleet', '19 6-car sets'],
    ['Gauge', '1,435 mm'],
    ['Electrification', '750 V DC third rail'],
    ['Service Span', '1995–2024']
  ],
  'singapore-c751b': [
    ['Manufacturer', 'Kawasaki Heavy Industries & Nippon Sharyo'],
    ['Fleet', '21 6-car sets'],
    ['Gauge', '1,435 mm'],
    ['Electrification', '750 V DC third rail'],
    ['Service Span', '2000–2024']
  ],
  'singapore-c151a': [
    ['Manufacturer', 'Kawasaki Heavy Industries & CSR Qingdao Sifang'],
    ['Fleet', '35 6-car sets'],
    ['Gauge', '1,435 mm'],
    ['Electrification', '750 V DC third rail'],
    ['Entered Service', '2011']
  ],
  'singapore-c151b': [
    ['Manufacturer', 'Kawasaki Heavy Industries & CSR Qingdao Sifang'],
    ['Fleet', '45 6-car sets'],
    ['Gauge', '1,435 mm'],
    ['Electrification', '750 V DC third rail'],
    ['Entered Service', '2017']
  ],
  'singapore-c151b-phm': [
    ['Trainset', '649/650'],
    ['Upgrade', 'Smart diagnostic & Predictive Health Monitoring (PHM) sensors'],
    ['Return to Service', '21 June 2026'],
    ['Reference', 'SGTrains Blog & Land Transport Guru']
  ],
  'singapore-c151c': [
    ['Manufacturer', 'Kawasaki Heavy Industries & CRRC Qingdao Sifang'],
    ['Fleet', '12 6-car sets'],
    ['Gauge', '1,435 mm'],
    ['Electrification', '750 V DC third rail'],
    ['Entered Service', '2018']
  ],
  'singapore-r151': [
    ['Manufacturer', 'Alstom (formerly Bombardier)'],
    ['Fleet', '106 6-car sets (636 cars)'],
    ['Gauge', '1,435 mm'],
    ['Electrification', '750 V DC third rail'],
    ['Features', 'Liquid-cooled motors, self-test diagnostic systems, panoramic windows']
  ],
  'singapore-bplrt-c801': [
    ['Manufacturer', 'Adtranz / Bombardier Transportation'],
    ['Fleet', '19 cars'],
    ['System', 'Automated People Mover (rubber-tyred on concrete guideway)'],
    ['Electrification', '600 V AC three-phase'],
    ['Service Span', 'Nov 1999–2024'],
    ['References', 'SGTrains, Land Transport Guru, Wikipedia']
  ],
  'singapore-bplrt-c801a': [
    ['Manufacturer', 'Bombardier Transportation'],
    ['Fleet', '13 cars'],
    ['System', 'Automated People Mover'],
    ['Electrification', '600 V AC three-phase'],
    ['Entered Service', 'Nov 2014'],
    ['References', 'SGTrains, Land Transport Guru, Wikipedia']
  ],
  'singapore-bplrt-c801b': [
    ['Manufacturer', 'Alstom (formerly Bombardier)'],
    ['Fleet', '19 cars'],
    ['System', 'Automated People Mover (Innovia APM 300R)'],
    ['Electrification', '600 V AC three-phase'],
    ['Entered Service', 'Aug 2024'],
    ['Signaling', 'Alstom Cityflo 650 CBTC'],
    ['References', 'SGTrains, Land Transport Guru, Wikipedia']
  ],
  'singapore-nel-c751a': [
    ['Manufacturer', 'Alstom'],
    ['Fleet', '25 6-car sets'],
    ['Gauge', '1,435 mm'],
    ['Electrification', '1,500 V DC overhead catenary'],
    ['Entered Service', '2003'],
    ['Photo Credit', 'SGTrains'],
    ['References', 'SGTrains, Land Transport Guru, Wikipedia']
  ],
  'singapore-nel-c751c': [
    ['Manufacturer', 'Alstom / CSR Nanjing Puzhen'],
    ['Fleet', '18 6-car sets'],
    ['Gauge', '1,435 mm'],
    ['Electrification', '1,500 V DC overhead catenary'],
    ['Entered Service', '2015'],
    ['Photo Credit', 'SGTrains'],
    ['References', 'SGTrains, Land Transport Guru, Wikipedia']
  ],
  'singapore-nel-c851e': [
    ['Manufacturer', 'Alstom / CRRC Nanjing Puzhen'],
    ['Fleet', '6 6-car sets'],
    ['Gauge', '1,435 mm'],
    ['Electrification', '1,500 V DC overhead catenary'],
    ['Entered Service', '2023'],
    ['Photo Credit', 'SGTrains'],
    ['References', 'SGTrains, Land Transport Guru, Wikipedia']
  ],
  'singapore-splrt-c810': [
    ['Manufacturer', 'Mitsubishi Heavy Industries'],
    ['Fleet', '41 cars (1st gen C810, 2003) + 16 cars (C810A, 2016)'],
    ['Configuration', '1-car or 2-car coupled APM'],
    ['System', 'Rubber-tyred Automated People Mover on concrete guideway'],
    ['Electrification', '750 V DC third rail'],
    ['Photo Credit', 'SGTrains (unmodified 1-car & modified 2-car photos)'],
    ['References', 'Wikipedia, Land Transport Guru, SGTrains']
  ],
  'singapore-splrt-c810d': [
    ['Manufacturer', 'Mitsubishi Heavy Industries'],
    ['Fleet', '25 2-car trainsets (50 cars)'],
    ['System', 'Rubber-tyred Automated People Mover'],
    ['Electrification', '750 V DC third rail'],
    ['Entered Service', '2025'],
    ['References', 'Wikipedia, Land Transport Guru, SGTrains']
  ],
  'singapore-ccl-c830': [
    ['Manufacturer', 'Alstom'],
    ['Fleet', '40 3-car sets'],
    ['Gauge', '1,435 mm'],
    ['Electrification', '750 V DC third rail'],
    ['Entered Service', 'May 2009'],
    ['Photo Credit', 'SGTrains'],
    ['References', 'SGTrains, Land Transport Guru, Wikipedia']
  ],
  'singapore-ccl-c830c': [
    ['Manufacturer', 'Alstom / CSR Nanjing Puzhen'],
    ['Fleet', '24 3-car sets'],
    ['Gauge', '1,435 mm'],
    ['Electrification', '750 V DC third rail'],
    ['Entered Service', 'June 2015'],
    ['Photo Credit', 'SGTrains'],
    ['References', 'SGTrains, Land Transport Guru, Wikipedia']
  ],
  'singapore-ccl-c851e': [
    ['Manufacturer', 'Alstom / CRRC Nanjing Puzhen'],
    ['Fleet', '23 3-car sets'],
    ['Gauge', '1,435 mm'],
    ['Electrification', '750 V DC third rail'],
    ['Entered Service', '2026 (CCL6 fleet)'],
    ['Photo Credit', 'SGTrains'],
    ['References', 'SGTrains, Land Transport Guru, Wikipedia']
  ],
  'singapore-dtl-c951': [
    ['Manufacturer', 'Bombardier Transportation (now Alstom) / Changchun Railway Vehicles'],
    ['Fleet', '92 3-car sets (276 cars total across C951 & C951A)'],
    ['Gauge', '1,435 mm'],
    ['Electrification', '750 V DC third rail'],
    ['Entered Service', 'Dec 2013'],
    ['Extension Note', 'DTL3e extension to Sungei Bedok opening by 26 December 2026'],
    ['Photo Credit', 'SGTrains'],
    ['References', 'SGTrains, Land Transport Guru, Wikipedia']
  ],
  'singapore-tel-t251': [
    ['Manufacturer', 'Kawasaki Heavy Industries & CRRC Qingdao Sifang'],
    ['Fleet', '91 4-car sets (364 cars)'],
    ['Gauge', '1,435 mm'],
    ['Electrification', '750 V DC third rail'],
    ['Entered Service', 'Jan 2020'],
    ['Extension Note', 'TEL5 extension to Sungei Bedok opening by 26 December 2026'],
    ['Photo Credit', 'Land Transport Guru'],
    ['References', 'SGTrains, Land Transport Guru, Wikipedia']
  ],
  'singapore-sentosa-express': [
    ['Manufacturer', 'Hitachi'],
    ['Fleet', '6 2-car sets (12 cars)'],
    ['System', 'Straddle-beam monorail'],
    ['Electrification', '1,500 V DC'],
    ['Entered Service', 'Jan 2007'],
    ['Photo Credit', 'SGTrains'],
    ['References', 'SGTrains, Land Transport Guru, Wikipedia']
  ]
};
const rollingStockVideoLinks = {
  'malaysia-lrt-amy': [
    { label: 'Ampang Line', url: 'https://youtu.be/CQoJVzNHm9Q' },
    { label: 'Sri Petaling Line', url: 'https://youtu.be/YNssUvmQuQg' }
  ],
  'malaysia-brt-sunway': [
    { label: 'Sunway BRT', url: 'https://youtu.be/5x5_40mx60c' }
  ]
};

const bangkokFleetSpecifications = [
  { name: 'Siemens EMU-A1', sets: '35 sets', formation: '4 cars (Mc-T-T-Mc)', manufacturer: 'Siemens', service: '1999' },
  { name: 'Siemens–Bozankaya EMU-A2', sets: '22 sets', formation: '4 cars (Mc-T-T-Mc)', manufacturer: 'Siemens / Bozankaya', service: '2018' },
  { name: 'CNR Changchun EMU-B1 / B2', sets: '17 sets', formation: '4 cars (Tc-M-M-Tc)', manufacturer: 'CNR Changchun', service: '2010 / 2013' },
  { name: 'CRRC Changchun EMU-B3', sets: '24 sets', formation: '4 cars (Tc-M-M-Tc)', manufacturer: 'CRRC Changchun', service: '2018' }
];
const bangkokFleetVideos = [
  { key: 'a1', label: 'Siemens Modular Metro (EMU-A1)', url: 'https://youtu.be/jhp9n5YPmKo' },
  { key: 'a2', label: 'Siemens–Bozankaya (EMU-A2)', url: 'https://youtu.be/OHiyPYhyppg' },
  { key: 'b1b2', label: 'CNR Changchun (EMU-B1 / B2)', url: 'https://youtu.be/CU--_oJVPJA' },
  { key: 'b3', label: 'CRRC Changchun (EMU-B3)', url: 'https://youtu.be/1E2jKIlGnNI' }
];
const bangkokSlideVideoKeys = ['a2', 'b3', 'a1', 'b1b2'];
const bangkokTechnicalSpecifications = [
  ['Gauge', '1,435 mm'],
  ['Voltage', '750 V DC third rail'],
  ['Max Operating Speed', '80 km/h'],
  ['Signaling', 'Bombardier Cityflo 650 CBTC'],
  ['Car Length', '~21.5 m per car']
];

const minecraftWorldDetails = {
  'torisuka-world': [
    ['Era', 'First-generation world'],
    ['Mod Setup', 'Vanilla (no rail mods)'],
    ['Signature Landmark', 'Dual-pylon cable-stayed bridge crossing mountain valley.']
  ],
  'mtr-arabian-world': [
    ['Era', 'Second-generation world'],
    ['Mod Setup', 'Minecraft Transit Railway (MTR)'],
    ['Theme', 'Desert / Arabian-inspired metro architecture.']
  ],
  'mtr-astra': [
    ['Era', 'Third-generation world'],
    ['Mod Setup', 'Minecraft Transit Railway (MTR)'],
    ['Architecture', 'Modern glass-canopy hub station.']
  ],
  'mtr-vera': [
    ['Era', 'Latest generation (active)'],
    ['Mod Setup', 'Minecraft Transit Railway (MTR)'],
    ['Highlight', 'Sweeping curved coastal viaduct bordering mountain cliffs.']
  ]
};

const minecraftStructureBuilds = [
  {
    category: 'elevated-stations',
    categoryLabel: 'Elevated Stations',
    title: 'Gold Line Elevated Station',
    structureId: 'minecraft:gold_line_elevated_x_v2_',
    summary: 'Two-level elevated metro station with white concrete frame, platform screen doors, roundel signage, and glazed concourse corridor.',
    images: [
      { label: 'Exterior', src: 'assets/minecraft/builds/photo_5_2026-12-23_19-45-02.jpg' },
      { label: 'Interior', src: 'assets/minecraft/builds/photo_15_2026-12-23_19-45-02.jpg' }
    ]
  },
  {
    category: 'elevated-stations',
    categoryLabel: 'Elevated Stations',
    title: 'Elevated Metro Station — Side Platform',
    structureId: 'minecraft:elevated_station_metro_side_z1_',
    summary: 'Curved glass-canopy elevated station featuring yellow structural banding, overhead strip lighting, and side platforms.',
    images: [
      { label: 'Exterior', src: 'assets/minecraft/builds/photo_6_2026-12-23_19-45-02.jpg' },
      { label: 'Interior', src: 'assets/minecraft/builds/photo_16_2026-12-23_19-45-02.jpg' }
    ]
  },
  {
    category: 'tram-depot',
    categoryLabel: 'Tram & Depot',
    title: 'Alicia Tram Elevated Station — Type 2 Z1',
    structureId: 'minecraft:alicia_tram_elevated_two_z1',
    summary: 'Elevated tram stop with dark pillar colonnade, sloped white canopy roof, dual tracks, and hanging display screens.',
    images: [
      { label: 'Exterior', src: 'assets/minecraft/builds/photo_7_2026-12-23_19-45-02.jpg' },
      { label: 'Interior', src: 'assets/minecraft/builds/photo_18_2026-12-23_19-45-02.jpg' }
    ]
  },
  {
    category: 'tram-depot',
    categoryLabel: 'Tram & Depot',
    title: 'Alicia Tram Elevated Station — Type 2 X1.1 Module',
    structureId: 'minecraft:alicia_tram_elevated_two_x1.1_',
    summary: 'Structure-void template module (part 1.1) for the elevated tram station span.',
    images: [{ label: 'Template Module', src: 'assets/minecraft/builds/photo_25_2026-12-23_19-45-02.jpg' }]
  },
  {
    category: 'tram-depot',
    categoryLabel: 'Tram & Depot',
    title: 'Alicia Tram Elevated Station — Type 2 X1.2 Module',
    structureId: 'minecraft:alicia_tram_elevated_two_x1.2_',
    summary: 'Structure-void template module (part 1.2) extending the elevated tram station canopy and pillars.',
    images: [{ label: 'Template Module', src: 'assets/minecraft/builds/photo_24_2026-12-23_19-45-02.jpg' }]
  },
  {
    category: 'tram-depot',
    categoryLabel: 'Tram & Depot',
    title: 'Alicia Tram Elevated Station — Type 2 X1 v2',
    structureId: 'minecraft:alicia_tram_elevated_two_x1_v2',
    summary: 'Updated elevated tram station featuring dual tracks, yellow platform edge lines, overhead strip lighting, and hanging display screens.',
    images: [
      { label: 'Interior', src: 'assets/minecraft/builds/photo_27_2026-12-23_19-45-02.jpg' },
      { label: 'Exterior / Bounds', src: 'assets/minecraft/builds/photo_26_2026-12-23_19-45-02.jpg' }
    ]
  },
  {
    category: 'tram-depot',
    categoryLabel: 'Tram & Depot',
    title: 'Alicia Tram Elevated Station — Type 4',
    structureId: 'minecraft:alicia_tram_elevated_four_x1',
    summary: 'Wide elevated tram station featuring teal-accented arched roof trussing and open skylight platform.',
    images: [
      { label: 'Exterior', src: 'assets/minecraft/builds/photo_8_2026-12-23_19-45-02.jpg' },
      { label: 'Interior', src: 'assets/minecraft/builds/photo_17_2026-12-23_19-45-02.jpg' }
    ]
  },
  {
    category: 'tram-depot',
    categoryLabel: 'Tram & Depot',
    title: 'Train Depot 1',
    structureId: 'minecraft:train_depot_1_',
    summary: 'Covered stabling and maintenance depot with granite pillars, iron-bar gridded roof, and interior inspection bay.',
    images: [
      { label: 'Exterior', src: 'assets/minecraft/builds/photo_9_2026-12-23_19-45-02.jpg' },
      { label: 'Interior', src: 'assets/minecraft/builds/photo_19_2026-12-23_19-45-02.jpg' }
    ]
  },
  {
    category: 'underground-stations',
    categoryLabel: 'Underground Stations',
    title: 'Underground Station Entrance / Exit',
    structureId: 'minecraft:underground_station_entrance',
    summary: 'Compact stepped concrete surface entrance/exit with overhead skylights, lift shaft doors, info kiosk, and station signage.',
    images: [
      { label: 'Exterior / Top-Down', src: 'assets/minecraft/builds/photo_4_2026-12-23_19-45-02.jpg' },
      { label: 'Interior', src: 'assets/minecraft/builds/photo_21_2026-12-23_19-45-02.jpg' }
    ]
  },
  {
    category: 'underground-stations',
    categoryLabel: 'Underground Stations',
    title: 'Underground Station — Island Platform',
    structureId: 'minecraft:underground_station_island_z1_',
    summary: 'Full underground island-platform station box shell ready for subterranean placement.',
    images: [{ label: 'Exterior', src: 'assets/minecraft/builds/photo_10_2026-12-23_19-45-02.jpg' }]
  },
  {
    category: 'underground-stations',
    categoryLabel: 'Underground Stations',
    title: 'Underground Station — Side Platform X1',
    structureId: 'minecraft:underground_station_side_x1_',
    summary: 'Sandstone-clad side-platform underground station box with track portal opening.',
    images: [{ label: 'Exterior', src: 'assets/minecraft/builds/photo_11_2026-12-23_19-45-02.jpg' }]
  },
  {
    category: 'underground-stations',
    categoryLabel: 'Underground Stations',
    title: 'Underground Station — Side Platform Z1 v2 A',
    structureId: 'minecraft:underground_station_side_z1_v2_a',
    summary: 'Dual-line side-platform underground box marked with color-coded A/E portal signage.',
    images: [{ label: 'Exterior', src: 'assets/minecraft/builds/photo_12_2026-12-23_19-45-02.jpg' }]
  },
  {
    category: 'underground-stations',
    categoryLabel: 'Underground Stations',
    title: 'Underground Station — Side Platform Z1 v2',
    structureId: 'minecraft:underground_station_side_z1_v2',
    summary: 'Extended side-platform underground station box shell with stairwell portal and red-walled platform interior.',
    images: [
      { label: 'Exterior', src: 'assets/minecraft/builds/photo_13_2026-12-23_19-45-02.jpg' },
      { label: 'Interior', src: 'assets/minecraft/builds/photo_20_2026-12-23_19-45-02.jpg' }
    ]
  }
];

const torisukaWorldPois = [
  {
    category: 'stations-towns',
    categoryLabel: 'Stations & Towns',
    title: 'Spawn — Tori Island',
    summary: 'Starting hub on Tori Island featuring a timber elevated station overlooking the coastal forest and distant mountains.',
    images: [
      { src: 'assets/minecraft/torisuka-pois/spawn - tori island.jpg', caption: 'Elevated Station & Forest Approach' },
      { src: 'assets/minecraft/torisuka-pois/spawn - tori island2.jpg', caption: 'Timber Station Platform Close-up' }
    ]
  },
  {
    category: 'stations-towns',
    categoryLabel: 'Stations & Towns',
    title: 'Mushroom City',
    summary: 'Aerial view of the elevated wooden rail loop encircling a bustling mushroom island settlement.',
    images: [{ src: 'assets/minecraft/torisuka-pois/mushroom city.jpg' }]
  },
  {
    category: 'stations-towns',
    categoryLabel: 'Stations & Towns',
    title: 'Zara City',
    summary: 'Cliffside village station linked by high-pier viaducts spanning steep canyon terrain.',
    images: [{ src: 'assets/minecraft/torisuka-pois/zara city.jpg' }]
  },
  {
    category: 'stations-towns',
    categoryLabel: 'Stations & Towns',
    title: 'Sakurazane',
    summary: 'Pink-glass station tower tucked into a cherry blossom grove overlooking the water.',
    images: [{ src: 'assets/minecraft/torisuka-pois/sakurazane.jpg' }]
  },
  {
    category: 'stations-towns',
    categoryLabel: 'Stations & Towns',
    title: 'Mt. Erika',
    summary: 'High-altitude snowy mountain settlement served by a cliffside minecart rail climb.',
    images: [{ src: 'assets/minecraft/torisuka-pois/mt. erika.jpg' }]
  },
  {
    category: 'stations-towns',
    categoryLabel: 'Stations & Towns',
    title: 'Arieston',
    summary: 'Grand white arched viaduct station soaring above a desert village and river crossing.',
    images: [{ src: 'assets/minecraft/torisuka-pois/arieston.jpg' }]
  },
  {
    category: 'stations-towns',
    categoryLabel: 'Stations & Towns',
    title: 'Teraville South Interchange',
    summary: 'Cutaway underground view showcasing the deep subterranean rail interchange beneath the hills.',
    images: [{ src: 'assets/minecraft/torisuka-pois/teraville south interchange.jpg' }]
  },
  {
    category: 'stations-towns',
    categoryLabel: 'Stations & Towns',
    title: 'Robin Island Station',
    summary: 'Cutaway view of a deep vertical stone-and-glass elevator/stair shaft connecting surface forest terrain to the underground rail line.',
    images: [{ src: 'assets/minecraft/torisuka-pois/robin island station.jpg' }]
  },
  {
    category: 'stations-towns',
    categoryLabel: 'Stations & Towns',
    title: 'Stellaton',
    summary: 'Scenic hillside village flanked by a white arch rail bridge and a teal-and-brown suspension bridge with snowy peaks beyond.',
    images: [{ src: 'assets/minecraft/torisuka-pois/stellaton.jpg' }]
  },
  {
    category: 'bridges-viaducts',
    categoryLabel: 'Bridges & Viaducts',
    title: 'Muskin River Bridge',
    summary: 'Stone-pillar viaduct crossing the river toward desert and badlands terrain.',
    images: [{ src: 'assets/minecraft/torisuka-pois/muskin river bridge.jpg' }]
  },
  {
    category: 'bridges-viaducts',
    categoryLabel: 'Bridges & Viaducts',
    title: 'Saloni Point',
    summary: 'Elevated timber rail viaducts curving across forested coastal cliffs and ravines.',
    images: [{ src: 'assets/minecraft/torisuka-pois/saloni point.jpg' }]
  },
  {
    category: 'bridges-viaducts',
    categoryLabel: 'Bridges & Viaducts',
    title: 'Keiko-Doukutsu Sakura Bridge',
    summary: 'Covered rail bridge spanning the river beneath sheer cliffs topped with cherry trees.',
    images: [{ src: 'assets/minecraft/torisuka-pois/keiko-doukutsu sakura bridge.jpg' }]
  },
  {
    category: 'bridges-viaducts',
    categoryLabel: 'Bridges & Viaducts',
    title: 'Omega Bridge',
    summary: 'Colorful dual-tower suspension bridge crossing a badlands river valley.',
    images: [{ src: 'assets/minecraft/torisuka-pois/omega bridge.jpg' }]
  },
  {
    category: 'bridges-viaducts',
    categoryLabel: 'Bridges & Viaducts',
    title: 'Teraville Bridge',
    summary: 'Twin-pylon cable-stayed bridge lit by beacon beams spanning the wide harbor.',
    images: [{ src: 'assets/minecraft/torisuka-pois/teraville.jpg' }]
  },
  {
    category: 'bridges-viaducts',
    categoryLabel: 'Bridges & Viaducts',
    title: 'Yarra Valley Bridge',
    summary: 'Grand dual-pylon cable-stayed bridge topped with red and blue beacons crossing the valley between cherry groves and snowy peaks.',
    images: [{ src: 'assets/minecraft/torisuka-pois/yarra valley bridge.jpg' }]
  },
  {
    category: 'bridges-viaducts',
    categoryLabel: 'Bridges & Viaducts',
    title: 'Pela Viaduct',
    summary: 'Multi-span river viaduct combining arched white stone approaches, a lantern-lit suspension tower, and long low-level water piers.',
    images: [
      { src: 'assets/minecraft/torisuka-pois/pela viaduct1.jpg', caption: 'Arched Stone Approach' },
      { src: 'assets/minecraft/torisuka-pois/pela viaduct2.jpg', caption: 'Lantern-Lit Suspension Span' },
      { src: 'assets/minecraft/torisuka-pois/pela viaduct3.jpg', caption: 'Low-Level River Crossing' }
    ]
  },
  {
    category: 'tunnels-caverns',
    categoryLabel: 'Tunnels & Caverns',
    title: 'Muskin Tunnel',
    summary: 'Underground stone tunnel illuminated by redstone torches and powered rails.',
    images: [{ src: 'assets/minecraft/torisuka-pois/muskin tunnel.jpg' }]
  },
  {
    category: 'tunnels-caverns',
    categoryLabel: 'Tunnels & Caverns',
    title: 'Muskin Caverns',
    summary: 'Scenic underground rail route threading through massive caverns, subterranean lakes, and hanging foliage.',
    images: [
      { src: 'assets/minecraft/torisuka-pois/muskin caverns1.jpg', caption: 'Overhead Cavern Drop' },
      { src: 'assets/minecraft/torisuka-pois/muskin caverns2.jpg', caption: 'Underground Lake Ledge' },
      { src: 'assets/minecraft/torisuka-pois/muskin caverns3.jpg', caption: 'Lush Hanging Vines & Climb' },
      { src: 'assets/minecraft/torisuka-pois/muskin caverns4.jpg', caption: 'Deep Slate & Glow Lichen' }
    ]
  },
  {
    category: 'tunnels-caverns',
    categoryLabel: 'Tunnels & Caverns',
    title: 'Reikeikoku',
    summary: 'Dramatic lava-lit underground timber station cantilevered inside a deep cavern.',
    images: [{ src: 'assets/minecraft/torisuka-pois/reikeikoku.jpg' }]
  },
  {
    category: 'tunnels-caverns',
    categoryLabel: 'Tunnels & Caverns',
    title: 'Railway Spiral',
    summary: 'Helical subterranean redstone-lit rail descent leading down to the emerald/cyan core.',
    images: [{ src: 'assets/minecraft/torisuka-pois/railway spiral.jpg' }]
  },
  {
    category: 'tunnels-caverns',
    categoryLabel: 'Tunnels & Caverns',
    title: 'Pelaville Tunnel Complex',
    summary: 'Cutaway view of a multi-level underground rail tunnel junction winding beneath lush jungle terrain.',
    images: [{ src: 'assets/minecraft/torisuka-pois/pelaville tunnel complex.jpg' }]
  }
];

function createSpecificationsRows(rows) {
  return rows.map(([label, value]) => {
    const row = document.createElement('div');
    const term = document.createElement('dt');
    const description = document.createElement('dd');
    term.textContent = label;
    description.textContent = value;
    row.append(term, description);
    return row;
  });
}

function createMinecraftBuildCard(build, lightbox) {
  const card = document.createElement('article');
  const media = document.createElement('div');
  const copy = document.createElement('div');
  const meta = document.createElement('div');
  const category = document.createElement('span');
  const structureId = document.createElement('code');
  const title = document.createElement('h4');
  const summary = document.createElement('p');
  const slideTriggers = [];
  const slideButtons = [];
  let activeSlide = 0;
  card.className = 'minecraft-build-card';
  card.dataset.minecraftBuildCategory = build.category;
  media.className = 'minecraft-build-media';
  copy.className = 'minecraft-build-copy';
  meta.className = 'minecraft-build-meta';
  category.className = 'minecraft-build-category';
  category.textContent = build.categoryLabel;
  structureId.className = 'minecraft-build-id';
  structureId.textContent = build.structureId;
  title.textContent = build.title;
  summary.textContent = build.summary;
  build.images.forEach((image, index) => {
    const trigger = document.createElement('button');
    const photo = document.createElement('img');
    trigger.className = 'minecraft-build-image-trigger';
    trigger.type = 'button';
    trigger.hidden = index !== 0;
    trigger.setAttribute('aria-label', `Open ${image.label} image for ${build.title}`);
    photo.src = image.src;
    photo.alt = `${build.title} — ${image.label}`;
    photo.loading = 'lazy';
    photo.decoding = 'async';
    trigger.append(photo);
    trigger.addEventListener('click', () => openMinecraftBuildLightbox(lightbox, build, image, trigger));
    media.append(trigger);
    slideTriggers.push(trigger);
  });
  if (build.images.length > 1) {
    const controls = document.createElement('div');
    const previous = document.createElement('button');
    const switcher = document.createElement('div');
    const next = document.createElement('button');
    controls.className = 'minecraft-build-carousel-controls';
    previous.className = 'minecraft-build-arrow';
    previous.type = 'button';
    previous.setAttribute('aria-label', `Previous image of ${build.title}`);
    previous.textContent = '‹';
    switcher.className = 'minecraft-build-slide-switcher';
    switcher.setAttribute('role', 'group');
    switcher.setAttribute('aria-label', `Choose image of ${build.title}`);
    next.className = 'minecraft-build-arrow';
    next.type = 'button';
    next.setAttribute('aria-label', `Next image of ${build.title}`);
    next.textContent = '›';
    build.images.forEach((image, index) => {
      const slideButton = document.createElement('button');
      slideButton.type = 'button';
      slideButton.textContent = image.label.toUpperCase();
      slideButton.setAttribute('aria-label', `Show ${image.label} image of ${build.title}`);
      slideButton.setAttribute('aria-pressed', String(index === 0));
      slideButton.addEventListener('click', () => showSlide(index));
      switcher.append(slideButton);
      slideButtons.push(slideButton);
    });
    function showSlide(index) {
      activeSlide = (index + build.images.length) % build.images.length;
      slideTriggers.forEach((trigger, triggerIndex) => {
        trigger.hidden = triggerIndex !== activeSlide;
      });
      slideButtons.forEach((button, buttonIndex) => {
        button.setAttribute('aria-pressed', String(buttonIndex === activeSlide));
      });
    }
    previous.addEventListener('click', () => showSlide(activeSlide - 1));
    next.addEventListener('click', () => showSlide(activeSlide + 1));
    controls.append(previous, switcher, next);
    media.append(controls);
  }
  meta.append(category, structureId);
  copy.append(meta, title, summary);
  card.append(media, copy);
  return card;
}

let lastMinecraftGalleryTrigger;

function openMinecraftBuildLightbox(lightbox, build, image, trigger) {
  const category = lightbox.querySelector('.minecraft-build-lightbox-category');
  const title = lightbox.querySelector('#minecraft-build-lightbox-title');
  const structureId = lightbox.querySelector('.minecraft-build-lightbox-id');
  const description = lightbox.querySelector('#minecraft-build-lightbox-description');
  const caption = lightbox.querySelector('#minecraft-build-lightbox-caption');
  const photo = lightbox.querySelector('.minecraft-build-lightbox-image');
  category.textContent = build.categoryLabel;
  title.textContent = build.title;
  structureId.textContent = build.structureId;
  structureId.hidden = false;
  description.hidden = true;
  caption.hidden = true;
  photo.src = image.src;
  photo.alt = `${build.title} — ${image.label}`;
  lastMinecraftGalleryTrigger = trigger;
  lightbox.showModal();
}

function openTorisukaPoiLightbox(lightbox, poi, image, trigger) {
  const category = lightbox.querySelector('.minecraft-build-lightbox-category');
  const title = lightbox.querySelector('#minecraft-build-lightbox-title');
  const structureId = lightbox.querySelector('.minecraft-build-lightbox-id');
  const description = lightbox.querySelector('#minecraft-build-lightbox-description');
  const caption = lightbox.querySelector('#minecraft-build-lightbox-caption');
  const photo = lightbox.querySelector('.minecraft-build-lightbox-image');
  category.textContent = poi.categoryLabel;
  title.textContent = poi.title;
  structureId.hidden = true;
  description.textContent = poi.summary;
  description.hidden = false;
  caption.textContent = image.caption || '';
  caption.hidden = !image.caption;
  photo.src = image.src;
  photo.alt = image.caption ? `${poi.title} — ${image.caption}` : poi.title;
  lastMinecraftGalleryTrigger = trigger;
  lightbox.showModal();
}

function createTorisukaPoiCard(poi, lightbox) {
  const card = document.createElement('article');
  const media = document.createElement('div');
  const trigger = document.createElement('button');
  const photo = document.createElement('img');
  const caption = document.createElement('p');
  const copy = document.createElement('div');
  const category = document.createElement('span');
  const title = document.createElement('h4');
  const summary = document.createElement('p');
  let activeSlide = 0;
  let slideDots = [];

  card.className = 'torisuka-poi-card';
  card.dataset.torisukaPoiCategory = poi.category;
  media.className = 'torisuka-poi-media';
  trigger.className = 'torisuka-poi-image-trigger';
  trigger.type = 'button';
  photo.loading = 'lazy';
  photo.decoding = 'async';
  caption.className = 'torisuka-poi-caption';
  copy.className = 'torisuka-poi-copy';
  category.className = 'torisuka-poi-category';
  category.textContent = poi.categoryLabel;
  title.textContent = poi.title;
  summary.textContent = poi.summary;
  trigger.append(photo);
  media.append(trigger);

  function showSlide(index) {
    activeSlide = (index + poi.images.length) % poi.images.length;
    const image = poi.images[activeSlide];
    photo.src = image.src;
    photo.alt = image.caption ? `${poi.title} — ${image.caption}` : poi.title;
    trigger.setAttribute('aria-label', `Open ${poi.title}${image.caption ? ` — ${image.caption}` : ''} image`);
    caption.textContent = image.caption || '';
    caption.hidden = !image.caption;
    slideDots.forEach((dot, dotIndex) => {
      dot.setAttribute('aria-pressed', String(dotIndex === activeSlide));
    });
  }

  trigger.addEventListener('click', () => openTorisukaPoiLightbox(lightbox, poi, poi.images[activeSlide], trigger));
  if (poi.images.length > 1) {
    const controls = document.createElement('div');
    const previous = document.createElement('button');
    const dots = document.createElement('div');
    const next = document.createElement('button');
    controls.className = 'torisuka-poi-carousel-controls';
    previous.className = 'torisuka-poi-arrow';
    previous.type = 'button';
    previous.setAttribute('aria-label', `Previous image of ${poi.title}`);
    previous.textContent = '‹';
    dots.className = 'torisuka-poi-dots';
    dots.setAttribute('role', 'group');
    dots.setAttribute('aria-label', `Choose image of ${poi.title}`);
    next.className = 'torisuka-poi-arrow';
    next.type = 'button';
    next.setAttribute('aria-label', `Next image of ${poi.title}`);
    next.textContent = '›';
    slideDots = poi.images.map((image, index) => {
      const dot = document.createElement('button');
      dot.className = 'torisuka-poi-dot';
      dot.type = 'button';
      dot.setAttribute('aria-label', `Show ${image.caption} image of ${poi.title}`);
      dot.setAttribute('aria-pressed', String(index === activeSlide));
      dot.addEventListener('click', () => showSlide(index));
      dots.append(dot);
      return dot;
    });
    previous.addEventListener('click', () => showSlide(activeSlide - 1));
    next.addEventListener('click', () => showSlide(activeSlide + 1));
    controls.append(previous, dots, next);
    media.append(controls);
  }
  showSlide(0);
  copy.append(category, title, summary);
  card.append(media, caption, copy);
  return card;
}

const minecraftBuildGrid = document.getElementById('minecraft-build-grid');
const minecraftBuildLightbox = document.getElementById('minecraft-build-lightbox');
if (minecraftBuildGrid && minecraftBuildLightbox) {
  minecraftBuildGrid.replaceChildren(...minecraftStructureBuilds.map(build => createMinecraftBuildCard(build, minecraftBuildLightbox)));
  const buildFilters = document.querySelectorAll('[data-minecraft-build-filter]');
  const buildCards = Array.from(minecraftBuildGrid.querySelectorAll('.minecraft-build-card'));
  buildFilters.forEach(filter => {
    filter.addEventListener('click', () => {
      const selectedCategory = filter.dataset.minecraftBuildFilter;
      buildFilters.forEach(button => {
        button.setAttribute('aria-pressed', String(button === filter));
      });
      buildCards.forEach(card => {
        card.hidden = selectedCategory !== 'all' && card.dataset.minecraftBuildCategory !== selectedCategory;
      });
    });
  });

  const torisukaPoiSection = document.querySelector('.torisuka-poi-section');
  const torisukaPoiGrid = torisukaPoiSection?.querySelector('#torisuka-poi-grid');
  if (torisukaPoiSection && torisukaPoiGrid) {
    torisukaPoiGrid.replaceChildren(...torisukaWorldPois.map(poi => createTorisukaPoiCard(poi, minecraftBuildLightbox)));
    const poiFilters = Array.from(torisukaPoiSection.querySelectorAll('[data-torisuka-poi-filter]'));
    const poiCards = Array.from(torisukaPoiGrid.querySelectorAll('.torisuka-poi-card'));
    poiFilters.forEach(filter => {
      filter.addEventListener('click', () => {
        const selectedCategory = filter.dataset.torisukaPoiFilter;
        poiFilters.forEach(button => {
          button.setAttribute('aria-pressed', String(button === filter));
        });
        poiCards.forEach(card => {
          card.hidden = selectedCategory !== 'all' && card.dataset.torisukaPoiCategory !== selectedCategory;
        });
      });
    });
  }

  const lightboxClose = minecraftBuildLightbox.querySelector('.minecraft-build-lightbox-close');
  lightboxClose.addEventListener('click', () => minecraftBuildLightbox.close());
  minecraftBuildLightbox.addEventListener('click', event => {
    if (event.target === minecraftBuildLightbox) minecraftBuildLightbox.close();
  });
  minecraftBuildLightbox.addEventListener('close', () => {
    if (lastMinecraftGalleryTrigger) lastMinecraftGalleryTrigger.focus();
  });
}

document.querySelectorAll('[data-carousel]').forEach(carousel => {
  const slides = Array.from(carousel.querySelectorAll('.bts-carousel-slide'));
  const dots = Array.from(carousel.closest('.rolling-stock-card').querySelectorAll('.bts-carousel-dots button'));
  const caption = carousel.querySelector('[data-carousel-caption]');
  const videoLink = carousel.closest('.rolling-stock-card').querySelector('[data-bts-video-link]');
  const captions = [
    'Siemens–Bozankaya EMU-A2 — 22 sets, entered service 2018',
    'CRRC Changchun EMU-B3 — 24 sets, entered service 2018–2019',
    'Siemens Modular Metro EMU-A1 — 35 sets, entered service 1999',
    'CNR Changchun EMU-B1 / B2 — 17 sets, entered service 2010–2014'
  ];
  let activeIndex = 0;
  let rotationTimer;

  function showSlide(index) {
    activeIndex = (index + slides.length) % slides.length;
    slides.forEach((slide, slideIndex) => {
      const isActive = slideIndex === activeIndex;
      slide.classList.toggle('is-active', isActive);
      slide.setAttribute('aria-hidden', String(!isActive));
    });
    dots.forEach((dot, dotIndex) => dot.setAttribute('aria-pressed', String(dotIndex === activeIndex)));
    caption.textContent = captions[activeIndex];
    const activeVideo = bangkokFleetVideos.find(video => video.key === bangkokSlideVideoKeys[activeIndex]);
    videoLink.href = activeVideo.url;
    videoLink.textContent = `Watch ${activeVideo.label} on YouTube`;
  }

  function stopRotation() {
    window.clearInterval(rotationTimer);
    rotationTimer = undefined;
  }

  function startRotation() {
    if (rotationTimer || document.hidden || carousel.matches(':hover') || carousel.contains(document.activeElement) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    rotationTimer = window.setInterval(() => showSlide(activeIndex + 1), 4000);
  }

  function restartRotation() {
    stopRotation();
    startRotation();
  }

  carousel.querySelector('.bts-carousel-previous').addEventListener('click', () => {
    showSlide(activeIndex - 1);
    restartRotation();
  });
  carousel.querySelector('.bts-carousel-next').addEventListener('click', () => {
    showSlide(activeIndex + 1);
    restartRotation();
  });
  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      showSlide(index);
      restartRotation();
    });
  });
  carousel.addEventListener('pointerenter', stopRotation);
  carousel.addEventListener('pointerleave', startRotation);
  carousel.addEventListener('focusin', stopRotation);
  carousel.addEventListener('focusout', event => {
    if (!carousel.contains(event.relatedTarget)) startRotation();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopRotation();
    else if (!carousel.matches(':hover') && !carousel.contains(document.activeElement)) startRotation();
  });
  startRotation();
});

document.querySelectorAll('[data-splrt-carousel]').forEach(carousel => {
  const card = carousel.closest('.rolling-stock-card');
  const slides = Array.from(carousel.querySelectorAll('.bts-carousel-slide'));
  const dots = Array.from(card.querySelectorAll('.bts-carousel-dots button'));
  const captions = [
    '1-Car Configuration (Single Unit #37) · Photo: SGTrains',
    '2-Car Coupled Configuration (#22 + #27) · Photo: SGTrains'
  ];
  const caption = carousel.querySelector('[data-splrt-caption]');
  let activeIndex = 0;
  let rotationTimer;

  function showSlide(index) {
    activeIndex = (index + slides.length) % slides.length;
    slides.forEach((slide, slideIndex) => {
      const isActive = slideIndex === activeIndex;
      slide.classList.toggle('is-active', isActive);
      slide.setAttribute('aria-hidden', String(!isActive));
    });
    dots.forEach((dot, dotIndex) => dot.setAttribute('aria-pressed', String(dotIndex === activeIndex)));
    caption.textContent = captions[activeIndex];
  }

  function stopRotation() {
    window.clearInterval(rotationTimer);
    rotationTimer = undefined;
  }

  function startRotation() {
    if (rotationTimer || document.hidden || card.matches(':hover') || card.contains(document.activeElement) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    rotationTimer = window.setInterval(() => showSlide(activeIndex + 1), 4000);
  }

  function restartRotation() {
    stopRotation();
    startRotation();
  }

  carousel.querySelector('.bts-carousel-previous').addEventListener('click', () => {
    showSlide(activeIndex - 1);
    restartRotation();
  });
  carousel.querySelector('.bts-carousel-next').addEventListener('click', () => {
    showSlide(activeIndex + 1);
    restartRotation();
  });
  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      showSlide(index);
      restartRotation();
    });
  });
  card.addEventListener('pointerenter', stopRotation);
  card.addEventListener('pointerleave', startRotation);
  card.addEventListener('focusin', stopRotation);
  card.addEventListener('focusout', event => {
    if (!card.contains(event.relatedTarget)) startRotation();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopRotation();
    else if (!card.matches(':hover') && !card.contains(document.activeElement)) startRotation();
  });
  startRotation();
});

document.querySelectorAll('.dubai-photo img').forEach(image => {
  const hideUnavailableImage = () => {
    if (image.naturalWidth === 0) image.hidden = true;
  };
  image.addEventListener('error', hideUnavailableImage, { once: true });
  if (image.complete) hideUnavailableImage();
});

const specificationsDialog = document.getElementById('specifications-dialog');
if (specificationsDialog) {
  const specificationsTitle = specificationsDialog.querySelector('#specifications-title');
  const specificationsEyebrow = specificationsDialog.querySelector('.specifications-topline span');
  const specificationsList = specificationsDialog.querySelector('#specifications-list');
  const specificationsDetail = specificationsDialog.querySelector('#specifications-detail');
  const specificationsClose = specificationsDialog.querySelector('.specifications-close');
  let lastSpecificationsTrigger;

  document.querySelectorAll('[data-specifications]').forEach(button => {
    button.addEventListener('click', () => {
      const card = button.closest('.rolling-stock-card');
      specificationsEyebrow.textContent = 'ROLLING STOCK / SPECIFICATIONS';
      specificationsTitle.textContent = card.querySelector('.train-card-title').textContent;
      specificationsDetail.replaceChildren();
      specificationsDetail.hidden = true;
      specificationsList.hidden = false;

      const taiwanStock = taiwanStockById.get(button.dataset.taiwanStock);
      if (taiwanStock) {
        specificationsTitle.textContent = `${taiwanStock.name} / ${taiwanStock.zh}`;
        const lineNames = taiwanStock.lines.map(code => {
          const line = taiwanStock.system.lines.find(item => item.code === code);
          return line ? `${line.code} ${line.name} / ${line.zh}` : code;
        }).join(' · ');
        const photoRow = document.createElement('div');
        const photoLabel = document.createElement('dt');
        const photoDescription = document.createElement('dd');
        photoLabel.textContent = 'Photo / 照片';
        photoDescription.append(createTaiwanPhoto(taiwanStock, true));
        photoRow.append(photoLabel, photoDescription);
        const details = [
          ['Model / 車型', `${taiwanStock.name} / ${taiwanStock.zh}`],
          ['System & line(s) / 系統與路線', `${taiwanStock.system.name} / ${taiwanStock.system.nameZh} · ${lineNames}`],
          ['Manufacturer / 製造商', taiwanStock.manufacturer],
          ['Service entry / 投入服務', taiwanStock.year],
          ['Car count / 編組車數', `${taiwanStock.cars} cars`],
          ['Exact formation / 列車編組', taiwanStock.formation],
          ['Max speed / 最高速度', taiwanStock.maxSpeed],
          ['Key specifications / 主要規格', taiwanStock.specs]
        ];
        if (taiwanStock.status) details.push(['Fleet status / 車隊狀態', taiwanStock.status]);
        const detailRows = createSpecificationsRows(details);
        const formationRow = detailRows.find(row => row.querySelector('dt').textContent === 'Exact formation / 列車編組');
        const formationDescription = formationRow.querySelector('dd');
        formationDescription.append(document.createElement('br'), createTaiwanConsist(taiwanStock));
        specificationsList.replaceChildren(photoRow, ...detailRows);
        const sourceRow = document.createElement('div');
        const sourceLabel = document.createElement('dt');
        const sourceDescription = document.createElement('dd');
        sourceLabel.textContent = 'Sources / 來源';
        sourceDescription.append(
          createTaiwanLink(getTaiwanModelUrl(taiwanStock), 'Model article · Wikipedia'),
          document.createTextNode(' · '),
          createTaiwanLink(taiwanStock.system.en, 'System · English'),
          document.createTextNode(' · '),
          createTaiwanLink(taiwanStock.system.zh, '系統 · 繁體中文')
        );
        sourceRow.append(sourceLabel, sourceDescription);
        specificationsList.append(sourceRow);
        specificationsEyebrow.textContent = 'TAIWAN EDITION / ROLLING STOCK';
        lastSpecificationsTrigger = button;
        specificationsDialog.showModal();
        return;
      }

      if (button.dataset.specifications === 'bangkok-fleet') {
        const tablist = document.createElement('div');
        tablist.className = 'specifications-tabs';
        tablist.setAttribute('role', 'tablist');
        tablist.setAttribute('aria-label', 'BTS train models');
        const panels = [];

        bangkokFleetSpecifications.forEach((model, index) => {
          const tab = document.createElement('button');
          const panel = document.createElement('section');
          const table = document.createElement('table');
          const tbody = document.createElement('tbody');
          const rows = [
            ['Fleet', model.sets],
            ['Formation', model.formation],
            ['Manufacturer', model.manufacturer],
            ['Entered service', model.service]
          ];
          tab.className = 'specifications-tab';
          tab.id = `bangkok-model-tab-${index}`;
          tab.type = 'button';
          tab.setAttribute('role', 'tab');
          tab.setAttribute('aria-controls', `bangkok-model-panel-${index}`);
          tab.setAttribute('aria-selected', String(index === 0));
          tab.tabIndex = index === 0 ? 0 : -1;
          tab.textContent = model.name;
          panel.id = `bangkok-model-panel-${index}`;
          panel.className = 'specifications-model-panel';
          panel.setAttribute('role', 'tabpanel');
          panel.setAttribute('aria-labelledby', tab.id);
          panel.hidden = index !== 0;
          table.className = 'specifications-table';
          table.append(tbody);
          rows.forEach(([label, value]) => {
            const row = document.createElement('tr');
            const heading = document.createElement('th');
            const cell = document.createElement('td');
            heading.scope = 'row';
            heading.textContent = label;
            cell.textContent = value;
            row.append(heading, cell);
            tbody.append(row);
          });
          panel.append(table);
          tab.addEventListener('click', () => {
            tablist.querySelectorAll('[role="tab"]').forEach((tabButton, tabIndex) => {
              const isSelected = tabButton === tab;
              tabButton.setAttribute('aria-selected', String(isSelected));
              tabButton.tabIndex = isSelected ? 0 : -1;
              panels[tabIndex].hidden = !isSelected;
            });
          });
          tab.addEventListener('keydown', event => {
            if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
            event.preventDefault();
            const nextIndex = (index + (event.key === 'ArrowRight' ? 1 : -1) + bangkokFleetSpecifications.length) % bangkokFleetSpecifications.length;
            tablist.children[nextIndex].focus();
            tablist.children[nextIndex].click();
          });
          tablist.append(tab);
          panels.push(panel);
        });

        const technicalHeading = document.createElement('h3');
        const technicalList = document.createElement('dl');
        const videosSection = document.createElement('section');
        const videosHeading = document.createElement('h3');
        const videosList = document.createElement('ul');
        technicalHeading.className = 'specifications-section-title';
        technicalHeading.textContent = 'Technical specifications';
        technicalList.className = 'specifications-list';
        technicalList.append(...createSpecificationsRows(bangkokTechnicalSpecifications));
        videosHeading.className = 'specifications-section-title';
        videosHeading.textContent = 'Watch Onboard Ride Videos (Sukhumvit & Silom Lines)';
        videosList.className = 'train-highlights';
        bangkokFleetVideos.forEach(video => {
          const item = document.createElement('li');
          const link = document.createElement('a');
          link.className = 'youtube-link';
          link.href = video.url;
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
          link.textContent = video.label;
          item.append(link);
          videosList.append(item);
        });
        videosSection.append(videosHeading, videosList);
        specificationsDetail.append(tablist, ...panels, videosSection, technicalHeading, technicalList);
        specificationsDetail.hidden = false;
        specificationsList.hidden = true;
        lastSpecificationsTrigger = button;
        specificationsDialog.showModal();
        return;
      }

      const sourceSpecs = card.querySelector('.train-specs');
      const rollingStockSpecs = rollingStockSpecifications[button.dataset.specifications];
      if (rollingStockSpecs) {
        specificationsList.replaceChildren(...createSpecificationsRows(rollingStockSpecs));
      } else {
        specificationsList.replaceChildren(...Array.from(sourceSpecs.children, item => item.cloneNode(true)));
      }
      const videoLinks = rollingStockVideoLinks[button.dataset.specifications] || [];
      videoLinks.forEach(video => {
        const row = document.createElement('div');
        const term = document.createElement('dt');
        const description = document.createElement('dd');
        const link = document.createElement('a');
        term.textContent = `${video.label} Video`;
        link.className = 'youtube-link';
        link.href = video.url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.textContent = 'Watch on YouTube';
        description.append(link);
        row.append(term, description);
        specificationsList.append(row);
      });
      if (button.dataset.videoUrl) {
        const row = document.createElement('div');
        const term = document.createElement('dt');
        const description = document.createElement('dd');
        const link = document.createElement('a');
        term.textContent = 'Video';
        link.className = 'youtube-link';
        link.href = button.dataset.videoUrl;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.textContent = 'Watch on YouTube';
        description.append(link);
        row.append(term, description);
        specificationsList.append(row);
      }
      lastSpecificationsTrigger = button;
      specificationsDialog.showModal();
    });
  });

  document.querySelectorAll('[data-minecraft-details]').forEach(button => {
    button.addEventListener('click', () => {
      const card = button.closest('.minecraft-world-card');
      const worldDetails = minecraftWorldDetails[button.dataset.minecraftDetails];
      if (!worldDetails) throw new Error(`Unknown Minecraft world details: ${button.dataset.minecraftDetails}`);
      specificationsEyebrow.textContent = 'MINECRAFT WORLD / DETAILS';
      specificationsTitle.textContent = card.querySelector('.minecraft-world-title').textContent;
      specificationsDetail.replaceChildren();
      specificationsDetail.hidden = true;
      specificationsList.hidden = false;
      specificationsList.replaceChildren(...createSpecificationsRows(worldDetails));
      lastSpecificationsTrigger = button;
      specificationsDialog.showModal();
    });
  });

  specificationsClose.addEventListener('click', () => specificationsDialog.close());
  specificationsDialog.addEventListener('click', event => {
    if (event.target === specificationsDialog) specificationsDialog.close();
  });
  specificationsDialog.addEventListener('close', () => {
    if (lastSpecificationsTrigger) lastSpecificationsTrigger.focus();
  });
}

const systemMapCollections = {
  dubai: {
    maps: [{ label: 'Dubai', title: 'Dubai Rail Network Map', src: 'assets/maps/dubai-map.png' }]
  },
  bangkok: {
    maps: [{ label: 'Bangkok', title: 'Bangkok Rail Network Map', src: 'assets/maps/bangkok-map.png' }]
  },
  malaysia: {
    maps: [{ label: 'Klang Valley', title: 'Klang Valley Integrated Transit System Map', src: 'assets/maps/kl-map.png' }]
  },
  singapore: {
    maps: [{ label: 'Singapore', title: 'Singapore Rail Network Map', src: 'assets/maps/singapore-map.png' }]
  },
  minecraft: {
    showTabs: true,
    maps: [
      { label: 'MTR Arabian World', title: 'MTR ARABIAN WORLD — METRO & TRAM NETWORK', src: 'assets/minecraft/maps/mtr-arabian-world-map.svg' },
      { label: 'MTR Astra', title: 'MTR ASTRA — METRO NETWORK', src: 'assets/minecraft/maps/mtr-astra-map.svg' }
    ]
  },
  taiwan: {
    maps: [
      { label: 'Taipei Metro', title: 'Taipei Metro Map', src: 'assets/maps/taipei-metro-map.png' },
      { label: 'Taichung Metro', title: 'Taichung Metro Map', src: 'assets/maps/taichung-metro-map.png' },
      { label: 'Kaohsiung Metro', title: 'Kaohsiung Metro Map', src: 'assets/maps/kaohsiung-metro-map.png' },
      { label: 'Taiwan Railway', title: 'Taiwan Railway Map', src: 'assets/maps/taiwan-railway-map.png' },
      { label: 'THSR (Taiwan High Speed Rail)', title: 'Taiwan High Speed Rail Map', src: 'assets/maps/thsr-map.png' }
    ]
  }
};

const systemMapDialog = document.getElementById('system-map-dialog');
if (systemMapDialog) {
  const systemMapTitle = systemMapDialog.querySelector('#system-map-title');
  const systemMapTabs = systemMapDialog.querySelector('#system-map-tabs');
  const systemMapImage = systemMapDialog.querySelector('#system-map-image');
  const systemMapVisual = systemMapDialog.querySelector('#system-map-visual');
  const systemMapPanViewport = systemMapDialog.querySelector('#system-map-pan-viewport');
  const systemMapPanMap = systemMapDialog.querySelector('#system-map-pan-map');
  const systemMapPanToolbar = systemMapDialog.querySelector('#system-map-pan-toolbar');
  const systemMapZoomLevel = systemMapDialog.querySelector('#system-map-zoom-level');
  const systemMapFallback = systemMapDialog.querySelector('#system-map-fallback');
  const systemMapFullResolution = systemMapDialog.querySelector('#system-map-full-resolution');
  const systemMapClose = systemMapDialog.querySelector('.system-map-close');
  const minMapZoom = 0.7;
  const maxMapZoom = 3.5;
  let mapZoom = 1;
  let mapFitZoom = 1;
  let mapTranslateX = 0;
  let mapTranslateY = 0;
  let mapBaseWidth = 0;
  let mapBaseHeight = 0;
  let mapPanReady = false;
  let mapDrag = null;
  let mapPinch = null;
  const mapPointers = new Map();
  let activeSystemMapCollection;
  let lastSystemMapTrigger;

  function clampMapPosition(position, scaledSize, viewportSize) {
    if (scaledSize <= viewportSize) return (viewportSize - scaledSize) / 2;
    const inset = Math.min(48, viewportSize * 0.12);
    return Math.max(viewportSize - scaledSize + inset, Math.min(inset, position));
  }

  function updateMapTransform() {
    if (!mapPanReady) return;
    const viewportWidth = systemMapPanViewport.clientWidth;
    const viewportHeight = systemMapPanViewport.clientHeight;
    mapTranslateX = clampMapPosition(mapTranslateX, mapBaseWidth * mapZoom, viewportWidth);
    mapTranslateY = clampMapPosition(mapTranslateY, mapBaseHeight * mapZoom, viewportHeight);
    systemMapPanMap.style.transform = `translate(${mapTranslateX}px, ${mapTranslateY}px) scale(${mapZoom})`;
    systemMapZoomLevel.value = `${mapZoom.toFixed(1)}×`;
    systemMapZoomLevel.textContent = systemMapZoomLevel.value;
    systemMapPanMap.contentWindow?.postMessage({ type: 'mtr-astra-view', zoom: mapZoom }, '*');
  }

  function getMapFitZoom() {
    return Math.max(minMapZoom, Math.min(
      1,
      systemMapPanViewport.clientWidth / mapBaseWidth,
      systemMapPanViewport.clientHeight / mapBaseHeight
    ));
  }

  function resetMapPanZoom() {
    mapBaseWidth = systemMapPanMap.offsetWidth;
    mapBaseHeight = systemMapPanMap.offsetHeight;
    if (!mapBaseWidth || !mapBaseHeight) return;
    mapPanReady = true;
    mapFitZoom = getMapFitZoom();
    mapZoom = mapFitZoom;
    mapTranslateX = (systemMapPanViewport.clientWidth - mapBaseWidth * mapZoom) / 2;
    mapTranslateY = (systemMapPanViewport.clientHeight - mapBaseHeight * mapZoom) / 2;
    updateMapTransform();
  }

  function zoomMapAt(nextZoom, x, y) {
    if (!mapPanReady) return;
    const boundedZoom = Math.max(minMapZoom, Math.min(maxMapZoom, nextZoom));
    const mapX = (x - mapTranslateX) / mapZoom;
    const mapY = (y - mapTranslateY) / mapZoom;
    mapZoom = boundedZoom;
    mapTranslateX = x - mapX * mapZoom;
    mapTranslateY = y - mapY * mapZoom;
    updateMapTransform();
  }

  function zoomMapBy(factor) {
    zoomMapAt(mapZoom * factor, systemMapPanViewport.clientWidth / 2, systemMapPanViewport.clientHeight / 2);
  }

  function mapPointerPosition(message) {
    const factorX = message.local ? mapBaseWidth / message.width : 1;
    const factorY = message.local ? mapBaseHeight / message.height : 1;
    return { x: message.x * factorX, y: message.y * factorY, local: message.local, factorX, factorY };
  }

  function setMapDragging(isDragging) {
    systemMapPanViewport.classList.toggle('is-panning', isDragging);
    systemMapPanMap.classList.toggle('is-panning', isDragging);
    systemMapPanMap.contentWindow?.postMessage({ type: 'mtr-astra-pan-state', dragging: isDragging }, '*');
  }

  function beginMapPointer(pointerId, message) {
    const position = mapPointerPosition(message);
    mapPointers.set(pointerId, position);
    if (mapPointers.size === 1) {
      mapPinch = null;
      mapDrag = {
        pointerId,
        x: position.x,
        y: position.y,
        translateX: mapTranslateX,
        translateY: mapTranslateY,
        zoom: mapZoom,
        local: position.local
      };
      setMapDragging(true);
      return;
    }

    const points = Array.from(mapPointers.values()).slice(0, 2);
    if (points[0].local !== points[1].local) return;
    const midpointX = (points[0].x + points[1].x) / 2;
    const midpointY = (points[0].y + points[1].y) / 2;
    const distance = Math.hypot(points[0].x - points[1].x, points[0].y - points[1].y);
    mapDrag = null;
    mapPinch = {
      pointerIds: Array.from(mapPointers.keys()).slice(0, 2),
      midpointX,
      midpointY,
      distance: Math.max(distance, 1),
      zoom: mapZoom,
      translateX: mapTranslateX,
      translateY: mapTranslateY,
      local: points[0].local,
      anchorX: points[0].local ? midpointX : (midpointX - mapTranslateX) / mapZoom,
      anchorY: points[0].local ? midpointY : (midpointY - mapTranslateY) / mapZoom
    };
  }

  function moveMapPointer(pointerId, message) {
    if (!mapPointers.has(pointerId)) return;
    const position = mapPointerPosition(message);
    mapPointers.set(pointerId, position);
    if (mapPinch) {
      const points = mapPinch.pointerIds.map(id => mapPointers.get(id)).filter(Boolean);
      if (points.length !== 2) return;
      const midpointX = (points[0].x + points[1].x) / 2;
      const midpointY = (points[0].y + points[1].y) / 2;
      const distance = Math.max(Math.hypot(points[0].x - points[1].x, points[0].y - points[1].y), 1);
      const nextZoom = Math.max(minMapZoom, Math.min(maxMapZoom, mapPinch.zoom * distance / mapPinch.distance));
      const movementScale = mapPinch.local ? mapPinch.zoom : 1;
      const startMidpointX = mapPinch.local
        ? mapPinch.translateX + mapPinch.midpointX * mapPinch.zoom
        : mapPinch.midpointX;
      const startMidpointY = mapPinch.local
        ? mapPinch.translateY + mapPinch.midpointY * mapPinch.zoom
        : mapPinch.midpointY;
      const currentMidpointX = startMidpointX + (midpointX - mapPinch.midpointX) * movementScale;
      const currentMidpointY = startMidpointY + (midpointY - mapPinch.midpointY) * movementScale;
      mapZoom = nextZoom;
      mapTranslateX = currentMidpointX - mapPinch.anchorX * mapZoom;
      mapTranslateY = currentMidpointY - mapPinch.anchorY * mapZoom;
      updateMapTransform();
      return;
    }
    if (!mapDrag || mapDrag.pointerId !== pointerId) return;
    const movementScale = mapDrag.local ? mapDrag.zoom : 1;
    mapTranslateX = mapDrag.translateX + (position.x - mapDrag.x) * movementScale;
    mapTranslateY = mapDrag.translateY + (position.y - mapDrag.y) * movementScale;
    updateMapTransform();
  }

  function endMapPointer(pointerId) {
    mapPointers.delete(pointerId);
    if (mapPointers.size === 0) {
      mapDrag = null;
      mapPinch = null;
      setMapDragging(false);
      return;
    }
    mapPinch = null;
    const [remainingId, position] = mapPointers.entries().next().value;
    mapDrag = {
      pointerId: remainingId,
      x: position.x,
      y: position.y,
      translateX: mapTranslateX,
      translateY: mapTranslateY,
      zoom: mapZoom,
      local: position.local
    };
  }

  function handleMapWheel(event, x, y) {
    event.preventDefault();
    zoomMapAt(mapZoom * Math.exp(-event.deltaY * 0.0012), x, y);
  }

  systemMapPanMap.addEventListener('load', () => {
    if (!systemMapPanViewport.hidden) requestAnimationFrame(resetMapPanZoom);
  });
  systemMapPanMap.addEventListener('error', () => {
    systemMapPanViewport.hidden = true;
    systemMapPanToolbar.hidden = true;
    systemMapFallback.textContent = 'MTR Astra map could not be loaded.';
    systemMapFallback.hidden = false;
    systemMapFullResolution.hidden = true;
  });
  window.addEventListener('resize', () => {
    if (!mapPanReady || systemMapPanViewport.hidden) return;
    requestAnimationFrame(() => {
      const width = systemMapPanMap.offsetWidth;
      const height = systemMapPanMap.offsetHeight;
      if (!width || !height) return;
      const wasFitZoom = Math.abs(mapZoom - mapFitZoom) < 0.001;
      const nextFitZoom = Math.max(minMapZoom, Math.min(
        1,
        systemMapPanViewport.clientWidth / width,
        systemMapPanViewport.clientHeight / height
      ));
      if (wasFitZoom) {
        mapZoom = nextFitZoom;
        mapTranslateX = (systemMapPanViewport.clientWidth - width * mapZoom) / 2;
        mapTranslateY = (systemMapPanViewport.clientHeight - height * mapZoom) / 2;
      } else {
        mapTranslateX += (mapBaseWidth - width) * mapZoom / 2;
        mapTranslateY += (mapBaseHeight - height) * mapZoom / 2;
      }
      mapBaseWidth = width;
      mapBaseHeight = height;
      mapFitZoom = nextFitZoom;
      updateMapTransform();
    });
  });

  window.addEventListener('message', event => {
    if (event.source !== systemMapPanMap.contentWindow) return;
    const message = event.data;
    if (!message || typeof message !== 'object') return;
    if (message.type === 'mtr-astra-pointer-down') beginMapPointer(message.pointerId, message);
    else if (message.type === 'mtr-astra-pointer-move') moveMapPointer(message.pointerId, message);
    else if (message.type === 'mtr-astra-pointer-up') endMapPointer(message.pointerId);
    else if (message.type === 'mtr-astra-wheel') {
      const position = mapPointerPosition({ ...message, local: true });
      handleMapWheel({ deltaY: message.deltaY, preventDefault() {} }, mapTranslateX + position.x * mapZoom, mapTranslateY + position.y * mapZoom);
    } else if (message.type === 'mtr-astra-double-click') {
      const position = mapPointerPosition({ ...message, local: true });
      const x = mapTranslateX + position.x * mapZoom;
      const y = mapTranslateY + position.y * mapZoom;
      zoomMapAt(mapZoom > 1.25 ? Math.max(1, mapZoom / 1.6) : mapZoom * 1.6, x, y);
    }
  });

  systemMapPanViewport.addEventListener('wheel', event => {
    if (event.target === systemMapPanMap) return;
    const bounds = systemMapPanViewport.getBoundingClientRect();
    handleMapWheel(event, event.clientX - bounds.left, event.clientY - bounds.top);
  }, { passive: false });
  systemMapPanViewport.addEventListener('dblclick', event => {
    if (event.target === systemMapPanMap) return;
    const bounds = systemMapPanViewport.getBoundingClientRect();
    const x = event.clientX - bounds.left;
    const y = event.clientY - bounds.top;
    zoomMapAt(mapZoom > 1.25 ? Math.max(1, mapZoom / 1.6) : mapZoom * 1.6, x, y);
  });
  systemMapPanViewport.addEventListener('pointerdown', event => {
    if (event.target === systemMapPanMap || event.target.closest('.system-map-pan-toolbar')) return;
    const bounds = systemMapPanViewport.getBoundingClientRect();
    beginMapPointer(event.pointerId, {
      x: event.clientX - bounds.left,
      y: event.clientY - bounds.top,
      local: false
    });
    systemMapPanViewport.setPointerCapture(event.pointerId);
  });
  systemMapPanViewport.addEventListener('pointermove', event => {
    if (event.target === systemMapPanMap) return;
    if (!mapPointers.has(event.pointerId)) return;
    const bounds = systemMapPanViewport.getBoundingClientRect();
    moveMapPointer(event.pointerId, {
      x: event.clientX - bounds.left,
      y: event.clientY - bounds.top,
      local: false
    });
  });
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(eventName => {
    systemMapPanViewport.addEventListener(eventName, event => {
      if (event.target === systemMapPanMap) return;
      if (mapPointers.has(event.pointerId)) endMapPointer(event.pointerId);
    });
  });

  systemMapPanToolbar.addEventListener('click', event => {
    const action = event.target.closest('[data-map-action]')?.dataset.mapAction;
    if (action === 'zoom-in') zoomMapBy(1.25);
    else if (action === 'zoom-out') zoomMapBy(0.8);
    else if (action === 'reset') resetMapPanZoom();
  });

  function showSystemMap(mapIndex) {
    const tabs = Array.from(systemMapTabs.querySelectorAll('[role="tab"]'));
    const selectedMap = activeSystemMapCollection.maps[mapIndex];
    tabs.forEach((tab, index) => {
      const isSelected = index === mapIndex;
      tab.setAttribute('aria-selected', String(isSelected));
      tab.tabIndex = isSelected ? 0 : -1;
    });

    systemMapTitle.textContent = selectedMap.title;
    systemMapImage.hidden = true;
    const isSvgMap = selectedMap.src.endsWith('.svg');
    const isInteractiveMap = selectedMap.src.endsWith('mtr-astra-map.svg');
    systemMapImage.classList.toggle('system-map-image-svg', isSvgMap);
    systemMapVisual.classList.toggle('is-svg-map', isSvgMap);
    systemMapVisual.classList.toggle('is-interactive-map', isInteractiveMap);
    systemMapFallback.hidden = true;
    systemMapFullResolution.hidden = true;
    systemMapImage.alt = `${selectedMap.label} transit system map`;
    systemMapImage.dataset.mapSource = selectedMap.src;
    systemMapPanViewport.hidden = !isInteractiveMap;
    systemMapPanToolbar.hidden = !isInteractiveMap;
    systemMapPanViewport.setAttribute('aria-label', `${selectedMap.label} interactive pan and zoom viewport`);
    if (isInteractiveMap) {
      systemMapFullResolution.href = selectedMap.src;
      systemMapFullResolution.hidden = false;
      if (systemMapPanMap.dataset.mapSource !== selectedMap.src) {
        systemMapPanMap.dataset.mapSource = selectedMap.src;
        systemMapPanMap.data = selectedMap.src;
      } else {
        requestAnimationFrame(resetMapPanZoom);
      }
      return;
    }

    systemMapImage.onload = () => {
      if (systemMapImage.dataset.mapSource !== selectedMap.src) return;
      systemMapImage.hidden = false;
      systemMapFallback.hidden = true;
      systemMapFullResolution.hidden = false;
    };
    systemMapImage.onerror = () => {
      if (systemMapImage.dataset.mapSource !== selectedMap.src) return;
      systemMapImage.hidden = true;
      systemMapFallback.textContent = `${selectedMap.label} map is not available yet. Add ${selectedMap.src} to display it.`;
      systemMapFallback.hidden = false;
      systemMapFullResolution.hidden = true;
    };
    systemMapFullResolution.href = selectedMap.src;
    systemMapImage.src = selectedMap.src;
    if (systemMapImage.complete) {
      if (systemMapImage.naturalWidth > 0) systemMapImage.onload();
      else systemMapImage.onerror();
    }
  }

  document.querySelectorAll('[data-system-map]').forEach(button => {
    button.addEventListener('click', () => {
      const collection = systemMapCollections[button.dataset.systemMap];
      if (!collection) throw new Error(`Unknown system map collection: ${button.dataset.systemMap}`);
      activeSystemMapCollection = collection;
      systemMapTabs.replaceChildren();
      systemMapTabs.hidden = !collection.showTabs && collection.maps.length < 2;
      const tabs = collection.maps.map((map, index) => {
        const tab = document.createElement('button');
        tab.className = 'system-map-tab';
        tab.type = 'button';
        tab.id = `system-map-tab-${index}`;
        tab.setAttribute('role', 'tab');
        tab.setAttribute('aria-controls', 'system-map-visual');
        tab.setAttribute('aria-selected', String(index === 0));
        tab.tabIndex = index === 0 ? 0 : -1;
        tab.textContent = map.label;
        tab.addEventListener('click', () => showSystemMap(index));
        systemMapTabs.append(tab);
        return tab;
      });
      tabs.forEach((tab, index) => {
        tab.addEventListener('keydown', event => {
          if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
          event.preventDefault();
          const nextIndex = event.key === 'Home'
            ? 0
            : event.key === 'End'
              ? tabs.length - 1
              : (index + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
          tabs[nextIndex].focus();
          showSystemMap(nextIndex);
        });
      });
      lastSystemMapTrigger = button;
      showSystemMap(0);
      systemMapDialog.showModal();
    });
  });

  systemMapClose.addEventListener('click', () => systemMapDialog.close());
  systemMapDialog.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    event.preventDefault();
    systemMapDialog.close();
  });
  systemMapDialog.addEventListener('click', event => {
    if (event.target === systemMapDialog) systemMapDialog.close();
  });
  systemMapDialog.addEventListener('close', () => {
    if (lastSystemMapTrigger) lastSystemMapTrigger.focus();
  });
}

const revealElements = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  revealElements.forEach(element => observer.observe(element));
} else {
  revealElements.forEach(element => element.classList.add('visible'));
}
