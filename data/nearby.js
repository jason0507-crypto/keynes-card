/* =========================================================
   附近優惠資料（月費層「附近優惠」用；方案 B：自有資料庫＋前端 Haversine 排序，不呼叫 Google Places）
   全域變數 window.NEARBY_DATA

   ⚠ 目前全部是「範例資料」（isSample: true），UI 會標示「範例資料」。
   正式資料需另行整理：停車場可接政府開放資料（各縣市路外停車場資訊、交通部 TDX 停車資料），
   餐廳／飯店優惠從銀行公告整理（每筆附官方公告網址與查核日）。

   欄位：
     id        唯一 id
     name      地點名稱
     type      parking｜dining｜hotel｜hsr｜airport（對應 data/perks.js 的權益 type）
     lat, lng  座標。規則：只放公開知名地標（車站、機場、地標建築）的近似座標；
               其他地點一律為 null（不捏造座標），UI 會列在「無固定座標」區，不參與距離排序。
     cards     可用的「卡片 id」或「權益方案 id」（data/perks.js programs[].id），程式會展開成卡片 id
     airport   （選填）機場代稱，用來從權益方案的 lots 篩出該機場的合作停車場
     perk      優惠描述（簡述，詳細條件以官網為準）
     sourceUrl 官方來源（取自 data/perks.js 對應方案的 sourceUrls）
     isSample  true＝範例資料
   ========================================================= */
