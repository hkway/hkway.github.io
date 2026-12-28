// =============================================================
//  HKWay 全站設定（改名、換網域、加 AdSense 都只需改呢個檔案）
//  Single source of truth for brand, URL, author and AdSense.
// =============================================================

export const SITE = {
  // 品牌名稱：改呢度，全站標題、Logo 文字、版權、JSON-LD 都會跟住變
  name: 'HKWay',
  // 品牌副標題 / 口號
  tagline: '香港交通・過關・赴港出行實用查表',
  // 首頁及預設 meta description
  description:
    'HKWay 整理香港過關、港鐵高鐵、機場交通、巴士及天氣出行實用查表：深圳各口岸開放時間、高鐵西九龍一地兩檢、機場快綫與通宵巴士、八號風球黑雨停駛安排、港珠澳大橋金巴，以及八達通與支付寶乘車碼比較，本地居民與赴港旅客都啱用，資料交叉核對官方來源。',
  // 正式網址（無尾斜線）。轉自訂網域時改呢度，並喺 public/ 加 CNAME
  url: 'https://hkway.github.io',
  locale: 'zh-HK',
  ogLocale: 'zh_HK',
  // 聯絡電郵（聯絡我們、私隱政策會顯示）。
  contactEmail: 'vvotzs@gmail.com',
  contactUrl: 'https://github.com/hkway/hkway.github.io/issues',
  // 每頁文章數（首頁「最新」、分類、標籤、彙整分頁）
  postsPerPage: 9,
  // 預設分享圖（OG image）
  defaultOgImage: '/images/og-default.png',
  // 網站成立年份（版權用）
  foundedYear: 2026,
};

// =============================================================
//  品牌圖像（BRAND）：換品牌時換晒呢度嘅檔案路徑同 alt 就得，模板唔使改。
// =============================================================
export const BRAND = {
  logo: {
    alt: 'HKWay 香港交通・過關・赴港出行實用查表',
    desktop: { webp: '/brand/logo-header.webp', png: '/brand/logo-header.png', width: 285, height: 88 },  // ≥640px
    mobile: { webp: '/brand/logo-header-m.webp', png: '/brand/logo-header-m.png', width: 190, height: 64 }, // <640px（無口號版）
  },
  // 所有品牌檔案放 public/brand/（/favicon.ico 例外：瀏覽器會直接搵根目錄）
  icon: '/brand/icon-512.png',            // JSON-LD publisher / Organization logo、manifest 512
  icon192: '/brand/icon-192.png',         // manifest 192
  favicon32: '/brand/favicon-32.png',
  appleTouchIcon: '/brand/apple-touch-icon.png', // 180×180，實色底
  footerIcon: '/brand/icon-72.png', // 頁尾細 icon（36px 顯示）
  footerBlurb: 'HKWay 整理香港過關、港鐵高鐵、機場交通、巴士小巴同惡劣天氣出行資訊。每篇返查入境事務處、運輸署、香港天文台、港鐵、各巴士公司、港珠澳大橋管理局同八達通等官方公開資料，列明最後核對日期；車費、班次同安排以官方最新公布為準。',
};

// 頁尾連結（分類一欄自動由 CATEGORIES 生成）
export const FOOTER = {
  about: { title: '關於本站', links: [ ['關於我們', '/about/'], ['聯絡我們', '/contact/'], ['電郵訂閱', '/subscribe/'], ['文章彙整', '/archive/'], ['RSS', '/rss.xml'] ] },
  legal: { title: '法律資訊', links: [ ['私隱政策', '/privacy/'], ['免責聲明', '/disclaimer/'], ['使用條款', '/terms/'] ] }, // 「Cookie 設定」自動加喺最尾
};

