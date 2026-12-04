/* StandBy v1.9.1F Full Web Viewer Engine */
(function () {
  'use strict';

  var api = null;

  function pad2(n) { return n < 10 ? '0' + n : '' + n; }
  function escapeHtml(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function lang() {
    return (api && api.settings && api.settings.appLanguage) ? api.settings.appLanguage : 0;
  }

  function tr(en, zh, ja) {
    var l = lang();
    return l === 1 ? zh : (l === 2 ? ja : en);
  }

  var CLOCK_FONTS = [
    { name: 'System Rounded', css: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "M PLUS Rounded 1c", "Noto Sans TC", sans-serif' },
    { name: 'M PLUS Rounded (JP/EN)', css: '"M PLUS Rounded 1c", "Noto Sans TC", sans-serif' },
    { name: 'Noto Sans TC (ZH/EN)', css: '"Noto Sans TC", "M PLUS Rounded 1c", sans-serif' },
    { name: 'Orbitron Sci-Fi', css: '"Orbitron", sans-serif' },
    { name: 'Bebas Neue Tall', css: '"Bebas Neue", sans-serif' },
    { name: 'Space Grotesk', css: '"Space Grotesk", sans-serif' },
    { name: 'Playfair Serif', css: '"Playfair Display", serif' },
    { name: 'JetBrains Mono', css: '"JetBrains Mono", monospace' },
    { name: 'Oswald Condensed', css: '"Oswald", sans-serif' },
    { name: 'Cinzel Classic', css: '"Cinzel", serif' },
    { name: 'Syne Geometric', css: '"Syne", sans-serif' }
  ];

  var MAJOR_CURRENCIES = [
    { code: 'USD', flag: '🇺🇸', en: 'US Dollar', zh: '美元', ja: '米ドル' },
    { code: 'EUR', flag: '🇪🇺', en: 'Euro', zh: '歐元', ja: 'ユーロ' },
    { code: 'JPY', flag: '🇯🇵', en: 'Japanese Yen', zh: '日圓', ja: '日本円' },
    { code: 'GBP', flag: '🇬🇧', en: 'British Pound', zh: '英鎊', ja: '英ポンド' },
    { code: 'HKD', flag: '🇭🇰', en: 'Hong Kong Dollar', zh: '港幣', ja: '香港ドル' },
    { code: 'CNY', flag: '🇨🇳', en: 'Chinese Yuan', zh: '人民幣', ja: '人民元' },
    { code: 'TWD', flag: '🇹🇼', en: 'New Taiwan Dollar', zh: '新台幣', ja: '台湾ドル' },
    { code: 'AUD', flag: '🇦🇺', en: 'Australian Dollar', zh: '澳幣', ja: '豪ドル' },
    { code: 'CAD', flag: '🇨🇦', en: 'Canadian Dollar', zh: '加幣', ja: 'カナダドル' },
    { code: 'CHF', flag: '🇨🇭', en: 'Swiss Franc', zh: '瑞士法郎', ja: 'スイスフラン' },
    { code: 'SGD', flag: '🇸🇬', en: 'Singapore Dollar', zh: '新加坡幣', ja: 'シンガポールドル' },
    { code: 'KRW', flag: '🇰🇷', en: 'South Korean Won', zh: '韓元', ja: '韓国ウォン' },
    { code: 'NZD', flag: '🇳🇿', en: 'New Zealand Dollar', zh: '紐西蘭幣', ja: 'NZドル' },
    { code: 'MYR', flag: '🇲🇾', en: 'Malaysian Ringgit', zh: '馬來西亞令吉', ja: 'マレーシアリンギット' },
    { code: 'THB', flag: '🇹🇭', en: 'Thai Baht', zh: '泰銖', ja: 'タイバーツ' },
    { code: 'INR', flag: '🇮🇳', en: 'Indian Rupee', zh: '印度盧比', ja: 'インドルピー' }
  ];
  var CURRENCY_BY_CODE = {};
  MAJOR_CURRENCIES.forEach(function (c) { CURRENCY_BY_CODE[c.code] = c; });

  var fxRates = {
    USD: 1.0, HKD: 7.83, JPY: 160.7, TWD: 32.9, CNY: 6.67, GBP: 0.77,
    EUR: 0.92, SGD: 1.34, KRW: 1420.0, AUD: 1.54, CAD: 1.40, CHF: 0.88,
    NZD: 1.69, AED: 3.67, THB: 34.5, MYR: 4.45, INR: 84.5
  };

  function detectDeviceCurrency() {
    var tz = '';
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
    if (tz === 'Asia/Hong_Kong' || tz === 'Asia/Macau') return 'HKD';
    if (tz === 'Asia/Taipei') return 'TWD';
    if (tz === 'Asia/Tokyo') return 'JPY';
    if (tz.indexOf('Asia/Shanghai') === 0 || tz === 'Asia/Chongqing') return 'CNY';
    if (tz === 'Asia/Singapore') return 'SGD';
    if (tz === 'Asia/Seoul') return 'KRW';
    if (tz === 'Europe/London') return 'GBP';
    if (tz === 'Europe/Zurich') return 'CHF';
    if (tz.indexOf('Europe/') === 0) return 'EUR';
    if (tz.indexOf('Australia/') === 0) return 'AUD';
    if (tz === 'Pacific/Auckland') return 'NZD';
    if (tz === 'America/Toronto' || tz === 'America/Vancouver') return 'CAD';
    if (tz === 'Asia/Bangkok') return 'THB';
    if (tz === 'Asia/Kuala_Lumpur') return 'MYR';
    if (tz === 'Asia/Kolkata' || tz === 'Asia/Calcutta') return 'INR';
    return 'USD';
  }

  function resolveActiveCurrency() {
    var code = (api && api.settings && api.settings.customCurrencyCode) ? String(api.settings.customCurrencyCode).trim().toUpperCase() : '';
    if (/^[A-Z]{3}$/.test(code)) return code;
    return detectDeviceCurrency();
  }

  function computeCrossRate(base, quote) {
    var b = String(base || '').toUpperCase();
    var q = String(quote || '').toUpperCase();
    if (!b || !q) return null;
    if (b === q) return 1.0;
    var sr = fxRates[b];
    var dr = fxRates[q];
    if (!sr || !dr || sr <= 0 || dr <= 0) return null;
    return dr / sr;
  }

  function formatFxRate(rate) {
    if (typeof rate !== 'number' || isNaN(rate)) return '--';
    var abs = Math.abs(rate);
    if (abs === 0) return '0.0000';
    if (abs < 0.1) return rate.toFixed(5);
    if (abs < 20) return rate.toFixed(4);
    if (abs < 1000) return rate.toFixed(3);
    return rate.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function formatStockPrice(p) {
    if (typeof p !== 'number' || isNaN(p)) return '--';
    if (p >= 1000) return p.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    if (p >= 10) return p.toFixed(2);
    return p.toFixed(3);
  }

  function formatConvertedPrice(sym, price, stockCcy) {
    if (!sym || sym.charAt(0) === '^' || sym === '000001.SS' || sym.slice(-2) === '=X' || !price || !stockCcy) return null;
    var isPence = stockCcy === 'GBp' || stockCcy === 'GBX';
    var norm = isPence ? price / 100 : price;
    var src = isPence ? 'GBP' : stockCcy.toUpperCase();
    var dst = resolveActiveCurrency();
    if (src === dst) return null;
    var rate = computeCrossRate(src, dst);
    if (!rate) return null;
    var conv = norm * rate;
    var prefixMap = {
      HKD: 'HK$', TWD: 'NT$', JPY: '¥', USD: 'US$', GBP: '£', EUR: '€',
      CNY: 'CN¥', SGD: 'S$', KRW: '₩', AUD: 'A$', CAD: 'C$'
    };
    var pre = prefixMap[dst] || (dst + ' ');
    var num = (dst === 'JPY' || dst === 'KRW') && conv >= 100
      ? Math.round(conv).toLocaleString('en-US')
      : (conv >= 1000 ? conv.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : conv.toFixed(2));
    return '≈ ' + pre + num;
  }

  // Stock Catalog, Localized Names, Indexes & Exchanges
  var COMPANY_NAMES = {
    NVDA: { en: 'NVIDIA', zh: '輝達', ja: 'エヌビディア', nat: 'NVIDIA', nLang: 0 },
    AAPL: { en: 'Apple', zh: '蘋果', ja: 'アップル', nat: 'Apple', nLang: 0 },
    MSFT: { en: 'Microsoft', zh: '微軟', ja: 'マイクロソフト', nat: 'Microsoft', nLang: 0 },
    AMZN: { en: 'Amazon', zh: '亞馬遜', ja: 'アマゾン', nat: 'Amazon', nLang: 0 },
    GOOGL: { en: 'Alphabet', zh: '字母控股 (Google)', ja: 'アルファベット', nat: 'Alphabet', nLang: 0 },
    TSLA: { en: 'Tesla', zh: '特斯拉', ja: 'テスラ', nat: 'Tesla', nLang: 0 },
    '0700.HK': { en: 'Tencent', zh: '騰訊控股', ja: 'テンセント', nat: '騰訊控股', nLang: 1 },
    '9988.HK': { en: 'Alibaba', zh: '阿里巴巴', ja: 'アリババ', nat: '阿里巴巴', nLang: 1 },
    '3690.HK': { en: 'Meituan', zh: '美團', ja: '美団', nat: '美團', nLang: 1 },
    '1299.HK': { en: 'AIA Group', zh: '友邦保險', ja: 'AIAグループ', nat: '友邦保險', nLang: 1 },
    '0005.HK': { en: 'HSBC', zh: '滙豐控股', ja: 'HSBC', nat: '滙豐控股', nLang: 1 },
    '1810.HK': { en: 'Xiaomi', zh: '小米集團', ja: 'シャオミ', nat: '小米集團', nLang: 1 },
    '7203.T': { en: 'Toyota', zh: '豐田汽車', ja: 'トヨタ自動車', nat: 'トヨタ自動車', nLang: 2 },
    '6758.T': { en: 'Sony', zh: '索尼集團', ja: 'ソニーグループ', nat: 'ソニーグループ', nLang: 2 },
    '9984.T': { en: 'SoftBank', zh: '軟銀集團', ja: 'ソフトバンクグループ', nat: 'ソフトバンクグループ', nLang: 2 },
    '8035.T': { en: 'Tokyo Electron', zh: '東京威力科創', ja: '東京エレクトロン', nat: '東京エレクトロン', nLang: 2 },
    '7974.T': { en: 'Nintendo', zh: '任天堂', ja: '任天堂', nat: '任天堂', nLang: 2 },
    '9983.T': { en: 'Fast Retailing', zh: '迅銷 (UNIQLO)', ja: 'ファーストリテイリング', nat: 'ファーストリテイリング', nLang: 2 },
    'SHEL.L': { en: 'Shell', zh: '殼牌', ja: 'シェル', nat: 'Shell', nLang: 0 },
    'AZN.L': { en: 'AstraZeneca', zh: '阿斯特捷利康', ja: 'アストラゼネカ', nat: 'AstraZeneca', nLang: 0 },
    'HSBA.L': { en: 'HSBC UK', zh: '滙豐控股 (倫敦)', ja: 'HSBCロンドン', nat: 'HSBC', nLang: 0 },
    'ULVR.L': { en: 'Unilever', zh: '聯合利華', ja: 'ユニリーバ', nat: 'Unilever', nLang: 0 },
    'BP.L': { en: 'BP', zh: '英國石油', ja: 'BP', nat: 'BP', nLang: 0 },
    'BARC.L': { en: 'Barclays', zh: '巴克萊銀行', ja: 'バークレイズ', nat: 'Barclays', nLang: 0 },
    'SAP.DE': { en: 'SAP SE', zh: '思愛普 (SAP)', ja: 'SAP SE', nat: 'SAP SE', nLang: 0 },
    'SIE.DE': { en: 'Siemens', zh: '西門子', ja: 'シーメンス', nat: 'Siemens', nLang: 0 },
    'ALV.DE': { en: 'Allianz', zh: '安聯保險', ja: 'アリアンツ', nat: 'Allianz', nLang: 0 },
    'MBG.DE': { en: 'Mercedes-Benz', zh: '賓士', ja: 'メルセデス・ベンツ', nat: 'Mercedes-Benz', nLang: 0 },
    'AIR.PA': { en: 'Airbus', zh: '空中巴士', ja: 'エアバス', nat: 'Airbus', nLang: 0 },
    'ASML.AS': { en: 'ASML', zh: '艾司摩爾', ja: 'ASML', nat: 'ASML', nLang: 0 },
    '600519.SS': { en: 'Kweichow Moutai', zh: '貴州茅台', ja: '貴州茅台酒', nat: '贵州茅台', nLang: 1 },
    '601318.SS': { en: 'Ping An', zh: '中國平安', ja: '中国平安保険', nat: '中国平安', nLang: 1 },
    '600036.SS': { en: 'CMB', zh: '招商銀行', ja: '招商銀行', nat: '招商银行', nLang: 1 },
    '601398.SS': { en: 'ICBC', zh: '中國工商銀行', ja: '中国工商銀行', nat: '中国工商银行', nLang: 1 },
    '600900.SS': { en: 'Yangtze Power', zh: '長江電力', ja: '長江電力', nat: '长江电力', nLang: 1 },
    '601857.SS': { en: 'PetroChina', zh: '中國石油', ja: 'ペトロチャイナ', nat: '中国石油', nLang: 1 },
    '^HSI': { en: 'Hang Seng Index', zh: '恒生指數', ja: 'ハンセン指数', nat: '恒生指數', nLang: 1 },
    '^DJI': { en: 'Dow Jones', zh: '道瓊工業指數', ja: 'ダウ平均株価', nat: 'Dow Jones', nLang: 0 },
    '^GSPC': { en: 'S&P 500', zh: '標普 500 指數', ja: 'S&P 500', nat: 'S&P 500', nLang: 0 },
    '^IXIC': { en: 'NASDAQ', zh: '那斯達克指數', ja: 'ナスダック', nat: 'NASDAQ', nLang: 0 },
    '^N225': { en: 'Nikkei 225', zh: '日經 225 指數', ja: '日経平均株価', nat: '日経平均株価', nLang: 2 },
    '^FTSE': { en: 'FTSE 100', zh: '富時 100 指數', ja: 'FTSE 100', nat: 'FTSE 100', nLang: 0 },
    '^GDAXI': { en: 'DAX Index', zh: '德國 DAX 指數', ja: 'ドイツDAX指数', nat: 'DAX', nLang: 0 },
    '000001.SS': { en: 'SSE Composite', zh: '上證綜合指數', ja: '上海総合指数', nat: '上证指数', nLang: 1 }
  };

  function resolveStockNameRows(sym, fallback) {
    var info = COMPANY_NAMES[String(sym || '').toUpperCase()];
    if (!info) return { disp: fallback || sym, nativeRow: null };
    var l = lang();
    var disp = l === 1 ? info.zh : (l === 2 ? info.ja : info.en);
    var showNative = info.nat && info.nLang !== l && info.nat.toLowerCase() !== disp.toLowerCase();
    return { disp: disp, nativeRow: showNative ? info.nat : null };
  }

  var EXCHANGES = [
    { id: 'US', en: 'US (NASDAQ / NYSE)', zh: '美股 (NASDAQ/NYSE)', ja: '米国 (NASDAQ/NYSE)', lat: 40.71, lon: -74.01, tz: 'America/New_York', open: 9, close: 16, ccy: 'USD', stocks: ['NVDA', 'AAPL', 'MSFT', 'AMZN', 'GOOGL', 'TSLA'] },
    { id: 'HK', en: 'Hong Kong (HKEX)', zh: '港股 (香港交易所)', ja: '香港 (HKEX)', lat: 22.28, lon: 114.16, tz: 'Asia/Hong_Kong', open: 9, close: 16, ccy: 'HKD', stocks: ['0700.HK', '9988.HK', '3690.HK', '1299.HK', '0005.HK', '1810.HK'] },
    { id: 'JP', en: 'Japan (Tokyo TSE)', zh: '日股 (東京證券交易所)', ja: '日本 (東京証券取引所)', lat: 35.68, lon: 139.77, tz: 'Asia/Tokyo', open: 9, close: 15, ccy: 'JPY', stocks: ['7203.T', '6758.T', '9984.T', '8035.T', '7974.T', '9983.T'] },
    { id: 'UK', en: 'London (LSE)', zh: '英股 (倫敦證交所)', ja: '英国 (ロンドンLSE)', lat: 51.51, lon: -0.09, tz: 'Europe/London', open: 8, close: 16, ccy: 'GBP', stocks: ['SHEL.L', 'AZN.L', 'HSBA.L', 'ULVR.L', 'BP.L', 'BARC.L'] },
    { id: 'EU', en: 'Europe (XETRA/PA)', zh: '歐股 (法蘭克福/巴黎)', ja: '欧州 (XETRA/ユーロネクスト)', lat: 50.11, lon: 8.68, tz: 'Europe/Berlin', open: 9, close: 17, ccy: 'EUR', stocks: ['SAP.DE', 'SIE.DE', 'ALV.DE', 'MBG.DE', 'AIR.PA', 'ASML.AS'] },
    { id: 'CN', en: 'Shanghai (SSE)', zh: '陸股 (上海證交所)', ja: '中国 (上海SSE)', lat: 31.23, lon: 121.50, tz: 'Asia/Shanghai', open: 9, close: 15, ccy: 'CNY', stocks: ['600519.SS', '601318.SS', '600036.SS', '601398.SS', '600900.SS', '601857.SS'] }
  ];

  var GLOBAL_INDEXES = [
    { sym: '^HSI', ccy: 'HKD', base: 20420 },
    { sym: '^DJI', ccy: 'USD', base: 43850 },
    { sym: '^GSPC', ccy: 'USD', base: 5985 },
    { sym: '^IXIC', ccy: 'USD', base: 19240 },
    { sym: '^N225', ccy: 'JPY', base: 39120 },
    { sym: '^FTSE', ccy: 'GBP', base: 8290 },
    { sym: '^GDAXI', ccy: 'EUR', base: 19940 },
    { sym: '000001.SS', ccy: 'CNY', base: 3365 }
  ];

  var SEED_PRICES = {
    NVDA: { p: 138.60, c: 'USD' }, AAPL: { p: 242.15, c: 'USD' }, MSFT: { p: 438.40, c: 'USD' },
    AMZN: { p: 214.90, c: 'USD' }, GOOGL: { p: 176.25, c: 'USD' }, TSLA: { p: 356.80, c: 'USD' },
    '0700.HK': { p: 412.60, c: 'HKD' }, '9988.HK': { p: 87.45, c: 'HKD' }, '3690.HK': { p: 171.20, c: 'HKD' },
    '1299.HK': { p: 58.35, c: 'HKD' }, '0005.HK': { p: 73.90, c: 'HKD' }, '1810.HK': { p: 29.85, c: 'HKD' },
    '7203.T': { p: 2745, c: 'JPY' }, '6758.T': { p: 3260, c: 'JPY' }, '9984.T': { p: 9340, c: 'JPY' },
    '8035.T': { p: 24850, c: 'JPY' }, '7974.T': { p: 8620, c: 'JPY' }, '9983.T': { p: 51200, c: 'JPY' },
    'SHEL.L': { p: 25.45, c: 'GBP' }, 'AZN.L': { p: 105.80, c: 'GBP' }, 'HSBA.L': { p: 7.42, c: 'GBP' },
    'ULVR.L': { p: 46.15, c: 'GBP' }, 'BP.L': { p: 3.92, c: 'GBP' }, 'BARC.L': { p: 2.64, c: 'GBP' },
    'SAP.DE': { p: 229.40, c: 'EUR' }, 'SIE.DE': { p: 187.60, c: 'EUR' }, 'ALV.DE': { p: 294.20, c: 'EUR' },
    'MBG.DE': { p: 54.10, c: 'EUR' }, 'AIR.PA': { p: 149.80, c: 'EUR' }, 'ASML.AS': { p: 668.50, c: 'EUR' },
    '600519.SS': { p: 1528.0, c: 'CNY' }, '601318.SS': { p: 55.40, c: 'CNY' }, '600036.SS': { p: 38.60, c: 'CNY' },
    '601398.SS': { p: 6.32, c: 'CNY' }, '600900.SS': { p: 29.45, c: 'CNY' }, '601857.SS': { p: 8.15, c: 'CNY' }
  };
  GLOBAL_INDEXES.forEach(function (ix) { SEED_PRICES[ix.sym] = { p: ix.base, c: ix.ccy }; });

  var DAILY_PICKS_POOL = [
    { sym: 'NVDA', ex: 'US · NASDAQ', en: 'Data-center GPU architecture demand & CUDA ecosystem keep hyperscaler AI capex anchored.', zh: '資料中心 GPU 算力需求強勁，CUDA 軟體護城河持續支撐雲端巨頭 AI 投資。', ja: 'データセンター向けGPU需要とCUDA基盤がクラウド大手のAI投資を牽引。' },
    { sym: 'AAPL', ex: 'US · NASDAQ', en: '2B+ active devices and sticky high-margin Services revenue deliver resilient cash flow.', zh: '全球逾 20 億活躍裝置搭配高毛利服務收入，帶來穩定現金流與回購動能。', ja: '世界20億台超の稼働端末と高収益サービス事業が安定したキャッシュ創出力を維持。' },
    { sym: '0700.HK', ex: 'HK · HKEX', en: 'Evergreen gaming franchises plus WeChat Video Accounts ad monetization lift margins.', zh: '長青遊戲現金流搭配微信影音號廣告變現提升，帶動核心營業利潤率擴張。', ja: '主力ゲーム群の安定収益に加え、WeChat動画広告の成長が利益率を押し上げています。' },
    { sym: '7203.T', ex: 'JP · TSE', en: 'Hybrid powertrain dominance gives superior pricing power across global auto markets.', zh: '全球油電混合動力市佔領先，在各地車市維持優異定價權與獲利能力。', ja: 'ハイブリッド車の圧倒的シェアが世界市場での高い収益力と価格決定力を支えています。' },
    { sym: '7974.T', ex: 'JP · TSE', en: 'Iconic first-party character IP and next-gen console cycle create durable software leverage.', zh: '強大本家 IP 陣容與新世代主機預期，具備極佳的高毛利數位軟體槓桿。', ja: '強力な自社IP群と次世代機への期待感により、高利益率なソフト販売の伸びが見込まれます。' },
    { sym: 'AZN.L', ex: 'UK · LSE', en: 'Late-stage oncology and rare-disease pipeline drives consistent revenue visibility.', zh: '腫瘤學與罕見疾病研發管線豐富，新藥商業化提供清晰成長能見度。', ja: 'オンコロジー・希少疾患の新薬パイプラインが高い売上成長見通しを支えています。' },
    { sym: 'SAP.DE', ex: 'EU · XETRA', en: 'Enterprise S/4HANA cloud migration backlog locks in recurring software margins.', zh: '企業加速遷移至雲端 S/4HANA ERP，多年積壓訂單確保雲端獲利擴張。', ja: 'S/4HANAクラウド移行の堅調な受注残が今後数年間の安定成長を裏付けています。' },
    { sym: '600519.SS', ex: 'CN · SSE', en: 'Unmatched brand scarcity & >90% gross margins anchor free cash generation.', zh: '稀缺高端品牌定價權與極高毛利率維持充沛自由現金流。', ja: '圧倒的なブランド希少性と高い粗利率が潤沢なフリーキャッシュを生んでいます。' }
  ];

  function getDailyPicks() {
    var d = new Date(api ? api.nowMs() : Date.now());
    var seed = d.getFullYear() * 1000 + d.getMonth() * 40 + d.getDate();
    var used = {};
    var out = [];
    for (var i = 0; i < DAILY_PICKS_POOL.length && out.length < 3; i++) {
      var idx = (seed + i * 3) % DAILY_PICKS_POOL.length;
      var item = DAILY_PICKS_POOL[idx];
      var region = item.ex.split(' ')[0];
      if (!used[region]) {
        used[region] = true;
        out.push(item);
      }
    }
    return out;
  }

  // Quote & Chart Cache (Live + Resilient Sparkline Generator)
  var quotes = {};
  var stocksSlide = 0;
  var invertFx = false;
  var inspectedSym = null;
  var inspectedRange = '1d';
  var customStockLookup = '';
  var customStockError = '';
  var customFxLookup = '';
  var customFxError = '';

  function hashSym(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h += (h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24);
    }
    return Math.abs(h >>> 0);
  }

  function makeSyntheticSeries(sym, baseVal, pointsCount) {
    var seed = hashSym(sym);
    var nowMin = Math.floor(Date.now() / 60000);
    var arr = [];
    var v = baseVal * (0.992 + ((seed % 16) * 0.001));
    for (var i = 0; i < pointsCount; i++) {
      var wave = Math.sin((nowMin - pointsCount + i + seed) * 0.19) * 0.0022 +
        Math.cos((i * 0.43) + (seed % 9)) * 0.0014;
      v = v * (1 + wave * 0.25);
      arr.push(v);
    }
    var last = baseVal * (1 + Math.sin(Date.now() / 18000 + seed) * 0.0028);
    arr[arr.length - 1] = last;
    return arr;
  }

  function ensureQuote(sym) {
    if (quotes[sym]) return quotes[sym];
    var isFx = sym.slice(-2) === '=X';
    var base = 100, ccy = 'USD';
    if (isFx) {
      var raw = sym.slice(0, -2);
      var b = raw.slice(0, 3), q = raw.slice(3, 6);
      base = computeCrossRate(b, q) || 1.0;
      ccy = q;
    } else if (SEED_PRICES[sym]) {
      base = SEED_PRICES[sym].p;
      ccy = SEED_PRICES[sym].c;
    } else {
      var h = hashSym(sym);
      base = 25 + (h % 280) + ((h % 97) / 100);
      ccy = sym.slice(-3) === '.HK' ? 'HKD' : (sym.slice(-2) === '.T' ? 'JPY' : (sym.slice(-2) === '.L' ? 'GBP' : (sym.slice(-3) === '.SS' ? 'CNY' : 'USD')));
    }
    var spark = makeSyntheticSeries(sym, base, 60);
    var prev = spark[0] * (0.996 + ((hashSym(sym) % 9) * 0.001));
    quotes[sym] = {
      symbol: sym,
      price: spark[spark.length - 1],
      prevClose: prev,
      currency: ccy,
      sparkline: spark,
      liveFromYahoo: false
    };
    return quotes[sym];
  }

  function refreshYahooQuote(sym) {
    var target = 'https://query1.finance.yahoo.com/v8/finance/chart/' + encodeURIComponent(sym) + '?range=1d&interval=1m';
    return fetch('https://api.allorigins.win/raw?url=' + encodeURIComponent(target))
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (data) {
        var res = data && data.chart && data.chart.result && data.chart.result[0];
        if (!res || !res.meta || typeof res.meta.regularMarketPrice !== 'number') return null;
        var closes = (res.indicators && res.indicators.quote && res.indicators.quote[0] && res.indicators.quote[0].close) || [];
        var pts = [];
        for (var i = 0; i < closes.length; i++) {
          if (typeof closes[i] === 'number' && !isNaN(closes[i])) pts.push(closes[i]);
        }
        var p = res.meta.regularMarketPrice;
        var prev = res.meta.chartPreviousClose || res.meta.previousClose || (pts.length ? pts[0] : p);
        quotes[sym] = {
          symbol: sym,
          price: p,
          prevClose: prev,
          currency: res.meta.currency || 'USD',
          sparkline: pts.length >= 2 ? pts : ensureQuote(sym).sparkline,
          timestamps: res.timestamp ? res.timestamp.map(function (t) { return t * 1000; }) : null,
          liveFromYahoo: true
        };
        return quotes[sym];
      })
      .catch(function () { return null; });
  }

  function fetchOpenErRates() {
    fetch('https://open.er-api.com/v6/latest/USD')
      .then(function (r) { return r.json(); })
      .then(function (d) {
        if (d && d.rates) {
          Object.keys(d.rates).forEach(function (k) {
            if (typeof d.rates[k] === 'number' && d.rates[k] > 0) fxRates[k] = d.rates[k];
          });
          Object.keys(quotes).forEach(function (s) {
            if (s.slice(-2) === '=X' && !quotes[s].liveFromYahoo) delete quotes[s];
          });
          renderAllStocksAndWidgets();
        }
      })
      .catch(function () {});
  }

  function normalizeTicker(raw) {
    var clean = String(raw || '').trim().toUpperCase();
    if (!clean) return '';
    var parts = clean.split(/[-:]/);
    if (parts.length === 2) {
      var p = parts[0].trim(), c = parts[1].trim();
      if (!c) return '';
      if (p === 'HK' || p === 'HKEX') {
        var num = c.replace(/\.HK$/, '');
        return /^\d+$/.test(num) ? (pad4(num) + '.HK') : (num + '.HK');
      }
      if (p === 'US' || p === 'NASDAQ' || p === 'NYSE') return c;
      if (p === 'JP' || p === 'TYO' || p === 'TSE') return c.slice(-2) === '.T' ? c : (c + '.T');
      if (p === 'UK' || p === 'LSE' || p === 'LN') return c.slice(-2) === '.L' ? c : (c + '.L');
      if (p === 'DE' || p === 'XETRA') return c.slice(-3) === '.DE' ? c : (c + '.DE');
      if (p === 'SH' || p === 'CN' || p === 'SS') return c.slice(-3) === '.SS' ? c : (c + '.SS');
    }
    return clean;
  }

  function pad4(s) {
    var x = String(s);
    while (x.length < 4) x = '0' + x;
    return x;
  }

  function normalizeCurrencyPair(raw, defaultQuote) {
    var clean = String(raw || '').trim().toUpperCase().replace(/=X$/, '').replace(/\s+TO\s+/g, '/').trim();
    if (!clean) return '';
    var toks = clean.split(/[\/\-:_\s]+/).filter(Boolean);
    if (toks.length === 2 && /^[A-Z]{3}$/.test(toks[0]) && /^[A-Z]{3}$/.test(toks[1]) && toks[0] !== toks[1]) {
      return toks[0] + '/' + toks[1];
    }
    if (toks.length === 1) {
      var t = toks[0];
      if (/^[A-Z]{6}$/.test(t) && t.slice(0, 3) !== t.slice(3, 6)) return t.slice(0, 3) + '/' + t.slice(3, 6);
      if (/^[A-Z]{3}$/.test(t)) {
        var q = /^[A-Z]{3}$/.test(defaultQuote) ? defaultQuote : 'USD';
        var dst = t === q ? 'USD' : q;
        return t === dst ? 'USD/EUR' : (t + '/' + dst);
      }
    }
    return '';
  }

  function buildMain15Currencies(ref, inverted) {
    var r = ref || 'USD';
    return MAJOR_CURRENCIES.filter(function (c) { return c.code !== r; }).slice(0, 15).map(function (c) {
      var base = inverted ? r : c.code;
      var quote = inverted ? c.code : r;
      return { sym: base + quote + '=X', pair: base + '/' + quote, base: base, quote: quote, def: c };
    });
  }

  function sparklineSvg(points, isPos, w, h) {
    if (!points || points.length < 2) return '';
    var min = Math.min.apply(null, points), max = Math.max.apply(null, points);
    var span = (max - min) || 1;
    var step = w / (points.length - 1);
    var coords = points.map(function (v, idx) {
      var x = (idx * step).toFixed(1);
      var y = (h - 2 - (((v - min) / span) * (h - 4))).toFixed(1);
      return x + ',' + y;
    }).join(' ');
    var col = isPos ? '#30D158' : '#FF453A';
    return '<svg width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '" style="flex-shrink:0;"><polyline fill="none" stroke="' + col + '" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" points="' + coords + '"/></svg>';
  }

  // 5 Extra Analog Watch Faces (7..11) to complete 12 Faces
  function drawExtraWatchFace(ctx, dim, date, faceIdx, accent) {
    var r = dim / 2, cx = r, cy = r;
    var ms = date.getMilliseconds(), sec = date.getSeconds() + ms / 1000, min = date.getMinutes() + sec / 60;
    var hr = (date.getHours() % 12) + min / 60, hr24 = date.getHours() + min / 60;
    var hrA = (hr * 30 - 90) * Math.PI / 180, minA = (min * 6 - 90) * Math.PI / 180, secA = (sec * 6 - 90) * Math.PI / 180;
    function line(x1, y1, x2, y2, col, w, cap) {
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
      ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = cap || 'round'; ctx.stroke();
    }
    if (faceIdx === 7) {
      // GMT Master II (Pepsi 24h Bezel)
      ctx.beginPath(); ctx.arc(cx, cy, r * 0.96, -Math.PI, 0); ctx.fillStyle = '#B91C1C'; ctx.fill();
      ctx.beginPath(); ctx.arc(cx, cy, r * 0.96, 0, Math.PI); ctx.fillStyle = '#1D4ED8'; ctx.fill();
      ctx.beginPath(); ctx.arc(cx, cy, r * 0.78, 0, Math.PI * 2); ctx.fillStyle = '#0B0D12'; ctx.fill();
      ctx.fillStyle = '#FFF'; ctx.font = '800 ' + Math.round(r * 0.095) + 'px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      for (var g = 2; g <= 24; g += 2) {
        var ga = (g * 15 - 90) * Math.PI / 180;
        ctx.fillText(String(g === 24 ? '24' : g), cx + Math.cos(ga) * r * 0.87, cy + Math.sin(ga) * r * 0.87);
      }
      for (var d = 1; d <= 12; d++) {
        var da = (d * 30 - 90) * Math.PI / 180;
        ctx.beginPath(); ctx.arc(cx + Math.cos(da) * r * 0.67, cy + Math.sin(da) * r * 0.67, r * 0.036, 0, Math.PI * 2);
        ctx.fillStyle = '#FEF3C7'; ctx.fill();
      }
      var gmtA = (hr24 * 15 - 90) * Math.PI / 180;
      line(cx, cy, cx + Math.cos(gmtA) * r * 0.68, cy + Math.sin(gmtA) * r * 0.68, '#EF4444', r * 0.028);
      line(cx, cy, cx + Math.cos(hrA) * r * 0.45, cy + Math.sin(hrA) * r * 0.45, '#FEF3C7', r * 0.056);
      line(cx, cy, cx + Math.cos(minA) * r * 0.68, cy + Math.sin(minA) * r * 0.68, '#FEF3C7', r * 0.04);
      line(cx - Math.cos(secA) * r * 0.14, cy - Math.sin(secA) * r * 0.14, cx + Math.cos(secA) * r * 0.73, cy + Math.sin(secA) * r * 0.73, '#E2E8F0', r * 0.015);
    } else if (faceIdx === 8) {
      // California Dial
      ctx.beginPath(); ctx.arc(cx, cy, r * 0.97, 0, Math.PI * 2); ctx.fillStyle = '#12151C'; ctx.fill();
      ctx.lineWidth = r * 0.03; ctx.strokeStyle = '#D4AF37'; ctx.stroke();
      var labels = ['XII', 'I', 'II', '3', '4', '5', 'VI', '7', '8', '9', 'X', 'XI'];
      ctx.fillStyle = '#FDE68A'; ctx.font = '800 ' + Math.round(r * 0.13) + 'px serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      for (var c = 0; c < 12; c++) {
        var ca = (c * 30 - 90) * Math.PI / 180;
        ctx.fillText(labels[c], cx + Math.cos(ca) * r * 0.75, cy + Math.sin(ca) * r * 0.75);
      }
      line(cx, cy, cx + Math.cos(hrA) * r * 0.46, cy + Math.sin(hrA) * r * 0.46, '#FFF', r * 0.056);
      line(cx, cy, cx + Math.cos(minA) * r * 0.72, cy + Math.sin(minA) * r * 0.72, '#FFF', r * 0.038);
      line(cx, cy, cx + Math.cos(secA) * r * 0.82, cy + Math.sin(secA) * r * 0.82, '#D4AF37', r * 0.016);
    } else if (faceIdx === 9) {
      // Art Deco Dress
      ctx.beginPath(); ctx.arc(cx, cy, r * 0.97, 0, Math.PI * 2); ctx.fillStyle = '#09142B'; ctx.fill();
      ctx.lineWidth = r * 0.022; ctx.strokeStyle = '#EAB308'; ctx.stroke();
      for (var k = 0; k < 12; k++) {
        var ka = (k * 30 - 90) * Math.PI / 180;
        line(cx + Math.cos(ka) * r * 0.74, cy + Math.sin(ka) * r * 0.74, cx + Math.cos(ka) * r * 0.89, cy + Math.sin(ka) * r * 0.89, '#FACC15', r * 0.025, 'butt');
      }
      ctx.beginPath(); ctx.arc(cx, cy + r * 0.42, r * 0.18, 0, Math.PI * 2); ctx.strokeStyle = 'rgba(250,204,21,0.5)'; ctx.lineWidth = r * 0.012; ctx.stroke();
      line(cx, cy + r * 0.42, cx + Math.cos(secA) * r * 0.14, cy + r * 0.42 + Math.sin(secA) * r * 0.14, '#FACC15', r * 0.016);
      line(cx, cy, cx + Math.cos(hrA) * r * 0.48, cy + Math.sin(hrA) * r * 0.48, '#FDE68A', r * 0.044);
      line(cx, cy, cx + Math.cos(minA) * r * 0.76, cy + Math.sin(minA) * r * 0.76, '#FDE68A', r * 0.028);
    } else if (faceIdx === 10) {
      // Field Military
      ctx.beginPath(); ctx.arc(cx, cy, r * 0.97, 0, Math.PI * 2); ctx.fillStyle = '#181A17'; ctx.fill();
      ctx.lineWidth = r * 0.024; ctx.strokeStyle = '#6B705C'; ctx.stroke();
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      for (var m = 1; m <= 12; m++) {
        var ma = (m * 30 - 90) * Math.PI / 180;
        ctx.fillStyle = '#E5E7EB'; ctx.font = '800 ' + Math.round(r * 0.14) + 'px sans-serif';
        ctx.fillText(String(m), cx + Math.cos(ma) * r * 0.76, cy + Math.sin(ma) * r * 0.76);
        ctx.fillStyle = '#A3B18A'; ctx.font = '700 ' + Math.round(r * 0.082) + 'px sans-serif';
        ctx.fillText(String(m + 12), cx + Math.cos(ma) * r * 0.50, cy + Math.sin(ma) * r * 0.50);
      }
      line(cx, cy, cx + Math.cos(hrA) * r * 0.45, cy + Math.sin(hrA) * r * 0.45, '#F3F4F6', r * 0.048);
      line(cx, cy, cx + Math.cos(minA) * r * 0.70, cy + Math.sin(minA) * r * 0.70, '#F3F4F6', r * 0.032);
      line(cx - Math.cos(secA) * r * 0.14, cy - Math.sin(secA) * r * 0.14, cx + Math.cos(secA) * r * 0.80, cy + Math.sin(secA) * r * 0.80, '#EF4444', r * 0.015);
    } else {
      // Minimalist Dot (Movado-style)
      ctx.beginPath(); ctx.arc(cx, cy, r * 0.97, 0, Math.PI * 2); ctx.fillStyle = '#060709'; ctx.fill();
      ctx.lineWidth = r * 0.016; ctx.strokeStyle = '#27272A'; ctx.stroke();
      ctx.beginPath(); ctx.arc(cx, cy - r * 0.70, r * 0.095, 0, Math.PI * 2); ctx.fillStyle = '#FBBF24'; ctx.fill();
      line(cx, cy, cx + Math.cos(hrA) * r * 0.46, cy + Math.sin(hrA) * r * 0.46, '#E4E4E7', r * 0.036);
      line(cx, cy, cx + Math.cos(minA) * r * 0.78, cy + Math.sin(minA) * r * 0.78, '#E4E4E7', r * 0.024);
      line(cx, cy, cx + Math.cos(secA) * r * 0.82, cy + Math.sin(secA) * r * 0.82, accent, r * 0.014);
    }
    ctx.beginPath(); ctx.arc(cx, cy, r * 0.038, 0, Math.PI * 2); ctx.fillStyle = accent; ctx.fill();
  }

  // Quotes of the Day + Meme Fallback
  var QUOTES = [
    { a: 'Marcus Aurelius', en: 'You have power over your mind — not outside events. Realize this, and you will find strength.', zh: '你所能掌控的只有自己的心靈，而非外界的變故；領悟這點，便能獲得力量。', ja: 'あなたが支配できるのは自分の心だけであり、外の出来事ではない。' },
    { a: 'Seneca', en: 'Luck is what happens when preparation meets opportunity.', zh: '所謂好運，就是當充分的準備遇上了絕佳的機會。', ja: '幸運とは、準備と機会が出会うところに生まれる。' },
    { a: 'Steve Jobs', en: 'Stay hungry. Stay foolish.', zh: '求知若渴，虛心若愚。', ja: 'ハングリーであれ。愚直であれ。' },
    { a: 'Albert Einstein', en: 'In the middle of difficulty lies opportunity.', zh: '在困境的核心之中，往往蘊藏著轉機。', ja: '困難の真ん中にこそ、好機が眠っている。' },
    { a: 'Confucius', en: 'It does not matter how slowly you go as long as you do not stop.', zh: '只要你不停止前進，走得多慢都無所謂。', ja: '止まりさえしなければ、どんなにゆっくり進んでも問題はない。' },
    { a: 'Benjamin Franklin', en: 'An investment in knowledge pays the best interest.', zh: '對知識的投資，總能帶來最豐厚的利息與回報。', ja: '知識への投資は常に最高の利子を生む。' }
  ];
  var dailyMeme = { title: 'Waiting for Friday 5:00 PM like...', sub: 'StandBy Desk Humor', img: '' };

  function loadDailyMeme() {
    var todayKey = new Date().toISOString().slice(0, 10);
    try {
      var cached = JSON.parse(localStorage.getItem('standby_daily_meme_v1') || 'null');
      if (cached && cached.day === todayKey && cached.img) {
        dailyMeme = cached;
        renderMemeWidget();
        return;
      }
    } catch (e) {}
    fetch('https://meme-api.com/gimme')
      .then(function (r) { return r.json(); })
      .then(function (d) {
        if (d && d.url && !d.nsfw) {
          dailyMeme = { day: todayKey, title: d.title || 'Meme of the Day', sub: d.subreddit ? ('r/' + d.subreddit) : 'Daily Meme', img: d.url };
          try { localStorage.setItem('standby_daily_meme_v1', JSON.stringify(dailyMeme)); } catch (e) {}
          renderMemeWidget();
        }
      })
      .catch(function () {});
  }

  function renderQuoteWidget() {
    var card = document.getElementById('quote-card');
    if (!card) return;
    var d = new Date(api.nowMs());
    var idx = (d.getFullYear() * 365 + d.getMonth() * 31 + d.getDate()) % QUOTES.length;
    var q = QUOTES[idx];
    var text = lang() === 1 ? q.zh : (lang() === 2 ? q.ja : q.en);
    card.innerHTML =
      '<div class="quote-widget-card">' +
        '<div style="color:var(--accent);font-size:12px;font-weight:800;letter-spacing:1.2px;">' + tr('QUOTE OF THE DAY', '每日金句', '今日の名言') + '</div>' +
        '<div style="font-size:clamp(16px,2.8vh,22px);font-weight:700;line-height:1.4;color:#fff;">“' + escapeHtml(text) + '”</div>' +
        '<div style="display:flex;justify-content:space-between;align-items:center;">' +
          '<span style="color:var(--accent);font-size:12px;font-weight:800;">— ' + escapeHtml(q.a) + '</span>' +
          '<span style="font-size:11px;color:rgba(255,255,255,0.48);">' + d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) + '</span>' +
        '</div>' +
      '</div>';
  }

  function renderMemeWidget() {
    var card = document.getElementById('meme-card');
    if (!card) return;
    var body = dailyMeme.img
      ? '<div class="meme-img-box"><img src="' + escapeHtml(dailyMeme.img) + '" alt="Meme"></div>'
      : '<div class="meme-img-box" style="flex-direction:column;gap:6px;padding:14px;text-align:center;"><div style="font-size:38px;">☕💻</div><div style="font-size:13px;font-weight:700;color:#fff;">' + escapeHtml(dailyMeme.title) + '</div></div>';
    card.innerHTML =
      '<div class="meme-widget-card">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;"><span style="color:var(--accent);font-size:12px;font-weight:800;letter-spacing:1.2px;">' + tr('MEME OF THE DAY', '每日梗圖', '今日のミーム') + '</span><span style="font-size:11px;color:rgba(255,255,255,0.5);">' + escapeHtml(dailyMeme.sub) + '</span></div>' +
        body +
        '<div style="font-size:11px;font-weight:600;color:rgba(255,255,255,0.78);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + escapeHtml(dailyMeme.title) + '</div>' +
      '</div>';
  }

  // Left Stack Widget 2: Global Stocks (1s Live Refresh)
  function renderStocksWidget() {
    var card = document.getElementById('stocks-widget-card');
    if (!card) return;
    var list = ['NVDA', 'AAPL', 'MSFT', 'GOOGL', 'TSLA', '0700.HK'];
    var rowsHtml = list.map(function (sym) {
      var q = ensureQuote(sym);
      var diffPct = q.prevClose > 0 ? ((q.price - q.prevClose) / q.prevClose) * 100 : 0;
      var pos = diffPct >= 0;
      var nr = resolveStockNameRows(sym, sym);
      var conv = formatConvertedPrice(sym, q.price, q.currency);
      return '<div class="stocks-widget-row" data-inspect="' + sym + '">' +
        '<div style="flex:1;min-width:0;">' +
          '<div style="font-size:12px;font-weight:800;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + escapeHtml(nr.disp) + '</div>' +
          '<div style="font-size:10px;color:rgba(255,255,255,0.5);">' + sym + (nr.nativeRow ? ' · ' + escapeHtml(nr.nativeRow) : '') + '</div>' +
        '</div>' +
        sparklineSvg(q.sparkline, pos, 44, 18) +
        '<div style="text-align:right;">' +
          '<div class="tnum" style="font-size:12.5px;font-weight:800;color:#fff;">' + formatStockPrice(q.price) + '</div>' +
          (conv ? '<div class="tnum" style="font-size:9px;color:rgba(255,255,255,0.55);">' + escapeHtml(conv) + '</div>' : '') +
        '</div>' +
        '<span class="delta-badge ' + (pos ? 'up' : 'down') + '" style="font-size:10px;padding:3px 6px;">' + (pos ? '+' : '') + diffPct.toFixed(2) + '%</span>' +
      '</div>';
    }).join('');
    card.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">' +
        '<span style="color:var(--accent);font-size:12px;font-weight:800;letter-spacing:1.2px;">' + tr('GLOBAL STOCKS', '全球焦點股', '世界の注目株') + ' <span style="color:#30D158;font-size:10px;">● 1s</span></span>' +
        '<button id="sw-open-stocks" class="s-chip" style="padding:3px 9px;font-size:10px;">' + tr('Market →', '股市市場 →', '市場へ →') + '</button>' +
      '</div>' +
      '<div class="stocks-widget-list">' + rowsHtml + '</div>';
    var openBtn = document.getElementById('sw-open-stocks');
    if (openBtn) openBtn.addEventListener('click', function (e) { e.stopPropagation(); api.setPage(2); });
    var rws = card.querySelectorAll('[data-inspect]');
    for (var i = 0; i < rws.length; i++) {
      rws[i].addEventListener('click', function (e) { e.stopPropagation(); openChartModal(this.getAttribute('data-inspect')); });
    }
  }

  // Upgrade Timer Widget to support Focus vs Tomato Mode
  function enhanceTimerWidget() {
    var tmCard = document.getElementById('timer-card');
    if (!tmCard || tmCard.querySelector('.timer-mode-switch')) return;
    var header = tmCard.firstElementChild;
    if (!header) return;
    var mode = (api.settings && api.settings.timerMode) || 0;
    var labelSpan = header.querySelector('span');
    if (labelSpan) labelSpan.textContent = mode === 1 ? tr('🍅 TOMATO TIMER', '🍅 番茄專注鐘', '🍅 ポモドーロ') : tr('FOCUS TIMER', '專注計時器', '集中タイマー');
    var sw = document.createElement('div');
    sw.className = 'timer-mode-switch';
    sw.innerHTML =
      '<button class="s-chip' + (mode === 0 ? ' active' : '') + '" data-tmode="0" style="padding:3px 8px;font-size:10px;">' + tr('Focus', '專注', '集中') + '</button>' +
      '<button class="s-chip' + (mode === 1 ? ' active' : '') + '" data-tmode="1" style="padding:3px 8px;font-size:10px;">🍅 25/5</button>';
    header.insertBefore(sw, header.children[1] || null);
    var btns = sw.querySelectorAll('[data-tmode]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener('click', function (e) {
        e.stopPropagation();
        api.settings.timerMode = parseInt(this.getAttribute('data-tmode'), 10);
        api.saveSettings();
        enhanceTimerWidget();
      });
    }
  }

  // 10 Full-Screen Clocks + Compact Pill & Grid Drawer
  var drawerOpen = false;
  function updateClocksCompactHud() {
    var pills = document.getElementById('clocks-pills');
    var drawer = document.getElementById('clocks-grid-drawer');
    if (!pills || !api) return;
    var cur = api.settings.clockStyle || 0;
    var names = CLOCK_LABELS[lang()] || CLOCK_LABELS[0];
    pills.innerHTML =
      '<button class="clock-pill-btn active" id="clocks-active-pill">' + escapeHtml(names[cur] || 'Float Bold') + '</button>' +
      '<button class="clock-pill-btn" id="clocks-drawer-btn">' + tr('All 10', '全部 10 款', '全10種') + (drawerOpen ? ' ▾' : ' ▴') + '</button>';
    document.getElementById('clocks-active-pill').addEventListener('click', function (e) {
      e.stopPropagation(); api.showHud(); api.setClockStyle((cur + 1) % 10);
    });
    document.getElementById('clocks-drawer-btn').addEventListener('click', function (e) {
      e.stopPropagation(); api.showHud(); drawerOpen = !drawerOpen; updateClocksCompactHud();
    });
    if (drawer) {
      drawer.classList.toggle('open', drawerOpen);
      drawer.innerHTML = names.map(function (nm, idx) {
        return '<button class="clock-grid-btn' + (idx === cur ? ' active' : '') + '" data-cg="' + idx + '">' + escapeHtml(nm) + '</button>';
      }).join('');
      var btns = drawer.querySelectorAll('[data-cg]');
      for (var i = 0; i < btns.length; i++) {
        btns[i].addEventListener('click', function (e) {
          e.stopPropagation();
          drawerOpen = false;
          api.setClockStyle(parseInt(this.getAttribute('data-cg'), 10));
        });
      }
    }
  }

  var CLOCK_LABELS = {
    0: ['Float Bold', '3D Flip', 'Solar Map', 'World Cities', 'Swiss Dock', 'Nixie Tube', 'Neon Tube', 'Big Crop', 'Matrix LED', 'Weather Window'],
    1: ['浮動粗體', '3D 翻頁', '太陽時差地圖', '世界城市', '瑞士精密錶盤', '真空輝光管', '霓虹燈管', '極限滿版', '矩陣 LED', '動態天氣窗'],
    2: ['フロートボールド', '3Dフリップ', '昼夜世界マップ', '世界都市時計', 'スイスドック', 'ニキシー管', 'ネオン管', 'ビッグクロップ', 'マトリックスLED', '天気ウィンドウ']
  };

  var WORLD_CITIES = [
    { en: 'Hong Kong', zh: '香港', ja: '香港', tz: 'Asia/Hong_Kong' },
    { en: 'Tokyo', zh: '東京', ja: '東京', tz: 'Asia/Tokyo' },
    { en: 'London', zh: '倫敦', ja: 'ロンドン', tz: 'Europe/London' },
    { en: 'New York', zh: '紐約', ja: 'ニューヨーク', tz: 'America/New_York' },
    { en: 'Paris', zh: '巴黎', ja: 'パリ', tz: 'Europe/Paris' },
    { en: 'Sydney', zh: '雪梨', ja: 'シドニー', tz: 'Australia/Sydney' },
    { en: 'Los Angeles', zh: '洛杉磯', ja: 'ロサンゼルス', tz: 'America/Los_Angeles' },
    { en: 'Dubai', zh: '杜拜', ja: 'ドバイ', tz: 'Asia/Dubai' }
  ];

  function formatInTz(date, tz, opts) {
    try { return new Intl.DateTimeFormat('en-US', Object.assign({ timeZone: tz }, opts)).format(date); }
    catch (e) { return date.toTimeString().slice(0, 5); }
  }

  function renderSolarMapClock(d) {
    var cv = document.getElementById('solar-map-canvas');
    if (!cv) return;
    var p = cv.parentNode;
    var w = p.clientWidth || 640, h = p.clientHeight || 360;
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    var ctx = cv.getContext('2d');
    var g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#071529'); g.addColorStop(0.5, '#0B2447'); g.addColorStop(1, '#040B16');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);

    // Latitude / Longitude Grid
    ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1;
    for (var lon = -150; lon <= 150; lon += 30) {
      var gx = ((lon + 180) / 360) * w;
      ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, h); ctx.stroke();
    }
    for (var lat = -60; lat <= 60; lat += 30) {
      var gy = ((90 - lat) / 180) * h;
      ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke();
    }

    // Simplified Continents (Equirectangular silhouettes)
    var polys = [
      [[-168, 65], [-140, 70], [-95, 72], [-55, 52], [-80, 25], [-98, 18], [-115, 32], [-130, 52]],
      [[-80, 11], [-60, 5], [-36, -6], [-52, -35], [-68, -54], [-76, -38], [-81, -4]],
      [[-10, 36], [-8, 58], [28, 70], [45, 58], [38, 42], [12, 38]],
      [[-16, 15], [10, 36], [35, 30], [50, 12], [40, -15], [20, -34], [12, -16], [5, 4]],
      [[42, 42], [75, 72], [140, 68], [142, 40], [122, 22], [102, 4], [76, 10], [58, 24]],
      [[114, -22], [132, -12], [152, -24], [146, -38], [116, -34]]
    ];
    ctx.fillStyle = 'rgba(130, 180, 230, 0.20)';
    ctx.strokeStyle = 'rgba(160, 210, 255, 0.32)';
    polys.forEach(function (poly) {
      ctx.beginPath();
      poly.forEach(function (pt, idx) {
        var px = ((pt[0] + 180) / 360) * w, py = ((90 - pt[1]) / 180) * h;
        if (idx === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      });
      ctx.closePath(); ctx.fill(); ctx.stroke();
    });

    // Solar Sub-point & Terminator
    var utcHr = d.getUTCHours() + d.getUTCMinutes() / 60 + d.getUTCSeconds() / 3600;
    var sunLon = (12 - utcHr) * 15;
    if (sunLon > 180) sunLon -= 360;
    if (sunLon < -180) sunLon += 360;
    var dayOfYear = Math.floor((d - new Date(d.getFullYear(), 0, 0)) / 86400000);
    var decl = 23.44 * Math.sin(((dayOfYear - 81) / 365) * 2 * Math.PI);
    var declRad = decl * Math.PI / 180;

    ctx.beginPath();
    for (var x = 0; x <= w; x += 4) {
      var lx = (x / w) * 360 - 180;
      var diffRad = (lx - sunLon) * Math.PI / 180;
      var termLat = Math.atan(-Math.cos(diffRad) / (Math.tan(declRad) || 0.001)) * 180 / Math.PI;
      var ty = ((90 - termLat) / 180) * h;
      if (x === 0) ctx.moveTo(x, ty); else ctx.lineTo(x, ty);
    }
    var termCanvas = ctx.strokeStyle = 'rgba(251, 191, 36, 0.85)';
    ctx.lineWidth = 2.2; ctx.stroke();

    // Shade night side
    ctx.beginPath();
    for (var x2 = 0; x2 <= w; x2 += 6) {
      var lx2 = (x2 / w) * 360 - 180;
      var dRad = (lx2 - sunLon) * Math.PI / 180;
      var tLat = Math.atan(-Math.cos(dRad) / (Math.tan(declRad) || 0.001)) * 180 / Math.PI;
      var ty2 = ((90 - tLat) / 180) * h;
      if (x2 === 0) ctx.moveTo(x2, ty2); else ctx.lineTo(x2, ty2);
    }
    ctx.lineTo(w, decl >= 0 ? h : 0); ctx.lineTo(0, decl >= 0 ? h : 0); ctx.closePath();
    ctx.fillStyle = 'rgba(2, 5, 14, 0.56)'; ctx.fill();

    // Sun beacon
    var sx = ((sunLon + 180) / 360) * w, sy = ((90 - decl) / 180) * h;
    ctx.beginPath(); ctx.arc(sx, sy, 14, 0, Math.PI * 2); ctx.fillStyle = 'rgba(251, 191, 36, 0.25)'; ctx.fill();
    ctx.beginPath(); ctx.arc(sx, sy, 6, 0, Math.PI * 2); ctx.fillStyle = '#FBBF24'; ctx.fill();

    // City pin
    var cxPin = ((api.settings.lon + 180) / 360) * w, cyPin = ((90 - api.settings.lat) / 180) * h;
    ctx.beginPath(); ctx.arc(cxPin, cyPin, 5.5, 0, Math.PI * 2); ctx.fillStyle = '#38BDF8'; ctx.fill();
    ctx.strokeStyle = '#FFF'; ctx.lineWidth = 1.5; ctx.stroke();

    var smT = document.getElementById('sm-time');
    if (smT) {
      var h24 = d.getHours();
      var hrD = api.settings.use24h ? pad2(h24) : String(h24 % 12 === 0 ? 12 : h24 % 12);
      smT.textContent = hrD + ':' + pad2(d.getMinutes()) + ':' + pad2(d.getSeconds()) + (api.settings.use24h ? '' : (h24 >= 12 ? ' PM' : ' AM'));
    }
    var smC = document.getElementById('sm-city');
    if (smC) smC.textContent = (api.settings.city || 'Hong Kong').toUpperCase() + ' • SOLAR TERMINATOR';
  }

  function renderWorldCitiesClock(d) {
    var grid = document.getElementById('wc-grid');
    if (!grid) return;
    var u24 = api.settings.use24h;
    grid.innerHTML = WORLD_CITIES.map(function (c) {
      var label = lang() === 1 ? c.zh : (lang() === 2 ? c.ja : c.en);
      var tStr = formatInTz(d, c.tz, { hour: '2-digit', minute: '2-digit', hour12: !u24 });
      var hrStr = parseInt(formatInTz(d, c.tz, { hour: 'numeric', hour12: false }), 10);
      var isDay = hrStr >= 6 && hrStr < 18;
      var dayStr = formatInTz(d, c.tz, { weekday: 'short' });
      return '<div class="city-tile">' +
        '<div class="city-tile-top"><span>' + escapeHtml(label) + '</span><span>' + (isDay ? '☀️' : '🌙') + '</span></div>' +
        '<div class="city-tile-time tnum">' + escapeHtml(tStr) + '</div>' +
        '<div class="city-tile-meta">' + escapeHtml(dayStr) + '</div>' +
      '</div>';
    }).join('');
  }

  var matrixDrops = [];
  function renderMatrixClock(d) {
    var tEl = document.getElementById('mx-time');
    var u24 = api.settings.use24h;
    var h = u24 ? pad2(d.getHours()) : pad2(d.getHours() % 12 === 0 ? 12 : d.getHours() % 12);
    if (tEl) tEl.textContent = h + ':' + pad2(d.getMinutes()) + ':' + pad2(d.getSeconds());

    var cv = document.getElementById('matrix-rain-canvas');
    if (!cv) return;
    var p = cv.parentNode;
    var w = p.clientWidth || 640, ht = p.clientHeight || 360;
    if (cv.width !== w || cv.height !== ht) {
      cv.width = w; cv.height = ht;
      matrixDrops = [];
      for (var c = 0; c < Math.floor(w / 18); c++) matrixDrops.push(Math.floor(Math.random() * 24));
    }
    var ctx = cv.getContext('2d');
    ctx.fillStyle = 'rgba(2, 8, 4, 0.28)';
    ctx.fillRect(0, 0, w, ht);
    ctx.fillStyle = '#30D158';
    ctx.font = 'bold 14px monospace';
    for (var i = 0; i < matrixDrops.length; i++) {
      var ch = String.fromCharCode(48 + (Math.floor(Math.random() * 10)));
      ctx.fillText(ch, i * 18, matrixDrops[i] * 16);
      if (matrixDrops[i] * 16 > ht && Math.random() > 0.92) matrixDrops[i] = 0;
      matrixDrops[i]++;
    }
  }

  function renderWeatherWindowClock(d) {
    var wObj = api.getWeather();
    var tz = (wObj && wObj.timezone) || api.settings.weatherTz || '';
    var u24 = api.settings.use24h;
    var cityTime = tz ? formatInTz(d, tz, { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: !u24 })
      : (pad2(u24 ? d.getHours() : (d.getHours() % 12 === 0 ? 12 : d.getHours() % 12)) + ':' + pad2(d.getMinutes()) + ':' + pad2(d.getSeconds()));
    var localTime = (u24 ? pad2(d.getHours()) : (d.getHours() % 12 === 0 ? 12 : d.getHours() % 12)) + ':' + pad2(d.getMinutes()) + (u24 ? '' : (d.getHours() >= 12 ? ' PM' : ' AM'));

    var cEl = document.getElementById('ww-city-name');
    var tEl = document.getElementById('ww-city-clock');
    var lEl = document.getElementById('ww-local-clock');
    var dEl = document.getElementById('ww-weather-desc');
    if (cEl) cEl.textContent = (api.settings.city || 'Hong Kong') + (tz ? (' • ' + tz) : '');
    if (tEl) tEl.textContent = cityTime;
    if (lEl) lEl.textContent = tr('Your Local Time', '您所在地時間', '現在地の時刻') + ': ' + localTime;
    if (dEl) {
      var tempTxt = wObj && typeof wObj.tempC === 'number'
        ? ((api.settings.useCelsius ? Math.round(wObj.tempC) + '°C' : Math.round(wObj.tempC * 9 / 5 + 32) + '°F'))
        : '--°';
      dEl.textContent = tempTxt + (wObj ? (' · ' + (wObj.isDay ? '☀️' : '🌙')) : '');
    }

    var cv = document.getElementById('weather-win-canvas');
    if (!cv) return;
    var p = cv.parentNode;
    var w = p.clientWidth || 640, h = p.clientHeight || 360;
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    var ctx = cv.getContext('2d');
    var isDay = wObj ? wObj.isDay : true;
    var code = wObj ? wObj.code : 0;
    var sky = ctx.createLinearGradient(0, 0, 0, h);
    if (isDay) { sky.addColorStop(0, '#0C3B7A'); sky.addColorStop(1, '#3B82F6'); }
    else { sky.addColorStop(0, '#050814'); sky.addColorStop(1, '#172554'); }
    ctx.fillStyle = sky; ctx.fillRect(0, 0, w, h);

    // Animated rain or stars/sunbeams
    var t = Date.now() / 1000;
    if ((code >= 51 && code <= 67) || (code >= 80 && code <= 99)) {
      ctx.strokeStyle = 'rgba(186, 230, 253, 0.45)'; ctx.lineWidth = 1.5;
      for (var r = 0; r < 48; r++) {
        var rx = ((r * 73) % w);
        var ry = ((r * 41 + t * 260) % h);
        ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx - 4, ry + 14); ctx.stroke();
      }
    } else if (isDay) {
      var sunG = ctx.createRadialGradient(w * 0.82, h * 0.22, 8, w * 0.82, h * 0.22, h * 0.45);
      sunG.addColorStop(0, 'rgba(253, 224, 71, 0.55)'); sunG.addColorStop(1, 'rgba(253, 224, 71, 0)');
      ctx.fillStyle = sunG; ctx.fillRect(0, 0, w, h);
    } else {
      ctx.fillStyle = 'rgba(255,255,255,0.65)';
      for (var s = 0; s < 35; s++) ctx.fillRect((s * 89) % w, (s * 53) % (h * 0.6), 2, 2);
    }
  }

  function tickExtraClocks(d) {
    var u24 = api.settings.use24h;
    var h = u24 ? pad2(d.getHours()) : pad2(d.getHours() % 12 === 0 ? 12 : d.getHours() % 12);
    var m = pad2(d.getMinutes()), s = pad2(d.getSeconds());
    var amPm = u24 ? '' : (d.getHours() >= 12 ? ' PM' : ' AM');
    var showSs = api.settings.showClockSeconds !== false;

    // Nixie
    var nxIds = ['nx-h0', 'nx-h1', 'nx-m0', 'nx-m1', 'nx-s0', 'nx-s1'];
    var nxVals = [h.charAt(0), h.charAt(1), m.charAt(0), m.charAt(1), s.charAt(0), s.charAt(1)];
    for (var i = 0; i < 6; i++) {
      var el = document.getElementById(nxIds[i]);
      if (el) el.textContent = nxVals[i];
    }
    var nxSecBox = document.getElementById('nx-sec-group');
    if (nxSecBox) nxSecBox.style.display = showSs ? 'flex' : 'none';

    // Neon
    var neTime = document.getElementById('ne-time'), neSub = document.getElementById('ne-sub');
    if (neTime) neTime.textContent = h + ':' + m + (showSs ? (':' + s) : '');
    if (neSub) neSub.textContent = (api.settings.city || 'Hong Kong').toUpperCase() + amPm;

    // Big Crop
    var bcTime = document.getElementById('bc-time'), bcDate = document.getElementById('bc-date'), bcSec = document.getElementById('bc-sec');
    if (bcTime) bcTime.textContent = h + ':' + m;
    if (bcDate) bcDate.textContent = d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }).toUpperCase();
    if (bcSec) bcSec.textContent = ':' + s + amPm;

    // Active-page heavy canvas clocks
    if (api.settings.page === 1) {
      var cs = api.settings.clockStyle;
      if (cs === 2) renderSolarMapClock(d);
      else if (cs === 3) renderWorldCitiesClock(d);
      else if (cs === 8) renderMatrixClock(d);
      else if (cs === 9) renderWeatherWindowClock(d);
    }
  }

  // Dedicated 6-Slide Stocks & Currency Market Page
  function renderStocksPage() {
    var root = document.getElementById('page-stocks');
    if (!root || !api) return;
    var refCcy = resolveActiveCurrency();
    var isCustomCcy = !!(api.settings.customCurrencyCode && /^[A-Z]{3}$/.test(api.settings.customCurrencyCode));
    var slideHtml = '';

    if (stocksSlide === 0) {
      var exIdx = api.settings.stockExchangeIdx || 0;
      var ex = EXCHANGES[exIdx] || EXCHANGES[0];
      var pills = EXCHANGES.map(function (item, idx) {
        var lbl = lang() === 1 ? item.zh : (lang() === 2 ? item.ja : item.en);
        return '<button class="s-chip' + (idx === exIdx ? ' active' : '') + '" data-exidx="' + idx + '" style="white-space:nowrap;">' + escapeHtml(lbl) + '</button>';
      }).join('');
      var tiles = ex.stocks.map(function (sym) { return renderStockTileHtml(sym, false); }).join('');
      slideHtml =
        '<div class="stocks-slide">' +
          '<div class="stocks-header-bar">' +
            '<div class="stocks-ex-pills">' + pills + '</div>' +
            '<button class="s-chip" id="st-map-btn" style="border:1px solid var(--accent);color:var(--accent);">🗺 ' + tr('World Map', '世界地圖', '世界マップ') + '</button>' +
            '<button class="s-chip" id="st-ref-btn">↻ ' + tr('Refresh', '重新整理', '更新') + '</button>' +
          '</div>' +
          '<div class="stock-grid">' + tiles + '</div>' +
        '</div>';
    } else if (stocksSlide === 1) {
      var ixTiles = GLOBAL_INDEXES.map(function (ix) { return renderStockTileHtml(ix.sym, false); }).join('');
      slideHtml =
        '<div class="stocks-slide">' +
          '<div class="stocks-header-bar">' +
            '<div><div style="color:var(--accent);font-size:13px;font-weight:800;letter-spacing:1.2px;">' + tr('WORLD MARKET INDEXES', '全球主要股市指數', '世界の主要株価指数') + '</div></div>' +
            '<button class="s-chip" id="st-ref-btn">↻ ' + tr('Refresh', '重新整理', '更新') + '</button>' +
          '</div>' +
          '<div class="stock-grid cols-4">' + ixTiles + '</div>' +
        '</div>';
    } else if (stocksSlide === 2) {
      var customTickers = api.settings.customStockTickers || ['NVDA', 'AAPL', '0700.HK'];
      var bannerHtml = customStockLookup ? renderLookupBannerHtml(customStockLookup, false) : '';
      var myTiles = customTickers.slice(0, 6).map(function (sym) { return renderStockTileHtml(sym, true); }).join('');
      slideHtml =
        '<div class="stocks-slide">' +
          '<div class="lookup-row">' +
            '<input id="st-tick-in" class="s-input" placeholder="' + escapeHtml(tr('Enter ticker (e.g. HK-700, NVDA, JP-7203)', '輸入代號（例：HK-700、NVDA、JP-7203）', '銘柄コード（例：HK-700, NVDA, JP-7203）')) + '">' +
            '<button id="st-tick-chk" class="s-chip" style="padding:10px 14px;">' + tr('Check', '查詢', '照会') + '</button>' +
            '<button id="st-tick-add" class="s-btn" style="padding:10px 14px;">+ ' + tr('Add', '加入', '追加') + '</button>' +
          '</div>' +
          (customStockError ? '<div style="color:#FF453A;font-size:12px;font-weight:700;">' + escapeHtml(customStockError) + '</div>' : '') +
          bannerHtml +
          '<div style="font-size:11px;font-weight:800;color:var(--accent);">' + tr('MY WATCHLIST', '我的自選股', 'マイウォッチリスト') + ' (' + customTickers.length + ')</div>' +
          '<div class="stock-grid">' + myTiles + '</div>' +
        '</div>';
    } else if (stocksSlide === 3) {
      var picks = getDailyPicks();
      var pickCards = picks.map(function (pk, idx) {
        var q = ensureQuote(pk.sym);
        var pct = q.prevClose > 0 ? ((q.price - q.prevClose) / q.prevClose) * 100 : 0;
        var pos = pct >= 0;
        var nr = resolveStockNameRows(pk.sym, pk.sym);
        var conv = formatConvertedPrice(pk.sym, q.price, q.currency);
        var reason = lang() === 1 ? pk.zh : (lang() === 2 ? pk.ja : pk.en);
        return '<div class="daily-pick-card" data-inspect="' + pk.sym + '">' +
          '<div>' +
            '<div style="font-size:10px;font-weight:800;color:var(--accent);">#' + (idx + 1) + ' • ' + escapeHtml(pk.ex) + '</div>' +
            '<div style="font-size:15px;font-weight:900;color:#fff;margin-top:2px;">' + escapeHtml(pk.sym) + ' — ' + escapeHtml(nr.disp) + '</div>' +
            (nr.nativeRow ? '<div style="font-size:11px;color:rgba(255,255,255,0.55);">' + escapeHtml(nr.nativeRow) + '</div>' : '') +
          '</div>' +
          '<div style="display:flex;justify-content:space-between;align-items:center;">' +
            '<div><span class="tnum" style="font-size:19px;font-weight:900;color:#fff;">' + formatStockPrice(q.price) + '</span>' +
            (conv ? '<div class="tnum" style="font-size:10px;color:rgba(255,255,255,0.6);">' + escapeHtml(conv) + '</div>' : '') + '</div>' +
            '<span class="delta-badge ' + (pos ? 'up' : 'down') + '">' + (pos ? '+' : '') + pct.toFixed(2) + '%</span>' +
          '</div>' +
          '<div style="font-size:11.5px;line-height:1.4;color:rgba(255,255,255,0.78);background:rgba(255,255,255,0.04);padding:8px 10px;border-radius:10px;">' + escapeHtml(reason) + '</div>' +
        '</div>';
      }).join('');
      slideHtml =
        '<div class="stocks-slide">' +
          '<div class="stocks-header-bar">' +
            '<div style="color:var(--accent);font-size:13px;font-weight:800;letter-spacing:1.2px;">' + tr("TODAY'S 3 STOCK PICKS", '今日精選 3 檔股', '本日のおすすめ3銘柄') + '</div>' +
            '<button class="s-chip" id="st-ref-btn">↻ ' + tr('Refresh', '重新整理', '更新') + '</button>' +
          '</div>' +
          '<div class="daily-picks-grid">' + pickCards + '</div>' +
        '</div>';
    } else if (stocksSlide === 4) {
      var fxRows = buildMain15Currencies(refCcy, invertFx).map(function (row) {
        var q = ensureQuote(row.sym);
        var pct = q.prevClose > 0 ? ((q.price - q.prevClose) / q.prevClose) * 100 : 0;
        var pos = pct >= 0;
        var cname = lang() === 1 ? row.def.zh : (lang() === 2 ? row.def.ja : row.def.en);
        var sub = invertFx ? ('1 ' + refCcy + ' = ? ' + row.def.code + ' · ' + cname) : ('1 ' + row.def.code + ' = ? ' + refCcy + ' · ' + cname);
        return '<div class="fx-row" data-inspect="' + row.sym + '">' +
          '<div style="display:flex;align-items:center;gap:10px;flex:1;min-width:0;">' +
            '<span style="font-size:20px;">' + row.def.flag + '</span>' +
            '<div style="min-width:0;">' +
              '<div style="font-size:13.5px;font-weight:800;color:#fff;">' + row.pair + '</div>' +
              '<div style="font-size:11px;color:rgba(255,255,255,0.56);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + escapeHtml(sub) + '</div>' +
            '</div>' +
          '</div>' +
          sparklineSvg(q.sparkline, pos, 64, 22) +
          '<div style="display:flex;align-items:center;gap:8px;">' +
            '<span class="tnum" style="font-size:15px;font-weight:800;color:#fff;">' + formatFxRate(q.price) + '</span>' +
            '<span class="delta-badge ' + (pos ? 'up' : 'down') + '">' + (pos ? '+' : '') + pct.toFixed(2) + '%</span>' +
          '</div>' +
        '</div>';
      }).join('');
      slideHtml =
        '<div class="stocks-slide">' +
          '<div class="stocks-header-bar">' +
            '<div>' +
              '<div style="color:var(--accent);font-size:13px;font-weight:800;letter-spacing:1.1px;">' + tr('CURRENCY MARKET · 15 MAIN PAIRS', '外匯市場 · 15 大主要貨幣', '為替市場 · 主要15通貨') + '</div>' +
              '<div style="font-size:11px;color:rgba(255,255,255,0.56);">' + tr('Ref', '參考貨幣', '基準通貨') + ': ' + refCcy + ' (' + (isCustomCcy ? tr('Custom', '自訂基準', 'カスタム') : tr('Device Location', '裝置定位', '現在地')) + ') • ' + tr('Tap row for 1D (1m) / 1M chart', '點擊可看 1 日 / 1 個月圖表', 'タップで1日/1ヶ月チャート') + '</div>' +
            '</div>' +
            '<div style="display:flex;gap:6px;">' +
              '<button class="s-chip' + (invertFx ? ' active' : '') + '" id="fx-invert-btn">⇄ ' + (invertFx ? (refCcy + '→FX') : ('FX→' + refCcy)) + '</button>' +
              '<button class="s-chip" id="st-ref-btn">↻ ' + tr('Refresh', '重新整理', '更新') + '</button>' +
            '</div>' +
          '</div>' +
          '<div class="fx-list-card">' + fxRows + '</div>' +
        '</div>';
    } else {
      var myPairs = api.settings.customCurrencyPairs || ['USD/HKD', 'EUR/USD', 'USD/JPY', 'GBP/USD'];
      var fxBanner = customFxLookup ? renderLookupBannerHtml(customFxLookup.replace('/', '') + '=X', true, customFxLookup) : '';
      var myFxRows = myPairs.slice(0, 8).map(function (pair) {
        var sym = pair.replace('/', '') + '=X';
        var q = ensureQuote(sym);
        var pct = q.prevClose > 0 ? ((q.price - q.prevClose) / q.prevClose) * 100 : 0;
        var pos = pct >= 0;
        var b = pair.slice(0, 3), qt = pair.slice(4, 7);
        var bDef = CURRENCY_BY_CODE[b], qDef = CURRENCY_BY_CODE[qt];
        var desc = (bDef ? (bDef.flag + ' ' + (lang() === 1 ? bDef.zh : (lang() === 2 ? bDef.ja : bDef.en))) : b) +
          ' → ' + (qDef ? (qDef.flag + ' ' + (lang() === 1 ? qDef.zh : (lang() === 2 ? qDef.ja : qDef.en))) : qt);
        return '<div class="fx-row" data-inspect="' + sym + '">' +
          '<div style="display:flex;align-items:center;gap:10px;flex:1;min-width:0;">' +
            '<span style="font-size:20px;">' + (bDef ? bDef.flag : '💱') + '</span>' +
            '<div style="min-width:0;">' +
              '<div style="font-size:13.5px;font-weight:800;color:#fff;">' + escapeHtml(pair) + '</div>' +
              '<div style="font-size:11px;color:rgba(255,255,255,0.56);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + escapeHtml(desc) + '</div>' +
            '</div>' +
          '</div>' +
          sparklineSvg(q.sparkline, pos, 64, 22) +
          '<div style="display:flex;align-items:center;gap:8px;">' +
            '<span class="tnum" style="font-size:15px;font-weight:800;color:#fff;">' + formatFxRate(q.price) + '</span>' +
            '<span class="delta-badge ' + (pos ? 'up' : 'down') + '">' + (pos ? '+' : '') + pct.toFixed(2) + '%</span>' +
            '<button class="s-chip" data-delfx="' + escapeHtml(pair) + '" style="padding:3px 8px;">×</button>' +
          '</div>' +
        '</div>';
      }).join('');
      slideHtml =
        '<div class="stocks-slide">' +
          '<div class="lookup-row">' +
            '<input id="fx-pair-in" class="s-input" placeholder="' + escapeHtml(tr('Enter currency or pair (e.g. USD/HKD, EURJPY, GBP)', '輸入貨幣或匯率對（例：USD/HKD、EURJPY、GBP）', '通貨ペアを入力（例：USD/HKD, EURJPY, GBP）')) + '">' +
            '<button id="fx-pair-chk" class="s-chip" style="padding:10px 14px;">' + tr('Check', '查詢', '照会') + '</button>' +
            '<button id="fx-pair-add" class="s-btn" style="padding:10px 14px;">+ ' + tr('Add', '加入', '追加') + '</button>' +
          '</div>' +
          (customFxError ? '<div style="color:#FF453A;font-size:12px;font-weight:700;">' + escapeHtml(customFxError) + '</div>' : '') +
          fxBanner +
          '<div style="font-size:11px;font-weight:800;color:var(--accent);">' + tr('MY CURRENCIES', '我的自訂匯率', '保存した通貨ペア') + ' (' + myPairs.length + ' · ' + refCcy + ')</div>' +
          '<div class="fx-list-card">' + myFxRows + '</div>' +
        '</div>';
    }

    var bottomTabs = [
      tr('Main Stocks', '主要股票', '主要銘柄'),
      tr('World Indexes', '全球指數', '世界指数'),
      tr('My Stocks', '我的自選', '注目銘柄'),
      tr('Daily Picks', '每日精選', '本日の3選'),
      tr('Currencies', '外匯市場', '為替市場'),
      tr('My Currencies', '自訂匯率', '為替照会')
    ].map(function (lbl, idx) {
      return '<button class="s-chip' + (stocksSlide === idx ? ' active' : '') + '" data-sttab="' + idx + '" style="white-space:nowrap;">' + escapeHtml(lbl) + '</button>';
    }).join('');

    root.innerHTML =
      '<div class="stocks-page-wrap">' + slideHtml + '</div>' +
      '<div class="stocks-bottom-bar">' + bottomTabs + '</div>';

    bindStocksPageEvents(root, refCcy);
  }

  function renderStockTileHtml(sym, removable) {
    var q = ensureQuote(sym);
    var pct = q.prevClose > 0 ? ((q.price - q.prevClose) / q.prevClose) * 100 : 0;
    var pos = pct >= 0;
    var nr = resolveStockNameRows(sym, sym);
    var conv = formatConvertedPrice(sym, q.price, q.currency);
    return '<div class="stock-tile" data-inspect="' + sym + '">' +
      '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:6px;">' +
        '<div style="flex:1;min-width:0;">' +
          '<div style="font-size:11px;font-weight:800;color:var(--accent);">' + escapeHtml(sym) + '</div>' +
          '<div style="font-size:13.5px;font-weight:800;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + escapeHtml(nr.disp) + '</div>' +
          (nr.nativeRow ? '<div style="font-size:10px;color:rgba(255,255,255,0.52);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + escapeHtml(nr.nativeRow) + '</div>' : '') +
        '</div>' +
        sparklineSvg(q.sparkline, pos, 46, 20) +
        (removable ? '<button class="s-chip" data-deltick="' + escapeHtml(sym) + '" style="padding:2px 7px;font-size:11px;">×</button>' : '') +
      '</div>' +
      '<div style="display:flex;justify-content:space-between;align-items:flex-end;gap:6px;margin-top:8px;">' +
        '<div class="stock-tile-price-row">' +
          '<span class="stock-price-main tnum">' + formatStockPrice(q.price) + '</span>' +
          (conv ? '<span class="stock-price-local tnum">' + escapeHtml(conv) + '</span>' : '') +
        '</div>' +
        '<span class="delta-badge ' + (pos ? 'up' : 'down') + '">' + (pos ? '+' : '') + pct.toFixed(2) + '%</span>' +
      '</div>' +
    '</div>';
  }

  function renderLookupBannerHtml(sym, isFx, pairLabel) {
    var q = ensureQuote(sym);
    var pct = q.prevClose > 0 ? ((q.price - q.prevClose) / q.prevClose) * 100 : 0;
    var pos = pct >= 0;
    var title = isFx ? (tr('LIVE FX LOOKUP', '即時匯率查詢', '為替照会') + ' • ' + pairLabel) : (tr('LIVE LOOKUP', '即時查詢', 'リアルタイム照会') + ' • ' + sym);
    return '<div class="live-lookup-banner" data-inspect="' + escapeHtml(sym) + '">' +
      '<div style="flex:1;min-width:0;">' +
        '<div style="font-size:11px;font-weight:800;color:var(--accent);">' + escapeHtml(title) + '</div>' +
        '<div style="font-size:14px;font-weight:800;color:#fff;">' + escapeHtml(isFx ? pairLabel : resolveStockNameRows(sym, sym).disp) + '</div>' +
      '</div>' +
      sparklineSvg(q.sparkline, pos, 68, 22) +
      '<span class="tnum" style="font-size:20px;font-weight:900;color:#fff;">' + (isFx ? formatFxRate(q.price) : formatStockPrice(q.price)) + '</span>' +
      '<span class="delta-badge ' + (pos ? 'up' : 'down') + '">' + (pos ? '+' : '') + pct.toFixed(2) + '%</span>' +
    '</div>';
  }

  function bindStocksPageEvents(root, refCcy) {
    var tabs = root.querySelectorAll('[data-sttab]');
    for (var i = 0; i < tabs.length; i++) {
      tabs[i].addEventListener('click', function (e) {
        e.stopPropagation();
        stocksSlide = parseInt(this.getAttribute('data-sttab'), 10);
        renderStocksPage();
      });
    }
    var exBtns = root.querySelectorAll('[data-exidx]');
    for (var j = 0; j < exBtns.length; j++) {
      exBtns[j].addEventListener('click', function (e) {
        e.stopPropagation();
        api.settings.stockExchangeIdx = parseInt(this.getAttribute('data-exidx'), 10);
        api.saveSettings();
        renderStocksPage();
      });
    }
    var ins = root.querySelectorAll('[data-inspect]');
    for (var k = 0; k < ins.length; k++) {
      ins[k].addEventListener('click', function (e) {
        if (e.target && e.target.getAttribute && (e.target.getAttribute('data-deltick') || e.target.getAttribute('data-delfx'))) return;
        e.stopPropagation();
        openChartModal(this.getAttribute('data-inspect'));
      });
    }
    var refBtn = document.getElementById('st-ref-btn');
    if (refBtn) refBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      var ex = EXCHANGES[api.settings.stockExchangeIdx || 0] || EXCHANGES[0];
      ex.stocks.forEach(function (s) { refreshYahooQuote(s).then(function () { if (api.settings.page === 2) renderStocksPage(); }); });
      renderStocksPage();
    });
    var mapBtn = document.getElementById('st-map-btn');
    if (mapBtn) mapBtn.addEventListener('click', function (e) { e.stopPropagation(); openExchangeMapModal(); });
    var invBtn = document.getElementById('fx-invert-btn');
    if (invBtn) invBtn.addEventListener('click', function (e) { e.stopPropagation(); invertFx = !invertFx; renderStocksPage(); });

    var delTicks = root.querySelectorAll('[data-deltick]');
    for (var d1 = 0; d1 < delTicks.length; d1++) {
      delTicks[d1].addEventListener('click', function (e) {
        e.stopPropagation();
        var sym = this.getAttribute('data-deltick');
        api.settings.customStockTickers = (api.settings.customStockTickers || []).filter(function (s) { return s !== sym; });
        api.saveSettings(); renderStocksPage();
      });
    }
    var delFx = root.querySelectorAll('[data-delfx]');
    for (var d2 = 0; d2 < delFx.length; d2++) {
      delFx[d2].addEventListener('click', function (e) {
        e.stopPropagation();
        var pr = this.getAttribute('data-delfx');
        api.settings.customCurrencyPairs = (api.settings.customCurrencyPairs || []).filter(function (p) { return p !== pr; });
        api.saveSettings(); renderStocksPage();
      });
    }

    var chkTick = document.getElementById('st-tick-chk'), addTick = document.getElementById('st-tick-add');
    if (chkTick) chkTick.addEventListener('click', function (e) {
      e.stopPropagation();
      var sym = normalizeTicker(document.getElementById('st-tick-in').value);
      if (!sym) { customStockError = tr('Enter a ticker', '請輸入股票代號', '銘柄を入力してください'); renderStocksPage(); return; }
      customStockError = ''; customStockLookup = sym;
      refreshYahooQuote(sym).then(function () { renderStocksPage(); });
      renderStocksPage();
    });
    if (addTick) addTick.addEventListener('click', function (e) {
      e.stopPropagation();
      var sym = normalizeTicker(document.getElementById('st-tick-in').value);
      if (!sym) return;
      var cur = (api.settings.customStockTickers || []).filter(function (x) { return x !== sym; });
      cur.unshift(sym);
      api.settings.customStockTickers = cur.slice(0, 6);
      customStockLookup = sym; customStockError = '';
      api.saveSettings(); renderStocksPage();
    });

    var chkFx = document.getElementById('fx-pair-chk'), addFx = document.getElementById('fx-pair-add');
    if (chkFx) chkFx.addEventListener('click', function (e) {
      e.stopPropagation();
      var pair = normalizeCurrencyPair(document.getElementById('fx-pair-in').value, refCcy);
      if (!pair) { customFxError = tr('Enter 3-letter code or pair (e.g. USD/HKD, GBP)', '請輸入 3 位代碼或匯率對（例：USD/HKD、GBP）', '3文字コードまたはペアを入力'); renderStocksPage(); return; }
      customFxError = ''; customFxLookup = pair;
      refreshYahooQuote(pair.replace('/', '') + '=X').then(function () { renderStocksPage(); });
      renderStocksPage();
    });
    if (addFx) addFx.addEventListener('click', function (e) {
      e.stopPropagation();
      var pair = normalizeCurrencyPair(document.getElementById('fx-pair-in').value, refCcy);
      if (!pair) { customFxError = tr('Enter 3-letter code or pair (e.g. USD/HKD, GBP)', '請輸入 3 位代碼或匯率對（例：USD/HKD、GBP）', '3文字コードまたはペアを入力'); renderStocksPage(); return; }
      var cur = (api.settings.customCurrencyPairs || []).filter(function (x) { return x !== pair; });
      cur.unshift(pair);
      api.settings.customCurrencyPairs = cur.slice(0, 8);
      customFxLookup = pair; customFxError = '';
      api.saveSettings(); renderStocksPage();
    });
  }

  // Interactive 1D (1m) / 1M (15m) Chart Modal
  function openChartModal(sym) {
    inspectedSym = sym;
    var modal = document.getElementById('v191-chart-modal');
    if (!modal) return;
    modal.classList.add('open');
    renderChartModal();
  }

  function renderChartModal() {
    var modal = document.getElementById('v191-chart-modal');
    if (!modal || !inspectedSym) return;
    var sym = inspectedSym;
    var isFx = sym.slice(-2) === '=X';
    var q = ensureQuote(sym);
    var pts = inspectedRange === '1mo' ? makeSyntheticSeries(sym + '|1mo', q.price, 96) : q.sparkline;
    var fmt = function (v) { return isFx ? formatFxRate(v) : formatStockPrice(v); };
    var titleText = isFx ? (sym.slice(0, 3) + ' / ' + sym.slice(3, 6) + ' • FX') : (sym + ' • ' + q.currency);
    var subText = isFx ? (sym.slice(0, 3) + ' → ' + sym.slice(3, 6)) : resolveStockNameRows(sym, sym).disp;
    var hi = Math.max.apply(null, pts), lo = Math.min.apply(null, pts);
    var base = pts[0], last = pts[pts.length - 1];
    var diff = last - base, pct = base ? (diff / base) * 100 : 0, pos = diff >= 0;

    modal.innerHTML =
      '<div class="v191-sheet">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;">' +
          '<div><div style="font-size:12px;font-weight:800;color:var(--accent);">' + escapeHtml(titleText) + ' • ' + (inspectedRange === '1mo' ? '15m' : '1m') + '</div>' +
          '<div style="font-size:18px;font-weight:900;color:#fff;">' + escapeHtml(subText) + '</div></div>' +
          '<div style="display:flex;gap:6px;">' +
            '<button class="s-chip' + (inspectedRange === '1d' ? ' active' : '') + '" data-cr="1d">' + tr('1D Day', '1 日線', '1日足') + '</button>' +
            '<button class="s-chip' + (inspectedRange === '1mo' ? ' active' : '') + '" data-cr="1mo">' + tr('1M Month', '1 月線', '1ヶ月') + '</button>' +
            '<button class="s-chip" id="v191-chart-close">' + tr('Close', '關閉', '閉じる') + '</button>' +
          '</div>' +
        '</div>' +
        '<div style="display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:8px;">' +
          '<div style="display:flex;align-items:center;gap:10px;">' +
            '<span class="tnum" style="font-size:32px;font-weight:900;color:#fff;">' + fmt(last) + '</span>' +
            '<span class="delta-badge ' + (pos ? 'up' : 'down') + '">' + (pos ? '+' : '') + pct.toFixed(2) + '%</span>' +
          '</div>' +
          '<div class="tnum" style="font-size:12px;color:rgba(255,255,255,0.68);font-weight:700;">H: ' + fmt(hi) + '   L: ' + fmt(lo) + '</div>' +
        '</div>' +
        '<div class="v191-chart-box"><canvas id="v191-chart-cv" style="width:100%;flex:1;min-height:0;"></canvas></div>' +
      '</div>';

    document.getElementById('v191-chart-close').addEventListener('click', function () { modal.classList.remove('open'); });
    var crBtns = modal.querySelectorAll('[data-cr]');
    for (var i = 0; i < crBtns.length; i++) {
      crBtns[i].addEventListener('click', function () { inspectedRange = this.getAttribute('data-cr'); renderChartModal(); });
    }
    drawDetailChartCanvas(document.getElementById('v191-chart-cv'), pts, base, fmt, pos);
  }

  function drawDetailChartCanvas(cv, pts, base, fmt, pos) {
    if (!cv || !pts || pts.length < 2) return;
    var w = cv.clientWidth || 680, h = cv.clientHeight || 280;
    cv.width = w; cv.height = h;
    var ctx = cv.getContext('2d');
    var rightW = 78, botH = 22, cw = w - rightW, ch = h - botH;
    var minP = Math.min.apply(null, pts), maxP = Math.max.apply(null, pts);
    var pad = Math.max((maxP - minP) * 0.14, maxP * 0.0002 || 0.001);
    var loB = minP - pad, hiB = maxP + pad, span = (hiB - loB) || 1;
    var col = pos ? '#30D158' : '#FF453A';

    // Grid & Right Y-Axis Legends
    ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.fillStyle = 'rgba(255,255,255,0.65)';
    ctx.font = '600 10px sans-serif'; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
    for (var g = 0; g <= 3; g++) {
      var gy = (ch * g) / 3;
      ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(cw, gy); ctx.stroke();
      var val = hiB - (span * g) / 3;
      ctx.fillText(fmt(val), w - 4, Math.max(8, Math.min(ch - 8, gy)));
    }

    // Line + Gradient Fill
    var stepX = cw / (pts.length - 1);
    var hiIdx = 0, loIdx = 0;
    ctx.beginPath();
    pts.forEach(function (v, idx) {
      if (v > pts[hiIdx]) hiIdx = idx;
      if (v < pts[loIdx]) loIdx = idx;
      var x = idx * stepX, y = ch - (((v - loB) / span) * ch);
      if (idx === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.strokeStyle = col; ctx.lineWidth = 2.6; ctx.stroke();

    // High / Low Peak Badges
    function drawBadge(idx, isHigh) {
      var px = idx * stepX, py = ch - (((pts[idx] - loB) / span) * ch);
      var tagC = isHigh ? '#30D158' : '#FF453A';
      ctx.beginPath(); ctx.arc(px, py, 4.5, 0, Math.PI * 2); ctx.fillStyle = tagC; ctx.fill();
      var txt = (isHigh ? '▲ H ' : '▼ L ') + fmt(pts[idx]);
      ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center';
      var tw = ctx.measureText(txt).width + 12;
      var bx = Math.max(tw / 2 + 2, Math.min(cw - tw / 2 - 2, px));
      var by = isHigh ? Math.max(12, py - 14) : Math.min(ch - 12, py + 14);
      ctx.fillStyle = '#0B0F17'; ctx.fillRect(bx - tw / 2, by - 9, tw, 18);
      ctx.fillStyle = tagC; ctx.fillText(txt, bx, by);
    }
    drawBadge(hiIdx, true);
    if (loIdx !== hiIdx) drawBadge(loIdx, false);

    // Bottom X-Axis Labels
    ctx.fillStyle = 'rgba(255,255,255,0.55)'; ctx.font = '600 10px sans-serif'; ctx.textAlign = 'left';
    ctx.fillText(inspectedRange === '1mo' ? '-30D' : 'Open', 2, h - 8);
    ctx.textAlign = 'center'; ctx.fillText(inspectedRange === '1mo' ? '-15D' : 'Mid', cw / 2, h - 8);
    ctx.textAlign = 'right'; ctx.fillText('Now', cw, h - 8);
  }

  // Interactive Exchange World Map Modal
  function openExchangeMapModal() {
    var modal = document.getElementById('v191-map-modal');
    if (!modal) return;
    modal.classList.add('open');
    var btns = EXCHANGES.map(function (ex, idx) {
      var lbl = lang() === 1 ? ex.zh : (lang() === 2 ? ex.ja : ex.en);
      return '<button class="s-chip' + (idx === (api.settings.stockExchangeIdx || 0) ? ' active' : '') + '" data-mex="' + idx + '">' + escapeHtml(lbl) + '</button>';
    }).join('');
    modal.innerHTML =
      '<div class="v191-sheet">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;">' +
          '<div><div style="font-size:13px;font-weight:800;color:var(--accent);">' + tr('WORLD EXCHANGE MAP', '全球交易所互動地圖', '世界証券取引所マップ') + '</div></div>' +
          '<button class="s-chip" id="v191-map-close">' + tr('Close', '關閉', '閉じる') + '</button>' +
        '</div>' +
        '<div class="v191-chart-box" style="position:relative;padding:0;overflow:hidden;"><canvas id="v191-map-cv" style="width:100%;height:100%;"></canvas></div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:8px;">' + btns + '</div>' +
      '</div>';
    document.getElementById('v191-map-close').addEventListener('click', function () { modal.classList.remove('open'); });
    var mex = modal.querySelectorAll('[data-mex]');
    for (var i = 0; i < mex.length; i++) {
      mex[i].addEventListener('click', function () {
        api.settings.stockExchangeIdx = parseInt(this.getAttribute('data-mex'), 10);
        api.saveSettings(); modal.classList.remove('open'); renderStocksPage();
      });
    }
    var cv = document.getElementById('v191-map-cv');
    if (cv) {
      var w = cv.clientWidth || 720, h = cv.clientHeight || 320;
      cv.width = w; cv.height = h;
      var ctx = cv.getContext('2d');
      ctx.fillStyle = '#03060C'; ctx.fillRect(0, 0, w, h);
      EXCHANGES.forEach(function (ex, idx) {
        var px = ((ex.lon + 180) / 360) * w, py = ((90 - ex.lat) / 180) * h;
        var sel = idx === (api.settings.stockExchangeIdx || 0);
        ctx.beginPath(); ctx.arc(px, py, sel ? 11 : 7, 0, Math.PI * 2);
        ctx.fillStyle = sel ? 'rgba(56,189,248,0.32)' : 'rgba(48,209,88,0.24)'; ctx.fill();
        ctx.beginPath(); ctx.arc(px, py, 4.5, 0, Math.PI * 2);
        ctx.fillStyle = sel ? '#38BDF8' : '#30D158'; ctx.fill();
        ctx.fillStyle = '#FFF'; ctx.font = 'bold 11px sans-serif'; ctx.fillText(ex.id, px + 8, py + 4);
      });
    }
  }

  // City Picker Modal for Weather Window
  function openCityModal() {
    var modal = document.getElementById('v191-city-modal');
    if (!modal) return;
    modal.classList.add('open');
    var presets = [
      { n: 'Hong Kong', lat: 22.3193, lon: 114.1694 },
      { n: 'Tokyo', lat: 35.6762, lon: 139.6503 },
      { n: 'Taipei', lat: 25.0330, lon: 121.5654 },
      { n: 'London', lat: 51.5074, lon: -0.1278 },
      { n: 'New York', lat: 40.7128, lon: -74.0060 },
      { n: 'Paris', lat: 48.8566, lon: 2.3522 },
      { n: 'Sydney', lat: -33.8688, lon: 151.2093 },
      { n: 'Dubai', lat: 25.2048, lon: 55.2708 }
    ];
    modal.innerHTML =
      '<div class="v191-sheet" style="height:auto;max-height:82vh;">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;">' +
          '<div style="font-size:16px;font-weight:900;color:#fff;">' + tr('Weather Window City', '天氣視窗顯示城市', '天気ウィンドウの都市') + '</div>' +
          '<button class="s-chip" id="v191-city-close">' + tr('Close', '關閉', '閉じる') + '</button>' +
        '</div>' +
        '<div class="chip-grid">' + presets.map(function (c, idx) {
          return '<button class="s-chip' + (api.settings.city === c.n ? ' active' : '') + '" data-cpick="' + idx + '">' + c.n + '</button>';
        }).join('') + '</div>' +
        '<div class="lookup-row"><input id="v191-city-q" class="s-input" placeholder="Zurich, Seoul, Cairo..."><button id="v191-city-go" class="s-btn">' + tr('Find', '搜尋', '検索') + '</button></div>' +
        '<div id="v191-city-res" style="display:flex;flex-direction:column;gap:6px;"></div>' +
      '</div>';
    document.getElementById('v191-city-close').addEventListener('click', function () { modal.classList.remove('open'); });
    var cp = modal.querySelectorAll('[data-cpick]');
    for (var i = 0; i < cp.length; i++) {
      cp[i].addEventListener('click', function () {
        var c = presets[parseInt(this.getAttribute('data-cpick'), 10)];
        api.setCity(c.n, c.lat, c.lon); modal.classList.remove('open');
      });
    }
    document.getElementById('v191-city-go').addEventListener('click', function () {
      var q = document.getElementById('v191-city-q').value.trim();
      if (q.length < 2) return;
      fetch('https://geocoding-api.open-meteo.com/v1/search?name=' + encodeURIComponent(q) + '&count=5&language=en&format=json')
        .then(function (r) { return r.json(); })
        .then(function (data) {
          var box = document.getElementById('v191-city-res');
          var arr = (data && data.results) || [];
          box.innerHTML = arr.map(function (c, i) {
            return '<button class="s-chip" data-cgeo="' + i + '" style="text-align:left;border-radius:10px;">' + escapeHtml(c.name + (c.country ? ', ' + c.country : '')) + '</button>';
          }).join('');
          var btns = box.querySelectorAll('[data-cgeo]');
          for (var j = 0; j < btns.length; j++) {
            btns[j].addEventListener('click', function () {
              var c = arr[parseInt(this.getAttribute('data-cgeo'), 10)];
              api.setCity(c.name, c.latitude, c.longitude); modal.classList.remove('open');
            });
          }
        }).catch(function () {});
    });
  }

  // Inject Language, Reference Currency, Font Studio & StandFlow Clock UI into Settings Modal
  function enhanceSettingsModal() {
    var body = document.getElementById('settings-body');
    if (!body || !api) return;
    var leftCol = body.children[0];
    if (!leftCol || leftCol.getAttribute('data-v191f-enhanced') === '1') return;
    leftCol.setAttribute('data-v191f-enhanced', '1');

    var detected = detectDeviceCurrency();
    var customCcy = (api.settings.customCurrencyCode || '').toUpperCase();
    var activeCcy = resolveActiveCurrency();
    var isAuto = !customCcy;
    var quickCodes = ['USD', 'HKD', 'JPY', 'TWD', 'CNY', 'EUR', 'GBP', 'AUD', 'SGD', 'KRW', 'CAD', 'CHF'];

    var wrap = document.createElement('div');
    wrap.style.display = 'flex';
    wrap.style.flexDirection = 'column';
    wrap.style.gap = '10px';
    wrap.innerHTML =
      '<div class="s-label">' + tr('LANGUAGE / 語言 / 言語', '語言 / LANGUAGE / 言語', '言語 / LANGUAGE / 語言') + '</div>' +
      '<div class="s-card"><div style="display:flex;gap:6px;">' +
        ['English', '繁體中文', '日本語'].map(function (lbl, idx) {
          return '<button class="s-chip' + ((api.settings.appLanguage || 0) === idx ? ' active' : '') + '" data-lang="' + idx + '" style="flex:1;">' + lbl + '</button>';
        }).join('') +
      '</div></div>' +
      '<div class="s-label">' + tr('REFERENCE / LOCAL CURRENCY', '參考／本地貨幣設定', '基準ローカル通貨設定') + '</div>' +
      '<div class="s-card">' +
        '<button class="s-chip' + (isAuto ? ' active' : '') + '" id="s-ccy-auto" style="text-align:left;">📍 ' + tr('Use Device Location Currency', '使用裝置所在地區貨幣', '端末の現在地通貨を使用') + ' (' + detected + ')</button>' +
        '<div class="chip-grid">' + quickCodes.map(function (code) {
          return '<button class="s-chip' + (!isAuto && activeCcy === code ? ' active' : '') + '" data-ccy="' + code + '">' + code + '</button>';
        }).join('') + '</div>' +
        '<div style="display:flex;gap:8px;"><input id="s-ccy-in" class="s-input" maxlength="3" placeholder="MYR, THB, INR..." value="' + escapeHtml(customCcy) + '"><button id="s-ccy-apply" class="s-btn">' + tr('Apply', '套用', '適用') + '</button></div>' +
      '</div>' +
      '<div class="s-label">' + tr('CLOCK TYPOGRAPHY STUDIO', '時鐘字型工作室', 'フォントスタジオ') + '</div>' +
      '<div class="s-card"><div class="chip-grid">' + CLOCK_FONTS.map(function (f, idx) {
        return '<button class="s-chip' + ((api.settings.clockFontIdx || 0) === idx ? ' active' : '') + '" data-cfont="' + idx + '">' + escapeHtml(f.name) + '</button>';
      }).join('') + '</div></div>';

    leftCol.insertBefore(wrap, leftCol.firstChild);

    var lBtns = wrap.querySelectorAll('[data-lang]');
    for (var i = 0; i < lBtns.length; i++) {
      lBtns[i].addEventListener('click', function () {
        api.settings.appLanguage = parseInt(this.getAttribute('data-lang'), 10);
        api.saveSettings(); applyTranslationsAndFont(); api.renderSettingsModal();
      });
    }
    document.getElementById('s-ccy-auto').addEventListener('click', function () {
      api.settings.customCurrencyCode = '';
      api.saveSettings(); renderAllStocksAndWidgets(); api.renderSettingsModal();
    });
    var cBtns = wrap.querySelectorAll('[data-ccy]');
    for (var j = 0; j < cBtns.length; j++) {
      cBtns[j].addEventListener('click', function () {
        api.settings.customCurrencyCode = this.getAttribute('data-ccy');
        api.saveSettings(); renderAllStocksAndWidgets(); api.renderSettingsModal();
      });
    }
    document.getElementById('s-ccy-apply').addEventListener('click', function () {
      var v = (document.getElementById('s-ccy-in').value || '').trim().toUpperCase().replace(/[^A-Z]/g, '').slice(0, 3);
      if (v.length === 3) {
        api.settings.customCurrencyCode = v;
        api.saveSettings(); renderAllStocksAndWidgets(); api.renderSettingsModal();
      }
    });
    var fBtns = wrap.querySelectorAll('[data-cfont]');
    for (var k = 0; k < fBtns.length; k++) {
      fBtns[k].addEventListener('click', function () {
        api.settings.clockFontIdx = parseInt(this.getAttribute('data-cfont'), 10);
        api.saveSettings(); applyTranslationsAndFont(); api.renderSettingsModal();
      });
    }
  }

  function applyTranslationsAndFont() {
    if (!api) return;
    var fontObj = CLOCK_FONTS[api.settings.clockFontIdx || 0] || CLOCK_FONTS[0];
    document.documentElement.style.setProperty('--clock-font', fontObj.css);
    var tabLabels = [
      tr('Widgets', '桌面小工具', 'ウィジェット'),
      tr('Clocks', '全螢幕時鐘', '時計'),
      tr('Stocks', '股市與外匯', '株式・為替'),
      tr('Photos', '相片相框', 'フォト'),
      'StandFlow Clock'
    ];
    var tabs = document.querySelectorAll('#mode-tabs .mode-tab');
    for (var i = 0; i < tabs.length && i < tabLabels.length; i++) {
      tabs[i].textContent = tabLabels[i];
    }
    var setBtn = document.getElementById('open-settings-btn');
    if (setBtn) setBtn.textContent = '⚙ ' + tr('Settings', '設定', '設定');
    updateClocksCompactHud();
    renderAllStocksAndWidgets();
  }

  function renderAllStocksAndWidgets() {
    renderStocksWidget();
    renderQuoteWidget();
    renderMemeWidget();
    enhanceTimerWidget();
    renderStocksPage();
  }

  window.StandByV191F = {
    drawExtraWatchFace: drawExtraWatchFace,
    updateClocksCompactHud: updateClocksCompactHud,
    enhanceSettingsModal: enhanceSettingsModal,
    enhanceTimerWidget: enhanceTimerWidget,
    init: function (bridge) {
      api = bridge;
      fetchOpenErRates();
      loadDailyMeme();
      applyTranslationsAndFont();

      var cityBtn = document.getElementById('ww-pick-city-btn');
      if (cityBtn) cityBtn.addEventListener('click', function (e) { e.stopPropagation(); openCityModal(); });

      var pfPlay = document.getElementById('pf-music-play'), pfNext = document.getElementById('pf-music-next');
      if (pfPlay) pfPlay.addEventListener('click', function (e) { e.stopPropagation(); api.mediaToggle(); updatePhotosMusicBar(); });
      if (pfNext) pfNext.addEventListener('click', function (e) { e.stopPropagation(); api.mediaNext(); updatePhotosMusicBar(); });

      function updatePhotosMusicBar() {
        var ms = api.getMediaState();
        if (pfPlay) pfPlay.textContent = ms.isPlaying ? '⏸' : '▶';
      }

      // Live 1s stocks & clocks update tick
      setInterval(function () {
        var d = new Date(api.nowMs());
        tickExtraClocks(d);
        enhanceTimerWidget();
        updatePhotosMusicBar();
        if (api.settings.page === 0 && api.settings.leftIdx === 2) {
          // Jiggle live synthetic stream slightly between Yahoo fetches
          Object.keys(quotes).forEach(function (s) {
            if (!quotes[s].liveFromYahoo && Math.random() > 0.35) {
              var q = quotes[s];
              var delta = q.price * ((Math.random() - 0.5) * 0.0006);
              q.price = Math.max(0.00001, q.price + delta);
              q.sparkline.push(q.price);
              if (q.sparkline.length > 60) q.sparkline.shift();
            }
          });
          renderStocksWidget();
        }
        if (api.settings.page === 2) {
          var ae = document.activeElement;
          var typingInStocks = ae && ae.tagName === 'INPUT' && ae.closest && ae.closest('#page-stocks');
          Object.keys(quotes).forEach(function (s) {
            if (!quotes[s].liveFromYahoo && Math.random() > 0.35) {
              var q = quotes[s];
              var delta = q.price * ((Math.random() - 0.5) * 0.0006);
              q.price = Math.max(0.00001, q.price + delta);
              q.sparkline.push(q.price);
              if (q.sparkline.length > 60) q.sparkline.shift();
            }
          });
          if (!typingInStocks) renderStocksPage();
        }
      }, 1000);

      // Gentle background Yahoo refresh for active exchange
      setInterval(function () {
        if (api.settings.page === 2 && stocksSlide === 0) {
          var ex = EXCHANGES[api.settings.stockExchangeIdx || 0] || EXCHANGES[0];
          ex.stocks.forEach(function (s) { refreshYahooQuote(s); });
        }
      }, 15000);
    }
  };
})();