window.NEARBY_DATA = {
  version: '2026-12-07',
  note: '範例資料：位置與優惠對應僅供原型展示，正式上線前需逐筆查核。',
  items: [
    // ── 高鐵（升等權益多於 2026/12/31 結束；台灣高鐵自 2027/1/1 起不再提供信用卡商務車廂升等專案）
    { id: 'nb-thsr-taipei', name: '高鐵台北站（台北車站）', type: 'hsr', lat: 25.0478, lng: 121.5170,
      cards: ['cathay-world-hsr', 'scsb-hsr', 'mega-inf-hsr', 'taishin-hsr', 'sinopac-wealth-hsr', 'chb-top-hsr'],
      perk: '高鐵商務車廂升等／高鐵接送等禮遇（多數 2026/12/31 結束）',
      sourceUrl: 'https://www.taishinbank.com.tw/TS/TS02/TS0201/TS020104/TS02010404/TSB0095432', isSample: true },
    { id: 'nb-thsr-taichung', name: '高鐵台中站', type: 'hsr', lat: 24.1121, lng: 120.6157,
      cards: ['cathay-world-hsr', 'scsb-hsr', 'mega-inf-hsr', 'taishin-hsr', 'sinopac-wealth-hsr', 'chb-top-hsr'],
      perk: '高鐵商務車廂升等／高鐵接送等禮遇（多數 2026/12/31 結束）',
      sourceUrl: 'https://www.taishinbank.com.tw/TS/TS02/TS0201/TS020104/TS02010404/TSB0095432', isSample: true },
    { id: 'nb-thsr-zuoying', name: '高鐵左營站', type: 'hsr', lat: 22.6873, lng: 120.3076,
      cards: ['cathay-world-hsr', 'scsb-hsr', 'mega-inf-hsr', 'taishin-hsr', 'sinopac-wealth-hsr', 'chb-top-hsr'],
      perk: '高鐵商務車廂升等／高鐵接送等禮遇（多數 2026/12/31 結束）',
      sourceUrl: 'https://www.taishinbank.com.tw/TS/TS02/TS0201/TS020104/TS02010404/TSB0095432', isSample: true },

    // ── 機場（貴賓室、接送、外圍停車）
    { id: 'nb-tpe-lounge', name: '桃園國際機場：機場貴賓室／接送', type: 'airport', lat: 25.0797, lng: 121.2342,
      cards: ['cathay-world-lounge', 'chb-top-lounge', 'scsb-lounge', 'yuanta-diamond-lounge', 'sc-beyond-lounge', 'kgi-inf-perks',
        'ctbc-marriott-lounge', 'taishin-lounge', 'taishin-pp', 'hsbc-travel-perks',
        'cathay-world-transfer', 'esun-world-transfer', 'esun-starlux-transfer', 'chb-top-transfer', 'sc-beyond-transfer', 'sinopac-wealth-transfer'],
      perk: '機場貴賓室（含 Priority Pass 等）與機場接送，次數與條件依各卡規定',
      sourceUrl: 'https://www.taishinbank.com.tw/TSB/personal/credit/intro/rights/oversea/right0102/', isSample: true },
    { id: 'nb-tpe-parking', name: '桃園國際機場：外圍停車場', type: 'airport', airport: '桃園', lat: 25.0797, lng: 121.2342,
      cards: ['cathay-air', 'ctbc-air', 'esun-air', 'sinopac-air', 'fubon-air', 'taishin-air', 'mega-air', 'scsb-air', 'yuanta-diamond-air', 'hsbc-travel-air', 'sc-beyond-air'],
      perk: '以該卡支付機票／團費，出國期間外圍停車場免費停車（停車場位置見官網）',
      sourceUrl: 'https://www.cathaybk.com.tw/cathaybk/personal/credit-card/cards/rights/airportparking/', isSample: true },
    { id: 'nb-tsa-lounge', name: '台北松山機場：機場貴賓室', type: 'airport', lat: 25.0694, lng: 121.5525,
      cards: ['taishin-lounge', 'taishin-pp', 'cathay-world-lounge', 'scsb-lounge', 'kgi-inf-perks', 'hsbc-travel-perks'],
      perk: '機場貴賓室（可用場館依各卡官網公告）',
      sourceUrl: 'https://www.taishinbank.com.tw/TSB/personal/credit/intro/rights/oversea/right0102/', isSample: true },
    { id: 'nb-rmq-parking', name: '台中國際機場：外圍停車場', type: 'airport', airport: '台中', lat: 24.2647, lng: 120.6208,
      cards: ['esun-air', 'fubon-air', 'scsb-air'],
      perk: '以該卡支付機票／團費，出國期間外圍停車場免費停車（停車場位置見官網）',
      sourceUrl: 'https://www.esunbank.com/zh-tw/personal/credit-card/benefit/airport-parking', isSample: true },
    { id: 'nb-khh-airport', name: '高雄國際機場：貴賓室與外圍停車', type: 'airport', airport: '高雄', lat: 22.5771, lng: 120.3500,
      cards: ['cathay-air', 'ctbc-air', 'esun-air', 'sinopac-air', 'fubon-air', 'mega-air', 'scsb-air', 'hsbc-travel-air', 'taishin-pp', 'cathay-world-lounge'],
      perk: '外圍停車場免費停車；部分卡可使用機場貴賓室',
      sourceUrl: 'https://www.ctbcbank.com/twrbo/zh_tw/cc_index/cc_additional/cc_add_index/cc_add_airportparking.html', isSample: true },

    // ── 停車
    { id: 'nb-101-parking', name: '台北101 館內停車', type: 'parking', lat: 25.0340, lng: 121.5645,
      cards: ['ctbc-101-mall'],
      perk: '台北101 聯名卡館內停車禮遇（條件見官網）',
      sourceUrl: 'https://www.ctbcbank.com/twrbo/zh_tw/cc_index/cc_product/cc_introduction_index/C_TAIPEI101.html', isSample: true },
    { id: 'nb-dudu-chain', name: '中興嘟嘟房（各場站）', type: 'parking', lat: null, lng: null,
      cards: ['scsb-city', 'sinopac-wealth-city', 'taishin-city', 'fubon-city', 'mega-city', 'kgi-city', 'ctbc-city', 'ubot-city', 'feib-lexing-city', 'feib-nc-city', 'tbb-dudu-city'],
      perk: '前月消費達門檻可享市區免費停車時數（各場站位置見嘟嘟房官網）',
      sourceUrl: 'https://www.ctbcbank.com/twrbo/zh_tw/cc_index/cc_additional/cc_add_index/cc_add_urbanpark.html', isSample: true },
    { id: 'nb-tl-chain', name: '台灣聯通停車場（各場站）', type: 'parking', lat: null, lng: null,
      cards: ['chb-top-city', 'scsb-city', 'sinopac-wealth-city', 'taishin-city', 'fubon-city', 'mega-city', 'kgi-city', 'ctbc-city', 'ubot-city', 'dbs-livefresh-city', 'tcbb-world-city'],
      perk: '前月消費達門檻可享市區免費停車時數（各場站位置見台灣聯通官網）',
      sourceUrl: 'https://www.taishinbank.com.tw/TSB/personal/credit/intro/rights/parking/right0301/', isSample: true },
    { id: 'nb-skm-parking', name: '新光三越 館內停車', type: 'parking', lat: null, lng: null,
      cards: ['taishin-skm-mall'],
      perk: '新光三越聯名卡館內停車禮遇（各館條件見官網）',
      sourceUrl: 'https://www.taishinbank.com.tw/TSB/personal/credit/intro/overview/cg008/card001/', isSample: true },

    // ── 餐廳
    { id: 'nb-cathay-dining', name: '國泰世華世界卡指定餐廳（台北君悅等）', type: 'dining', lat: null, lng: null,
      cards: ['cathay-world-dining'],
      perk: '指定飯店餐廳 2 人同行 5 折起（名單見官網）',
      sourceUrl: 'https://www.cathaybk.com.tw/cathaybk/personal/credit-card/cards/intro/world/', isSample: true },
    { id: 'nb-hsbc-dining', name: '滙豐旅人卡合作飯店餐廳', type: 'dining', lat: null, lng: null,
      cards: ['hsbc-travel-dining'],
      perk: '飯店美食最優 75 折（名單見官網）',
      sourceUrl: 'https://www.hsbc.com.tw/zh-tw/credit-cards/products/travel/', isSample: true },
    { id: 'nb-kgi-dining', name: '凱基無限卡五星美饌', type: 'dining', lat: null, lng: null,
      cards: ['kgi-inf-dining'],
      perk: '五星飯店餐廳兩人同行一人免費（名單見官網）',
      sourceUrl: 'https://www.kgibank.com.tw/zh-tw/personal/credit-card/list/visa-infinite-card', isSample: true },

    // ── 飯店
    { id: 'nb-marriott', name: '萬豪旅享家合作飯店', type: 'hotel', lat: null, lng: null,
      cards: ['ctbc-marriott-hotel'],
      perk: '萬豪旅享家會籍與住宿禮遇（條件見官網）',
      sourceUrl: 'https://mkt.ctbcbank.com/long/creditcard/Marriott/index.html', isSample: true },
    { id: 'nb-esun-hotel', name: '玉山世界／無限卡精選飯店', type: 'hotel', lat: null, lng: null,
      cards: ['esun-world-hotel'],
      perk: '精選飯店平日住宿優惠（名單見官網）',
      sourceUrl: 'https://www.esunbank.com/zh-tw/personal/credit-card/intro/world-card/infinite-card', isSample: true }
  ],
  // 手動選擇位置（沒有 GPS 或拒絕定位時）：只列公開知名地標
  landmarks: [
    // 定位失敗／逾時時的「選地標」清單（第一個為預設）；座標為公開地標的近似位置
    { id: 'lm-taipei', name: '台北車站（高鐵台北站）', lat: 25.0478, lng: 121.5170 },
    { id: 'lm-101', name: '信義區（台北101）', lat: 25.0340, lng: 121.5645 },
    { id: 'lm-tsa', name: '松山機場', lat: 25.0697, lng: 121.5525 },
    { id: 'lm-tpe', name: '桃園國際機場', lat: 25.0797, lng: 121.2342 },
    { id: 'lm-taoyuan-hsr', name: '高鐵桃園站', lat: 25.0129, lng: 121.2150 },
    { id: 'lm-hsinchu-hsr', name: '高鐵新竹站', lat: 24.8081, lng: 121.0402 },
    { id: 'lm-taichung-hsr', name: '高鐵台中站', lat: 24.1121, lng: 120.6157 },
    { id: 'lm-zuoying', name: '高鐵左營站', lat: 22.6873, lng: 120.3076 }
  ]
};