// =============================================================
//  首頁（HOME）：所有首頁文案同區塊都由呢度控制，模板係通用內容版面
//  （hero → 最新（頭條＋2）→ 精選指南 → 分類區塊 → 更多文章 → 按範疇瀏覽）。
// =============================================================
export const HOME = {
  hero: {
    eyebrow: '香港過關・交通・打風出行速查',
    title: ['過關、搭車、去機場，', '時間同車費一眼查晒。'], // 每個元素一行（桌面換行）
    sub: '深圳各口岸開放時間、高鐵西九龍一地兩檢、機場快綫同通宵巴士、八號風球黑雨停駛安排、港珠澳大橋金巴、八達通同乘車碼比較——每篇對照官方同營運商最新資料，本地居民同赴港旅客都用得著。',
    note: 'HKWay 唔係政府部門、港鐵、公共交通營辦商或旅行社；車費、班次只供一般參考，以官方最新公布為準。',
    primary: { label: '瀏覽全部指南', href: '/archive/' },
    secondary: { label: '關於 HKWay', href: '/about/' },
  },
  latestTitle: '最新出行查表',
  moreTitle: '更多口岸・交通・天氣出行指南',
  moreCount: 6,
  // 精選指南（留空陣列 = 唔顯示呢個區塊）。slug = 文章檔名；icon = 24×24 SVG path（stroke 線條）。
  highlightsTitle: '出發前先睇',
  highlights: [],
  // 分類區塊：按 CATEGORIES 次序，喺「最新」以外仲有 ≥ categoryBlockMin 篇嘅分類先出（每個 3 篇）；[] = 自動，填 key 陣列 = 指定。
  categoryBlocks: [],
  categoryBlockMin: 3,
  categoryBlockMax: 3, // 最多幾多個分類區塊
  browseTitle: '按行程題目搵表',
};

// 作者（誠實編輯身份；可自由修改；slug 會成為 /author/<slug>/ 網址）
export const AUTHORS = {
  'editor': {
    name: '阿朗',
    slug: 'ah-long',
    title: 'HKWay 出行主筆',
    bio: '阿朗專寫香港口岸過關、港鐵高鐵、機場交通、巴士小巴同天氣出行題目。每篇返查入境事務處、運輸署、香港天文台、港鐵公司、城巴、九巴、龍運巴士、新大嶼山巴士、港珠澳大橋管理局同八達通等公開資料，並標明核對日期；會變動嘅收費、班次同安排會寫明「以官方最新公布為準」。阿朗唔係政府部門、交通營辦商、航空公司或旅行社職員，文章只供一般參考。',
  },
};
export const DEFAULT_AUTHOR = 'editor';

// 分類：key = 網址 slug（/category/<key>/），name = 顯示名稱
export const CATEGORIES = {
  border: {
    name: '口岸過關',
    description: '羅湖、落馬洲支線（福田）、深圳灣、蓮塘／香園圍、新皇崗、高鐵西九龍及港珠澳大橋嘅開放時間、接駁交通與過關貼士，本地居民同赴港旅客都用得著。',
    icon: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h4"/>',
  },
  rail: {
    name: '港鐵高鐵',
    description: '高鐵西九龍一地兩檢、購票改簽退票、行李規定，以及港鐵沿線與跨境車程嘅實用查表。',
    icon: '<rect x="5" y="4" width="14" height="12" rx="3"/><path d="M5 11h14M8 16l-2 4M16 16l2 4M9 19h6"/><circle cx="9" cy="8" r="1"/><circle cx="15" cy="8" r="1"/>',
  },
  airport: {
    name: '機場出境',
    description: '機場快綫、A 線與通宵 NA 機場巴士嘅車費、首尾班車同往返市區方法，包括二號客運大樓新安排。',
    icon: '<path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z"/>',
  },
  bus: {
    name: '巴士小巴',
    description: '城巴、九巴、龍運、嶼巴同專線小巴嘅口岸線、機場線與市區走線、車費同轉乘優惠。',
    icon: '<rect x="4" y="4" width="16" height="13" rx="2"/><path d="M4 10h16M8 17v2M16 17v2M8 7h8"/>',
  },
  weather: {
    name: '天氣出行',
    description: '八號風球、九號十號信號同黑色暴雨下港鐵、巴士、渡輪、機場快綫同景點嘅停駛與復駛安排。',
    icon: '<path d="M7 16a4 4 0 0 1 .5-8 5.5 5.5 0 0 1 10.5 1.5A3.5 3.5 0 0 1 17.5 16z"/><path d="M8 19l-1 2M12 19l-1 2M16 19l-1 2"/>',
  },
  local: {
    name: '本地出行',
    description: '單車徑、共享單車同本地短途出行嘅租還、收費與法例查表。',
    icon: '<circle cx="6" cy="17" r="3.5"/><circle cx="18" cy="17" r="3.5"/><path d="M6 17 L10.5 8 H15 M10.5 8 L13.5 17 M15 8 L18 17"/>',
  },
};

// =============================================================
//  Google AdSense
//  ⚠️ publisherId 留空 = 全站唔會載入任何廣告程式碼，所有廣告位都唔會輸出，
//     亦唔會產生 ads.txt。AdSense 批核後，填入 "ca-pub-XXXXXXXXXXXXXXXX"。
// =============================================================
// Google Analytics 4 + Consent Mode v2：ga4Id 留空 = 唔載入任何 GA4；填好後只喺 productionHost 上報。
export const ANALYTICS = {
  ga4Id: 'G-891S22ES4Z', // HKWay GA4（Property 571389768 / Stream 16618087134）
  productionHost: 'hkway.github.io',
  // 呢啲地區預設 denied（EEA + 英國 + 瑞士），其他地區預設 granted
  deniedRegions: ['AT','BE','BG','HR','CY','CZ','DK','EE','FI','FR','DE','GR','HU','IE','IT','LV','LT','LU','MT','NL','PL','PT','RO','SK','SI','ES','SE','IS','LI','NO','GB','CH'],
};

export const ADSENSE = {
  publisherId: '', // 例如 'ca-pub-1234567890123456'（現時刻意留空）
  slots: {
    inArticleTop: '', // 文章引言之後
    inArticleMid: '', // 文章中段（約一半 H2 位置）
    afterContent: '', // 文章完結後
    sidebar: '', // 桌面版側欄
  },
};

export const adsEnabled = () => /^ca-pub-\d{10,20}$/.test(ADSENSE.publisherId.trim());

// =============================================================
//  配色主題（THEME）
//  HKWay 主題：港鐵／口岸指示牌配色 + 月台紙感淺底，與同系列其他站嘅配色明確區分。
//    primary #1D3557 = 鐵道靛藍（頁頭頂線、標題、表格標題列；淺底 11.52:1）
//    accent  #C84B31 = 港鐵指示紅，只作裝飾／徽章／細線（淺底 4.34:1，小字用 accentInk）
//    bg      #F5F7FA = 月台灰白紙感底；alt／查表斑馬紋 #EBF0F5
//    cta     #A9361F = 深指示紅白字按鈕（白字 6.49:1 AA），hover #8A2A17、active #6E2010
// =============================================================
export const THEMES = {
  'hkway-mtr-signal': {
    label: '港鐵指示牌・月台灰白',
    primary: '#1D3557', accent: '#C84B31', bg: '#F5F7FA', alt: '#EBF0F5', zebra: '#EBF0F5',
    text: '#15213D', muted: '#4C566B',
    accentInk: '#A9361F', success: '#2E8B74', successInk: '#1D3557',
    cta: '#A9361F', ctaHover: '#8A2A17', ctaActive: '#6E2010',
    dealBg: '#EDF2F7', dealFg: '#1D3557', dealBorder: '#C6D2DF',
    tagBg: '#F9E9E5', tagFg: '#A9361F',
  },
};
// 現用主題。build 時可用環境變數 HKWAY_THEME 臨時覆蓋（只供預覽）。
export const THEME = 'hkway-mtr-signal';

// =============================================================
//  電郵訂閱（Newsletter）
//  provider 留空 = 全站唔顯示任何訂閱表格（首頁、文章尾、頁尾都唔出），
//  /subscribe/ 頁只顯示「電郵訂閱即將推出」+ RSS，並設 noindex；唔會有壞咗嘅表格。
// =============================================================
export const NEWSLETTER = {
  provider: '', // '' | 'buttondown' | 'mailerlite' | 'formspree'
  buttondown: { username: '' },
  mailerlite: { action: '' },
  formspree: { formId: '' },
  heading: '每周一封，香港過關同出行提醒',
  blurb: '口岸時間、新航線同交通安排有變，第一時間話你知。免費訂閱，隨時一撳取消。',
};

/** 根據 NEWSLETTER 設定，回傳表格設定；未設定好就回傳 null（即唔顯示表格） */
export function newsletterForm() {
  const n = NEWSLETTER;
  const p = (n.provider || '').trim();
  if (p === 'buttondown' && /^[A-Za-z0-9_-]+$/.test(n.buttondown.username.trim()))
    return { provider: p, action: `https://buttondown.com/api/emails/embed-subscribe/${n.buttondown.username.trim()}`, emailName: 'email', hidden: { embed: '1' }, mode: 'no-cors' };
  if (p === 'mailerlite' && /^https:\/\/[^\s"]+$/.test(n.mailerlite.action.trim()))
    return { provider: p, action: n.mailerlite.action.trim(), emailName: 'fields[email]', hidden: { 'ml-submit': '1', anticsrf: 'true' }, mode: 'no-cors' };
  if (p === 'formspree' && /^[A-Za-z0-9]+$/.test(n.formspree.formId.trim()))
    return { provider: p, action: `https://formspree.io/f/${n.formspree.formId.trim()}`, emailName: 'email', hidden: {}, mode: 'cors', honeypotName: '_gotcha' };
  return null;
}
