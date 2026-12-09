/* 台灣信用卡回饋資料庫 v2（299 張卡）— 由 build.js 產生；以銀行官網為準，資料缺口見 gaps.md */
window.CARD_DATA = {
 "version": 3,
 "lastVerified": "2026-12-07",
 "categories": [
  {
   "id": "general",
   "label": "一般消費",
   "icon": "🧾",
   "group": "日常",
   "scope": "domestic",
   "hint": "國內、無特定通路"
  },
  {
   "id": "convenience",
   "label": "超商",
   "icon": "🏪",
   "group": "日常",
   "scope": "domestic",
   "hint": "7-ELEVEN、全家等"
  },
  {
   "id": "supermarket",
   "label": "超市量販",
   "icon": "🛒",
   "group": "日常",
   "scope": "domestic",
   "hint": "全聯、家樂福、萬家福、LOPIA 等"
  },
  {
   "id": "gas",
   "label": "加油",
   "icon": "⛽",
   "group": "日常",
   "scope": "domestic",
   "hint": "中油、台塑等"
  },
  {
   "id": "drugstore",
   "label": "藥妝",
   "icon": "💄",
   "group": "日常",
   "scope": "domestic",
   "hint": "屈臣氏、康是美、寶雅"
  },
  {
   "id": "costco",
   "label": "好市多",
   "icon": "",
   "group": "日常",
   "scope": "domestic",
   "hint": "Costco 台灣實體賣場",
   "onlyCards": [
    "fubon-costco"
   ],
   "onlyNote": "台灣 Costco 店內僅接受富邦 Costco 聯名卡（依媒體報導，請以 Costco 公告為準）"
  },
  {
   "id": "department",
   "label": "百貨",
   "icon": "🛍️",
   "group": "日常",
   "scope": "domestic",
   "hint": "新光三越、SOGO、遠百等"
  },
  {
   "id": "dining",
   "label": "餐廳",
   "icon": "🍽️",
   "group": "餐飲",
   "scope": "domestic",
   "hint": "國內餐廳（各卡範圍不同）"
  },
  {
   "id": "delivery",
   "label": "外送",
   "icon": "🛵",
   "group": "餐飲",
   "scope": "domestic",
   "hint": "Uber Eats、foodpanda"
  },
  {
   "id": "momo",
   "label": "momo",
   "icon": "📦",
   "group": "網購",
   "scope": "domestic",
   "hint": "momo 購物網"
  },
  {
   "id": "shopee",
   "label": "蝦皮",
   "icon": "🧡",
   "group": "網購",
   "scope": "domestic",
   "hint": "蝦皮購物（不含跨境）"
  },
  {
   "id": "pchome",
   "label": "PChome",
   "icon": "🖥️",
   "group": "網購",
   "scope": "domestic",
   "hint": "PChome 24h"
  },
  {
   "id": "coupang",
   "label": "酷澎",
   "icon": "🚀",
   "group": "網購",
   "scope": "domestic",
   "hint": "Coupang 酷澎"
  },
  {
   "id": "streaming",
   "label": "數位訂閱",
   "icon": "🎬",
   "group": "網購",
   "scope": "domestic",
   "hint": "Netflix、Spotify、App Store、AI 工具"
  },
  {
   "id": "linepay",
   "label": "LINE Pay",
   "icon": "💚",
   "group": "行動支付",
   "scope": "domestic",
   "hint": "以 LINE Pay 綁卡付款"
  },
  {
   "id": "jkopay",
   "label": "街口支付",
   "icon": "🔴",
   "group": "行動支付",
   "scope": "domestic",
   "hint": "以街口綁卡付款"
  },
  {
   "id": "pxpay",
   "label": "全支付",
   "icon": "🟦",
   "group": "行動支付",
   "scope": "domestic",
   "hint": "以全支付綁卡付款"
  },
  {
   "id": "applepay",
   "label": "Apple/Google Pay",
   "icon": "📱",
   "group": "行動支付",
   "scope": "domestic",
   "hint": "手機感應支付"
  },
  {
   "id": "rail",
   "label": "高鐵／台鐵",
   "icon": "🚄",
   "group": "交通旅遊",
   "scope": "domestic",
   "hint": "官網、App、車站購票"
  },
  {
   "id": "taxi",
   "label": "Uber／計程車",
   "icon": "🚕",
   "group": "交通旅遊",
   "scope": "domestic",
   "hint": "Uber、台灣大車隊等"
  },
  {
   "id": "autoload",
   "label": "悠遊卡自動加值",
   "icon": "💳",
   "group": "交通旅遊",
   "scope": "autoload",
   "hint": "信用卡自動加值"
  },
  {
   "id": "overseas",
   "label": "海外消費",
   "icon": "🌏",
   "group": "交通旅遊",
   "scope": "overseas",
   "hint": "外幣／國外商店（含實體）"
  },
  {
   "id": "japan",
   "label": "日本",
   "icon": "🗾",
   "group": "交通旅遊",
   "scope": "overseas",
   "hint": "日本當地實體消費"
  },
  {
   "id": "travel",
   "label": "訂房／機票",
   "icon": "✈️",
   "group": "交通旅遊",
   "scope": "domestic",
   "hint": "Agoda、Booking、Klook、航空官網"
  },
  {
   "id": "insurance",
   "label": "保費",
   "icon": "🛡️",
   "group": "其他",
   "scope": "insurance",
   "hint": "一次付清保費"
  },
  {
   "id": "seven",
   "label": "7-ELEVEN",
   "icon": "🏪",
   "group": "日常",
   "scope": "domestic",
   "hint": "7-ELEVEN 實體門市",
   "parent": "convenience",
   "parentNote": "未特別註明時，比照「超商」計算"
  },
  {
   "id": "familymart",
   "label": "全家",
   "icon": "🏪",
   "group": "日常",
   "scope": "domestic",
   "hint": "全家便利商店",
   "parent": "convenience",
   "parentNote": "未特別註明時，比照「超商」計算"
  },
  {
   "id": "hilife",
   "label": "萊爾富／OK",
   "icon": "🏪",
   "group": "日常",
   "scope": "domestic",
   "hint": "萊爾富、OKmart",
   "parent": "convenience",
   "parentNote": "未特別註明時，比照「超商」計算"
  },
  {
   "id": "pxmart",
   "label": "全聯",
   "icon": "🛒",
   "group": "日常",
   "scope": "domestic",
   "hint": "全聯福利中心、大全聯",
   "parent": "supermarket",
   "parentNote": "未特別註明時，比照「超市量販」計算"
  },
  {
   "id": "carrefour",
   "label": "家樂福",
   "icon": "🛒",
   "group": "日常",
   "scope": "domestic",
   "hint": "家樂福量販／超市",
   "parent": "supermarket",
   "parentNote": "未特別註明時，比照「超市量販」計算"
  },
  {
   "id": "skm",
   "label": "新光三越",
   "icon": "🛍️",
   "group": "日常",
   "scope": "domestic",
   "hint": "新光三越百貨",
   "parent": "department",
   "parentNote": "未特別註明時，比照「百貨」計算"
  },
  {
   "id": "sogo",
   "label": "遠東SOGO",
   "icon": "🛍️",
   "group": "日常",
   "scope": "domestic",
   "hint": "遠東SOGO百貨",
   "parent": "department",
   "parentNote": "未特別註明時，比照「百貨」計算"
  },
  {
   "id": "poya",
   "label": "寶雅",
   "icon": "💄",
   "group": "日常",
   "scope": "domestic",
   "hint": "寶雅門市、寶雅線上買",
   "parent": "drugstore",
   "parentNote": "未特別註明時，比照「藥妝」計算"
  },
  {
   "id": "watsons",
   "label": "屈臣氏",
   "icon": "💄",
   "group": "日常",
   "scope": "domestic",
   "hint": "屈臣氏",
   "parent": "drugstore",
   "parentNote": "未特別註明時，比照「藥妝」計算"
  },
  {
   "id": "cosmed",
   "label": "康是美",
   "icon": "💄",
   "group": "日常",
   "scope": "domestic",
   "hint": "康是美",
   "parent": "drugstore",
   "parentNote": "未特別註明時，比照「藥妝」計算"
  },
  {
   "id": "cpc",
   "label": "中油",
   "icon": "⛽",
   "group": "日常",
   "scope": "domestic",
   "hint": "台灣中油直營站",
   "parent": "gas",
   "parentNote": "未特別註明時，比照「加油」計算"
  },
  {
   "id": "cafe",
   "label": "咖啡",
   "icon": "☕",
   "group": "餐飲",
   "scope": "domestic",
   "hint": "星巴克、路易莎、cama 等（多數卡歸餐飲或一般）",
   "parent": "dining",
   "parentNote": "未特別註明時，比照「餐廳」計算"
  },
  {
   "id": "ubereats",
   "label": "Uber Eats",
   "icon": "🛵",
   "group": "餐飲",
   "scope": "domestic",
   "hint": "Uber Eats 外送",
   "parent": "delivery",
   "parentNote": "未特別註明時，比照「外送」計算"
  },
  {
   "id": "foodpanda",
   "label": "foodpanda",
   "icon": "🛵",
   "group": "餐飲",
   "scope": "domestic",
   "hint": "foodpanda 外送",
   "parent": "delivery",
   "parentNote": "未特別註明時，比照「外送」計算"
  },
  {
   "id": "yahoo",
   "label": "Yahoo購物",
   "icon": "🟣",
   "group": "網購",
   "scope": "domestic",
   "hint": "Yahoo奇摩購物中心／超級商城"
  },
  {
   "id": "ecommerce",
   "label": "其他網購",
   "icon": "🌐",
   "group": "網購",
   "scope": "domestic",
   "hint": "未單獨列出的國內網購平台"
  },
  {
   "id": "icashpay",
   "label": "icash Pay",
   "icon": "🟠",
   "group": "行動支付",
   "scope": "domestic",
   "hint": "以 icash Pay 綁卡付款"
  },
  {
   "id": "easywallet",
   "label": "悠遊付",
   "icon": "🔵",
   "group": "行動支付",
   "scope": "domestic",
   "hint": "以悠遊付綁卡付款"
  },
  {
   "id": "agoda",
   "label": "Agoda",
   "icon": "🏨",
   "group": "交通旅遊",
   "scope": "domestic",
   "hint": "Agoda 訂房",
   "parent": "travel",
   "parentNote": "未特別註明時，比照「訂房／機票」計算"
  },
  {
   "id": "booking",
   "label": "Booking.com",
   "icon": "🏨",
   "group": "交通旅遊",
   "scope": "domestic",
   "hint": "Booking.com 訂房",
   "parent": "travel",
   "parentNote": "未特別註明時，比照「訂房／機票」計算"
  },
  {
   "id": "klook",
   "label": "Klook／KKday",
   "icon": "🎫",
   "group": "交通旅遊",
   "scope": "domestic",
   "hint": "Klook、KKday 票券行程",
   "parent": "travel",
   "parentNote": "未特別註明時，比照「訂房／機票」計算"
  },
  {
   "id": "eztravel",
   "label": "易遊網",
   "icon": "✈️",
   "group": "交通旅遊",
   "scope": "domestic",
   "hint": "易遊網 ezTravel",
   "parent": "travel",
   "parentNote": "未特別註明時，比照「訂房／機票」計算"
  },
  {
   "id": "airline",
   "label": "航空公司官網",
   "icon": "🛫",
   "group": "交通旅遊",
   "scope": "domestic",
   "hint": "華航、長榮、星宇、國泰等官網購票",
   "parent": "travel",
   "parentNote": "未特別註明時，比照「訂房／機票」計算"
  },
  {
   "id": "korea",
   "label": "韓國",
   "icon": "🇰🇷",
   "group": "交通旅遊",
   "scope": "overseas",
   "hint": "韓國當地實體消費",
   "parent": "overseas",
   "parentNote": "未特別註明時，比照「海外消費」計算"
  },
  {
   "id": "telecom",
   "label": "電信費",
   "icon": "📶",
   "group": "其他",
   "scope": "domestic",
   "hint": "中華電信、台灣大、遠傳等月租（多數須代扣繳）"
  },
  {
   "id": "utilities",
   "label": "水電瓦斯",
   "icon": "💡",
   "group": "其他",
   "scope": "domestic",
   "hint": "台電、自來水、瓦斯代扣繳"
  },
  {
   "id": "cinema",
   "label": "電影院",
   "icon": "🎬",
   "group": "其他",
   "scope": "domestic",
   "hint": "威秀、秀泰、國賓等"
  },
  {
   "id": "parking",
   "label": "停車",
   "icon": "🅿️",
   "group": "交通旅遊",
   "scope": "domestic",
   "hint": "嘟嘟房、俥亭等停車場"
  }
 ],
 "cards": [
  {
   "id": "cathay-cube",
   "bank": "國泰世華",
   "name": "CUBE卡",
   "tagline": "切換權益方案，指定通路 2%～3.3%",
   "keywords": [
    "cube",
    "國泰",
    "小樹點",
    "cathay"
   ],
   "colors": [
    "#1e8a72",
    "#0b3d33"
   ],
   "rewardUnit": "小樹點（1點＝1元）",
   "base": {
    "domestic": {
     "rate": 0.3,
     "label": "一般消費"
    },
    "overseas": {
     "rate": 0.3,
     "label": "一般消費（未切換方案）"
    }
   },
   "excludes": {
    "convenience": "便利超商屬小額支付平台，未切換「集精選／台塑家」時不列一般消費回饋",
    "autoload": "悠遊卡加值不列入回饋",
    "seven": "便利超商屬小額支付平台，未切換「集精選／台塑家」時不列一般消費回饋",
    "familymart": "便利超商屬小額支付平台，未切換「集精選／台塑家」時不列一般消費回饋",
    "hilife": "便利超商屬小額支付平台，未切換「集精選／台塑家」時不列一般消費回饋"
   },
   "rules": [
    {
     "cats": [
      "streaming",
      "momo",
      "shopee",
      "pchome",
      "coupang"
     ],
     "rate": 3,
     "cap": null,
     "plan": "玩數位",
     "label": "玩數位（Level 2）",
     "needs": [
      "Level 2：CUBE App 繳卡費或本行帳戶自動扣繳"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "note": "Level 1 為 2%、Level 3（財富管理貴賓）為 3.3%。PChome 不含儲值及電子票券。綁定 LINE Pay、街口等第三方支付不適用指定消費。"
    },
    {
     "cats": [
      "delivery",
      "department",
      "drugstore",
      "dining",
      "skm",
      "sogo",
      "poya",
      "watsons",
      "cosmed",
      "cafe",
      "ubereats",
      "foodpanda"
     ],
     "rate": 3,
     "cap": null,
     "plan": "樂饗購",
     "label": "樂饗購（Level 2）",
     "needs": [
      "Level 2：CUBE App 繳卡費或本行帳戶自動扣繳"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "note": "外送限 Uber Eats、foodpanda；藥妝限康是美、屈臣氏；餐飲僅限透過聯合信用卡中心小額支付平台收費之餐廳與麥當勞，一般餐廳不一定適用。Level 1 為 2%、Level 3 為 3.3%。"
    },
    {
     "cats": [
      "overseas",
      "japan",
      "travel",
      "taxi",
      "rail",
      "agoda",
      "booking",
      "klook",
      "eztravel",
      "airline",
      "korea"
     ],
     "rate": 3,
     "cap": null,
     "plan": "趣旅行",
     "label": "趣旅行（Level 2）",
     "needs": [
      "Level 2：CUBE App 繳卡費或本行帳戶自動扣繳"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "note": "海外限實體消費。交通限台灣高鐵（台鐵未列）、Uber、yoxi、台灣大車隊等。訂房平台含 Agoda、Booking.com、Klook、KKday 等。Level 1 為 2%、Level 3 為 3.3%。"
    },
    {
     "cats": [
      "convenience",
      "gas",
      "supermarket",
      "seven",
      "familymart",
      "hilife",
      "pxmart",
      "carrefour",
      "cpc"
     ],
     "rate": 2,
     "cap": null,
     "plan": "集精選",
     "label": "集精選",
     "start": "2026-01-01",
     "end": "2026-12-31",
     "note": "超商限 7-ELEVEN、全家實體門市；加油限台灣中油直營站；超市限全聯實體門市（不含大全聯）、萬家福、LOPIA。各 Level 皆 2%。"
    },
    {
     "cats": [
      "gas",
      "convenience",
      "seven",
      "familymart",
      "hilife",
      "cpc"
     ],
     "rate": 2,
     "cap": null,
     "plan": "台塑家",
     "label": "台塑家",
     "start": "2026-06-01",
     "end": "2026-12-31",
     "note": "加油限台塑石油、台亞、福懋、統一速邁樂；超商含 7-ELEVEN、全家、萊爾富實體門市。"
    },
    {
     "cats": [
      "pxpay"
     ],
     "rate": 2,
     "cap": null,
     "plan": "全支付",
     "label": "全支付",
     "via": "全支付",
     "start": "2026-04-22",
     "end": "2026-12-31",
     "note": "需以全支付綁定 CUBE 卡付款；不含繳稅費、儲值、跨境支付等。"
    },
    {
     "cats": [
      "@domestic"
     ],
     "exceptCats": [
      "convenience"
     ],
     "rate": 1.2,
     "cap": null,
     "plan": "固定回饋",
     "label": "固定回饋（一般消費）",
     "start": "2026-08-03",
     "end": "2026-12-31",
     "note": "切換至固定回饋後，至 2026/12/31 不得再切換其他方案。不含保費。"
    },
    {
     "cats": [
      "@overseas"
     ],
     "rate": 2.5,
     "cap": null,
     "plan": "固定回饋",
     "label": "固定回饋（海外實體）",
     "start": "2026-08-03",
     "end": "2026-12-31",
     "note": "限海外實體消費；切換後至 2026/12/31 不得再換方案。"
    }
   ],
   "notes": [
    "每日可切換一次方案；消費當下的方案決定回饋。",
    "每月指定消費以「當日信用額度＋50萬元」為上限，超出僅 0.3%。",
    "分期付款不適用指定消費回饋，僅 0.3%。",
    "另有「慶生月」「童樂匯」「JCB冬日遊」等限定方案，未列入計算。"
   ],
   "sourceUrls": [
    "https://www.cathay-cube.com.tw/cathaybk/personal/product/credit-card/cards/cube",
    "https://www.cathay-cube.com.tw/cathaybk/personal/product/credit-card/cards/cube-list"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "perks": [
    {
     "id": "cathay-ins",
     "type": "travel_insurance",
     "title": "旅行平安險與旅遊不便險",
     "detail": "旅平險 3,500 萬；班機延誤 1 萬、行李遺失 3 萬、旅行文件重置 1 萬",
     "tier": "CUBE卡、長榮航空聯名（極致）御璽卡、亞洲萬里通聯名鈦商卡、雙幣鈦商卡、台塑聯名鈦商卡、現金回饋御璽卡",
     "conditions": [
      "以該卡支付公共運輸工具全額票款或 80% 以上團費"
     ],
     "start": "2026-01-01",
     "end": "2027-01-01",
     "sourceUrls": [
      "https://www.cathaybk.com.tw/cathaybk/personal/credit-card/cards/rights/travel-insurance/"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple"
    }
   ]
  },
  {
   "id": "esun-unicard",
   "bank": "玉山銀行",
   "name": "Unicard",
   "tagline": "百大指定消費 3%～4.5%",
   "keywords": [
    "unicard",
    "玉山",
    "e point",
    "esun"
   ],
   "colors": [
    "#2a2a72",
    "#009ffd"
   ],
   "rewardUnit": "玉山 e point（1點＝1元）",
   "base": {
    "domestic": {
     "rate": 1,
     "label": "一般消費",
     "needs": [
      "帳單e化＋玉山帳戶自動扣繳"
     ],
     "start": "2026-07-01",
     "end": "2026-12-31",
     "note": "未申請自動扣繳者一般消費為 0.3%。"
    }
   },
   "excludes": {
    "convenience": "超商屬非一般消費，不列入回饋",
    "seven": "超商屬非一般消費，不列入回饋",
    "familymart": "超商屬非一般消費，不列入回饋",
    "hilife": "超商屬非一般消費，不列入回饋"
   },
   "rules": [
    {
     "cats": [
      "gas",
      "momo",
      "shopee",
      "coupang",
      "delivery",
      "department",
      "drugstore",
      "linepay",
      "jkopay",
      "pxpay",
      "rail",
      "taxi",
      "overseas",
      "japan",
      "travel",
      "skm",
      "sogo",
      "poya",
      "watsons",
      "cosmed",
      "cpc",
      "ubereats",
      "foodpanda",
      "agoda",
      "booking",
      "klook",
      "eztravel",
      "airline",
      "korea"
     ],
     "rate": 3,
     "uncapped": 1,
     "cap": 1000,
     "capUnit": "點",
     "capPeriod": "月",
     "plan": "簡單選",
     "label": "百大指定消費・簡單選",
     "needs": [
      "帳單e化＋玉山帳戶自動扣繳"
     ],
     "start": "2026-07-01",
     "end": "2026-12-31",
     "note": "加碼 2% 每月上限 1,000 點。海外限日本等 18 國面對面實體交易；蝦皮不含跨境；加油限中油直營、台塑石油PAY；高鐵台鐵限官網/App/窗口。"
    },
    {
     "cats": [
      "gas",
      "momo",
      "shopee",
      "coupang",
      "delivery",
      "department",
      "drugstore",
      "linepay",
      "jkopay",
      "pxpay",
      "rail",
      "taxi",
      "overseas",
      "japan",
      "travel",
      "skm",
      "sogo",
      "poya",
      "watsons",
      "cosmed",
      "cpc",
      "ubereats",
      "foodpanda",
      "agoda",
      "booking",
      "klook",
      "eztravel",
      "airline",
      "korea"
     ],
     "rate": 4.5,
     "uncapped": 1,
     "cap": 5000,
     "capUnit": "點",
     "capPeriod": "月",
     "plan": "UP選",
     "label": "百大指定消費・UP選",
     "needs": [
      "帳單e化＋玉山帳戶自動扣繳",
      "UP選訂閱：149點，或上月刷3萬＋平均資產30萬"
     ],
     "start": "2026-07-01",
     "end": "2026-12-31",
     "note": "加碼 3.5% 每月上限 5,000 點。訂閱效期至當月底；簡單選 3%、任意選（自選 8 家）3.5%。"
    }
   ],
   "notes": [
    "方案以每月最後一日的設定計算當月百大加碼。",
    "經 LINE Pay、街口等支付付款，歸類為「行動支付」而非該特店。",
    "PChome、捷運、Netflix、一般餐廳未列入百大指定消費。"
   ],
   "sourceUrls": [
    "https://event.esunbank.com.tw/credit/unicard/index.html",
    "https://event.esunbank.com.tw/credit/unicard/discount-channel.html"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "perks": [
    {
     "id": "esun-ins",
     "type": "travel_insurance",
     "title": "信用卡綜合保險（旅平險／不便險）",
     "detail": "保額依卡等；班機延誤：世界／無限／商務／雙幣卡 2 萬，鈦金／御璽／晶緻／白金卡 1 萬，金卡／普卡 7,000",
     "tier": "玉山信用卡（依卡等）",
     "conditions": [
      "以該卡支付公共運輸工具全額票款或 80% 以上團費",
      "機票或團費刷退即失效",
      "悠遊卡功能支付不適用"
     ],
     "start": "2026-04-01",
     "end": "2027-03-31",
     "sourceUrls": [
      "https://www.esunbank.com/zh-tw/-/media/ESUNBANK/Files/Credit-Card/travel-card/insurance.pdf"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "id": "esun-pi",
   "bank": "玉山銀行",
   "name": "Pi 拍錢包信用卡",
   "tagline": "月刷 3 萬一般消費最高 3% P幣",
   "keywords": [
    "pi",
    "拍錢包",
    "p幣",
    "玉山"
   ],
   "colors": [
    "#ff7a00",
    "#c43b00"
   ],
   "rewardUnit": "P幣（1 P幣＝1元，效期180天）",
   "base": {
    "domestic": {
     "rate": 1,
     "label": "一般消費",
     "needs": [
      "帳單e化",
      "綁定 Pi 拍錢包 App"
     ],
     "start": "2026-09-01",
     "end": "2027-02-28",
     "note": "未申辦帳單e化者僅 0.3%。"
    },
    "insurance": {
     "rate": 1.2,
     "label": "保費一次付清",
     "start": "2026-09-01",
     "end": "2027-02-28"
    }
   },
   "excludes": {
    "convenience": "四大超商不列入回饋",
    "supermarket": "全聯不列入回饋（其他超市依一般消費）",
    "seven": "四大超商不列入回饋",
    "familymart": "四大超商不列入回饋",
    "hilife": "四大超商不列入回饋",
    "pxmart": "全聯不列入回饋（其他超市依一般消費）",
    "carrefour": "全聯不列入回饋（其他超市依一般消費）"
   },
   "rules": [
    {
     "cats": [
      "@domestic"
     ],
     "rate": 3,
     "uncapped": 1,
     "cap": 3000,
     "capUnit": "P幣",
     "capPeriod": "月",
     "label": "月累積滿 3 萬加碼",
     "needs": [
      "登錄",
      "當月國內外一般消費累積滿 30,000 元"
     ],
     "start": "2026-09-01",
     "end": "2027-02-28",
     "note": "累積 10,000～29,999 元則加碼 0.8%（合計 1.8%）。採擇優回饋。"
    }
   ],
   "notes": [
    "Pi 拍錢包通路單筆滿 499 元，登錄並設定玉山帳戶自動扣款，最高 5%（每月上限 300 P幣）。",
    "頁面未列國外消費之獨立回饋率。"
   ],
   "sourceUrls": [
    "https://event.esunbank.com.tw/credit/pi-card/index.html"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "perks": [
    {
     "id": "esun-ins",
     "type": "travel_insurance",
     "title": "信用卡綜合保險（旅平險／不便險）",
     "detail": "保額依卡等；班機延誤：世界／無限／商務／雙幣卡 2 萬，鈦金／御璽／晶緻／白金卡 1 萬，金卡／普卡 7,000",
     "tier": "玉山信用卡（依卡等）",
     "conditions": [
      "以該卡支付公共運輸工具全額票款或 80% 以上團費",
      "機票或團費刷退即失效",
      "悠遊卡功能支付不適用"
     ],
     "start": "2026-04-01",
     "end": "2027-03-31",
     "sourceUrls": [
      "https://www.esunbank.com/zh-tw/-/media/ESUNBANK/Files/Credit-Card/travel-card/insurance.pdf"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "id": "esun-kumamon",
   "bank": "玉山銀行",
   "name": "熊本熊卡",
   "tagline": "日本一般消費 2.5% 無上限",
   "keywords": [
    "熊本熊",
    "kumamon",
    "日本",
    "玉山"
   ],
   "colors": [
    "#111111",
    "#c8102e"
   ],
   "rewardUnit": "現金回饋（帳單折抵）",
   "base": {
    "domestic": {
     "rate": 0.5,
     "label": "國內一般消費",
     "needs": [
      "帳單e化＋玉山帳戶自動扣繳"
     ],
     "start": "2026-07-01",
     "end": "2026-12-31"
    }
   },
   "rules": [
    {
     "cats": [
      "japan"
     ],
     "rate": 2.5,
     "cap": null,
     "label": "日本一般消費",
     "start": "2026-07-01",
     "end": "2026-12-31",
     "note": "須於日本地區刷卡（收單為日本商店）。另收 1.5% 國外交易服務費。"
    },
    {
     "cats": [
      "japan"
     ],
     "rate": 8.5,
     "uncapped": 2.5,
     "cap": 500,
     "capPeriod": "期帳單",
     "label": "指定日本商店",
     "needs": [
      "登錄（活動期間一次）",
      "限指定商店"
     ],
     "start": "2026-07-01",
     "end": "2026-12-31",
     "note": "指定商店如 SUICA/PASMO/ICOCA、JR、BicCamera、唐吉軻德、UNIQLO、東京迪士尼等；加碼 6% 每期上限 500 元。另收 1.5% 國外交易服務費。"
    }
   ],
   "notes": [
    "國外消費一律收取 1.5% 國外交易服務費，實際淨回饋需扣除。",
    "頁面未列日本以外國家之回饋率。"
   ],
   "sourceUrls": [
    "https://event.esunbank.com.tw/credit/kumamon-card/japan-discount.html",
    "https://event.esunbank.com.tw/credit/kumamon-card/taiwan-discount.html"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "perks": [
    {
     "id": "esun-ins",
     "type": "travel_insurance",
     "title": "信用卡綜合保險（旅平險／不便險）",
     "detail": "保額依卡等；班機延誤：世界／無限／商務／雙幣卡 2 萬，鈦金／御璽／晶緻／白金卡 1 萬，金卡／普卡 7,000",
     "tier": "玉山信用卡（依卡等）",
     "conditions": [
      "以該卡支付公共運輸工具全額票款或 80% 以上團費",
      "機票或團費刷退即失效",
      "悠遊卡功能支付不適用"
     ],
     "start": "2026-04-01",
     "end": "2027-03-31",
     "sourceUrls": [
      "https://www.esunbank.com/zh-tw/-/media/ESUNBANK/Files/Credit-Card/travel-card/insurance.pdf"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "id": "taishin-richart",
   "bank": "台新銀行",
   "name": "Richart卡",
   "tagline": "7+1 大刷切換，指定通路 3.3%",
   "keywords": [
    "richart",
    "台新",
    "切換刷",
    "台新point"
   ],
   "colors": [
    "#2b2b2b",
    "#5c5c5c"
   ],
   "rewardUnit": "台新Point",
   "base": {
    "domestic": {
     "rate": 0.3,
     "label": "一般消費"
    }
   },
   "excludes": {
    "convenience": "四大超商屬不回饋項目（限台新Pay於指定方案）",
    "seven": "四大超商屬不回饋項目（限台新Pay於指定方案）",
    "familymart": "四大超商屬不回饋項目（限台新Pay於指定方案）",
    "hilife": "四大超商屬不回饋項目（限台新Pay於指定方案）"
   },
   "rules": [
    {
     "cats": [
      "supermarket",
      "gas",
      "rail",
      "taxi",
      "drugstore",
      "pxmart",
      "carrefour",
      "poya",
      "watsons",
      "cosmed",
      "cpc"
     ],
     "rate": 3.3,
     "cap": null,
     "plan": "天天刷",
     "label": "天天刷（LEVEL 2）",
     "needs": [
      "LEVEL 2：台新帳戶自動扣繳卡費"
     ],
     "start": "2026-07-01",
     "end": "2027-12-31",
     "note": "超市限萬家福、樂家康、大買家、唐吉訶德、LOPIA（不含全聯）；加油限中油直營、全國；高鐵台鐵限官網/App/車站；Uber 限台灣新臺幣。LEVEL 1 最高 1.3%。"
    },
    {
     "cats": [
      "convenience",
      "seven",
      "familymart",
      "hilife"
     ],
     "rate": 3.3,
     "cap": null,
     "plan": "天天刷",
     "via": "台新Pay",
     "label": "天天刷・超商（LEVEL 2）",
     "needs": [
      "LEVEL 2：台新帳戶自動扣繳卡費"
     ],
     "start": "2026-07-01",
     "end": "2027-12-31",
     "note": "限 7-11、全家且以台新Pay綁定付款，單筆限額 3,000 元；不含代收、禮物卡、儲值、菸品。"
    },
    {
     "cats": [
      "convenience",
      "seven",
      "familymart",
      "hilife"
     ],
     "rate": 3.8,
     "cap": null,
     "plan": "Pay著刷",
     "via": "台新Pay",
     "label": "Pay著刷・台新Pay（LEVEL 2）",
     "needs": [
      "LEVEL 2：台新帳戶自動扣繳卡費"
     ],
     "start": "2026-07-01",
     "end": "2027-12-31",
     "note": "官網注意事項舉例：台新Pay 綁定於 7-11 消費歸 Pay著刷 3.8%。"
    },
    {
     "cats": [
      "department",
      "skm",
      "sogo"
     ],
     "rate": 3.3,
     "cap": null,
     "plan": "大筆刷",
     "label": "大筆刷（LEVEL 2）",
     "needs": [
      "LEVEL 2：台新帳戶自動扣繳卡費"
     ],
     "start": "2026-07-01",
     "end": "2027-12-31",
     "note": "新光三越、遠東百貨、SOGO、微風等。"
    },
    {
     "cats": [
      "dining",
      "delivery",
      "cafe",
      "ubereats",
      "foodpanda"
     ],
     "rate": 3.3,
     "cap": null,
     "plan": "好饗刷",
     "label": "好饗刷（LEVEL 2）",
     "needs": [
      "LEVEL 2：台新帳戶自動扣繳卡費"
     ],
     "start": "2026-07-01",
     "end": "2027-12-31",
     "note": "全臺餐廳（MCC 5811–5814，不含餐券）；外送限 Uber Eats、foodpanda（台灣、新臺幣）。"
    },
    {
     "cats": [
      "momo",
      "shopee",
      "pchome",
      "coupang",
      "streaming"
     ],
     "rate": 3.3,
     "cap": null,
     "plan": "數趣刷",
     "label": "數趣刷（LEVEL 2）",
     "needs": [
      "LEVEL 2：台新帳戶自動扣繳卡費"
     ],
     "start": "2026-07-01",
     "end": "2027-12-31",
     "note": "PChome 購物車含儲值或電子票券則整筆不適用；串流含 Netflix、Disney+，AI 含 ChatGPT、Claude 等。"
    },
    {
     "cats": [
      "overseas",
      "japan",
      "travel",
      "agoda",
      "booking",
      "klook",
      "eztravel",
      "airline",
      "korea"
     ],
     "rate": 3.3,
     "cap": null,
     "plan": "玩旅刷",
     "label": "玩旅刷（LEVEL 2）",
     "needs": [
      "LEVEL 2：台新帳戶自動扣繳卡費"
     ],
     "start": "2026-07-01",
     "end": "2027-12-31",
     "note": "海外含實體及線上外幣交易；訂房平台含 Klook、Agoda、Booking.com；航空限官網或實體購票。"
    },
    {
     "cats": [
      "linepay"
     ],
     "rate": 2.3,
     "cap": null,
     "plan": "Pay著刷",
     "via": "LINE Pay",
     "label": "Pay著刷・LINE Pay",
     "needs": [
      "LEVEL 2：台新帳戶自動扣繳卡費"
     ],
     "start": "2026-07-01",
     "end": "2027-12-31",
     "note": "全盈+Pay 綁定同為 2.3%；全聯、大全聯不回饋。"
    }
   ],
   "notes": [
    "每日可於 Richart Life App 切換一次方案（23:59 前）。",
    "各方案每期加碼消費金額以「永久信用額度＋30萬元」為限，超出部分 0.3%。",
    "街口、全支付、My FamiPay 等支付不適用加碼方案。",
    "官網 LEVEL 1 各方案逐項回饋率表格未能完整擷取，僅確認「未完成設定者最高 1.3%」。",
    "另有 Chill刷（指定獨立店最高 10%）、假日刷 2%，未列入計算。"
   ],
   "sourceUrls": [
    "https://www.taishinbank.com.tw/TSB/personal/credit/intro/overview/future/ab46dfa7-5d88-11f1-b50f-0050568c09e3"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "perks": [
    {
     "id": "taishin-ins",
     "type": "travel_insurance",
     "title": "旅遊平安險",
     "detail": "身故及失能保額依卡等，最高 5,000 萬（無限卡等級）",
     "tier": "台新信用卡（依卡等）",
     "conditions": [
      "以該卡支付公共運輸工具全額票款或 80% 以上團費"
     ],
     "sourceUrls": [
      "https://www.taishinbank.com.tw/TSB/personal/credit/intro/rights/insurance/right0202/"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "taishin-hsr",
     "type": "hsr",
     "title": "高鐵商務車廂升等",
     "detail": "商務車廂升等優惠價 NT$450／張",
     "tier": "白金卡以上卡級",
     "conditions": [
      "限高鐵網路訂票、T-EX App 或車站窗口刷卡購票",
      "自 2027/1/1 起台灣高鐵不再提供信用卡商務升等專案"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.taishinbank.com.tw/TS/TS02/TS0201/TS020104/TS02010404/TSB0095432"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple"
    },
    {
     "id": "taishin-city",
     "type": "parking",
     "sub": "city",
     "title": "市區免費停車",
     "detail": "每日 2 小時，每期 10 小時（台灣聯通）",
     "tier": "御璽／鈦金／晶緻卡（含新光三越、大全聯、Richart、比漾等）、白金／金／普卡（含昇恆昌、大全聯）",
     "conditions": [
      "當月帳單新增消費 NT$12,000",
      "當月帳單新增消費達門檻，下期（結帳日後至次月結帳日）每卡每日 1 次"
     ],
     "start": "2026-02-01",
     "end": "2027-01-31",
     "sourceUrls": [
      "https://www.taishinbank.com.tw/TSB/personal/credit/intro/rights/parking/right0301/"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex",
     "lots": [
      "台灣聯通"
     ]
    },
    {
     "id": "taishin-air",
     "type": "airport",
     "sub": "parking",
     "title": "國際機場外圍停車禮遇",
     "detail": "全年 2 次，每次最高 5 天",
     "tier": "新光三越御璽／鈦金卡、Richart 卡（原三商美邦御璽卡）、太陽卡／玫瑰卡（需選該權益）",
     "conditions": [
      "3 個月內機票或團費合計 NT$30,000",
      "依卡別於使用前 3 或 6 個月內（含當月）以該卡支付當次機票或團費"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.taishinbank.com.tw/TSB/personal/credit/intro/rights/oversea/right0101/"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex",
     "lots": [
      "桃園機場：全勝出國停車場",
      "桃園機場：偉詮出國停車場",
      "桃園機場：連統停車場（連勝二場）",
      "桃園機場：日月亭平安停車場",
      "桃園機場：富士捷大園出國停車場",
      "桃園機場：連勝停車場",
      "桃園機場：嘟嘟房桃園機場外圍停車場",
      "台中機場：嘟嘟房臺中機場二站",
      "高雄機場：大程停車場",
      "高雄機場：大鵬停車場"
     ]
    }
   ]
  },
  {
   "id": "sinopac-daway",
   "bank": "永豐銀行",
   "name": "DAWAY卡",
   "tagline": "LINE Pay 國內 2%、海外 4%",
   "keywords": [
    "daway",
    "永豐",
    "line pay",
    "line points"
   ],
   "colors": [
    "#06c755",
    "#035e2a"
   ],
   "rewardUnit": "LINE POINTS",
   "base": {
    "domestic": {
     "rate": 0.5,
     "label": "國內一般消費",
     "needs": [
      "卡片需先綁定 LINE Pay"
     ],
     "note": "國內單筆未滿 100 元不回饋。"
    },
    "overseas": {
     "rate": 2.5,
     "label": "國外一般消費",
     "needs": [
      "卡片需先綁定 LINE Pay"
     ]
    }
   },
   "rules": [
    {
     "cats": [
      "linepay"
     ],
     "rate": 2,
     "uncapped": 0.5,
     "cap": 300,
     "capUnit": "點",
     "capPeriod": "帳單週期",
     "via": "LINE Pay",
     "label": "DAWAY GO・LINE Pay 加碼",
     "needs": [
      "永豐帳戶自動扣繳",
      "電子／行動帳單",
      "網銀會員並完成投資屬性問卷"
     ],
     "start": "2026-07-01",
     "end": "2026-12-31",
     "note": "加碼 1.5%，每帳單週期上限 300 點。"
    },
    {
     "cats": [
      "overseas",
      "japan",
      "korea"
     ],
     "rate": 4,
     "uncapped": 2.5,
     "cap": 300,
     "capUnit": "點",
     "capPeriod": "帳單週期",
     "via": "LINE Pay",
     "label": "DAWAY GO・海外 LINE Pay",
     "needs": [
      "永豐帳戶自動扣繳",
      "電子／行動帳單",
      "網銀會員並完成投資屬性問卷"
     ],
     "start": "2026-07-01",
     "end": "2026-12-31",
     "note": "需在海外以 LINE Pay 付款。加碼 1.5% 與國內共用每期 300 點上限。"
    }
   ],
   "notes": [
    "2026 下半年新戶 LINE Pay 再加碼 6%（每期上限 500 點）。",
    "千日慶（10/1–12/31）：登錄且 LINE Pay 累積滿 3 萬元再加碼 3%（上限 1,000 點、限量）。",
    "分期交易不享回饋；點數效期 180 天。"
   ],
   "sourceUrls": [
    "https://bank.sinopac.com/sinopacbt/personal/credit-card/introduction/bankcard/DAWAY.html"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "perks": [
    {
     "id": "sinopac-ins",
     "type": "travel_insurance",
     "title": "旅行平安險與旅行不便險",
     "detail": "旅平險依卡等：御璽／鈦金／晶緻卡 2,000 萬、白金／金／普卡 500 萬；班機延誤白金卡以下 7,000、其他 1 萬",
     "tier": "永豐信用卡（依卡等）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://bank.sinopac.com/sinopacBT/personal/credit-card/card-right/travel.html",
      "https://bank.sinopac.com/upload/sinopac/fileResources/19b49e488f0000004c84.pdf"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "id": "sinopac-dawho",
   "bank": "永豐銀行",
   "name": "DAWHO 現金回饋信用卡",
   "tagline": "大戶Plus 國內 5%、海外 6%",
   "keywords": [
    "dawho",
    "大戶",
    "永豐",
    "現金回饋"
   ],
   "colors": [
    "#141414",
    "#3d3d3d"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 1,
     "label": "國內一般消費",
     "start": "2026-07-01",
     "end": "2026-12-31"
    },
    "overseas": {
     "rate": 2,
     "label": "國外一般消費（外幣）",
     "start": "2026-07-01",
     "end": "2026-12-31"
    }
   },
   "rules": [
    {
     "cats": [
      "@domestic"
     ],
     "rate": 5,
     "uncapped": 1,
     "cap": 1000,
     "capPeriod": "帳單週期",
     "label": "大戶Plus 任務加碼",
     "needs": [
      "大戶Plus 等級",
      "DAWHO 數位帳戶自動扣繳",
      "電子／行動帳單"
     ],
     "start": "2026-07-01",
     "end": "2026-12-31",
     "note": "加碼 4% 每帳單週期上限 1,000 元；大戶等級加碼 2.5%（上限 400 元）。"
    },
    {
     "cats": [
      "@domestic"
     ],
     "rate": 3.5,
     "uncapped": 1,
     "cap": 400,
     "capPeriod": "帳單週期",
     "label": "大戶 任務加碼",
     "needs": [
      "大戶 等級",
      "DAWHO 數位帳戶自動扣繳",
      "電子／行動帳單"
     ],
     "start": "2026-07-01",
     "end": "2026-12-31"
    },
    {
     "cats": [
      "@overseas"
     ],
     "rate": 6,
     "uncapped": 2,
     "cap": 1000,
     "capPeriod": "帳單週期",
     "label": "大戶Plus 任務加碼（海外）",
     "needs": [
      "大戶Plus 等級",
      "DAWHO 數位帳戶自動扣繳",
      "電子／行動帳單"
     ],
     "start": "2026-07-01",
     "end": "2026-12-31",
     "note": "與國內加碼共用每期 1,000 元上限。"
    },
    {
     "cats": [
      "autoload"
     ],
     "rate": 5,
     "cap": 500,
     "capPeriod": "帳單週期",
     "label": "悠遊卡自動加值（大戶Plus）",
     "needs": [
      "大戶Plus 等級",
      "完成指定任務"
     ],
     "start": "2026-07-01",
     "end": "2026-12-31",
     "note": "大戶等級為 3%（上限 100 元）。"
    }
   ],
   "notes": [
    "任務加碼不含保費代繳；分期交易不回饋。",
    "等級晉升條件見 DAWHO 官網（本站未收錄）。"
   ],
   "sourceUrls": [
    "https://bank.sinopac.com/sinopacBT/personal/credit-card/introduction/bankcard/DAWHO.html"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "perks": [
    {
     "id": "sinopac-ins",
     "type": "travel_insurance",
     "title": "旅行平安險與旅行不便險",
     "detail": "旅平險依卡等：御璽／鈦金／晶緻卡 2,000 萬、白金／金／普卡 500 萬；班機延誤白金卡以下 7,000、其他 1 萬",
     "tier": "永豐信用卡（依卡等）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://bank.sinopac.com/sinopacBT/personal/credit-card/card-right/travel.html",
      "https://bank.sinopac.com/upload/sinopac/fileResources/19b49e488f0000004c84.pdf"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "id": "sinopac-sport",
   "bank": "永豐銀行",
   "name": "SPORT卡",
   "tagline": "運動任務＋手機支付最高 5% 豐點",
   "keywords": [
    "sport",
    "永豐",
    "豐點",
    "運動"
   ],
   "colors": [
    "#ff3d3d",
    "#7a0019"
   ],
   "rewardUnit": "豐點（1豐點＝1元）",
   "base": {
    "domestic": {
     "rate": 1,
     "label": "一般消費",
     "needs": [
      "電子／行動帳單",
      "大咖DACARD App 串接運動數據"
     ],
     "start": "2026-07-01",
     "end": "2026-12-31",
     "note": "未設定電子帳單僅 0.3%；未下載 App 且無運動數據則不回饋。"
    }
   },
   "rules": [
    {
     "cats": [
      "applepay",
      "drugstore",
      "streaming",
      "poya",
      "watsons",
      "cosmed"
     ],
     "rate": 4,
     "cap": null,
     "label": "指定支付／通路 +3%",
     "needs": [
      "電子／行動帳單",
      "大咖DACARD App"
     ],
     "start": "2026-07-01",
     "end": "2026-12-31",
     "note": "指定支付：Apple Pay、Google Pay、Samsung Pay、Garmin Pay。藥妝：屈臣氏、康是美、寶雅等。數位：App Store、Google Play、Nintendo、PlayStation、Steam。頁面未列上限。"
    },
    {
     "cats": [
      "applepay",
      "drugstore",
      "streaming",
      "poya",
      "watsons",
      "cosmed"
     ],
     "rate": 5,
     "cap": null,
     "label": "指定支付／通路 +3%＋運動獎勵 +1%",
     "needs": [
      "電子／行動帳單",
      "運動任務：月消耗1萬大卡或畫圈10次",
      "永豐／京城帳戶自動扣繳"
     ],
     "start": "2026-07-01",
     "end": "2026-12-31"
    }
   ],
   "notes": [
    "分期交易不回饋；指定通路限直營門市、官網與原平台。"
   ],
   "sourceUrls": [
    "https://bank.sinopac.com/sinopacBT/personal/credit-card/introduction/bankcard/sportcard.html",
    "https://bank.sinopac.com/sinopacBT/personal/credit-card/news/20260408163651379000000000000416.html"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "perks": [
    {
     "id": "sinopac-ins",
     "type": "travel_insurance",
     "title": "旅行平安險與旅行不便險",
     "detail": "旅平險依卡等：御璽／鈦金／晶緻卡 2,000 萬、白金／金／普卡 500 萬；班機延誤白金卡以下 7,000、其他 1 萬",
     "tier": "永豐信用卡（依卡等）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://bank.sinopac.com/sinopacBT/personal/credit-card/card-right/travel.html",
      "https://bank.sinopac.com/upload/sinopac/fileResources/19b49e488f0000004c84.pdf"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "id": "fubon-momo",
   "bank": "台北富邦",
   "name": "momo卡",
   "tagline": "momo 通路 3% mo幣",
   "keywords": [
    "momo",
    "富邦",
    "mo幣"
   ],
   "colors": [
    "#e5007f",
    "#7a0045"
   ],
   "rewardUnit": "店外現金回饋／店內 mo幣",
   "base": {
    "domestic": {
     "rate": 1,
     "label": "店外一般消費",
     "start": "2026-07-01",
     "end": "2026-12-31"
    },
    "overseas": {
     "rate": 1,
     "label": "海外一般消費",
     "start": "2026-07-01",
     "end": "2026-12-31"
    },
    "insurance": {
     "rate": 0.5,
     "label": "保費",
     "start": "2026-04-01",
     "end": "2026-12-31"
    }
   },
   "excludes": {
    "convenience": "便利商店（含綁定行動支付）屬排除項目",
    "streaming": "YouTube、Spotify、Apple 媒體、Google 等指定平台屬排除項目",
    "seven": "便利商店（含綁定行動支付）屬排除項目",
    "familymart": "便利商店（含綁定行動支付）屬排除項目",
    "hilife": "便利商店（含綁定行動支付）屬排除項目"
   },
   "rules": [
    {
     "cats": [
      "momo"
     ],
     "rate": 3,
     "cap": 2000,
     "capUnit": "mo幣",
     "capPeriod": "期帳單",
     "label": "momo 通路",
     "needs": [
      "正卡完成 momo 會員帳戶驗證"
     ],
     "start": "2026-07-01",
     "end": "2026-12-31",
     "note": "回饋 mo幣（1 mo幣＝1元）；每期上限 2,000 mo幣適用 2026/10～2027/1 結帳帳單（原 1,000）。momo 分期不回饋。"
    }
   ],
   "notes": [
    "以 LINE Pay、街口等第三方支付付款視為一般消費 1%。",
    "全聯、台灣 Costco 排除於一般消費回饋。"
   ],
   "sourceUrls": [
    "https://www.fubon.com/banking/personal/credit_card/all_card/momo/momo.htm",
    "https://www.fubon.com/banking/news/creditcard/relate_msg_20260114.htm"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "perks": [
    {
     "id": "fubon-ins",
     "type": "travel_insurance",
     "title": "旅遊平安險與旅遊不便險",
     "detail": "旅平險 1,000 萬；班機延誤每人 1 萬",
     "tier": "momo卡",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.fubon.com/banking/Personal/credit_card/trip_insurance/trip_insurance.htm"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "id": "fubon-j",
   "bank": "台北富邦",
   "name": "J卡",
   "tagline": "日韓泰旅遊最高 6%",
   "keywords": [
    "j卡",
    "富邦",
    "日本",
    "omiyage"
   ],
   "colors": [
    "#f2f2f2",
    "#c9c9c9",
    "#1b1a1a"
   ],
   "rewardUnit": "J Cash 現金 或 J Points（LINE POINTS，申辦時擇一）",
   "base": {
    "domestic": {
     "rate": 1,
     "label": "國內一般消費（最高）",
     "note": "官網標示「最高 1%，無上限」。"
    }
   },
   "rules": [
    {
     "cats": [
      "japan"
     ],
     "rate": 6,
     "cap": null,
     "label": "日韓泰旅遊（最高）",
     "needs": [
      "登錄",
      "當地實體消費"
     ],
     "note": "官網標示日韓泰旅遊最高 6%；詳細門檻與上限請見官網（本站擷取不完整，故未計上限）。"
    }
   ],
   "notes": [
    "官網標示日本三大交通卡（SUICA 等）最高 10%。"
   ],
   "sourceUrls": [
    "https://www.fubon.com/banking/personal/credit_card/all_card/omiyage/omiyage.htm"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "perks": [
    {
     "id": "fubon-ins",
     "type": "travel_insurance",
     "title": "旅遊平安險與旅遊不便險",
     "detail": "旅平險 2,000 萬；班機延誤每人 1 萬",
     "tier": "晶緻卡（J卡）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.fubon.com/banking/Personal/credit_card/trip_insurance/trip_insurance.htm"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "id": "ctbc-linepay",
   "bank": "中國信託",
   "name": "LINE Pay信用卡",
   "tagline": "國內 1%、海外實體 2.8% LINE POINTS",
   "keywords": [
    "line pay",
    "中信",
    "ctbc",
    "line points"
   ],
   "colors": [
    "#00b900",
    "#00491f"
   ],
   "rewardUnit": "LINE POINTS",
   "base": {
    "domestic": {
     "rate": 1,
     "label": "國內一般消費",
     "needs": [
      "綁定臺灣 LINE Pay 帳號"
     ]
    },
    "overseas": {
     "rate": 1,
     "label": "國外一般消費",
     "needs": [
      "綁定臺灣 LINE Pay 帳號"
     ]
    }
   },
   "rules": [
    {
     "cats": [
      "overseas",
      "japan",
      "korea"
     ],
     "rate": 2.8,
     "cap": null,
     "label": "國外實體商店",
     "needs": [
      "綁定臺灣 LINE Pay 帳號",
      "面對面實體交易"
     ],
     "start": "2026-07-01",
     "end": "2026-12-31",
     "note": "含一般 1%＋加碼 1.8%；網路交易、條碼或第三方支付不計。"
    }
   ],
   "notes": [
    "一卡通綁定 LINE Pay 之大眾運輸 1%（高鐵除外）。",
    "分期交易不回饋；點數效期 180 天。"
   ],
   "sourceUrls": [
    "https://www.ctbcbank.com/content/dam/minisite/long/creditcard/LINEPay/index.html",
    "https://www.ctbcbank.com/content/dam/minisite/long/creditcard/LINEPay/notice.html"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "perks": [
    {
     "id": "ctbc-ins",
     "type": "travel_insurance",
     "title": "旅行平安險",
     "detail": "身故及失能保額依卡別，最高 5,000 萬（鼎極卡等級），移靈費用 3 萬",
     "tier": "中國信託信用卡（依卡別）",
     "conditions": [
      "以該卡支付公共運輸工具全額票款或 80% 以上團費"
     ],
     "sourceUrls": [
      "https://www.ctbcbank.com/twrbo/zh_tw/cc_index/cc_additional/cc_add_index/cc_add_ins_travel.html"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "ctbc-linepay-uspace",
     "type": "parking",
     "sub": "city",
     "title": "USPACE停車享 月領停車金+LINE POINTS 7%",
     "detail": "USPACE停車月領NT10元停車金+最高7%回饋(每人每月上限200點)",
     "tier": "中國信託LINE Pay卡",
     "conditions": [
      "持中國信託LINE Pay卡(不限實體卡消費，含以LINE Pay、行動支付及第三方支付等綁定消費)於USPACE消費，享LINE POINTS 7%回饋(含國內外一般消費1%回饋)，加碼6%每人每月回饋上限200點",
      "每月可於USPACE APP輸入USPACECTBC兌換NT10元停車金序號(每人每月限領1次，停車金使用規範及排除消費依USPACE APP公告為主)"
     ],
     "start": "2026-10-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.ctbcbank.com/content/dam/minisite/long/creditcard/LINEPay/page_travel.html"
     ],
     "lastVerified": "2026-12-08",
     "complexity": "simple"
    }
   ]
  },
  {
   "id": "ctbc-uniopen",
   "bank": "中國信託",
   "name": "uniopen 聯名卡",
   "tagline": "統一集團 3%、國外實體最高 11%",
   "keywords": [
    "uniopen",
    "中信",
    "openpoint",
    "7-11",
    "統一"
   ],
   "colors": [
    "#ff6a13",
    "#00843d"
   ],
   "rewardUnit": "OPENPOINT（1點＝1元）",
   "base": {
    "domestic": {
     "rate": 1,
     "label": "國內一般消費",
     "needs": [
      "連結 uniopen 會員"
     ],
     "start": "2026-09-01",
     "end": "2026-12-31"
    },
    "overseas": {
     "rate": 2,
     "label": "國外一般消費",
     "needs": [
      "連結 uniopen 會員"
     ],
     "start": "2026-09-01",
     "end": "2026-12-31"
    }
   },
   "rules": [
    {
     "cats": [
      "convenience",
      "drugstore",
      "supermarket",
      "seven",
      "familymart",
      "hilife",
      "pxmart",
      "carrefour",
      "poya",
      "watsons",
      "cosmed"
     ],
     "rate": 3,
     "uncapped": 1,
     "cap": 500,
     "capUnit": "點",
     "capPeriod": "月",
     "label": "統一企業集團品牌",
     "needs": [
      "連結 uniopen 會員"
     ],
     "start": "2026-09-01",
     "end": "2026-12-31",
     "note": "限統一集團品牌：超商限 7-ELEVEN（全家不適用）、藥妝限康是美、超市限萬家福／樂家康。踩點任務與 icash Pay 可再加碼。"
    },
    {
     "cats": [
      "overseas",
      "japan",
      "korea"
     ],
     "rate": 11,
     "uncapped": 3,
     "cap": 500,
     "capUnit": "點",
     "capPeriod": "月",
     "label": "國外實體商店加碼",
     "needs": [
      "連結 uniopen 會員",
      "面對面實體交易"
     ],
     "start": "2026-09-01",
     "end": "2026-12-31",
     "note": "國外實體 3% 無上限＋加碼 8%（每月上限 500 點）。"
    }
   ],
   "notes": [
    "綁定 icash Pay 於指定店單筆滿 199 元加碼 4%（每月上限 150 點）。",
    "統一集團加碼不含菸品、代收、儲值等。"
   ],
   "sourceUrls": [
    "https://mkt.ctbcbank.com/long/creditcard/N2025052600033_01/index.html"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "perks": [
    {
     "id": "ctbc-ins",
     "type": "travel_insurance",
     "title": "旅行平安險",
     "detail": "身故及失能保額依卡別，最高 5,000 萬（鼎極卡等級），移靈費用 3 萬",
     "tier": "中國信託信用卡（依卡別）",
     "conditions": [
      "以該卡支付公共運輸工具全額票款或 80% 以上團費"
     ],
     "sourceUrls": [
      "https://www.ctbcbank.com/twrbo/zh_tw/cc_index/cc_additional/cc_add_index/cc_add_ins_travel.html"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "id": "hsbc-liveplus",
   "bank": "滙豐銀行",
   "name": "Live+ 現金回饋卡",
   "tagline": "餐飲／購物／娛樂 3.88%",
   "keywords": [
    "live+",
    "liveplus",
    "滙豐",
    "hsbc",
    "匯豐"
   ],
   "colors": [
    "#db0011",
    "#5a0007"
   ],
   "rewardUnit": "現金積點（1點＝1元）",
   "base": {
    "domestic": {
     "rate": 0.88,
     "label": "一般消費",
     "end": "2027-03-31"
    },
    "overseas": {
     "rate": 0.88,
     "label": "一般消費",
     "end": "2027-03-31"
    }
   },
   "rules": [
    {
     "cats": [
      "dining",
      "shopee",
      "coupang",
      "pchome",
      "department",
      "skm",
      "sogo",
      "cafe"
     ],
     "rate": 3.88,
     "uncapped": 0.88,
     "cap": 888,
     "capUnit": "點",
     "capPeriod": "期帳單",
     "label": "餐飲／購物／娛樂加碼",
     "end": "2027-03-31",
     "note": "依 MCC 判定，三類共用每期 888 點上限。外送平台（Uber Eats、foodpanda）明文排除；momo 未列於購物代表商家。綁定行動支付可能不符，建議實體卡結帳。"
    }
   ],
   "notes": [
    "完成本行帳戶自動扣繳再加碼 1%（每期上限 200 點）；精選亞洲國家餐飲再加碼 1%（上限 200 點）。",
    "現行辦法至 2026/12/31，官網公告 2027/1/1–3/31 維持不變。"
   ],
   "sourceUrls": [
    "https://www.hsbc.com.tw/credit-cards/products/liveplus/"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "perks": [
    {
     "id": "hsbc-travel-air",
     "type": "airport",
     "sub": "parking",
     "title": "國際機場免費停車",
     "detail": "特約停車場優惠價（非免費）",
     "tier": "其他滙豐信用卡",
     "conditions": [
      "刷卡支付 80% 以上國外團費或國際線機票全額"
     ],
     "start": "2026-07-01",
     "end": "2027-06-30",
     "sourceUrls": [
      "https://www.hsbc.com.tw/zh-tw/credit-cards/benefits/airport-parking/"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple",
     "lots": [
      "桃園機場：特約停車場",
      "高雄機場：特約停車場"
     ]
    }
   ]
  },
  {
   "id": "hsbc-cashback",
   "bank": "滙豐銀行",
   "name": "現金回饋御璽卡",
   "tagline": "國內 1.22%、海外 2.22% 無上限",
   "keywords": [
    "御璽",
    "滙豐",
    "hsbc",
    "現金回饋",
    "匯豐"
   ],
   "colors": [
    "#3a3a3a",
    "#0d0d0d"
   ],
   "rewardUnit": "現金積點（1點＝1元）",
   "base": {
    "domestic": {
     "rate": 1.22,
     "label": "國內一般消費",
     "start": "2026-10-01",
     "end": "2027-03-31"
    },
    "overseas": {
     "rate": 2.22,
     "label": "海外一般消費",
     "start": "2026-10-01",
     "end": "2027-03-31",
     "note": "不含歐盟及英國實體通路。"
    },
    "insurance": {
     "rate": 1.22,
     "label": "保費",
     "start": "2026-10-01",
     "end": "2027-03-31"
    }
   },
   "rules": [],
   "notes": [
    "超商自有支付（iCash Pay、FAMI PAY）、公用事業代繳、特約商店分期等不回饋。"
   ],
   "sourceUrls": [
    "https://www.hsbc.com.tw/credit-cards/products/cashback-signature/"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "perks": [
    {
     "id": "hsbc-travel-air",
     "type": "airport",
     "sub": "parking",
     "title": "國際機場免費停車",
     "detail": "特約停車場優惠價（非免費）",
     "tier": "其他滙豐信用卡",
     "conditions": [
      "刷卡支付 80% 以上國外團費或國際線機票全額"
     ],
     "start": "2026-07-01",
     "end": "2027-06-30",
     "sourceUrls": [
      "https://www.hsbc.com.tw/zh-tw/credit-cards/benefits/airport-parking/"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple",
     "lots": [
      "桃園機場：特約停車場",
      "高雄機場：特約停車場"
     ]
    }
   ]
  },
  {
   "id": "ubot-laidian",
   "bank": "聯邦銀行",
   "name": "賴點卡",
   "tagline": "國內 1%、外幣 3% LINE POINTS",
   "keywords": [
    "賴點",
    "聯邦",
    "line points",
    "line pay"
   ],
   "colors": [
    "#20c25a",
    "#0a5c2a"
   ],
   "rewardUnit": "LINE POINTS",
   "base": {
    "domestic": {
     "rate": 1,
     "label": "國內一般消費",
     "needs": [
      "電子化帳單",
      "綁定 LINE Pay"
     ]
    },
    "overseas": {
     "rate": 3,
     "label": "外幣一般消費",
     "needs": [
      "電子化帳單",
      "綁定 LINE Pay"
     ]
    }
   },
   "rules": [
    {
     "cats": [
      "linepay"
     ],
     "rate": 2,
     "uncapped": 1,
     "cap": 200,
     "capUnit": "點",
     "capPeriod": "月",
     "via": "LINE Pay",
     "minTxn": 100,
     "label": "國內 LINE Pay 加碼",
     "needs": [
      "電子化帳單",
      "綁定 LINE Pay"
     ],
     "start": "2026-07-01",
     "end": "2026-12-31"
    }
   ],
   "notes": [
    "偶數日於指定餐飲、藥妝等通路以 LINE Pay 付款再加碼 5%（每月上限 150 點）。",
    "分期交易不回饋；點數效期 180 天。"
   ],
   "sourceUrls": [
    "https://activity.ubot.com.tw/2026LaiDianCard/index.htm"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "perks": [
    {
     "id": "ubot-ins",
     "type": "travel_insurance",
     "title": "旅行平安險與旅遊不便險",
     "detail": "旅平險依卡別：御璽／鈦金／晶緻 2,000～3,000 萬、白金卡 2,000～5,000 萬、金卡 1,200 萬、普卡 600～1,200 萬",
     "tier": "聯邦信用卡（依卡別）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://card.ubot.com.tw/CardRights/Faq_q-16"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "id": "ubot-jiho",
   "bank": "聯邦銀行",
   "name": "吉鶴卡",
   "tagline": "日幣消費 2.5% 無上限",
   "keywords": [
    "吉鶴",
    "聯邦",
    "日本",
    "jcb"
   ],
   "colors": [
    "#b8860b",
    "#3d2b00"
   ],
   "rewardUnit": "現金回饋（刷卡金）",
   "base": {
    "domestic": {
     "rate": 1,
     "label": "國內一般消費"
    },
    "overseas": {
     "rate": 1,
     "label": "其他外幣一般消費"
    }
   },
   "rules": [
    {
     "cats": [
      "japan"
     ],
     "rate": 2.5,
     "cap": null,
     "label": "日幣一般消費",
     "note": "限日幣請款。"
    }
   ],
   "notes": [
    "日本實體消費單月超過 15,000 元的部分，當月登錄再加碼 3%（每月上限 1,000 元、限量 1,350 名）。"
   ],
   "sourceUrls": [
    "https://activity.ubot.com.tw/2026JiHoCard/index.htm"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "perks": [
    {
     "id": "ubot-ins",
     "type": "travel_insurance",
     "title": "旅行平安險與旅遊不便險",
     "detail": "旅平險依卡別：御璽／鈦金／晶緻 2,000～3,000 萬、白金卡 2,000～5,000 萬、金卡 1,200 萬、普卡 600～1,200 萬",
     "tier": "聯邦信用卡（依卡別）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://card.ubot.com.tw/CardRights/Faq_q-16"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "id": "dbs-eco",
   "bank": "星展銀行",
   "name": "eco永續卡",
   "tagline": "國內外 1%、指定海外實體 5%",
   "keywords": [
    "eco",
    "星展",
    "dbs",
    "永續"
   ],
   "colors": [
    "#2e7d32",
    "#0f3311"
   ],
   "rewardUnit": "現金積點（1點＝1元）",
   "base": {
    "domestic": {
     "rate": 1,
     "label": "國內一般消費",
     "start": "2026-01-01",
     "end": "2026-12-31"
    },
    "overseas": {
     "rate": 1,
     "label": "國外一般消費",
     "start": "2026-01-01",
     "end": "2026-12-31"
    },
    "insurance": {
     "rate": 1,
     "label": "保險費代扣繳",
     "start": "2026-01-01",
     "end": "2026-12-31"
    }
   },
   "excludes": {
    "pxpay": "全支付、PX Pay 屬排除項目",
    "autoload": "電子票證自動加值屬排除項目"
   },
   "rules": [
    {
     "cats": [
      "overseas",
      "japan",
      "korea"
     ],
     "rate": 5,
     "uncapped": 1,
     "cap": 600,
     "capUnit": "點",
     "capPeriod": "期帳單",
     "label": "指定海外實體消費",
     "needs": [
      "日韓泰新、美洲、歐洲之實體面對面交易"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "note": "加碼 4% 每期上限 600 點；需非新臺幣交易。PASMO/SUICA 儲值、郵輪消費不適用。"
    }
   ],
   "notes": [
    "Tesla 充電、Gogoro 電池資費等 eco 消費最高 10%（加碼每期上限 500 點）。",
    "超商以街口支付付款計入一般消費。"
   ],
   "sourceUrls": [
    "https://www.dbs.com.tw/personal-zh/cards/dbs_eco/index.html"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "perks": []
  },
  {
   "id": "firstbank-ileo",
   "bank": "第一銀行",
   "name": "iLEO信用卡",
   "tagline": "LINE Pay／街口 2%、網購外送加碼",
   "keywords": [
    "ileo",
    "一銀",
    "第一銀行"
   ],
   "colors": [
    "#7b2ff7",
    "#2b0a5e"
   ],
   "rewardUnit": "現金回饋（刷卡金）",
   "base": {},
   "rules": [
    {
     "cats": [
      "linepay",
      "jkopay"
     ],
     "rate": 2,
     "uncapped": 0.5,
     "cap": 500,
     "capPeriod": "期帳單",
     "label": "LINE Pay／街口 筆筆加碼",
     "start": "2026-07-01",
     "end": "2026-12-31",
     "note": "基本 0.5% 無上限＋加碼 1.5%（上限 500 元）。"
    },
    {
     "cats": [
      "overseas",
      "japan",
      "korea"
     ],
     "rate": 2,
     "uncapped": 0.5,
     "cap": 500,
     "capPeriod": "帳單週期",
     "label": "海外外幣消費",
     "start": "2026-07-01",
     "end": "2026-12-31",
     "note": "基本 0.5%＋加碼 1.5%（上限 500 元）；實體店再加碼 1%（需自動扣繳＋電子帳單，上限 200 元）未計入。歐洲實體店排除。"
    },
    {
     "cats": [
      "pchome"
     ],
     "rate": 3,
     "cap": 1000,
     "capPeriod": "月",
     "minTxn": 1000,
     "label": "PChome 單筆滿千",
     "needs": [
      "指定日登錄"
     ],
     "start": "2026-07-01",
     "end": "2026-12-31",
     "note": "單筆分期滿 1 萬再加碼 2%。"
    },
    {
     "cats": [
      "delivery",
      "ubereats",
      "foodpanda"
     ],
     "rate": 5,
     "cap": 200,
     "capPeriod": "月",
     "label": "外送平台",
     "needs": [
      "每月登錄",
      "當月外送消費滿 5,000 元後適用"
     ],
     "quota": "每月限量 1,200 份",
     "start": "2026-07-01",
     "end": "2026-12-31",
     "note": "Uber Eats、foodpanda、MOS order 線上儲值。"
    },
    {
     "cats": [
      "momo"
     ],
     "rate": 10,
     "cap": 500,
     "capPeriod": "活動期間",
     "minTxn": 5000,
     "label": "12月 momo 累積滿 5,000",
     "needs": [
      "登錄",
      "名額有限"
     ],
     "start": "2026-12-01",
     "end": "2026-12-31",
     "note": "以累積消費計，本站以單筆金額估算是否達門檻。"
    },
    {
     "cats": [
      "coupang"
     ],
     "rate": 10,
     "cap": 500,
     "capPeriod": "活動期間",
     "minTxn": 5000,
     "label": "12月酷澎累積滿 5,000",
     "needs": [
      "登錄"
     ],
     "quota": "名額 500",
     "start": "2026-12-01",
     "end": "2026-12-31",
     "note": "以累積消費計，本站以單筆金額估算是否達門檻。"
    }
   ],
   "notes": [
    "官網頁面未明列國內一般消費基本回饋率，故一般消費不列入計算。",
    "分期（iLEO 零利率分期等）不計回饋。"
   ],
   "sourceUrls": [
    "https://card.firstbank.com.tw/sites/card/zh_TW/1565690685937",
    "https://card.firstbank.com.tw/sites/card/zh_TW/1565698492326",
    "https://card.firstbank.com.tw/sites/Satellite?c=CreditCard&cid=1565691545867&d=Touch&pagename=FirstBankCard%2FCreditCard%2Fzh%2FCardActivityDetailView",
    "https://card.firstbank.com.tw/sites/Satellite?c=CreditCard&cid=1565699647731&d=Touch&pagename=FirstBankCard%2FCreditCard%2Fzh%2FCardActivityDetailView"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "perks": []
  },
  {
   "id": "feib-happy",
   "bank": "遠東商銀",
   "name": "快樂信用卡",
   "tagline": "百貨網購 LINE Pay 5%（登錄制）",
   "keywords": [
    "快樂卡",
    "遠東",
    "遠銀",
    "happy go"
   ],
   "colors": [
    "#e60033",
    "#6b0018"
   ],
   "rewardUnit": "刷卡金",
   "base": {},
   "rules": [
    {
     "cats": [
      "department",
      "supermarket",
      "drugstore",
      "momo",
      "shopee",
      "coupang",
      "linepay",
      "pxmart",
      "carrefour",
      "skm",
      "sogo",
      "poya",
      "watsons",
      "cosmed"
     ],
     "rate": 5,
     "cap": 300,
     "capPeriod": "月",
     "label": "5% 日常／網購／LINE Pay",
     "needs": [
      "當月登錄"
     ],
     "quota": "每月限登錄 10,000 名",
     "start": "2026-07-01",
     "end": "2026-12-31",
     "note": "百貨超市：SOGO、遠百、遠企、愛買、city'super、巨城；藥妝：屈臣氏、康是美、寶雅；網購：momo、蝦皮、酷澎（不含 mo店+）；LINE Pay 不含生活繳費。"
    },
    {
     "cats": [
      "rail"
     ],
     "rate": 3,
     "cap": 200,
     "capPeriod": "月",
     "minTxn": 3000,
     "label": "高鐵／台鐵",
     "needs": [
      "當月登錄",
      "當月刷滿 3,000 元"
     ],
     "start": "2026-07-01",
     "end": "2026-12-31",
     "note": "門檻為當月累積，本站以單筆金額估算。"
    },
    {
     "cats": [
      "autoload"
     ],
     "rate": 5,
     "cap": 50,
     "capPeriod": "月",
     "label": "悠遊卡自動加值",
     "needs": [
      "當月登錄"
     ],
     "start": "2026-07-01",
     "end": "2026-12-31"
    }
   ],
   "notes": [
    "官網頁面未列國內一般消費基本回饋率（一般消費累積 HAPPY GO 點數），故一般消費不列入計算。",
    "海外外幣單月滿 3 萬回饋 600 元（需登錄）。"
   ],
   "sourceUrls": [
    "https://www.feib.com.tw/upload/creditcard/HappyCardRed/index.html",
    "https://www.feib.com.tw/activity?id=1980"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "perks": [
    {
     "id": "feib-ins",
     "type": "travel_insurance",
     "title": "旅行平安險與旅遊不便險",
     "detail": "旅平險依卡別：普卡／金卡 750 萬、白金／御璽／晶緻／鈦金卡 2,000 萬；班機延誤 1 萬",
     "tier": "遠東信用卡（依卡別）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2026-07-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.feib.com.tw/detail?id=180"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "id": "kgi-morebuy",
   "bank": "凱基銀行",
   "name": "魔BUY信用卡",
   "tagline": "行動支付國內最高 4%",
   "keywords": [
    "魔buy",
    "凱基",
    "kgi",
    "行動支付"
   ],
   "colors": [
    "#5b2c83",
    "#1c0b2e"
   ],
   "rewardUnit": "現金點（1點＝1元）",
   "base": {
    "domestic": {
     "rate": 0.7,
     "label": "國內一般消費",
     "start": "2026-01-01",
     "end": "2026-12-31"
    },
    "overseas": {
     "rate": 2,
     "label": "國外消費（含國外網站）",
     "start": "2026-01-01",
     "end": "2026-12-31"
    }
   },
   "rules": [
    {
     "cats": [
      "linepay",
      "jkopay",
      "pxpay",
      "applepay"
     ],
     "rate": 4,
     "uncapped": 0.7,
     "cap": 300,
     "capUnit": "點",
     "capPeriod": "月",
     "label": "行動支付加碼",
     "needs": [
      "每月登錄",
      "當月行動支付國內一般消費累積滿 3,000 元"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "note": "加碼 3.3%（每月上限 300 點）。適用 Apple Pay、Google Pay、LINE Pay、街口、全支付、Pi 拍錢包、悠遊付、icash Pay 等 12 種。"
    }
   ],
   "notes": [
    "Google Pay 僅計代碼化交易（帳單顯示 GOP）。"
   ],
   "sourceUrls": [
    "https://www.kgibank.com.tw/zh-tw/personal/credit-card/list/more-buy-credit-card"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "perks": [
    {
     "id": "kgi-ins",
     "type": "travel_insurance",
     "title": "旅行平安險與旅遊不便險",
     "detail": "旅平險依卡等：御璽／鈦金卡 2,000 萬、白金／金卡 800 萬；班機延誤 1 萬（白金／金卡 7,000）",
     "tier": "凱基信用卡（依卡等）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.kgibank.com.tw/zh-tw/personal/credit-card/insurance-benefit"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "id": "rakuten-pandaj",
   "bank": "台灣樂天",
   "name": "樂天 Panda J卡",
   "tagline": "日韓泰實體最高 4%",
   "keywords": [
    "樂天",
    "rakuten",
    "panda",
    "jcb"
   ],
   "colors": [
    "#bf0000",
    "#3d0000"
   ],
   "rewardUnit": "刷卡金",
   "base": {
    "domestic": {
     "rate": 0.5,
     "label": "國內一般消費",
     "start": "2026-07-01",
     "end": "2026-12-31"
    },
    "overseas": {
     "rate": 1.5,
     "label": "海外一般消費",
     "start": "2026-07-01",
     "end": "2026-12-31"
    }
   },
   "excludes": {
    "convenience": "小額支付平台（超商、連鎖速食、停車費等）不回饋",
    "supermarket": "全聯不回饋（其他超市依一般消費）",
    "seven": "小額支付平台（超商、連鎖速食、停車費等）不回饋",
    "familymart": "小額支付平台（超商、連鎖速食、停車費等）不回饋",
    "hilife": "小額支付平台（超商、連鎖速食、停車費等）不回饋",
    "pxmart": "全聯不回饋（其他超市依一般消費）",
    "carrefour": "全聯不回饋（其他超市依一般消費）"
   },
   "rules": [
    {
     "cats": [
      "linepay",
      "jkopay",
      "gas",
      "travel",
      "cpc",
      "agoda",
      "booking",
      "klook",
      "eztravel",
      "airline"
     ],
     "rate": 3,
     "uncapped": 0.5,
     "cap": 250,
     "capPeriod": "期帳單",
     "label": "國內指定通路加碼",
     "start": "2026-07-01",
     "end": "2026-12-31",
     "note": "加碼 2.5%（每期上限 250 元）。行動支付限 LINE Pay、街口；航空限華航、長榮、星宇官方購票；另含 7 家加油站、12 家旅行社。"
    },
    {
     "cats": [
      "japan"
     ],
     "rate": 4,
     "uncapped": 1.5,
     "cap": 300,
     "capPeriod": "期帳單",
     "label": "日韓泰當地實體",
     "needs": [
      "以當地幣別刷卡"
     ],
     "start": "2026-07-01",
     "end": "2026-12-31",
     "note": "加碼 2.5%（每期上限 300 元）；韓國、泰國同樣適用。"
    }
   ],
   "notes": [
    "歐洲經濟區實體商店交易不回饋。"
   ],
   "sourceUrls": [
    "https://www.card.rakuten.com.tw/corp/ads/04.xhtml"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "perks": []
  },
  {
   "id": "hncb-ishopping",
   "bank": "華南銀行",
   "name": "I網購生活卡",
   "tagline": "網購單筆滿 300 元 2%",
   "keywords": [
    "i網購",
    "華南",
    "hncb"
   ],
   "colors": [
    "#d4145a",
    "#5c0827"
   ],
   "rewardUnit": "現金回饋",
   "base": {},
   "rules": [
    {
     "cats": [
      "momo",
      "shopee",
      "pchome",
      "coupang"
     ],
     "rate": 2,
     "cap": 200,
     "capPeriod": "期帳單",
     "minTxn": 300,
     "label": "網購單筆滿 300 元",
     "needs": [
      "信用卡電子帳單",
      "綁定華南銀行 LINE 官方帳號個人化通知"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "note": "不含台灣Pay（含華銀支付）、電話、傳真及授權自動扣帳交易。各平台是否認列為「網購」依銀行判定。"
    }
   ],
   "notes": [
    "官網頁面於查核時連線逾時，條款文字取自搜尋引擎擷取之官網內容；未能確認國內一般消費基本回饋率。"
   ],
   "sourceUrls": [
    "https://www.hncb.com.tw/wps/portal/HNCB/card/introduce/cash_feedback_card/card_i_shopping"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "perks": [
    {
     "id": "hncb-ins",
     "type": "travel_insurance",
     "title": "旅遊綜合保險（旅平險／不便險）",
     "detail": "旅平險依卡等：普卡／金卡 500 萬、國旅金卡／COMBO 金卡 1,250 萬、御璽／鈦金／晶緻／白金卡 2,000 萬、無限／世界卡 2,500 萬、臺灣大學無限卡等 5,000 萬",
     "tier": "華南信用卡（依卡等）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "sourceUrls": [
      "https://www.hncb.com.tw/wps/portal/HNCB/card/benefit/card/travel_insurance"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "id": "cathay-world",
   "bank": "國泰世華",
   "name": "世界卡",
   "tagline": "國內 0.6%、海外滿額最高 3.5% 小樹點",
   "keywords": [
    "世界卡",
    "國泰",
    "world",
    "cathay",
    "小樹點"
   ],
   "colors": [
    "#2b2b2e",
    "#0d0d0f"
   ],
   "rewardUnit": "小樹點（信用卡）（1點＝1元折抵）",
   "base": {
    "domestic": {
     "rate": 0.6,
     "label": "國內消費",
     "start": "2026-01-01",
     "end": "2026-12-31"
    }
   },
   "excludes": {
    "convenience": "便利超商（含線上）及聯合信用卡中心小額支付特店不回饋",
    "supermarket": "全聯福利中心、大全聯不回饋（其他超市量販依一般消費）",
    "autoload": "悠遊卡／一卡通／icash 加值不回饋",
    "seven": "便利超商（含線上）及聯合信用卡中心小額支付特店不回饋",
    "familymart": "便利超商（含線上）及聯合信用卡中心小額支付特店不回饋",
    "hilife": "便利超商（含線上）及聯合信用卡中心小額支付特店不回饋",
    "pxmart": "全聯福利中心、大全聯不回饋（其他超市量販依一般消費）",
    "carrefour": "全聯福利中心、大全聯不回饋（其他超市量販依一般消費）"
   },
   "rules": [
    {
     "cats": [
      "@overseas"
     ],
     "rate": 0.9,
     "cap": null,
     "minTxn": 500,
     "label": "海外消費單筆滿 NT$500",
     "start": "2026-01-01",
     "end": "2026-12-31",
     "note": "海外消費＝交易地點非臺灣或幣別非新臺幣。單筆未滿 500 元依國內 0.6%。"
    },
    {
     "cats": [
      "@overseas"
     ],
     "rate": 3.5,
     "uncapped": 0.9,
     "cap": 7800,
     "capUnit": "點",
     "capPeriod": "活動期間（每戶）",
     "label": "海外消費累計滿 30 萬加碼",
     "needs": [
      "2026/7/1～12/31 海外消費（含線上／線下）累計達 NT$30 萬"
     ],
     "start": "2026-07-01",
     "end": "2026-12-31",
     "note": "加碼 2.6%＋主權益 0.9%，加碼每戶上限 7,800 點。未達 30 萬門檻者僅 0.9%。"
    }
   ],
   "notes": [
    "年費 2 萬元；年消費達門檻可減免（詳官網）。",
    "保費最高 1.8% 小樹點（細節詳官網，本站未計入）。"
   ],
   "sourceUrls": [
    "https://www.cathaybk.com.tw/cathaybk/personal/product/credit-card/cards/world/"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "perks": [
    {
     "id": "cathay-world-dining",
     "type": "dining",
     "title": "頂級美饌 2 人 5 折起",
     "detail": "台北君悅、台北／高雄萬豪、新竹豐邑喜來登、新竹國賓、台北／台南遠東香格里拉、高雄英迪格等指定餐廳 2 人同行 5 折起；另有 75 折起餐廳",
     "tier": "世界卡",
     "conditions": [
      "指定餐廳與套餐名單見官網列表"
     ],
     "sourceUrls": [
      "https://www.cathaybk.com.tw/cathaybk/personal/credit-card/cards/intro/world/"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "cathay-world-transfer",
     "type": "airport",
     "sub": "transfer",
     "title": "免費機場接送",
     "detail": "免費機場接送最高 4 次",
     "tier": "世界卡",
     "conditions": [
      "需達指定消費門檻",
      "需事先預約"
     ],
     "sourceUrls": [
      "https://www.cathaybk.com.tw/cathaybk/personal/credit-card/cards/intro/world/"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "cathay-world-lounge",
     "type": "airport",
     "sub": "lounge",
     "title": "全球機場貴賓室",
     "detail": "新增指定消費達門檻，每戶免費使用次數上限 8 次",
     "tier": "世界卡",
     "conditions": [
      "2027/1/1 起消費門檻調整，詳見權益說明"
     ],
     "quota": "每戶上限 8 次",
     "sourceUrls": [
      "https://www.cathaybk.com.tw/cathaybk/personal/credit-card/cards/intro/world/"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "cathay-world-hsr",
     "type": "hsr",
     "title": "高鐵商務車廂升等禮遇",
     "detail": "世界卡一般消費達門檻享高鐵升等禮遇（官網公告使用至 2026/12/31 止）",
     "tier": "世界卡",
     "conditions": [
      "一般消費需達門檻，次數請以官網「高鐵升等禮遇查詢」為準"
     ],
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.cathaybk.com.tw/cathaybk/personal/credit-card/cards/intro/world/"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "cathay-world-bday",
     "type": "other",
     "sub": "birthday",
     "title": "世界卡生日禮",
     "detail": "護膚保養、SPA、服飾家居品牌生日禮；前一年度一般消費滿 NT$100 萬另有甜點與餐廳禮金",
     "tier": "世界卡",
     "conditions": [
      "限正卡持卡人生日當月及次月兌換"
     ],
     "sourceUrls": [
      "https://www.cathaybk.com.tw/cathaybk/personal/credit-card/cards/intro/world/"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "cathay-ins",
     "type": "travel_insurance",
     "title": "旅行平安險與旅遊不便險",
     "detail": "旅平險持卡人 6,000 萬（配偶 4,000 萬、子女 2,000 萬）；海外全程旅平險 1,000 萬；班機延誤 1 萬、行李遺失 3 萬、全球購物保障 30 萬",
     "tier": "世界卡、亞洲萬里通聯名世界卡、長榮航空聯名（極致）無限卡",
     "conditions": [
      "以該卡支付公共運輸工具全額票款或 80% 以上團費"
     ],
     "start": "2026-01-01",
     "end": "2027-01-01",
     "sourceUrls": [
      "https://www.cathaybk.com.tw/cathaybk/personal/credit-card/cards/rights/travel-insurance/"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple"
    },
    {
     "id": "cathay-air",
     "type": "airport",
     "sub": "parking",
     "title": "國際機場外圍免費停車",
     "detail": "全年不限次數，每次最高 30 天",
     "tier": "世界卡、無限卡（含極致無限卡）",
     "conditions": [
      "使用前 6 個月內（含當月）以該卡支付當次八成以上國外團費或國際線機票全額，且單筆滿 NT$10,000，並持該卡進出場過卡"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.cathaybk.com.tw/cathaybk/personal/credit-card/cards/rights/airportparking/"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple",
     "lots": [
      "桃園機場：大園出國停車場（第二停車場）",
      "桃園機場：連勝／連統出國停車場",
      "桃園機場：日月亭平安停車場",
      "高雄機場：大程／大鵬國際停車場"
     ]
    }
   ]
  },
  {
   "id": "cathay-shopee",
   "bank": "國泰世華",
   "name": "蝦皮購物聯名卡",
   "tagline": "蝦皮最高 4% 蝦幣、外送旅遊登錄 7%",
   "keywords": [
    "蝦皮",
    "shopee",
    "國泰",
    "蝦幣"
   ],
   "colors": [
    "#ee4d2d",
    "#9c2410"
   ],
   "rewardUnit": "蝦幣（1 蝦幣折抵 1 元，限蝦皮使用）",
   "base": {
    "domestic": {
     "rate": 0.5,
     "label": "站外一般消費",
     "end": "2026-12-31"
    },
    "overseas": {
     "rate": 0.5,
     "label": "站外一般消費（海外免手續費）",
     "end": "2026-12-31"
    }
   },
   "excludes": {
    "convenience": "便利超商及聯合信用卡中心小額支付特店不回饋",
    "supermarket": "全聯福利中心、大全聯不回饋（其他超市量販依一般消費）",
    "autoload": "儲值加值不回饋",
    "seven": "便利超商及聯合信用卡中心小額支付特店不回饋",
    "familymart": "便利超商及聯合信用卡中心小額支付特店不回饋",
    "hilife": "便利超商及聯合信用卡中心小額支付特店不回饋",
    "pxmart": "全聯福利中心、大全聯不回饋（其他超市量販依一般消費）",
    "carrefour": "全聯福利中心、大全聯不回饋（其他超市量販依一般消費）"
   },
   "rules": [
    {
     "cats": [
      "shopee"
     ],
     "rate": 2,
     "uncapped": 1.5,
     "cap": 20000,
     "capUnit": "蝦幣",
     "capPeriod": "帳單年度",
     "label": "蝦皮全站（非商城、當月累積未滿 3,000）",
     "end": "2026-12-31",
     "note": "銀行 0.5% 基本＋0.5% 全站加碼＋蝦皮提供 1%。銀行全站加碼部分帳單年度上限 20,000 蝦幣。LINE Pay、街口及跨境交易不適用。"
    },
    {
     "cats": [
      "shopee"
     ],
     "rate": 4,
     "uncapped": 2.5,
     "cap": 20000,
     "capUnit": "蝦幣",
     "capPeriod": "帳單年度",
     "label": "蝦皮商城＋當月累積滿 3,000",
     "needs": [
      "蝦皮商城消費",
      "當月蝦皮累積消費滿 NT$3,000"
     ],
     "end": "2026-12-31",
     "note": "銀行 0.5%＋全站加碼 1.5%＋蝦皮商城 2%，合計最高 4%。超級品牌日／促刷檔期登錄另加碼最高 6%（擇優、另有上限，本站未計）。"
    },
    {
     "cats": [
      "delivery",
      "taxi",
      "rail",
      "travel",
      "ubereats",
      "foodpanda",
      "agoda",
      "booking",
      "klook",
      "eztravel",
      "airline"
     ],
     "rate": 7,
     "uncapped": 0.5,
     "cap": 3000,
     "capUnit": "蝦幣",
     "capPeriod": "波（10/1～12/31）",
     "label": "指定外送／交通／旅遊登錄加碼",
     "needs": [
      "每波需登錄（第二波 2026/12/22 16:00～12/24 23:59）"
     ],
     "quota": "每波限量登錄 10,000 名",
     "start": "2026-10-01",
     "end": "2026-12-31",
     "note": "加碼 6.5%＋原權益 0.5%。適用指定外送、交通（高鐵、台鐵、國內 Uber 等）、航空、旅行社、旅遊平台與免稅店。"
    }
   ],
   "sourceUrls": [
    "https://www.cathaybk.com.tw/cathaybk/personal/product/credit-card/cards/shopee/"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "perks": [
    {
     "id": "cathay-ins",
     "type": "travel_insurance",
     "title": "旅行平安險與旅遊不便險",
     "detail": "旅平險 2,000 萬；班機延誤 1 萬、行李遺失 3 萬",
     "tier": "蝦皮購物聯名卡、台塑聯名晶緻／白金卡、亞洲萬里通聯名白金／里享卡、雙幣白金卡、商務卡",
     "conditions": [
      "以該卡支付公共運輸工具全額票款或 80% 以上團費"
     ],
     "start": "2026-01-01",
     "end": "2027-01-01",
     "sourceUrls": [
      "https://www.cathaybk.com.tw/cathaybk/personal/credit-card/cards/rights/travel-insurance/"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple"
    }
   ]
  },
  {
   "id": "cathay-cashback-sig",
   "bank": "國泰世華",
   "name": "現金回饋御璽卡",
   "tagline": "國內 0.5%、國外 2% 無上限",
   "keywords": [
    "現金回饋",
    "御璽",
    "國泰",
    "cathay"
   ],
   "colors": [
    "#8a8f98",
    "#3e434a"
   ],
   "rewardUnit": "現金回饋（折抵卡費）",
   "base": {
    "domestic": {
     "rate": 0.5,
     "label": "國內一般消費",
     "end": "2026-12-31"
    },
    "overseas": {
     "rate": 2,
     "label": "國外一般消費",
     "end": "2026-12-31"
    }
   },
   "excludes": {
    "convenience": "便利超商及聯合信用卡中心小額支付特店不回饋",
    "supermarket": "全聯福利中心、大全聯不回饋（其他超市量販依一般消費）",
    "autoload": "悠遊卡／一卡通／icash 加值不回饋",
    "seven": "便利超商及聯合信用卡中心小額支付特店不回饋",
    "familymart": "便利超商及聯合信用卡中心小額支付特店不回饋",
    "hilife": "便利超商及聯合信用卡中心小額支付特店不回饋",
    "pxmart": "全聯福利中心、大全聯不回饋（其他超市量販依一般消費）",
    "carrefour": "全聯福利中心、大全聯不回饋（其他超市量販依一般消費）"
   },
   "rules": [],
   "notes": [
    "無通路限制、無級距門檻、無回饋上限（2026/12/31 前）。",
    "代繳國泰人壽傳統型壽險保費 0.3%。"
   ],
   "sourceUrls": [
    "https://www.cathaybk.com.tw/cathaybk/personal/product/credit-card/cards/cash-rebate-signature/"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "perks": [
    {
     "id": "cathay-ins",
     "type": "travel_insurance",
     "title": "旅行平安險與旅遊不便險",
     "detail": "旅平險 3,500 萬；班機延誤 1 萬、行李遺失 3 萬、旅行文件重置 1 萬",
     "tier": "CUBE卡、長榮航空聯名（極致）御璽卡、亞洲萬里通聯名鈦商卡、雙幣鈦商卡、台塑聯名鈦商卡、現金回饋御璽卡",
     "conditions": [
      "以該卡支付公共運輸工具全額票款或 80% 以上團費"
     ],
     "start": "2026-01-01",
     "end": "2027-01-01",
     "sourceUrls": [
      "https://www.cathaybk.com.tw/cathaybk/personal/credit-card/cards/rights/travel-insurance/"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple"
    },
    {
     "id": "cathay-air",
     "type": "airport",
     "sub": "parking",
     "title": "國際機場外圍免費停車",
     "detail": "一年 2 次，每次最高 5 天",
     "tier": "鈦金商務卡、御璽卡（含極致御璽）、晶緻卡、白金卡（含里享卡）、商務卡",
     "conditions": [
      "使用前 6 個月內（含當月）以該卡支付當次八成以上國外團費或國際線機票全額，且單筆滿 NT$10,000，並持該卡進出場過卡"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.cathaybk.com.tw/cathaybk/personal/credit-card/cards/rights/airportparking/"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple",
     "lots": [
      "桃園機場：大園出國停車場（第二停車場）",
      "桃園機場：連勝／連統出國停車場",
      "桃園機場：日月亭平安停車場",
      "高雄機場：大程／大鵬國際停車場"
     ]
    }
   ]
  },
  {
   "id": "cathay-eva",
   "bank": "國泰世華",
   "name": "長榮航空聯名卡",
   "type": "miles",
   "tagline": "一般 NT$20～30＝1 哩、指定最優 10 元 1 哩",
   "keywords": [
    "長榮",
    "eva",
    "哩程",
    "國泰",
    "里程"
   ],
   "colors": [
    "#0b5d3b",
    "#062e1d"
   ],
   "rewardUnit": "長榮航空無限萬哩遊哩程",
   "base": {
    "domestic": {
     "perMile": 20,
     "label": "一般消費（依卡等 NT$20～30＝1 哩）",
     "start": "2026-01-01",
     "end": "2026-12-31",
     "note": "以最優卡等 NT$20＝1 哩估算；其他卡等為 NT$22 或 NT$30＝1 哩。"
    },
    "overseas": {
     "perMile": 15,
     "label": "海外一般消費 NT$15＝1 哩",
     "start": "2026-01-01",
     "end": "2026-12-31"
    }
   },
   "rules": [
    {
     "cats": [
      "@overseas"
     ],
     "perMile": 10,
     "label": "海外指定消費（實體、線上旅遊指定類別）",
     "start": "2026-01-01",
     "end": "2026-12-31",
     "note": "海外實體消費、海外訂房平台、海外飯店官網、海外線上訂餐、海外航空官網等。御璽卡不適用最優 10 元 1 哩；每年最優回饋有哩數上限（依卡等 10～20 萬哩）。"
    },
    {
     "cats": [
      "travel",
      "agoda",
      "booking",
      "klook",
      "eztravel",
      "airline"
     ],
     "perMile": 10,
     "label": "長榮官網購票、國內旅行社購長榮機票",
     "needs": [
      "國內旅行社購票需搭機後登錄"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "note": "限長榮／立榮實際營運之國際航班。御璽卡不適用。"
    }
   ],
   "sourceUrls": [
    "https://www.cathaybk.com.tw/cathaybk/personal/product/credit-card/cards/eva/"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "perks": [
    {
     "id": "cathay-ins",
     "type": "travel_insurance",
     "title": "旅行平安險與旅遊不便險",
     "detail": "旅平險持卡人 6,000 萬（配偶 4,000 萬、子女 2,000 萬）；海外全程旅平險 1,000 萬；班機延誤 1 萬、行李遺失 3 萬、全球購物保障 30 萬",
     "tier": "世界卡、亞洲萬里通聯名世界卡、長榮航空聯名（極致）無限卡",
     "conditions": [
      "以該卡支付公共運輸工具全額票款或 80% 以上團費"
     ],
     "start": "2026-01-01",
     "end": "2027-01-01",
     "sourceUrls": [
      "https://www.cathaybk.com.tw/cathaybk/personal/credit-card/cards/rights/travel-insurance/"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple"
    },
    {
     "id": "cathay-air",
     "type": "airport",
     "sub": "parking",
     "title": "國際機場外圍免費停車",
     "detail": "一年 2 次，每次最高 5 天",
     "tier": "鈦金商務卡、御璽卡（含極致御璽）、晶緻卡、白金卡（含里享卡）、商務卡",
     "conditions": [
      "使用前 6 個月內（含當月）以該卡支付當次八成以上國外團費或國際線機票全額，且單筆滿 NT$10,000，並持該卡進出場過卡"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.cathaybk.com.tw/cathaybk/personal/credit-card/cards/rights/airportparking/"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple",
     "lots": [
      "桃園機場：大園出國停車場（第二停車場）",
      "桃園機場：連勝／連統出國停車場",
      "桃園機場：日月亭平安停車場",
      "高雄機場：大程／大鵬國際停車場"
     ]
    }
   ]
  },
  {
   "id": "cathay-asiamiles",
   "bank": "國泰世華",
   "name": "亞洲萬里通聯名卡",
   "type": "miles",
   "tagline": "一般 NT$22～30＝1 里、加速器特店最優 10 元 1 里",
   "keywords": [
    "亞洲萬里通",
    "asia miles",
    "國泰航空",
    "哩程",
    "里程"
   ],
   "colors": [
    "#006564",
    "#00302f"
   ],
   "rewardUnit": "亞洲萬里通里數",
   "base": {
    "domestic": {
     "perMile": 22,
     "label": "一般消費（依卡等 NT$22～30＝1 里）",
     "note": "以最優卡等 NT$22＝1 里估算。"
    },
    "overseas": {
     "perMile": 22,
     "label": "一般消費（依卡等 NT$22～30＝1 里）"
    }
   },
   "rules": [],
   "notes": [
    "「哩程加速器」特店消費最優 NT$10＝1 里；生日當月加速器特店最優 NT$5＝1 里（特店清單見官網，本站未逐一對應類別）。"
   ],
   "sourceUrls": [
    "https://www.cathaybk.com.tw/cathaybk/personal/product/credit-card/cards/asia-miles/"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "perks": [
    {
     "id": "cathay-ins",
     "type": "travel_insurance",
     "title": "旅行平安險與旅遊不便險",
     "detail": "旅平險持卡人 6,000 萬（配偶 4,000 萬、子女 2,000 萬）；海外全程旅平險 1,000 萬；班機延誤 1 萬、行李遺失 3 萬、全球購物保障 30 萬",
     "tier": "世界卡、亞洲萬里通聯名世界卡、長榮航空聯名（極致）無限卡",
     "conditions": [
      "以該卡支付公共運輸工具全額票款或 80% 以上團費"
     ],
     "start": "2026-01-01",
     "end": "2027-01-01",
     "sourceUrls": [
      "https://www.cathaybk.com.tw/cathaybk/personal/credit-card/cards/rights/travel-insurance/"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple"
    },
    {
     "id": "cathay-air",
     "type": "airport",
     "sub": "parking",
     "title": "國際機場外圍免費停車",
     "detail": "一年 2 次，每次最高 5 天",
     "tier": "鈦金商務卡、御璽卡（含極致御璽）、晶緻卡、白金卡（含里享卡）、商務卡",
     "conditions": [
      "使用前 6 個月內（含當月）以該卡支付當次八成以上國外團費或國際線機票全額，且單筆滿 NT$10,000，並持該卡進出場過卡"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.cathaybk.com.tw/cathaybk/personal/credit-card/cards/rights/airportparking/"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple",
     "lots": [
      "桃園機場：大園出國停車場（第二停車場）",
      "桃園機場：連勝／連統出國停車場",
      "桃園機場：日月亭平安停車場",
      "高雄機場：大程／大鵬國際停車場"
     ]
    }
   ]
  },
  {
   "id": "fubon-costco",
   "bank": "台北富邦",
   "name": "Costco 聯名卡",
   "tagline": "Costco 店內 2%、線上 3% 好多金",
   "keywords": [
    "costco",
    "好市多",
    "富邦",
    "好多金"
   ],
   "colors": [
    "#1f4fa3",
    "#0c2554"
   ],
   "rewardUnit": "好多金（1 元折抵 1 元 Costco 會費或店內消費）",
   "base": {
    "domestic": {
     "rate": 1,
     "label": "店外一般消費",
     "end": "2027-12-31"
    },
    "overseas": {
     "rate": 1,
     "label": "店外一般消費",
     "end": "2027-12-31"
    }
   },
   "rules": [
    {
     "cats": [
      "costco"
     ],
     "rate": 2,
     "cap": null,
     "label": "Costco 店內（含會費、行動支付）",
     "end": "2027-12-31",
     "note": "台灣 Costco 實體賣場；Costco 線上購物 3% 無上限；Costco 自助加油站最高 3%（加碼部分每期上限 200 元）。特約商店分期不回饋。"
    },
    {
     "cats": [
      "overseas",
      "japan",
      "korea"
     ],
     "rate": 5,
     "uncapped": 1,
     "cap": 600,
     "capPeriod": "月（每戶）",
     "label": "精選海外旅遊：國外實體商店",
     "needs": [
      "每月登錄（Fubon+／網銀）"
     ],
     "quota": "每月限量登錄 5 萬名",
     "start": "2026-01-01",
     "end": "2026-12-31",
     "note": "原權益 1%＋加碼 4%。指定航空、旅行社、訂房平台、免稅店另有加碼（最高 3%～5%，與國外實體合計每月加碼上限 600 元）。LINE Pay 等第三方支付不適用。"
    }
   ],
   "sourceUrls": [
    "https://www.fubon.com/banking/personal/credit_card/all_card/costco/costco.htm"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "perks": [
    {
     "id": "fubon-ins",
     "type": "travel_insurance",
     "title": "旅遊平安險與旅遊不便險",
     "detail": "旅平險依卡等：世界／無限卡 3,500 萬、鈦金／御璽／晶緻卡 2,000 萬、白金卡 1,500 萬、金卡 1,000 萬、普卡 500 萬",
     "tier": "富邦信用卡（依卡等）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.fubon.com/banking/Personal/credit_card/trip_insurance/trip_insurance.htm"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "id": "fubon-openpossible",
   "bank": "台北富邦",
   "name": "Open Possible 聯名卡",
   "tagline": "超商／加油／海外 2%、台灣大電信 3.5%",
   "keywords": [
    "open possible",
    "台灣大",
    "富邦",
    "op卡"
   ],
   "colors": [
    "#ff6b00",
    "#a33b00"
   ],
   "rewardUnit": "現金回饋（折抵帳單）",
   "base": {
    "domestic": {
     "rate": 1,
     "label": "一般消費",
     "needs": [
      "本行帳戶自動扣繳卡費"
     ],
     "note": "未設定自動扣繳者為 0.5%。"
    },
    "insurance": {
     "rate": 0.5,
     "label": "保費（預設，與 12 期 0 利率擇一）"
    }
   },
   "rules": [
    {
     "cats": [
      "convenience",
      "gas",
      "overseas",
      "japan",
      "seven",
      "familymart",
      "hilife",
      "cpc",
      "korea"
     ],
     "rate": 2,
     "uncapped": 1,
     "cap": 600,
     "capPeriod": "期帳單",
     "label": "兩大超商／加油／海外一般消費",
     "needs": [
      "當月帳單新增消費滿 NT$5,000"
     ],
     "start": "2026-07-01",
     "end": "2026-12-31",
     "note": "1% 無上限＋1% 加碼（與店內消費、指定通路合計每期加碼上限 600 元）。超商限 7-ELEVEN、全家，且限指定支付方式；不含代收代售。加油限 MCC 5541／5542。指定 AI 工具同享 2%。"
    }
   ],
   "notes": [
    "台灣大哥大電信費（本人門號）5G 最高 3.5%（加碼每期上限 500 元）。",
    "未設定本行帳戶自動扣繳者一般消費為 0.5%。"
   ],
   "sourceUrls": [
    "https://www.fubon.com/banking/personal/credit_card/all_card/openpossible/openpossible.htm"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "perks": [
    {
     "id": "fubon-ins",
     "type": "travel_insurance",
     "title": "旅遊平安險與旅遊不便險",
     "detail": "旅平險依卡等：世界／無限卡 3,500 萬、鈦金／御璽／晶緻卡 2,000 萬、白金卡 1,500 萬、金卡 1,000 萬、普卡 500 萬",
     "tier": "富邦信用卡（依卡等）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.fubon.com/banking/Personal/credit_card/trip_insurance/trip_insurance.htm"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "id": "fubon-digitallife",
   "bank": "台北富邦",
   "name": "數位生活卡",
   "tagline": "數位通路、海外最高 2%",
   "keywords": [
    "數位生活",
    "富邦",
    "line friends"
   ],
   "colors": [
    "#3a7bd5",
    "#173a6e"
   ],
   "rewardUnit": "現金回饋（折抵帳單）",
   "base": {
    "domestic": {
     "rate": 0.5,
     "label": "一般消費",
     "start": "2026-01-01",
     "end": "2026-12-31"
    },
    "overseas": {
     "rate": 0.5,
     "label": "一般消費",
     "start": "2026-01-01",
     "end": "2026-12-31"
    },
    "insurance": {
     "rate": 0.5,
     "label": "保費",
     "start": "2026-01-01",
     "end": "2026-12-31"
    }
   },
   "rules": [
    {
     "cats": [
      "momo",
      "shopee",
      "pchome",
      "coupang",
      "streaming",
      "overseas",
      "japan",
      "korea"
     ],
     "rate": 2,
     "uncapped": 0.5,
     "cap": 300,
     "capPeriod": "期帳單",
     "label": "數位通路／海外一般消費",
     "needs": [
      "當月帳單新增消費滿 NT$5,000"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "note": "0.5% 無上限＋1.5% 加碼（每期加碼上限 300 元）。數位通路以本行系統判定為網路消費為準；Apple Pay 等行動支付實體店交易不適用。"
    }
   ],
   "sourceUrls": [
    "https://www.fubon.com/banking/personal/credit_card/all_card/digitallife/digitallife.htm"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "perks": [
    {
     "id": "fubon-ins",
     "type": "travel_insurance",
     "title": "旅遊平安險與旅遊不便險",
     "detail": "旅平險依卡等：世界／無限卡 3,500 萬、鈦金／御璽／晶緻卡 2,000 萬、白金卡 1,500 萬、金卡 1,000 萬、普卡 500 萬",
     "tier": "富邦信用卡（依卡等）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.fubon.com/banking/Personal/credit_card/trip_insurance/trip_insurance.htm"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "id": "esun-ubear",
   "bank": "玉山銀行",
   "name": "U Bear 卡",
   "tagline": "網購 3%、指定數位訂閱 10%",
   "keywords": [
    "ubear",
    "u bear",
    "玉山",
    "網購"
   ],
   "colors": [
    "#f2b8c6",
    "#b4687d"
   ],
   "rewardUnit": "現金回饋（折抵帳單）",
   "base": {
    "domestic": {
     "rate": 1,
     "label": "國內外一般消費",
     "needs": [
      "帳單e化＋玉山帳戶自動扣繳"
     ],
     "start": "2026-09-01",
     "end": "2027-02-28",
     "note": "只完成其中一項為 0.5%。"
    },
    "overseas": {
     "rate": 1,
     "label": "國內外一般消費",
     "needs": [
      "帳單e化＋玉山帳戶自動扣繳"
     ],
     "start": "2026-09-01",
     "end": "2027-02-28"
    }
   },
   "rules": [
    {
     "cats": [
      "momo",
      "shopee",
      "pchome",
      "coupang"
     ],
     "rate": 3,
     "uncapped": 1,
     "cap": 150,
     "capPeriod": "期帳單",
     "label": "網路消費",
     "needs": [
      "帳單e化＋玉山帳戶自動扣繳"
     ],
     "start": "2026-09-01",
     "end": "2027-02-28",
     "note": "基本 1%＋網路加碼 2%（加碼需帳單e化，每期上限 150 元）。網購通路清單見官網。"
    },
    {
     "cats": [
      "streaming"
     ],
     "rate": 10,
     "cap": 100,
     "capPeriod": "期帳單",
     "label": "指定數位訂閱平台",
     "start": "2026-09-01",
     "end": "2027-02-28",
     "note": "指定數位訂閱平台不列入基本回饋；每期上限 100 元。平台清單見官網。"
    }
   ],
   "sourceUrls": [
    "https://www.esunbank.com/zh-tw/personal/credit-card/intro/bank-card/u-bear"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "perks": [
    {
     "id": "esun-ins",
     "type": "travel_insurance",
     "title": "信用卡綜合保險（旅平險／不便險）",
     "detail": "保額依卡等；班機延誤：世界／無限／商務／雙幣卡 2 萬，鈦金／御璽／晶緻／白金卡 1 萬，金卡／普卡 7,000",
     "tier": "玉山信用卡（依卡等）",
     "conditions": [
      "以該卡支付公共運輸工具全額票款或 80% 以上團費",
      "機票或團費刷退即失效",
      "悠遊卡功能支付不適用"
     ],
     "start": "2026-04-01",
     "end": "2027-03-31",
     "sourceUrls": [
      "https://www.esunbank.com/zh-tw/-/media/ESUNBANK/Files/Credit-Card/travel-card/insurance.pdf"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "id": "taishin-jko",
   "bank": "台新銀行",
   "name": "街口聯名卡",
   "tagline": "一般 1%、精選通路 3.5% 街口幣",
   "keywords": [
    "街口",
    "豬富卡",
    "台新",
    "jko"
   ],
   "colors": [
    "#e60033",
    "#7d001c"
   ],
   "rewardUnit": "街口幣（1 元＝NT$1，於街口支付折抵）",
   "base": {
    "domestic": {
     "rate": 1,
     "label": "一般消費",
     "needs": [
      "街口支付 App 綁定街口卡"
     ],
     "start": "2026-01-01",
     "end": "2027-06-30"
    },
    "overseas": {
     "rate": 1,
     "label": "一般消費",
     "needs": [
      "街口支付 App 綁定街口卡"
     ],
     "start": "2026-01-01",
     "end": "2027-06-30"
    }
   },
   "excludes": {
    "convenience": "四大超商限以街口支付綁定消費才享 1%，其他付款方式不回饋",
    "seven": "四大超商限以街口支付綁定消費才享 1%，其他付款方式不回饋",
    "familymart": "四大超商限以街口支付綁定消費才享 1%，其他付款方式不回饋",
    "hilife": "四大超商限以街口支付綁定消費才享 1%，其他付款方式不回饋"
   },
   "rules": [
    {
     "cats": [
      "convenience",
      "seven",
      "familymart",
      "hilife"
     ],
     "rate": 1,
     "cap": null,
     "via": "街口支付",
     "label": "四大超商（限街口支付）",
     "start": "2026-01-01",
     "end": "2027-06-30"
    },
    {
     "cats": [
      "delivery",
      "department",
      "drugstore",
      "rail",
      "taxi",
      "travel",
      "skm",
      "sogo",
      "poya",
      "watsons",
      "cosmed",
      "ubereats",
      "foodpanda",
      "agoda",
      "booking",
      "klook",
      "eztravel",
      "airline"
     ],
     "rate": 3.5,
     "uncapped": 1,
     "cap": 10000,
     "capUnit": "街口幣",
     "capPeriod": "月",
     "label": "精選通路",
     "start": "2026-01-01",
     "end": "2027-06-30",
     "note": "1% 無上限＋精選加碼 2.5%（每月上限 10,000 街口幣）。外送：Uber Eats、foodpanda、foodomo；百貨：新光三越、遠東百貨、遠東巨城、LaLaport、三井 Outlet；藥妝限康是美；交通：高鐵、Uber 等；旅遊：Klook、KKday、易遊網、Agoda、Airbnb 等。不限實體卡或行動支付綁定；TWQR 不適用。"
    }
   ],
   "notes": [
    "街口 App 繳費基本 0.15%，當月滿 NT$1,000 可領 2%（每月上限 20 元街口券，限量）。"
   ],
   "sourceUrls": [
    "https://www.taishinbank.com.tw/TSB/personal/credit/intro/overview/future/67e63e69-defd-11f0-b50f-0050568c09e3",
    "https://www.taishinbank.com.tw/TSB/personal/credit/intro/overview/cg038/card001/"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "perks": [
    {
     "id": "taishin-ins",
     "type": "travel_insurance",
     "title": "旅遊平安險",
     "detail": "身故及失能保額依卡等，最高 5,000 萬（無限卡等級）",
     "tier": "台新信用卡（依卡等）",
     "conditions": [
      "以該卡支付公共運輸工具全額票款或 80% 以上團費"
     ],
     "sourceUrls": [
      "https://www.taishinbank.com.tw/TSB/personal/credit/intro/rights/insurance/right0202/"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "id": "sinopac-dual",
   "bank": "永豐銀行",
   "name": "幣倍卡",
   "tagline": "國外 2% 無上限、完成任務精選通路 +4%",
   "keywords": [
    "幣倍",
    "永豐",
    "雙幣",
    "外幣"
   ],
   "colors": [
    "#1d2f5e",
    "#0a1430"
   ],
   "rewardUnit": "現金回饋（國外消費回饋外幣）",
   "base": {
    "overseas": {
     "rate": 2,
     "label": "國外一般消費（無上限）",
     "start": "2026-07-01",
     "end": "2026-12-31",
     "note": "官網文字未逐字列出基本回饋率；依官網「新申辦最高 8%＝基本＋精選 4%＋新戶行動支付 2%」推得國外基本 2%。"
    }
   },
   "rules": [
    {
     "cats": [
      "overseas",
      "japan",
      "korea"
     ],
     "rate": 6,
     "uncapped": 2,
     "cap": 800,
     "capPeriod": "帳單週期",
     "label": "精選通路：國外實體商店",
     "needs": [
      "永豐臺外幣帳戶自動扣繳＋電子／行動帳單",
      "前月往來資產月均 10 萬以上，或當月為大戶／大戶Plus"
     ],
     "start": "2026-07-01",
     "end": "2026-12-31",
     "note": "基本 2%＋精選加碼 4%（每帳單週期上限 800 元）。"
    },
    {
     "cats": [
      "travel",
      "agoda",
      "booking",
      "klook",
      "eztravel",
      "airline"
     ],
     "rate": 4,
     "cap": 800,
     "capPeriod": "帳單週期",
     "label": "精選通路：航空／旅行社／訂房平台（僅計加碼）",
     "needs": [
      "永豐臺外幣帳戶自動扣繳＋電子／行動帳單",
      "前月往來資產月均 10 萬以上，或當月為大戶／大戶Plus"
     ],
     "start": "2026-07-01",
     "end": "2026-12-31",
     "note": "本站只計加碼 4%：以新臺幣交易時之國內基本回饋率官網未列，未計入。Booking.com、Agoda、Trip.com、Klook、KKday 等。"
    }
   ],
   "notes": [
    "國內一般消費基本回饋率官網頁面未列出文字，本站不計。",
    "新申辦者綁 Apple Pay／Google Pay 另加碼 2%（每月上限 200 元）。"
   ],
   "sourceUrls": [
    "https://bank.sinopac.com/sinopacBT/personal/credit-card/introduction/bankcard/dual-currency-card.html",
    "https://bank.sinopac.com/sinopacBT/webevents/2003_dualcc/index.html"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "perks": [
    {
     "id": "sinopac-ins",
     "type": "travel_insurance",
     "title": "旅行平安險與旅行不便險",
     "detail": "旅平險依卡等：御璽／鈦金／晶緻卡 2,000 萬、白金／金／普卡 500 萬；班機延誤白金卡以下 7,000、其他 1 萬",
     "tier": "永豐信用卡（依卡等）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://bank.sinopac.com/sinopacBT/personal/credit-card/card-right/travel.html",
      "https://bank.sinopac.com/upload/sinopac/fileResources/19b49e488f0000004c84.pdf"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "id": "sc-cashback",
   "bank": "渣打銀行",
   "name": "現金回饋御璽卡",
   "tagline": "國內外一般消費 1% 無上限",
   "keywords": [
    "渣打",
    "standard chartered",
    "現金回饋"
   ],
   "colors": [
    "#0072aa",
    "#00395a"
   ],
   "rewardUnit": "現金點數（1點＝1元，滿 200 可折抵）",
   "base": {
    "domestic": {
     "rate": 1,
     "label": "一般消費",
     "start": "2026-07-01",
     "end": "2027-06-30"
    },
    "overseas": {
     "rate": 1,
     "label": "一般消費",
     "start": "2026-07-01",
     "end": "2027-06-30"
    }
   },
   "excludes": {
    "insurance": "保險費不列入基本 1%（優先理財貴賓另有保費 1%）"
   },
   "rules": [],
   "notes": [
    "2027/1/1～6/30 官網公告同樣 1%（不含保險費與學費）。"
   ],
   "sourceUrls": [
    "https://www.sc.com/tw/credit-cards/signature-card/"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "perks": []
  },
  {
   "tagline": "國外 1% 現金、指定休旅最高 3.2%",
   "keywords": [
    "玉山銀行",
    "玉山世界卡"
   ],
   "colors": [
    "#1d2b3a",
    "#000"
   ],
   "rewardUnit": "玉山 e point／現金回饋",
   "base": {
    "domestic": {
     "rate": 0.2,
     "label": "國內一般消費 0.2% e point"
    },
    "overseas": {
     "rate": 1,
     "label": "國外一般消費 1% 現金回饋"
    }
   },
   "rules": [
    {
     "cats": [
      "travel",
      "agoda",
      "booking",
      "klook",
      "eztravel",
      "airline"
     ],
     "rate": 3.2,
     "uncapped": 0.2,
     "cap": 6000,
     "capUnit": "點",
     "capPeriod": "月",
     "needs": [
      "需登錄",
      "當月國內外一般消費累積滿 5 萬元"
     ],
     "start": "2026-07-01",
     "end": "2026-12-31",
     "label": "指定休旅通路加碼 3%",
     "note": "指定休旅通路清單見官網（如山富旅行社等），本站以「訂房／機票」類別概算。"
    }
   ],
   "notes": [],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "id": "esun-world",
   "bank": "玉山銀行",
   "name": "玉山世界卡",
   "sourceUrls": [
    "https://www.esunbank.com/zh-tw/personal/credit-card/intro/world-card/WORLD"
   ],
   "perks": [
    {
     "id": "esun-world-dining",
     "type": "dining",
     "title": "餐廳 2 人同行第 2 人半價",
     "detail": "指定特店平日用餐第 2 人半價（與飯店住宿優惠擇一）",
     "tier": "玉山世界卡、醫師／會計師世界卡、南山世界卡、玉山無限卡",
     "conditions": [
      "最近一期帳單以指定卡別新增一般消費滿 NT$10,000",
      "需線上登錄預約"
     ],
     "quota": "每帳務月 1 次",
     "sourceUrls": [
      "https://www.esunbank.com/zh-tw/personal/credit-card/intro/world-card/infinite-card"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "esun-world-hotel",
     "type": "hotel",
     "title": "精選飯店平日住宿優惠",
     "detail": "指定飯店平日住宿優惠（與餐廳第 2 人半價擇一）",
     "tier": "玉山世界卡、醫師／會計師世界卡、南山世界卡、玉山無限卡",
     "conditions": [
      "最近一期帳單以指定卡別新增一般消費滿 NT$10,000",
      "需線上登錄預約",
      "指定飯店名單見官網"
     ],
     "quota": "每帳務月 1 次",
     "sourceUrls": [
      "https://www.esunbank.com/zh-tw/personal/credit-card/intro/world-card/infinite-card"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "esun-world-transfer",
     "type": "airport",
     "sub": "transfer",
     "title": "免費機場接送",
     "detail": "免費機場單程接或送，年度趟數依財富管理會員等級（私銀／極致最多 4 趟）",
     "tier": "玉山世界卡、玉山星宇航空世界卡",
     "conditions": [
      "最近 1 期帳單以該卡新增消費（門檻依會員等級）",
      "須 3 個工作天前預約",
      "限台北、新北、桃園、台中、高雄至最近機場，跨區需補差價"
     ],
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.esunbank.com/zh-tw/personal/credit-card/benefit/airport-pickup"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "esun-ins",
     "type": "travel_insurance",
     "title": "信用卡綜合保險（旅平險／不便險）",
     "detail": "保額依卡等；班機延誤：世界／無限／商務／雙幣卡 2 萬，鈦金／御璽／晶緻／白金卡 1 萬，金卡／普卡 7,000",
     "tier": "玉山信用卡（依卡等）",
     "conditions": [
      "以該卡支付公共運輸工具全額票款或 80% 以上團費",
      "機票或團費刷退即失效",
      "悠遊卡功能支付不適用"
     ],
     "start": "2026-04-01",
     "end": "2027-03-31",
     "sourceUrls": [
      "https://www.esunbank.com/zh-tw/-/media/ESUNBANK/Files/Credit-Card/travel-card/insurance.pdf"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "esun-air",
     "type": "airport",
     "sub": "parking",
     "title": "機場外圍停車優惠",
     "detail": "全年不限次數，每次最多 30 天",
     "tier": "玉山世界卡、星宇航空世界之極卡／世界卡、醫師等專業無限卡",
     "conditions": [
      "依卡別：往前 60 天新增消費（需含國際機票或國外團費）達門檻，或往前 180 天新增消費達門檻；進出場需本人持同卡號過卡並出示出國證明"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.esunbank.com/zh-tw/personal/credit-card/benefit/airport-parking"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex",
     "lots": [
      "桃園機場：連勝／連統停車場",
      "桃園機場：嘟嘟房（桃園機場）",
      "台中機場：嘟嘟房（台中機場二站）",
      "高雄機場：大鵬／大程國際停車場"
     ]
    }
   ]
  },
  {
   "tagline": "一般 0.5%、指定類別最高 5%",
   "keywords": [
    "玉山銀行",
    "玉山數位e卡"
   ],
   "colors": [
    "#00a29a",
    "#005c58"
   ],
   "rewardUnit": "玉山 e point（1點＝1元）",
   "base": {
    "domestic": {
     "rate": 0.5,
     "label": "國內外一般消費 0.5%"
    },
    "overseas": {
     "rate": 0.5,
     "label": "國內外一般消費 0.5%"
    }
   },
   "rules": [
    {
     "cats": [
      "department",
      "drugstore",
      "skm",
      "sogo",
      "poya",
      "watsons",
      "cosmed"
     ],
     "rate": 3,
     "uncapped": 0.5,
     "cap": 250,
     "capUnit": "點",
     "capPeriod": "期",
     "plan": "輕時尚版",
     "needs": [
      "帳單e化＋玉山帳戶自動扣繳",
      "需登錄"
     ],
     "start": "2026-07-01",
     "end": "2026-12-31",
     "label": "指定百貨／美妝 3%",
     "note": "加碼 2.5% 每期上限 250 點。"
    }
   ],
   "notes": [
    "另一版本「指定類別消費最高 5%（加碼 4.5%，每期上限 250 點）」的類別清單官網為圖片，未能逐一對應，未列入計算。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "id": "esun-ecard",
   "bank": "玉山銀行",
   "name": "玉山數位e卡",
   "sourceUrls": [
    "https://www.esunbank.com/zh-tw/personal/credit-card/intro/bank-card/e-card"
   ],
   "perks": [
    {
     "id": "esun-ins",
     "type": "travel_insurance",
     "title": "信用卡綜合保險（旅平險／不便險）",
     "detail": "保額依卡等；班機延誤：世界／無限／商務／雙幣卡 2 萬，鈦金／御璽／晶緻／白金卡 1 萬，金卡／普卡 7,000",
     "tier": "玉山信用卡（依卡等）",
     "conditions": [
      "以該卡支付公共運輸工具全額票款或 80% 以上團費",
      "機票或團費刷退即失效",
      "悠遊卡功能支付不適用"
     ],
     "start": "2026-04-01",
     "end": "2027-03-31",
     "sourceUrls": [
      "https://www.esunbank.com/zh-tw/-/media/ESUNBANK/Files/Credit-Card/travel-card/insurance.pdf"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "綁 icash Pay 1%、7-11 最高 6%",
   "keywords": [
    "玉山銀行",
    "玉山icash聯名卡"
   ],
   "colors": [
    "#ff7a00",
    "#c94f00"
   ],
   "rewardUnit": "OPENPOINT 點數",
   "base": {
    "domestic": {
     "rate": 0.2,
     "label": "國內外一般消費 0.2%"
    },
    "overseas": {
     "rate": 0.2,
     "label": "國內外一般消費 0.2%"
    }
   },
   "rules": [
    {
     "cats": [
      "icashpay"
     ],
     "rate": 1,
     "cap": null,
     "via": "icash Pay",
     "start": "2026-07-01",
     "end": "2026-12-31",
     "label": "綁定 icash Pay 消費 1%"
    },
    {
     "cats": [
      "seven"
     ],
     "rate": 6,
     "uncapped": 1,
     "cap": 200,
     "capUnit": "點",
     "capPeriod": "月",
     "via": "icash Pay",
     "needs": [
      "需登錄",
      "綁定 icash Pay 於 7-ELEVEN 實體門市付款"
     ],
     "start": "2026-07-01",
     "end": "2026-12-31",
     "label": "7-ELEVEN 綁 icash Pay 6%",
     "note": "每歸戶每月上限 200 點（官網未明示 6% 是否含 1%，本站以含 1% 估算）。"
    },
    {
     "cats": [
      "carrefour",
      "supermarket"
     ],
     "exceptCats": [
      "pxmart"
     ],
     "rate": 5,
     "uncapped": 0,
     "cap": 150,
     "capUnit": "點",
     "capPeriod": "月",
     "via": "icash Pay",
     "needs": [
      "需登錄",
      "限萬家福／樂家康超市／Mia C'bon，以 icash Pay 付款"
     ],
     "start": "2026-07-01",
     "end": "2026-12-31",
     "label": "萬家福等 icash Pay 5%",
     "note": "限萬家福量販、樂家康超市、萬家福線上購物、Mia C'bon；家樂福類別僅作近似。"
    }
   ],
   "notes": [],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "id": "esun-icash",
   "bank": "玉山銀行",
   "name": "玉山icash聯名卡",
   "sourceUrls": [
    "https://www.esunbank.com/zh-tw/personal/credit-card/intro/bank-card/icash-card"
   ],
   "perks": [
    {
     "id": "esun-ins",
     "type": "travel_insurance",
     "title": "信用卡綜合保險（旅平險／不便險）",
     "detail": "保額依卡等；班機延誤：世界／無限／商務／雙幣卡 2 萬，鈦金／御璽／晶緻／白金卡 1 萬，金卡／普卡 7,000",
     "tier": "玉山信用卡（依卡等）",
     "conditions": [
      "以該卡支付公共運輸工具全額票款或 80% 以上團費",
      "機票或團費刷退即失效",
      "悠遊卡功能支付不適用"
     ],
     "start": "2026-04-01",
     "end": "2027-03-31",
     "sourceUrls": [
      "https://www.esunbank.com/zh-tw/-/media/ESUNBANK/Files/Credit-Card/travel-card/insurance.pdf"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "易遊網 2% 無上限、機票加碼 8%",
   "keywords": [
    "玉山銀行",
    "玉山易遊卡"
   ],
   "colors": [
    "#0069b4",
    "#003a66"
   ],
   "rewardUnit": "玉山 e point（1點＝1元）",
   "base": {
    "domestic": {
     "rate": 0.5,
     "label": "一般消費 0.5% 無上限"
    },
    "overseas": {
     "rate": 0.5,
     "label": "一般消費 0.5% 無上限"
    }
   },
   "rules": [
    {
     "cats": [
      "eztravel"
     ],
     "rate": 2,
     "cap": null,
     "label": "易遊網 2% 無上限"
    },
    {
     "cats": [
      "eztravel"
     ],
     "rate": 10,
     "uncapped": 2,
     "cap": 500,
     "capUnit": "點",
     "capPeriod": "月",
     "needs": [
      "當月國內外一般消費滿 15,000 元（不含易遊網）",
      "限機票／國外團旅／遊輪"
     ],
     "start": "2026-07-01",
     "end": "2027-06-30",
     "label": "易遊網機票等加碼 8%"
    }
   ],
   "notes": [],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "id": "esun-eztravel",
   "bank": "玉山銀行",
   "name": "玉山易遊卡",
   "sourceUrls": [
    "https://www.esunbank.com/zh-tw/personal/credit-card/intro/co-branded-card/eztravel"
   ],
   "perks": [
    {
     "id": "esun-ins",
     "type": "travel_insurance",
     "title": "信用卡綜合保險（旅平險／不便險）",
     "detail": "保額依卡等；班機延誤：世界／無限／商務／雙幣卡 2 萬，鈦金／御璽／晶緻／白金卡 1 萬，金卡／普卡 7,000",
     "tier": "玉山信用卡（依卡等）",
     "conditions": [
      "以該卡支付公共運輸工具全額票款或 80% 以上團費",
      "機票或團費刷退即失效",
      "悠遊卡功能支付不適用"
     ],
     "start": "2026-04-01",
     "end": "2027-03-31",
     "sourceUrls": [
      "https://www.esunbank.com/zh-tw/-/media/ESUNBANK/Files/Credit-Card/travel-card/insurance.pdf"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "一般消費 0.4% 無上限",
   "keywords": [
    "玉山銀行",
    "玉山Only卡"
   ],
   "colors": [
    "#3d3d3d",
    "#111"
   ],
   "rewardUnit": "玉山 e point（1點＝1元）",
   "base": {
    "domestic": {
     "rate": 0.4,
     "label": "一般消費 0.4% 無上限"
    },
    "overseas": {
     "rate": 0.4,
     "label": "一般消費 0.4% 無上限"
    }
   },
   "rules": [],
   "notes": [
    "官網另有會員等級加碼，條件未能完整取得，僅列基本回饋。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "id": "esun-only",
   "bank": "玉山銀行",
   "name": "玉山Only卡",
   "sourceUrls": [
    "https://www.esunbank.com/zh-tw/personal/credit-card/intro/bank-card/only-card"
   ],
   "perks": [
    {
     "id": "esun-ins",
     "type": "travel_insurance",
     "title": "信用卡綜合保險（旅平險／不便險）",
     "detail": "保額依卡等；班機延誤：世界／無限／商務／雙幣卡 2 萬，鈦金／御璽／晶緻／白金卡 1 萬，金卡／普卡 7,000",
     "tier": "玉山信用卡（依卡等）",
     "conditions": [
      "以該卡支付公共運輸工具全額票款或 80% 以上團費",
      "機票或團費刷退即失效",
      "悠遊卡功能支付不適用"
     ],
     "start": "2026-04-01",
     "end": "2027-03-31",
     "sourceUrls": [
      "https://www.esunbank.com/zh-tw/-/media/ESUNBANK/Files/Credit-Card/travel-card/insurance.pdf"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "週末寶雅 13% 現金回饋",
   "keywords": [
    "玉山銀行",
    "寶雅悠遊聯名卡"
   ],
   "colors": [
    "#e4007f",
    "#8a004d"
   ],
   "rewardUnit": "玉山 e point／現金回饋",
   "base": {
    "domestic": {
     "rate": 0.2,
     "label": "新增一般消費 0.2%"
    }
   },
   "rules": [
    {
     "cats": [
      "poya"
     ],
     "rate": 13,
     "uncapped": 0,
     "cap": 300,
     "capUnit": "元",
     "capPeriod": "月",
     "needs": [
      "需登錄",
      "限週末於寶雅實體門市／寶雅線上買"
     ],
     "label": "週末狂歡日 13%",
     "note": "每月歸戶上限 300 元。"
    }
   ],
   "notes": [],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "id": "esun-poya",
   "bank": "玉山銀行",
   "name": "寶雅悠遊聯名卡",
   "sourceUrls": [
    "https://www.esunbank.com/zh-tw/personal/credit-card/intro/co-branded-card/poya-card"
   ],
   "perks": [
    {
     "id": "esun-ins",
     "type": "travel_insurance",
     "title": "信用卡綜合保險（旅平險／不便險）",
     "detail": "保額依卡等；班機延誤：世界／無限／商務／雙幣卡 2 萬，鈦金／御璽／晶緻／白金卡 1 萬，金卡／普卡 7,000",
     "tier": "玉山信用卡（依卡等）",
     "conditions": [
      "以該卡支付公共運輸工具全額票款或 80% 以上團費",
      "機票或團費刷退即失效",
      "悠遊卡功能支付不適用"
     ],
     "start": "2026-04-01",
     "end": "2027-03-31",
     "sourceUrls": [
      "https://www.esunbank.com/zh-tw/-/media/ESUNBANK/Files/Credit-Card/travel-card/insurance.pdf"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "國外最優 10 元 1 哩",
   "keywords": [
    "玉山銀行",
    "玉山星宇航空聯名卡"
   ],
   "colors": [
    "#2b2a29",
    "#8c7a5b"
   ],
   "rewardUnit": "星宇航空 COSMILE 哩程",
   "base": {
    "domestic": {
     "perMile": 20,
     "label": "國內一般消費（世界卡 NT$20＝1 哩）",
     "note": "依卡等 NT$20～28＝1 哩，以最優卡等估算。"
    },
    "overseas": {
     "perMile": 10,
     "label": "國外一般消費（世界卡 NT$10＝1 哩）",
     "note": "依卡等不同，以最優卡等估算。"
    }
   },
   "rules": [],
   "notes": [
    "星宇航空官網購票另有哩程加速；生日月登錄加碼。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "id": "esun-starlux",
   "bank": "玉山銀行",
   "name": "玉山星宇航空聯名卡",
   "type": "miles",
   "sourceUrls": [
    "https://www.esunbank.com/zh-tw/personal/credit-card/intro/co-branded-card/starlux-card"
   ],
   "perks": [
    {
     "id": "esun-starlux-transfer",
     "type": "airport",
     "sub": "transfer",
     "title": "免費機場接送（星宇世界之極卡）",
     "detail": "免費機場單程接或送，年度最多 8 趟（私銀／極致會員）",
     "tier": "玉山星宇航空世界之極卡",
     "conditions": [
      "最近 1 期帳單以該卡新增消費（門檻依會員等級）",
      "須 3 個工作天前預約"
     ],
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.esunbank.com/zh-tw/personal/credit-card/benefit/airport-pickup"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "esun-ins",
     "type": "travel_insurance",
     "title": "信用卡綜合保險（旅平險／不便險）",
     "detail": "保額依卡等；班機延誤：世界／無限／商務／雙幣卡 2 萬，鈦金／御璽／晶緻／白金卡 1 萬，金卡／普卡 7,000",
     "tier": "玉山信用卡（依卡等）",
     "conditions": [
      "以該卡支付公共運輸工具全額票款或 80% 以上團費",
      "機票或團費刷退即失效",
      "悠遊卡功能支付不適用"
     ],
     "start": "2026-04-01",
     "end": "2027-03-31",
     "sourceUrls": [
      "https://www.esunbank.com/zh-tw/-/media/ESUNBANK/Files/Credit-Card/travel-card/insurance.pdf"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "週五～日新光三越 1%",
   "keywords": [
    "台新銀行",
    "新光三越聯名卡"
   ],
   "colors": [
    "#c8102e",
    "#7a0a1c"
   ],
   "rewardUnit": "台新Point（信用卡）",
   "base": {
    "domestic": {
     "rate": 0.3,
     "label": "一般消費 0.3%"
    },
    "overseas": {
     "rate": 0.3,
     "label": "一般消費 0.3%"
    }
   },
   "rules": [
    {
     "cats": [
      "skm"
     ],
     "rate": 1,
     "uncapped": 0.3,
     "cap": 1000,
     "capUnit": "點",
     "capPeriod": "月",
     "needs": [
      "限週五～週日店內消費"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "label": "週末新光三越加碼 0.7%（御璽／鈦金）",
     "note": "白金以下卡級加碼 0.6%，上限 1,200 點。"
    }
   ],
   "notes": [],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "id": "taishin-skm",
   "bank": "台新銀行",
   "name": "新光三越聯名卡",
   "sourceUrls": [
    "https://www.taishinbank.com.tw/TSB/personal/credit/intro/overview/cg008/card001/"
   ],
   "perks": [
    {
     "id": "taishin-ins",
     "type": "travel_insurance",
     "title": "旅遊平安險",
     "detail": "身故及失能保額依卡等，最高 5,000 萬（無限卡等級）",
     "tier": "台新信用卡（依卡等）",
     "conditions": [
      "以該卡支付公共運輸工具全額票款或 80% 以上團費"
     ],
     "sourceUrls": [
      "https://www.taishinbank.com.tw/TSB/personal/credit/intro/rights/insurance/right0202/"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "taishin-hsr",
     "type": "hsr",
     "title": "高鐵商務車廂升等",
     "detail": "商務車廂升等優惠價 NT$450／張",
     "tier": "白金卡以上卡級",
     "conditions": [
      "限高鐵網路訂票、T-EX App 或車站窗口刷卡購票",
      "自 2027/1/1 起台灣高鐵不再提供信用卡商務升等專案"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.taishinbank.com.tw/TS/TS02/TS0201/TS020104/TS02010404/TSB0095432"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple"
    },
    {
     "id": "taishin-lounge",
     "type": "airport",
     "sub": "lounge",
     "title": "國際機場貴賓室",
     "detail": "全年 2 次",
     "tier": "新光三越御璽／鈦金卡、昇恆昌御璽卡、Gogoro Rewards 聯名卡、太陽卡／玫瑰卡（限選「機場貴賓室」附加優惠者）",
     "conditions": [
      "自使用貴賓室日起至次月底前，海外刷卡累積 NT$30,000"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.taishinbank.com.tw/TSB/personal/credit/intro/rights/oversea/right0102/"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple"
    },
    {
     "id": "taishin-city",
     "type": "parking",
     "sub": "city",
     "title": "市區免費停車",
     "detail": "每日 2 小時，每期 10 小時（台灣聯通）",
     "tier": "御璽／鈦金／晶緻卡（含新光三越、大全聯、Richart、比漾等）、白金／金／普卡（含昇恆昌、大全聯）",
     "conditions": [
      "當月帳單新增消費 NT$12,000",
      "當月帳單新增消費達門檻，下期（結帳日後至次月結帳日）每卡每日 1 次"
     ],
     "start": "2026-02-01",
     "end": "2027-01-31",
     "sourceUrls": [
      "https://www.taishinbank.com.tw/TSB/personal/credit/intro/rights/parking/right0301/"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex",
     "lots": [
      "台灣聯通"
     ]
    },
    {
     "id": "taishin-air",
     "type": "airport",
     "sub": "parking",
     "title": "國際機場外圍停車禮遇",
     "detail": "全年 2 次，每次最高 5 天",
     "tier": "新光三越御璽／鈦金卡、Richart 卡（原三商美邦御璽卡）、太陽卡／玫瑰卡（需選該權益）",
     "conditions": [
      "3 個月內機票或團費合計 NT$30,000",
      "依卡別於使用前 3 或 6 個月內（含當月）以該卡支付當次機票或團費"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.taishinbank.com.tw/TSB/personal/credit/intro/rights/oversea/right0101/"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex",
     "lots": [
      "桃園機場：全勝出國停車場",
      "桃園機場：偉詮出國停車場",
      "桃園機場：連統停車場（連勝二場）",
      "桃園機場：日月亭平安停車場",
      "桃園機場：富士捷大園出國停車場",
      "桃園機場：連勝停車場",
      "桃園機場：嘟嘟房桃園機場外圍停車場",
      "台中機場：嘟嘟房臺中機場二站",
      "高雄機場：大程停車場",
      "高雄機場：大鵬停車場"
     ]
    },
    {
     "id": "taishin-skm-mall",
     "type": "parking",
     "sub": "mall",
     "title": "新光三越 館內停車",
     "detail": "加贈 2 小時免費停車；合併原停車優惠每卡每日最高 4 小時",
     "tier": "聯名卡",
     "conditions": [],
     "sourceUrls": [
      "https://www.taishinbank.com.tw/TSB/personal/credit/intro/overview/cg008/card001/"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple",
     "lots": [
      "新光三越"
     ]
    }
   ]
  },
  {
   "tagline": "大全聯店內 1.2% 福利點",
   "keywords": [
    "台新銀行",
    "大全聯信用卡"
   ],
   "colors": [
    "#0050a0",
    "#002a55"
   ],
   "rewardUnit": "全聯福利點（PX Pay）",
   "base": {
    "domestic": {
     "rate": 0.3,
     "label": "一般消費每 100 元 3 點（0.3%）",
     "note": "店外全支付與一般消費合計每期上限 15,000 點。"
    }
   },
   "rules": [
    {
     "cats": [
      "pxmart"
     ],
     "rate": 1.2,
     "cap": null,
     "needs": [
      "出示福利卡號"
     ],
     "label": "大全聯店內 1.2% 福利點"
    }
   ],
   "notes": [
    "官網標示「天天最高 7%」「卡友日最高 12%」等活動（2026/7/1–12/31），細則未完整取得，未列入計算。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "部分規則",
   "id": "taishin-pxmart",
   "bank": "台新銀行",
   "name": "大全聯信用卡",
   "sourceUrls": [
    "https://www.taishinbank.com.tw/TSB/personal/credit/intro/overview/cg010/card001/"
   ],
   "perks": [
    {
     "id": "taishin-ins",
     "type": "travel_insurance",
     "title": "旅遊平安險",
     "detail": "身故及失能保額依卡等，最高 5,000 萬（無限卡等級）",
     "tier": "台新信用卡（依卡等）",
     "conditions": [
      "以該卡支付公共運輸工具全額票款或 80% 以上團費"
     ],
     "sourceUrls": [
      "https://www.taishinbank.com.tw/TSB/personal/credit/intro/rights/insurance/right0202/"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "taishin-city",
     "type": "parking",
     "sub": "city",
     "title": "市區免費停車",
     "detail": "每日 2 小時，每期 10 小時（台灣聯通）",
     "tier": "御璽／鈦金／晶緻卡（含新光三越、大全聯、Richart、比漾等）、白金／金／普卡（含昇恆昌、大全聯）",
     "conditions": [
      "當月帳單新增消費 NT$12,000",
      "當月帳單新增消費達門檻，下期（結帳日後至次月結帳日）每卡每日 1 次"
     ],
     "start": "2026-02-01",
     "end": "2027-01-31",
     "sourceUrls": [
      "https://www.taishinbank.com.tw/TSB/personal/credit/intro/rights/parking/right0301/"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex",
     "lots": [
      "台灣聯通"
     ]
    }
   ]
  },
  {
   "tagline": "會員日精選最高 5% 遠傳幣",
   "keywords": [
    "台新銀行",
    "遠傳friDay聯名卡"
   ],
   "colors": [
    "#e60012",
    "#7d000a"
   ],
   "rewardUnit": "遠傳幣",
   "base": {
    "domestic": {
     "rate": 0.5,
     "label": "一般消費 0.5% 無上限"
    }
   },
   "rules": [
    {
     "cats": [
      "travel",
      "gas",
      "cpc",
      "agoda",
      "booking",
      "klook",
      "eztravel",
      "airline"
     ],
     "rate": 5,
     "uncapped": 0.5,
     "cap": 1500,
     "capUnit": "遠傳幣",
     "capPeriod": "期",
     "needs": [
      "台新帳戶自動扣繳卡費",
      "限週二、週五會員日",
      "綁定遠傳心生活 APP"
     ],
     "label": "會員日精選消費 5%",
     "note": "精選通路以官網為準（旅遊、加油、電信等）。"
    },
    {
     "cats": [
      "telecom"
     ],
     "rate": 2.5,
     "uncapped": 0.5,
     "cap": 300,
     "capUnit": "遠傳幣",
     "capPeriod": "期",
     "needs": [
      "以本卡代扣繳遠傳電信費"
     ],
     "label": "遠傳電信費 2.5%"
    }
   ],
   "notes": [],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "id": "taishin-friday",
   "bank": "台新銀行",
   "name": "遠傳friDay聯名卡",
   "sourceUrls": [
    "https://www.taishinbank.com.tw/TSB/personal/credit/intro/overview/cg019/card001/"
   ],
   "perks": [
    {
     "id": "taishin-ins",
     "type": "travel_insurance",
     "title": "旅遊平安險",
     "detail": "身故及失能保額依卡等，最高 5,000 萬（無限卡等級）",
     "tier": "台新信用卡（依卡等）",
     "conditions": [
      "以該卡支付公共運輸工具全額票款或 80% 以上團費"
     ],
     "sourceUrls": [
      "https://www.taishinbank.com.tw/TSB/personal/credit/intro/rights/insurance/right0202/"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "一般消費最高 1% 無上限",
   "keywords": [
    "台新銀行",
    "Gogoro Rewards 聯名卡"
   ],
   "colors": [
    "#00b2a9",
    "#005e59"
   ],
   "rewardUnit": "Gogoro Smart Points（1點＝1元）",
   "base": {
    "domestic": {
     "rate": 1,
     "label": "一般消費最高 1%",
     "needs": [
      "指定任務（加碼 0.7%）"
     ],
     "note": "0.3% 基本＋0.7% 任務加碼。"
    }
   },
   "rules": [],
   "notes": [
    "Gogoro Wallet 綁卡加碼 2%（每月上限 500 點）、海外最高 4% 等細則未完整取得。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "id": "taishin-gogoro",
   "bank": "台新銀行",
   "name": "Gogoro Rewards 聯名卡",
   "sourceUrls": [
    "https://www.taishinbank.com.tw/TSB/personal/credit/intro/overview/cg042/card001/"
   ],
   "perks": [
    {
     "id": "taishin-ins",
     "type": "travel_insurance",
     "title": "旅遊平安險",
     "detail": "身故及失能保額依卡等，最高 5,000 萬（無限卡等級）",
     "tier": "台新信用卡（依卡等）",
     "conditions": [
      "以該卡支付公共運輸工具全額票款或 80% 以上團費"
     ],
     "sourceUrls": [
      "https://www.taishinbank.com.tw/TSB/personal/credit/intro/rights/insurance/right0202/"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "taishin-lounge",
     "type": "airport",
     "sub": "lounge",
     "title": "國際機場貴賓室",
     "detail": "全年 2 次",
     "tier": "新光三越御璽／鈦金卡、昇恆昌御璽卡、Gogoro Rewards 聯名卡、太陽卡／玫瑰卡（限選「機場貴賓室」附加優惠者）",
     "conditions": [
      "自使用貴賓室日起至次月底前，海外刷卡累積 NT$30,000"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.taishinbank.com.tw/TSB/personal/credit/intro/rights/oversea/right0102/"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple"
    }
   ]
  },
  {
   "tagline": "國泰官網最優 5 元 1 里",
   "keywords": [
    "台新銀行",
    "國泰航空聯名卡"
   ],
   "colors": [
    "#006564",
    "#00302f"
   ],
   "rewardUnit": "亞洲萬里通里數",
   "base": {},
   "rules": [
    {
     "cats": [
      "airline"
     ],
     "perMile": 5,
     "label": "國泰航空臺灣官網購票最優 NT$5＝1 里",
     "note": "限國泰航空臺灣官網。"
    }
   ],
   "notes": [
    "官網標示「指定類別消費最優 NT$10＝1 里」，但一般消費里數比例與指定類別清單未清楚列出，未列入計算。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "部分規則",
   "id": "taishin-cx",
   "bank": "台新銀行",
   "name": "國泰航空聯名卡",
   "type": "miles",
   "sourceUrls": [
    "https://www.taishinbank.com.tw/TSB/personal/credit/intro/overview/cg003/card001/"
   ],
   "perks": [
    {
     "id": "taishin-ins",
     "type": "travel_insurance",
     "title": "旅遊平安險",
     "detail": "身故及失能保額依卡等，最高 5,000 萬（無限卡等級）",
     "tier": "台新信用卡（依卡等）",
     "conditions": [
      "以該卡支付公共運輸工具全額票款或 80% 以上團費"
     ],
     "sourceUrls": [
      "https://www.taishinbank.com.tw/TSB/personal/credit/intro/rights/insurance/right0202/"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "taishin-hsr",
     "type": "hsr",
     "title": "高鐵商務車廂升等",
     "detail": "商務車廂升等優惠價 NT$450／張",
     "tier": "白金卡以上卡級",
     "conditions": [
      "限高鐵網路訂票、T-EX App 或車站窗口刷卡購票",
      "自 2027/1/1 起台灣高鐵不再提供信用卡商務升等專案"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.taishinbank.com.tw/TS/TS02/TS0201/TS020104/TS02010404/TSB0095432"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple"
    },
    {
     "id": "taishin-air",
     "type": "airport",
     "sub": "parking",
     "title": "國際機場外圍停車禮遇",
     "detail": "全年 2 次，每次最高 5 天",
     "tier": "國泰航空翱翔鈦金卡、國泰航空鈦金卡",
     "conditions": [
      "6 個月內機票或團費合計 NT$30,000",
      "依卡別於使用前 3 或 6 個月內（含當月）以該卡支付當次機票或團費"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.taishinbank.com.tw/TSB/personal/credit/intro/rights/oversea/right0101/"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex",
     "lots": [
      "桃園機場：全勝出國停車場",
      "桃園機場：偉詮出國停車場",
      "桃園機場：連統停車場（連勝二場）",
      "桃園機場：日月亭平安停車場",
      "桃園機場：富士捷大園出國停車場",
      "桃園機場：連勝停車場",
      "桃園機場：嘟嘟房桃園機場外圍停車場",
      "台中機場：嘟嘟房臺中機場二站",
      "高雄機場：大程停車場",
      "高雄機場：大鵬停車場"
     ]
    }
   ]
  },
  {
   "tagline": "國內 1%、國外 2% 無上限，綠色通路最高 5%",
   "keywords": [
    "永豐銀行",
    "現金回饋Green卡"
   ],
   "colors": [
    "#2e8b57",
    "#14532d"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 1,
     "label": "國內一般消費 1% 無上限"
    },
    "overseas": {
     "rate": 2,
     "label": "國外一般消費 2% 無上限"
    },
    "insurance": {
     "rate": 1,
     "label": "代扣繳保費 1%（不再另給一般消費回饋）"
    }
   },
   "rules": [],
   "notes": [
    "精選國內綠色通路加碼 4%（合計最高 5%，需完成指定任務、2026/7/1–12/31）：通路清單官網為列表圖，未逐一對應類別，未列入計算。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "部分規則",
   "id": "sinopac-green",
   "bank": "永豐銀行",
   "name": "現金回饋Green卡",
   "sourceUrls": [
    "https://bank.sinopac.com/sinopacBT/personal/credit-card/introduction/bankcard/cashcard.html"
   ],
   "perks": [
    {
     "id": "sinopac-ins",
     "type": "travel_insurance",
     "title": "旅行平安險與旅行不便險",
     "detail": "旅平險依卡等：御璽／鈦金／晶緻卡 2,000 萬、白金／金／普卡 500 萬；班機延誤白金卡以下 7,000、其他 1 萬",
     "tier": "永豐信用卡（依卡等）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://bank.sinopac.com/sinopacBT/personal/credit-card/card-right/travel.html",
      "https://bank.sinopac.com/upload/sinopac/fileResources/19b49e488f0000004c84.pdf"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "保費 1.2% 現金回饋無上限",
   "keywords": [
    "永豐銀行",
    "保倍卡"
   ],
   "colors": [
    "#6b4ea2",
    "#35245a"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "insurance": {
     "rate": 1.2,
     "label": "代扣繳保費 1.2% 無上限"
    }
   },
   "rules": [],
   "notes": [
    "一般消費回饋為紅利點數，未換算。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "id": "sinopac-baobei",
   "bank": "永豐銀行",
   "name": "保倍卡",
   "sourceUrls": [
    "https://bank.sinopac.com/sinopacBT/personal/credit-card/introduction/bankcard/insurance-card.html"
   ],
   "perks": [
    {
     "id": "sinopac-ins",
     "type": "travel_insurance",
     "title": "旅行平安險與旅行不便險",
     "detail": "旅平險依卡等：御璽／鈦金／晶緻卡 2,000 萬、白金／金／普卡 500 萬；班機延誤白金卡以下 7,000、其他 1 萬",
     "tier": "永豐信用卡（依卡等）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://bank.sinopac.com/sinopacBT/personal/credit-card/card-right/travel.html",
      "https://bank.sinopac.com/upload/sinopac/fileResources/19b49e488f0000004c84.pdf"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "海外 10 元 1 旅遊積分（約 3%）",
   "keywords": [
    "滙豐銀行",
    "旅人無限卡"
   ],
   "colors": [
    "#1c1c1c",
    "#db0011"
   ],
   "rewardUnit": "旅遊積分（5,000 積分＝1,500 元刷卡金）",
   "base": {
    "domestic": {
     "rate": 1.67,
     "label": "國內 NT$18＝1 旅遊積分（約 1.67%）",
     "note": "以 5,000 積分換 1,500 元刷卡金換算；兌換哩程比例不同。"
    },
    "overseas": {
     "rate": 3,
     "label": "海外 NT$10＝1 旅遊積分（約 3%）",
     "note": "以 5,000 積分換 1,500 元刷卡金換算。"
    }
   },
   "rules": [],
   "notes": [
    "積分亦可轉換多家航空哩程，本站以刷卡金價值估算。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "id": "hsbc-travel",
   "bank": "滙豐銀行",
   "name": "旅人無限卡",
   "sourceUrls": [
    "https://www.hsbc.com.tw/credit-cards/products/travel/visa-infinite/"
   ],
   "perks": [
    {
     "id": "hsbc-travel-air",
     "type": "airport",
     "sub": "parking",
     "title": "國際機場免費停車",
     "detail": "全年 60 天",
     "tier": "滙豐旅人無限卡",
     "conditions": [
      "刷卡支付 80% 以上國外團費或國際線機票全額"
     ],
     "start": "2026-07-01",
     "end": "2027-06-30",
     "sourceUrls": [
      "https://www.hsbc.com.tw/zh-tw/credit-cards/benefits/airport-parking/"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple",
     "lots": [
      "桃園機場：特約停車場",
      "高雄機場：特約停車場"
     ]
    },
    {
     "id": "hsbc-travel-perks",
     "type": "airport",
     "sub": "lounge",
     "title": "旅人卡機場貴賓室與接送",
     "detail": "免費機場貴賓室；機場接送享 VISA 優惠價（次數依卡等）",
     "tier": "滙豐旅人卡",
     "conditions": [],
     "sourceUrls": [
      "https://www.hsbc.com.tw/zh-tw/credit-cards/products/travel/"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "hsbc-travel-dining",
     "type": "dining",
     "title": "飯店美食最優 75 折",
     "detail": "指定飯店餐廳最優 75 折",
     "tier": "滙豐旅人卡",
     "conditions": [],
     "sourceUrls": [
      "https://www.hsbc.com.tw/zh-tw/credit-cards/products/travel/"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "hsbc-travel-ins",
     "type": "travel_insurance",
     "title": "公共運輸、班機及行李保險",
     "detail": "公共運輸旅平險、班機延誤與行李保險（保額依卡等）",
     "tier": "滙豐旅人卡",
     "conditions": [
      "需以該卡支付公共運輸票款或團費"
     ],
     "sourceUrls": [
      "https://www.hsbc.com.tw/zh-tw/credit-cards/products/travel/"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "20+ 指定通路 3%（每期上限 2,000）",
   "keywords": [
    "滙豐銀行",
    "匯鑽卡"
   ],
   "colors": [
    "#4a4a4a",
    "#db0011"
   ],
   "rewardUnit": "現金積點（1點＝1元）",
   "base": {
    "domestic": {
     "rate": 1,
     "label": "一般消費 1% 無上限"
    },
    "overseas": {
     "rate": 1,
     "label": "一般消費 1% 無上限"
    }
   },
   "rules": [
    {
     "cats": [
      "jkopay",
      "momo",
      "ubereats",
      "agoda",
      "booking"
     ],
     "rate": 3,
     "uncapped": 1,
     "cap": 2000,
     "capUnit": "元",
     "capPeriod": "期",
     "start": "2026-07-01",
     "end": "2027-06-30",
     "label": "指定通路 3%",
     "note": "帳單明細名稱需與指定通路相符；另含 PayPal、國外網購（Amazon、eBay 等）、影音遊戲等。回饋達 5 千點＋帳戶滿 30 萬可翻倍至最高 6%（未列入）。"
    }
   ],
   "notes": [],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "id": "hsbc-titanium",
   "bank": "滙豐銀行",
   "name": "匯鑽卡",
   "sourceUrls": [
    "https://www.hsbc.com.tw/credit-cards/products/cashback-titanium/"
   ],
   "perks": [
    {
     "id": "hsbc-travel-air",
     "type": "airport",
     "sub": "parking",
     "title": "國際機場免費停車",
     "detail": "特約停車場優惠價（非免費）",
     "tier": "其他滙豐信用卡",
     "conditions": [
      "刷卡支付 80% 以上國外團費或國際線機票全額"
     ],
     "start": "2026-07-01",
     "end": "2027-06-30",
     "sourceUrls": [
      "https://www.hsbc.com.tw/zh-tw/credit-cards/benefits/airport-parking/"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple",
     "lots": [
      "桃園機場：特約停車場",
      "高雄機場：特約停車場"
     ]
    }
   ]
  },
  {
   "tagline": "國內 1%、海外 2%，餐廳／加油 3%",
   "keywords": [
    "凱基銀行",
    "幣享卡"
   ],
   "colors": [
    "#111",
    "#f7931a"
   ],
   "rewardUnit": "幣享點",
   "base": {
    "domestic": {
     "rate": 1,
     "label": "國內一般消費 1% 無上限"
    },
    "overseas": {
     "rate": 2,
     "label": "海外一般消費 2% 無上限",
     "note": "海外交易免 1.5% 手續費至 2026/12/31。"
    }
   },
   "rules": [
    {
     "cats": [
      "dining",
      "gas",
      "cpc",
      "cafe"
     ],
     "rate": 3,
     "uncapped": 1,
     "cap": 300,
     "capUnit": "點",
     "capPeriod": "期",
     "label": "國內餐廳／加油站 3%"
    },
    {
     "cats": [
      "streaming"
     ],
     "rate": 3,
     "uncapped": 1,
     "cap": 200,
     "capUnit": "點",
     "capPeriod": "期",
     "label": "指定遊戲平台 3%",
     "note": "限 Nintendo、PlayStation、Steam；本站以數位訂閱類別近似。"
    }
   ],
   "notes": [
    "回饋為幣享點，可兌換加密貨幣等；本站以 1 點＝1 元估算。",
    "加辦備用金另有限時加碼（未列入）。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "id": "kgi-crypto",
   "bank": "凱基銀行",
   "name": "幣享卡",
   "sourceUrls": [
    "https://www.kgibank.com.tw/webpages/crypto-currency-credit-card/index.html"
   ],
   "perks": [
    {
     "id": "kgi-ins",
     "type": "travel_insurance",
     "title": "旅行平安險與旅遊不便險",
     "detail": "旅平險依卡等：御璽／鈦金卡 2,000 萬、白金／金卡 800 萬；班機延誤 1 萬（白金／金卡 7,000）",
     "tier": "凱基信用卡（依卡等）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.kgibank.com.tw/zh-tw/personal/credit-card/insurance-benefit"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "誠品店內最高 7%",
   "keywords": [
    "凱基銀行",
    "誠品聯名卡"
   ],
   "colors": [
    "#3a3a3a",
    "#9d8f6f"
   ],
   "rewardUnit": "誠品點數",
   "base": {
    "domestic": {
     "rate": 0.3,
     "label": "一般消費 0.3%"
    }
   },
   "rules": [
    {
     "cats": [
      "@domestic"
     ],
     "exceptCats": [
      "insurance"
     ],
     "rate": 2.3,
     "uncapped": 2.3,
     "cap": null,
     "needs": [
      "凱基帳戶自動扣繳卡費"
     ],
     "start": "2026-07-01",
     "end": "2026-12-31",
     "label": "自動扣繳加碼 2%",
     "note": "官網未見此加碼上限，若有請以官網為準。"
    }
   ],
   "notes": [
    "誠品店內最高再加碼 4.7%（黑卡會員，每月上限 4,200 點；金卡 3.7%）：本站無「誠品」類別，未列入計算。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "部分規則",
   "id": "kgi-eslite",
   "bank": "凱基銀行",
   "name": "誠品聯名卡",
   "sourceUrls": [
    "https://www.kgibank.com.tw/webpages/eslite-credit-card/index.html"
   ],
   "perks": [
    {
     "id": "kgi-ins",
     "type": "travel_insurance",
     "title": "旅行平安險與旅遊不便險",
     "detail": "旅平險依卡等：御璽／鈦金卡 2,000 萬、白金／金卡 800 萬；班機延誤 1 萬（白金／金卡 7,000）",
     "tier": "凱基信用卡（依卡等）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.kgibank.com.tw/zh-tw/personal/credit-card/insurance-benefit"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "kgi-eslite-mall",
     "type": "parking",
     "sub": "mall",
     "title": "誠品 館內停車",
     "detail": "誠品會員持聯名卡店內消費不限金額，汽車免費停車 1 小時（每人每日每店 1 次）",
     "tier": "聯名卡",
     "conditions": [],
     "sourceUrls": [
      "https://www.kgibank.com.tw/webpages/eslite-credit-card/index.html"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple",
     "lots": [
      "誠品"
     ]
    }
   ]
  },
  {
   "tagline": "國內 1%、國外 2% 無上限",
   "keywords": [
    "華南銀行",
    "超鑽現金回饋卡"
   ],
   "colors": [
    "#9aa4b1",
    "#4b5563"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 1,
     "label": "國內一般消費 1% 無上限"
    },
    "overseas": {
     "rate": 2,
     "label": "國外一般消費 2% 無上限"
    }
   },
   "rules": [],
   "notes": [],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "id": "hncb-diamond",
   "bank": "華南銀行",
   "name": "超鑽現金回饋卡",
   "sourceUrls": [
    "https://card.hncb.com.tw/wps/portal/HNCB/card/introduce/cash_feedback_card/card_diamond_cash_back"
   ],
   "perks": [
    {
     "id": "hncb-ins",
     "type": "travel_insurance",
     "title": "旅遊綜合保險（旅平險／不便險）",
     "detail": "旅平險依卡等：普卡／金卡 500 萬、國旅金卡／COMBO 金卡 1,250 萬、御璽／鈦金／晶緻／白金卡 2,000 萬、無限／世界卡 2,500 萬、臺灣大學無限卡等 5,000 萬",
     "tier": "華南信用卡（依卡等）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "sourceUrls": [
      "https://www.hncb.com.tw/wps/portal/HNCB/card/benefit/card/travel_insurance"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "國內 0.8%、國外 1.6%，JCB 日韓 2%",
   "keywords": [
    "華南銀行",
    "熊Q卡"
   ],
   "colors": [
    "#f5a623",
    "#8b5a00"
   ],
   "rewardUnit": "現金點數",
   "base": {
    "domestic": {
     "rate": 0.8,
     "label": "國內一般消費 0.8% 無上限"
    },
    "overseas": {
     "rate": 1.6,
     "label": "國外一般消費 1.6% 無上限"
    }
   },
   "rules": [
    {
     "cats": [
      "japan",
      "korea"
     ],
     "rate": 2,
     "cap": null,
     "label": "JCB 熊Q卡日韓消費 2%",
     "note": "限 JCB 卡別。"
    },
    {
     "cats": [
      "@domestic"
     ],
     "exceptCats": [
      "insurance",
      "autoload"
     ],
     "rate": 1,
     "uncapped": 0.8,
     "cap": 300,
     "capUnit": "點",
     "capPeriod": "期",
     "needs": [
      "符合 1 項往來資格條件"
     ],
     "label": "資格加碼 國內 +0.2%"
    },
    {
     "cats": [
      "@overseas"
     ],
     "rate": 2,
     "uncapped": 1.6,
     "cap": 300,
     "capUnit": "點",
     "capPeriod": "期",
     "needs": [
      "符合 1 項往來資格條件"
     ],
     "label": "資格加碼 國外 +0.4%"
    }
   ],
   "notes": [
    "依資格條件數量另有「指定通路最高 3%」加碼，通路順位規則複雜，未列入。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "id": "hncb-bearq",
   "bank": "華南銀行",
   "name": "熊Q卡",
   "sourceUrls": [
    "https://card.hncb.com.tw/wps/portal/HNCB/card/introduce/cash_feedback_card/BearQcard2026"
   ],
   "perks": [
    {
     "id": "hncb-ins",
     "type": "travel_insurance",
     "title": "旅遊綜合保險（旅平險／不便險）",
     "detail": "旅平險依卡等：普卡／金卡 500 萬、國旅金卡／COMBO 金卡 1,250 萬、御璽／鈦金／晶緻／白金卡 2,000 萬、無限／世界卡 2,500 萬、臺灣大學無限卡等 5,000 萬",
     "tier": "華南信用卡（依卡等）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "sourceUrls": [
      "https://www.hncb.com.tw/wps/portal/HNCB/card/benefit/card/travel_insurance"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "國內 0.5%、國外 1%",
   "keywords": [
    "彰化銀行",
    "My樂現金回饋卡"
   ],
   "colors": [
    "#00704a",
    "#003d28"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 0.5,
     "label": "國內消費 0.5%"
    },
    "overseas": {
     "rate": 1,
     "label": "國外消費 1%"
    }
   },
   "rules": [],
   "notes": [
    "行動支付加碼 0.5%、指定通路加碼（最高 2.5%）及電子帳單／自動扣繳條件細則未完整取得，未列入計算。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "id": "chb-myle",
   "bank": "彰化銀行",
   "name": "My樂現金回饋卡",
   "sourceUrls": [
    "https://www.bankchb.com/frontend/mashup.jsp?funcId=cdf27f7215"
   ],
   "perks": []
  },
  {
   "tagline": "一般 1%、網購 2%",
   "keywords": [
    "彰化銀行",
    "My購卡"
   ],
   "colors": [
    "#ff6f61",
    "#a12f24"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 1,
     "label": "國內外一般消費 1%"
    },
    "overseas": {
     "rate": 1,
     "label": "國內外一般消費 1%"
    }
   },
   "rules": [
    {
     "cats": [
      "momo",
      "shopee",
      "pchome",
      "coupang",
      "yahoo",
      "ecommerce"
     ],
     "rate": 2,
     "uncapped": 1,
     "cap": 300,
     "capUnit": "元",
     "capPeriod": "月",
     "label": "網購加碼 1%",
     "note": "加碼合併每月上限 300 元。週六、日指定國內電商再加碼 2%（未列入）。"
    }
   ],
   "notes": [],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "id": "chb-mygo",
   "bank": "彰化銀行",
   "name": "My購卡",
   "sourceUrls": [
    "https://www.bankchb.com/frontend/mashup.jsp?funcId=62aed72f16"
   ],
   "perks": []
  },
  {
   "tagline": "國內一般消費 1%",
   "keywords": [
    "陽信銀行",
    "Sunny Life 賞利點卡"
   ],
   "colors": [
    "#f39800",
    "#8a5600"
   ],
   "rewardUnit": "賞利點",
   "base": {
    "domestic": {
     "rate": 1,
     "label": "國內一般消費 1%"
    }
   },
   "rules": [],
   "notes": [
    "陽信商店街 2%；其他加碼條件未完整取得。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "id": "sunny-life",
   "bank": "陽信銀行",
   "name": "Sunny Life 賞利點卡",
   "sourceUrls": [
    "https://www.sunnybank.com.tw/net/Page/Tmenu/543"
   ],
   "perks": []
  },
  {
   "tagline": "國外 3%、國內餐飲 5%、國外餐飲 10%",
   "keywords": [
    "渣打銀行",
    "Beyond 世界之極卡"
   ],
   "colors": [
    "#0f2a44",
    "#000"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 1,
     "label": "國內一般消費 1% 無上限"
    },
    "overseas": {
     "rate": 1,
     "label": "國外一般消費 1% 無上限"
    }
   },
   "rules": [
    {
     "cats": [
      "@overseas"
     ],
     "rate": 3,
     "uncapped": 1,
     "cap": 10000,
     "capUnit": "元",
     "capPeriod": "季",
     "start": "2026-08-17",
     "end": "2027-12-31",
     "label": "國外一般消費加碼 2%（不含餐飲）",
     "note": "所有加碼合併每季上限 1 萬元。"
    },
    {
     "cats": [
      "dining",
      "cafe"
     ],
     "rate": 5,
     "uncapped": 1,
     "cap": 10000,
     "capUnit": "元",
     "capPeriod": "季",
     "start": "2026-08-17",
     "end": "2027-12-31",
     "label": "國內餐飲加碼 4%",
     "note": "國外餐飲加碼 9%（合計 10%），本站無海外餐飲類別未列入；加碼合併每季上限 1 萬元。"
    }
   ],
   "notes": [
    "邀請制／高資產頂級卡；億級優先私人理財貴賓另享國內加碼 0.25%。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "id": "sc-beyond",
   "bank": "渣打銀行",
   "name": "Beyond 世界之極卡",
   "sourceUrls": [
    "https://www.sc.com/tw/credit-cards/beyond-card/"
   ],
   "perks": [
    {
     "id": "sc-beyond-transfer",
     "type": "airport",
     "sub": "transfer",
     "title": "國際機場接送",
     "detail": "符合條件者一年 8 次機場接／送（正附卡合併）",
     "tier": "渣打 Beyond 世界之極卡",
     "conditions": [
      "需符合優先理財等優惠條件",
      "需事先預約"
     ],
     "quota": "每年 8 次",
     "sourceUrls": [
      "https://www.sc.com/tw/credit-cards/beyond-card/"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "sc-beyond-lounge",
     "type": "airport",
     "sub": "lounge",
     "title": "全球機場貴賓室",
     "detail": "符合條件者一年 8 人次全球機場貴賓室（正附卡合併）",
     "tier": "渣打 Beyond 世界之極卡",
     "conditions": [],
     "quota": "每年 8 人次",
     "sourceUrls": [
      "https://www.sc.com/tw/credit-cards/beyond-card/"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "sc-beyond-air",
     "type": "airport",
     "sub": "parking",
     "title": "機場停車",
     "detail": "符合條件者一年 30 天免費停車（正附卡合併）",
     "tier": "渣打 Beyond 世界之極卡",
     "conditions": [],
     "sourceUrls": [
      "https://www.sc.com/tw/credit-cards/beyond-card/"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex",
     "lots": [
      "桃園機場：特約停車場"
     ]
    },
    {
     "id": "sc-beyond-dining",
     "type": "dining",
     "title": "奢華百匯 2 人同行 5 折",
     "detail": "指定飯店自助餐 2 人同行最高 5 折；頂級美饌 NT$1,000 抵 NT$2,000 美食金",
     "tier": "渣打 Beyond 世界之極卡",
     "conditions": [
      "指定餐廳名單見官網"
     ],
     "sourceUrls": [
      "https://www.sc.com/tw/credit-cards/beyond-card/"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "sc-beyond-flight",
     "type": "other",
     "sub": "flight",
     "title": "亞洲線經濟艙升等商務艙",
     "detail": "購買指定機票最高每年 4 張經濟艙升等商務艙",
     "tier": "渣打 Beyond 世界之極卡",
     "conditions": [
      "依優先私人理財／億級貴賓身分",
      "需購買非限制性票價"
     ],
     "sourceUrls": [
      "https://www.sc.com/tw/credit-cards/beyond-card/"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "國外實體 3%、指定旅遊交通 6%",
   "keywords": [
    "聯邦銀行",
    "聯邦M卡"
   ],
   "colors": [
    "#1a1a2e",
    "#e94560"
   ],
   "rewardUnit": "刷卡金",
   "base": {
    "domestic": {
     "rate": 1,
     "label": "國內一般消費 1% 無上限",
     "needs": [
      "申辦電子化帳單"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "note": "未申辦電子化帳單 0.5%。"
    },
    "overseas": {
     "rate": 3,
     "label": "國外實體商店 3% 無上限",
     "needs": [
      "申辦電子化帳單"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "note": "非實體（網路）國外交易 1.5%；部分歐洲國家實體交易不回饋。"
    },
    "insurance": {
     "rate": 1.2,
     "label": "國內保費 1.2%",
     "needs": [
      "申辦電子化帳單"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "note": "活動期間保險類回饋上限 1 萬元。"
    }
   },
   "rules": [
    {
     "cats": [
      "airline",
      "travel",
      "agoda",
      "booking",
      "klook",
      "eztravel",
      "rail",
      "taxi"
     ],
     "rate": 6,
     "uncapped": 0,
     "cap": 300,
     "capUnit": "元",
     "capPeriod": "月",
     "needs": [
      "申辦電子化帳單"
     ],
     "start": "2026-04-10",
     "end": "2026-12-31",
     "label": "指定五大場景 6%",
     "note": "航空、Klook/KKday 等旅遊平台、訂房網（Booking、Agoda、Hotels.com、Expedia、Trip.com、AsiaYo、ezTravel、Airbnb、國內飯店）、台鐵／指定客運／Uber 等計程車／指定租車、指定旅行社；月上限 300 元，超過以 1% 計。高鐵不在清單內。"
    }
   ],
   "notes": [
    "跨 3 場景月滿 5,000 元再贈 250 元（每月限量）未列入計算。",
    "自動加值每筆 5 元刷卡金（月上限 100 元）。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "id": "ubot-m",
   "bank": "聯邦銀行",
   "name": "聯邦M卡",
   "sourceUrls": [
    "https://card.ubot.com.tw/CardDetail/cardDetail203",
    "https://activity.ubot.com.tw/2026Mcard/index.htm"
   ],
   "perks": [
    {
     "id": "ubot-ins",
     "type": "travel_insurance",
     "title": "旅行平安險與旅遊不便險",
     "detail": "旅平險 3,000 萬、傷害醫療 10 萬；班機延誤 1 萬",
     "tier": "聯邦M卡",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://card.ubot.com.tw/CardRights/Faq_q-16"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "國內 1%、國外 2%，綠色通路 6%",
   "keywords": [
    "聯邦銀行",
    "聯邦綠卡"
   ],
   "colors": [
    "#2d6a4f",
    "#1b4332"
   ],
   "rewardUnit": "刷卡金",
   "base": {
    "domestic": {
     "rate": 1,
     "label": "國內一般消費 1% 無上限",
     "needs": [
      "申辦電子化帳單"
     ],
     "start": "2026-07-01",
     "end": "2026-12-31"
    },
    "overseas": {
     "rate": 2,
     "label": "國外一般消費 2% 無上限",
     "needs": [
      "申辦電子化帳單"
     ],
     "start": "2026-07-01",
     "end": "2026-12-31"
    }
   },
   "rules": [
    {
     "cats": [
      "telecom",
      "utilities"
     ],
     "rate": 1,
     "cap": 100,
     "capUnit": "元",
     "capPeriod": "月",
     "needs": [
      "申辦電子化帳單",
      "設定自動代扣繳"
     ],
     "start": "2026-07-01",
     "end": "2026-12-31",
     "label": "生活代扣繳 1%",
     "note": "台電、自來水、指定瓦斯、中華／台灣大／遠傳電信、六都等路邊停車費；月上限 100 元。"
    }
   ],
   "notes": [
    "綠色消費 6%（月上限 300 元）：指定蔬食餐廳、電動車充換電（Tesla、Gogoro 等）、iRent/GoShare/WeMo、里仁/聖德科斯等；本站無對應類別，未列入計算。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "部分規則",
   "id": "ubot-green",
   "bank": "聯邦銀行",
   "name": "聯邦綠卡",
   "sourceUrls": [
    "https://card.ubot.com.tw/ecard_source/html/CardDetail/cardDetail204.htm",
    "https://activity.ubot.com.tw/2026GreenCard/index.htm"
   ],
   "perks": [
    {
     "id": "ubot-ins",
     "type": "travel_insurance",
     "title": "旅行平安險與旅遊不便險",
     "detail": "旅平險依卡別：御璽／鈦金／晶緻 2,000～3,000 萬、白金卡 2,000～5,000 萬、金卡 1,200 萬、普卡 600～1,200 萬",
     "tier": "聯邦信用卡（依卡別）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://card.ubot.com.tw/CardRights/Faq_q-16"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "ubot-city",
     "type": "parking",
     "sub": "city",
     "title": "市區免費臨時停車",
     "detail": "每日 1 次 2 小時，每月最多 5 次",
     "tier": "樂活御璽／鈦金卡、幸福御守御璽／鈦金／晶緻卡、理財型白金卡、八福公益鈦金卡、聯邦綠卡一卡通御璽卡（實體）",
     "conditions": [
      "前月一般消費 NT$12,000",
      "以單卡前月新增一般消費計算；每人每日 1 次、每次 2 小時（多卡不併用）；詮營配合至 2026/12/31"
     ],
     "start": "2026-02-01",
     "end": "2027-01-31",
     "sourceUrls": [
      "https://activity.ubot.com.tw/aws_act/freeparking/index.htm"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex",
     "lots": [
      "台灣聯通",
      "詮營停車場",
      "ViVi PARK",
      "中興嘟嘟房",
      "車麻吉（Autopass）合作場站"
     ]
    }
   ]
  },
  {
   "tagline": "國內 0.5%、國外 1.5% 無上限",
   "keywords": [
    "聯邦銀行",
    "幸福御守卡"
   ],
   "colors": [
    "#e75480",
    "#7a1f3d"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 0.5,
     "label": "國內一般消費最高 0.5% 無上限"
    },
    "overseas": {
     "rate": 1.5,
     "label": "國外一般消費最高 1.5% 無上限"
    }
   },
   "rules": [],
   "notes": [],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "id": "ubot-omamori",
   "bank": "聯邦銀行",
   "name": "幸福御守卡",
   "sourceUrls": [
    "https://card.ubot.com.tw/Card?category=%E9%8A%80%E8%A1%8C%E5%8D%A1"
   ],
   "perks": [
    {
     "id": "ubot-ins",
     "type": "travel_insurance",
     "title": "旅行平安險與旅遊不便險",
     "detail": "旅平險依卡別：御璽／鈦金／晶緻 2,000～3,000 萬、白金卡 2,000～5,000 萬、金卡 1,200 萬、普卡 600～1,200 萬",
     "tier": "聯邦信用卡（依卡別）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://card.ubot.com.tw/CardRights/Faq_q-16"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "ubot-city",
     "type": "parking",
     "sub": "city",
     "title": "市區免費臨時停車",
     "detail": "每日 1 次 2 小時，每月最多 5 次",
     "tier": "樂活御璽／鈦金卡、幸福御守御璽／鈦金／晶緻卡、理財型白金卡、八福公益鈦金卡、聯邦綠卡一卡通御璽卡（實體）",
     "conditions": [
      "前月一般消費 NT$12,000",
      "以單卡前月新增一般消費計算；每人每日 1 次、每次 2 小時（多卡不併用）；詮營配合至 2026/12/31"
     ],
     "start": "2026-02-01",
     "end": "2027-01-31",
     "sourceUrls": [
      "https://activity.ubot.com.tw/aws_act/freeparking/index.htm"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex",
     "lots": [
      "台灣聯通",
      "詮營停車場",
      "ViVi PARK",
      "中興嘟嘟房",
      "車麻吉（Autopass）合作場站"
     ]
    }
   ]
  },
  {
   "tagline": "海外最優 15 元 1 點、可轉 4 家航空",
   "keywords": [
    "星展銀行",
    "星展飛行卡（飛行積金）"
   ],
   "colors": [
    "#2b2b2b",
    "#c8102e"
   ],
   "rewardUnit": "飛行積金（1點≈1哩，轉華航為 2:1）",
   "base": {
    "domestic": {
     "perMile": 18,
     "label": "國內（世界之極卡 NT$18＝1 點）",
     "start": "2026-01-01",
     "end": "2026-12-31",
     "note": "世界商務卡 NT$22、鈦金卡 NT$35＝1 點；以最優卡等估算。"
    },
    "overseas": {
     "perMile": 15,
     "label": "海外（世界之極卡 NT$15＝1 點）",
     "start": "2026-01-01",
     "end": "2026-12-31",
     "note": "世界商務卡 NT$18、鈦金卡 NT$20＝1 點。"
    }
   },
   "rules": [],
   "notes": [
    "飛行積金 6,000 點可換亞洲萬里通／長榮／KrisFlyer 6,000 哩；華夏哩程為 12,000 點換 6,000 哩。",
    "全支付、PX Pay、全聯線上交易、自動加值等不累積。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "id": "dbs-travel",
   "bank": "星展銀行",
   "name": "星展飛行卡（飛行積金）",
   "type": "miles",
   "sourceUrls": [
    "https://www.dbs.com.tw/personal-zh/cards/travel_world_elite/index.html",
    "https://www.dbs.com.tw/personal-zh/cards/travelworld/index.html",
    "https://www.dbs.com.tw/personal-zh/cards/travel_titanium/index.html",
    "https://www.dbs.com.tw/personal-zh/cards/rewards/fly_redeem_mileage"
   ],
   "perks": []
  },
  {
   "tagline": "一般 1%、國外實體 2%、foodpanda 最高 5%",
   "keywords": [
    "中國信託",
    "foodpanda聯名卡"
   ],
   "colors": [
    "#d70f64",
    "#7a0838"
   ],
   "rewardUnit": "胖達幣（1 元＝NT$1，限 foodpanda 折抵）",
   "base": {
    "domestic": {
     "rate": 1,
     "label": "國內外一般消費 1% 無上限",
     "end": "2026-12-31"
    },
    "overseas": {
     "rate": 2,
     "label": "國外實體商店 2% 無上限",
     "end": "2026-12-31",
     "note": "限面對面交易（實體卡或 Apple/Google/Samsung Pay）；網路交易 1%。"
    }
   },
   "rules": [
    {
     "cats": [
      "foodpanda"
     ],
     "rate": 5,
     "uncapped": 1,
     "cap": 200,
     "capUnit": "胖達幣",
     "capPeriod": "月",
     "minTxn": 288,
     "quota": "全行每月總額 250 萬元",
     "start": "2026-10-01",
     "end": "2026-12-31",
     "label": "foodpanda 單筆滿 288 元 5%",
     "note": "未滿 288 元為 2%；加碼每戶每月上限 200 胖達幣。"
    }
   ],
   "notes": [
    "胖達幣回饋計劃 PDF 載明適用期間 2027/1/1–2027/12/31（下一年度回饋率需待官網公告）。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "id": "ctbc-foodpanda",
   "bank": "中國信託",
   "name": "foodpanda聯名卡",
   "excludes": {
    "convenience": "便利商店不回饋（依中信不回饋交易項目）",
    "pxmart": "全聯／大全聯不回饋",
    "telecom": "電信費不回饋",
    "seven": "便利商店不回饋（依中信不回饋交易項目）",
    "familymart": "便利商店不回饋（依中信不回饋交易項目）",
    "hilife": "便利商店不回饋（依中信不回饋交易項目）"
   },
   "sourceUrls": [
    "https://mkt.ctbcbank.com/long/creditcard/foodpanda/index.html",
    "https://www.ctbcbank.com/content/dam/twrbo/pdf/creditcard/116_C_foodpanda_FeedbackProgram.pdf"
   ],
   "perks": [
    {
     "id": "ctbc-ins",
     "type": "travel_insurance",
     "title": "旅行平安險",
     "detail": "身故及失能保額依卡別，最高 5,000 萬（鼎極卡等級），移靈費用 3 萬",
     "tier": "中國信託信用卡（依卡別）",
     "conditions": [
      "以該卡支付公共運輸工具全額票款或 80% 以上團費"
     ],
     "sourceUrls": [
      "https://www.ctbcbank.com/twrbo/zh_tw/cc_index/cc_additional/cc_add_index/cc_add_ins_travel.html"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "台塑加油降價、站外 200 元 1 元加油金",
   "keywords": [
    "國泰世華",
    "台塑聯名卡"
   ],
   "colors": [
    "#0057a8",
    "#002b55"
   ],
   "rewardUnit": "台塑加油金",
   "base": {
    "domestic": {
     "rate": 0.5,
     "label": "站外一般消費 NT$200＝1 元加油金（0.5%）",
     "end": "2026-07-31",
     "note": "權益手冊載明活動至 2026/7/31，之後回饋率尚未見公告。"
    }
   },
   "rules": [],
   "notes": [
    "台亞、福懋、速邁樂加油每公升最高降 NT$1.2，另每公升可折抵 2 元加油金（屬降價，非回饋率，未列入計算）。",
    "台塑生醫等指定通路 NT$200＝2 元加油金（1%）。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "id": "cathay-formosa",
   "bank": "國泰世華",
   "name": "台塑聯名卡",
   "sourceUrls": [
    "https://cathaybk.com.tw/cathaybk/-/media/fddd4d9d98754438a663ee9129eb345a.pdf?sc_lang=en"
   ],
   "perks": [
    {
     "id": "cathay-ins",
     "type": "travel_insurance",
     "title": "旅行平安險與旅遊不便險",
     "detail": "旅平險 3,500 萬；班機延誤 1 萬、行李遺失 3 萬、旅行文件重置 1 萬",
     "tier": "CUBE卡、長榮航空聯名（極致）御璽卡、亞洲萬里通聯名鈦商卡、雙幣鈦商卡、台塑聯名鈦商卡、現金回饋御璽卡",
     "conditions": [
      "以該卡支付公共運輸工具全額票款或 80% 以上團費"
     ],
     "start": "2026-01-01",
     "end": "2027-01-01",
     "sourceUrls": [
      "https://www.cathaybk.com.tw/cathaybk/personal/credit-card/cards/rights/travel-insurance/"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple"
    },
    {
     "id": "cathay-air",
     "type": "airport",
     "sub": "parking",
     "title": "國際機場外圍免費停車",
     "detail": "一年 2 次，每次最高 5 天",
     "tier": "鈦金商務卡、御璽卡（含極致御璽）、晶緻卡、白金卡（含里享卡）、商務卡",
     "conditions": [
      "使用前 6 個月內（含當月）以該卡支付當次八成以上國外團費或國際線機票全額，且單筆滿 NT$10,000，並持該卡進出場過卡"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.cathaybk.com.tw/cathaybk/personal/credit-card/cards/rights/airportparking/"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple",
     "lots": [
      "桃園機場：大園出國停車場（第二停車場）",
      "桃園機場：連勝／連統出國停車場",
      "桃園機場：日月亭平安停車場",
      "高雄機場：大程／大鵬國際停車場"
     ]
    }
   ]
  },
  {
   "tagline": "海外最高 1.5% 小樹點",
   "keywords": [
    "國泰世華",
    "美元雙幣卡"
   ],
   "colors": [
    "#2f4f4f",
    "#0f1f1f"
   ],
   "rewardUnit": "小樹點（信用卡）",
   "base": {
    "domestic": {
     "rate": 0.3,
     "label": "國內消費 0.3%"
    },
    "overseas": {
     "rate": 1.5,
     "label": "海外消費（單筆滿 US$20）1.5%",
     "note": "單筆 US$20 以下為 0.9%。"
    }
   },
   "rules": [],
   "notes": [],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "id": "cathay-usd",
   "bank": "國泰世華",
   "name": "美元雙幣卡",
   "sourceUrls": [
    "https://cathaybk.com.tw/cathaybk/-/media/fddd4d9d98754438a663ee9129eb345a.pdf?sc_lang=en"
   ],
   "perks": [
    {
     "id": "cathay-ins",
     "type": "travel_insurance",
     "title": "旅行平安險與旅遊不便險",
     "detail": "旅平險 3,500 萬；班機延誤 1 萬、行李遺失 3 萬、旅行文件重置 1 萬",
     "tier": "CUBE卡、長榮航空聯名（極致）御璽卡、亞洲萬里通聯名鈦商卡、雙幣鈦商卡、台塑聯名鈦商卡、現金回饋御璽卡",
     "conditions": [
      "以該卡支付公共運輸工具全額票款或 80% 以上團費"
     ],
     "start": "2026-01-01",
     "end": "2027-01-01",
     "sourceUrls": [
      "https://www.cathaybk.com.tw/cathaybk/personal/credit-card/cards/rights/travel-insurance/"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple"
    }
   ]
  },
  {
   "tagline": "最優 NT$18＝1 哩（鼎尊無限卡）",
   "keywords": [
    "中國信託",
    "中華航空聯名卡"
   ],
   "colors": [
    "#7b1f3b",
    "#2b0a14"
   ],
   "rewardUnit": "華夏哩程",
   "base": {
    "domestic": {
     "perMile": 18,
     "label": "一般消費（鼎尊無限卡 NT$18＝1 哩）",
     "start": "2027-01-01",
     "end": "2027-12-31",
     "note": "璀璨無限卡 NT$20、商務御璽卡 NT$30＝1 哩；以最優卡等估算。"
    },
    "overseas": {
     "perMile": 18,
     "label": "一般消費（鼎尊無限卡 NT$18＝1 哩）",
     "start": "2027-01-01",
     "end": "2027-12-31"
    }
   },
   "rules": [],
   "notes": [
    "回饋計劃適用 2027/1/1–2027/12/31（民國116年版 PDF）；2026 年版比例未另取得。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "id": "ctbc-cal",
   "bank": "中國信託",
   "name": "中華航空聯名卡",
   "type": "miles",
   "sourceUrls": [
    "https://www.ctbcbank.com/content/dam/twrbo/pdf/creditcard/116_C_CAL_FeedbackProgram.pdf"
   ],
   "perks": [
    {
     "id": "ctbc-ins",
     "type": "travel_insurance",
     "title": "旅行平安險",
     "detail": "身故及失能保額依卡別，最高 5,000 萬（鼎極卡等級），移靈費用 3 萬",
     "tier": "中國信託信用卡（依卡別）",
     "conditions": [
      "以該卡支付公共運輸工具全額票款或 80% 以上團費"
     ],
     "sourceUrls": [
      "https://www.ctbcbank.com/twrbo/zh_tw/cc_index/cc_additional/cc_add_index/cc_add_ins_travel.html"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "最優 NT$18＝1 萬豪點",
   "keywords": [
    "中國信託",
    "萬豪旅享家聯名卡"
   ],
   "colors": [
    "#6d1f2b",
    "#1c1c1c"
   ],
   "rewardUnit": "萬豪旅享家點數（非航空哩程）",
   "base": {
    "domestic": {
     "perMile": 18,
     "label": "每筆滿 NT$18＝1 點（鼎尊無限卡）",
     "start": "2027-01-01",
     "end": "2027-12-31",
     "note": "無限卡 NT$20、御璽卡 NT$22＝1 點。"
    },
    "overseas": {
     "perMile": 18,
     "label": "每筆滿 NT$18＝1 點（鼎尊無限卡）",
     "start": "2027-01-01",
     "end": "2027-12-31"
    }
   },
   "rules": [],
   "notes": [
    "點數為萬豪旅享家點數，與航空哩程價值不同，排序僅供參考。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "id": "ctbc-marriott",
   "bank": "中國信託",
   "name": "萬豪旅享家聯名卡",
   "type": "miles",
   "sourceUrls": [
    "https://www.ctbcbank.com/content/dam/twrbo/pdf/creditcard/116_C_Marriott_FeedbackProgram.pdf"
   ],
   "perks": [
    {
     "id": "ctbc-ins",
     "type": "travel_insurance",
     "title": "旅行平安險",
     "detail": "身故及失能保額依卡別，最高 5,000 萬（鼎極卡等級），移靈費用 3 萬",
     "tier": "中國信託信用卡（依卡別）",
     "conditions": [
      "以該卡支付公共運輸工具全額票款或 80% 以上團費"
     ],
     "sourceUrls": [
      "https://www.ctbcbank.com/twrbo/zh_tw/cc_index/cc_additional/cc_add_index/cc_add_ins_travel.html"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "ctbc-marriott-hotel",
     "type": "hotel",
     "title": "萬豪旅享家會籍與住宿禮遇",
     "detail": "萬豪旅享家尊貴金卡／白金卡會籍（依卡等或年消費門檻）、點數、早餐與餐飲禮",
     "tier": "萬豪旅享家聯名卡（鼎尊無限卡／無限卡）",
     "conditions": [
      "會籍升級需信用卡年度消費達指定門檻"
     ],
     "sourceUrls": [
      "https://mkt.ctbcbank.com/long/creditcard/Marriott/index.html"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "ctbc-marriott-lounge",
     "type": "airport",
     "sub": "lounge",
     "title": "國際機場／高鐵貴賓室",
     "detail": "每戶消費達門檻可免費使用指定貴賓室，本人＋攜伴共 6 次（每次可攜伴 1 人）；另有 Priority Pass 與機場接送",
     "tier": "萬豪旅享家聯名卡",
     "conditions": [],
     "sourceUrls": [
      "https://mkt.ctbcbank.com/long/creditcard/Marriott/index.html"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "極緻／無限卡 NT$20＝1 哩",
   "keywords": [
    "中國信託",
    "ANA聯名卡"
   ],
   "colors": [
    "#13448f",
    "#0a2147"
   ],
   "rewardUnit": "ANA 哩程",
   "base": {
    "domestic": {
     "perMile": 20,
     "label": "極緻／無限卡 NT$20＝1 哩（特別加碼期間，原 NT$25）",
     "start": "2027-01-01",
     "end": "2027-12-31",
     "note": "晶緻／商務御璽卡 NT$30、白金／御璽卡 NT$40＝1 哩；單筆計算。"
    },
    "overseas": {
     "perMile": 20,
     "label": "極緻／無限卡 NT$20＝1 哩",
     "start": "2027-01-01",
     "end": "2027-12-31"
    }
   },
   "rules": [],
   "notes": [],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "id": "ctbc-ana",
   "bank": "中國信託",
   "name": "ANA聯名卡",
   "type": "miles",
   "sourceUrls": [
    "https://www.ctbcbank.com/content/dam/twrbo/pdf/creditcard/116_C_ANA_FeedbackProgram.pdf"
   ],
   "perks": [
    {
     "id": "ctbc-ins",
     "type": "travel_insurance",
     "title": "旅行平安險",
     "detail": "身故及失能保額依卡別，最高 5,000 萬（鼎極卡等級），移靈費用 3 萬",
     "tier": "中國信託信用卡（依卡別）",
     "conditions": [
      "以該卡支付公共運輸工具全額票款或 80% 以上團費"
     ],
     "sourceUrls": [
      "https://www.ctbcbank.com/twrbo/zh_tw/cc_index/cc_additional/cc_add_index/cc_add_ins_travel.html"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "無限卡 NT$22＝1 哩",
   "keywords": [
    "中國信託",
    "大中華攜手飛聯名卡"
   ],
   "colors": [
    "#8b0000",
    "#3a0000"
   ],
   "rewardUnit": "哩程點數",
   "base": {
    "domestic": {
     "perMile": 22,
     "label": "無限卡 NT$22＝1 哩",
     "start": "2027-01-01",
     "end": "2027-12-31",
     "note": "商務御璽卡 NT$23、御璽卡 NT$30。"
    },
    "overseas": {
     "perMile": 22,
     "label": "無限卡 NT$22＝1 哩",
     "start": "2027-01-01",
     "end": "2027-12-31"
    }
   },
   "rules": [],
   "notes": [],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "id": "ctbc-gcc",
   "bank": "中國信託",
   "name": "大中華攜手飛聯名卡",
   "type": "miles",
   "sourceUrls": [
    "https://www.ctbcbank.com/content/dam/twrbo/pdf/creditcard/116_C_GCC_FeedbackProgram.pdf"
   ],
   "perks": [
    {
     "id": "ctbc-ins",
     "type": "travel_insurance",
     "title": "旅行平安險",
     "detail": "身故及失能保額依卡別，最高 5,000 萬（鼎極卡等級），移靈費用 3 萬",
     "tier": "中國信託信用卡（依卡別）",
     "conditions": [
      "以該卡支付公共運輸工具全額票款或 80% 以上團費"
     ],
     "sourceUrls": [
      "https://www.ctbcbank.com/twrbo/zh_tw/cc_index/cc_additional/cc_add_index/cc_add_ins_travel.html"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "一般 1%、國外實體 2.2%，指定通路最高 3%",
   "keywords": [
    "中國信託",
    "ALL ME卡"
   ],
   "colors": [
    "#ff5a5f",
    "#7a1e21"
   ],
   "rewardUnit": "ALL ME 點（1點＝1元）",
   "base": {
    "domestic": {
     "rate": 1,
     "label": "國內外一般消費 1% 無上限",
     "end": "2026-12-31"
    },
    "overseas": {
     "rate": 2.2,
     "label": "國外實體商店 2.2% 無上限",
     "end": "2026-12-31",
     "note": "網路等非實體國外交易 1%。"
    }
   },
   "rules": [],
   "notes": [
    "通路加碼 1、2（指定電信／電商等合作商店，以 Pi 拍錢包、Hami Pay 或行動支付付款加碼 2%～3%，合併每月上限 300 點）商店清單需另查，未列入計算。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "部分規則",
   "id": "ctbc-allme",
   "bank": "中國信託",
   "name": "ALL ME卡",
   "excludes": {
    "convenience": "四大超商為中信不回饋項目（僅限指定掃碼加碼）",
    "seven": "四大超商為中信不回饋項目（僅限指定掃碼加碼）",
    "familymart": "四大超商為中信不回饋項目（僅限指定掃碼加碼）",
    "hilife": "四大超商為中信不回饋項目（僅限指定掃碼加碼）"
   },
   "sourceUrls": [
    "https://www.ctbcbank.com/content/dam/minisite/long/creditcard/ALLME/index.html",
    "https://www.ctbcbank.com/content/dam/twrbo/pdf/creditcard/116_C_ALLME_FeedbackProgram.pdf"
   ],
   "perks": [
    {
     "id": "ctbc-ins",
     "type": "travel_insurance",
     "title": "旅行平安險",
     "detail": "身故及失能保額依卡別，最高 5,000 萬（鼎極卡等級），移靈費用 3 萬",
     "tier": "中國信託信用卡（依卡別）",
     "conditions": [
      "以該卡支付公共運輸工具全額票款或 80% 以上團費"
     ],
     "sourceUrls": [
      "https://www.ctbcbank.com/twrbo/zh_tw/cc_index/cc_additional/cc_add_index/cc_add_ins_travel.html"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "中油 Pay 儲值＋加油最高 6.8%",
   "keywords": [
    "中國信託",
    "中油聯名卡"
   ],
   "colors": [
    "#00953a",
    "#004d1e"
   ],
   "rewardUnit": "紅利金／中油VIP點／中信紅利",
   "base": {},
   "rules": [
    {
     "cats": [
      "cpc"
     ],
     "rate": 2.8,
     "cap": null,
     "via": "中油Pay",
     "start": "2026-10-01",
     "end": "2026-12-31",
     "label": "中油Pay 加油最高 2.8%（點數）",
     "note": "中油 VIP 點約 2%＋中信紅利約 0.8%（御璽卡）；另以中油 Pay 線上儲值最高 4% 紅利金（平日 2% 每月上限 200 元，週一單筆滿 3,000 再加 2%），合計最高 6.8%。"
    }
   ],
   "notes": [
    "一般消費紅利點數（每 100 點折 8 元）比例未換算成回饋率。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "部分規則",
   "id": "ctbc-cpc",
   "bank": "中國信託",
   "name": "中油聯名卡",
   "sourceUrls": [
    "https://www.ctbcbank.com/content/dam/minisite/long/creditcard/CPC/index.html"
   ],
   "perks": [
    {
     "id": "ctbc-ins",
     "type": "travel_insurance",
     "title": "旅行平安險",
     "detail": "身故及失能保額依卡別，最高 5,000 萬（鼎極卡等級），移靈費用 3 萬",
     "tier": "中國信託信用卡（依卡別）",
     "conditions": [
      "以該卡支付公共運輸工具全額票款或 80% 以上團費"
     ],
     "sourceUrls": [
      "https://www.ctbcbank.com/twrbo/zh_tw/cc_index/cc_additional/cc_add_index/cc_add_ins_travel.html"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "回饋 Agoda A 金",
   "keywords": [
    "中國信託",
    "Agoda聯名卡"
   ],
   "colors": [
    "#5a2d82",
    "#2a1340"
   ],
   "rewardUnit": "Agoda A 金",
   "base": {},
   "rules": [],
   "notes": [
    "回饋計劃 PDF 未載明 A 金回饋率，卡片頁為 JS 頁面未能讀取，待補。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "僅列名",
   "id": "ctbc-agoda",
   "bank": "中國信託",
   "name": "Agoda聯名卡",
   "sourceUrls": [
    "https://www.ctbcbank.com/content/dam/twrbo/pdf/creditcard/116_C_Agoda_FeedbackProgram.pdf"
   ],
   "perks": [
    {
     "id": "ctbc-ins",
     "type": "travel_insurance",
     "title": "旅行平安險",
     "detail": "身故及失能保額依卡別，最高 5,000 萬（鼎極卡等級），移靈費用 3 萬",
     "tier": "中國信託信用卡（依卡別）",
     "conditions": [
      "以該卡支付公共運輸工具全額票款或 80% 以上團費"
     ],
     "sourceUrls": [
      "https://www.ctbcbank.com/twrbo/zh_tw/cc_index/cc_additional/cc_add_index/cc_add_ins_travel.html"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "回饋 SOGO 金",
   "keywords": [
    "中國信託",
    "遠東SOGO聯名卡"
   ],
   "colors": [
    "#c8102e",
    "#600"
   ],
   "rewardUnit": "SOGO 金",
   "base": {},
   "rules": [],
   "notes": [
    "回饋計劃 PDF 只說明依產品網頁公告回饋率，產品頁為 JS 頁面未能讀取，待補。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "僅列名",
   "id": "ctbc-sogo",
   "bank": "中國信託",
   "name": "遠東SOGO聯名卡",
   "sourceUrls": [
    "https://www.ctbcbank.com/content/dam/twrbo/pdf/creditcard/116_C_SOGO_FeedbackProgram.pdf"
   ],
   "perks": [
    {
     "id": "ctbc-ins",
     "type": "travel_insurance",
     "title": "旅行平安險",
     "detail": "身故及失能保額依卡別，最高 5,000 萬（鼎極卡等級），移靈費用 3 萬",
     "tier": "中國信託信用卡（依卡別）",
     "conditions": [
      "以該卡支付公共運輸工具全額票款或 80% 以上團費"
     ],
     "sourceUrls": [
      "https://www.ctbcbank.com/twrbo/zh_tw/cc_index/cc_additional/cc_add_index/cc_add_ins_travel.html"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "一般消費 0.7% 無上限",
   "keywords": [
    "台北富邦",
    "富邦鑽保卡"
   ],
   "colors": [
    "#1c4e80",
    "#0b2440"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 0.7,
     "label": "新增一般消費（不含保費）0.7% 無上限",
     "end": "2026-12-31"
    },
    "overseas": {
     "rate": 0.7,
     "label": "新增一般消費 0.7% 無上限",
     "end": "2026-12-31"
    }
   },
   "rules": [],
   "notes": [
    "保費回饋另計，細則未取得。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "id": "fubon-insurance",
   "bank": "台北富邦",
   "name": "富邦鑽保卡",
   "sourceUrls": [
    "https://www.fubon.com/banking/personal/credit_card/all_card/insurance/insurance.htm"
   ],
   "perks": [
    {
     "id": "fubon-ins",
     "type": "travel_insurance",
     "title": "旅遊平安險與旅遊不便險",
     "detail": "旅平險依卡等：世界／無限卡 3,500 萬、鈦金／御璽／晶緻卡 2,000 萬、白金卡 1,500 萬、金卡 1,000 萬、普卡 500 萬",
     "tier": "富邦信用卡（依卡等）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.fubon.com/banking/Personal/credit_card/trip_insurance/trip_insurance.htm"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "國內 1%、國外 2.5% 無上限",
   "keywords": [
    "台新銀行",
    "台新雙幣卡"
   ],
   "colors": [
    "#3b3b98",
    "#1b1b4a"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 1,
     "label": "國內消費 1% 無上限"
    },
    "overseas": {
     "rate": 2.5,
     "label": "國外消費 2.5% 無上限"
    }
   },
   "rules": [],
   "notes": [],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "id": "taishin-dual",
   "bank": "台新銀行",
   "name": "台新雙幣卡",
   "sourceUrls": [
    "https://www.taishinbank.com.tw/TSB/personal/credit/intro/overview/cg039/card001/"
   ],
   "perks": [
    {
     "id": "taishin-ins",
     "type": "travel_insurance",
     "title": "旅遊平安險",
     "detail": "身故及失能保額依卡等，最高 5,000 萬（無限卡等級）",
     "tier": "台新信用卡（依卡等）",
     "conditions": [
      "以該卡支付公共運輸工具全額票款或 80% 以上團費"
     ],
     "sourceUrls": [
      "https://www.taishinbank.com.tw/TSB/personal/credit/intro/rights/insurance/right0202/"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "taishin-hsr",
     "type": "hsr",
     "title": "高鐵商務車廂升等",
     "detail": "商務車廂升等優惠價 NT$450／張",
     "tier": "白金卡以上卡級",
     "conditions": [
      "限高鐵網路訂票、T-EX App 或車站窗口刷卡購票",
      "自 2027/1/1 起台灣高鐵不再提供信用卡商務升等專案"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.taishinbank.com.tw/TS/TS02/TS0201/TS020104/TS02010404/TSB0095432"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple"
    },
    {
     "id": "taishin-lounge",
     "type": "airport",
     "sub": "lounge",
     "title": "國際機場貴賓室",
     "detail": "全年 4 次",
     "tier": "台新商務卡、台新雙幣卡、財富無限卡、尊爵世界卡、Mercedes-Benz 無限卡、新光三越無限／世界卡",
     "conditions": [
      "使用前 6 個月內（含當月）機票或團費合計 NT$30,000"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.taishinbank.com.tw/TSB/personal/credit/intro/rights/oversea/right0102/"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple"
    },
    {
     "id": "taishin-air",
     "type": "airport",
     "sub": "parking",
     "title": "國際機場外圍停車禮遇",
     "detail": "全年 4 次，每次最高 10 天",
     "tier": "財富無限卡、台新雙幣卡、Mercedes-Benz 御璽／白金卡、尊爵世界卡、昇恆昌御璽卡",
     "conditions": [
      "6 個月內機票或團費合計 NT$30,000",
      "依卡別於使用前 3 或 6 個月內（含當月）以該卡支付當次機票或團費"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.taishinbank.com.tw/TSB/personal/credit/intro/rights/oversea/right0101/"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex",
     "lots": [
      "桃園機場：全勝出國停車場",
      "桃園機場：偉詮出國停車場",
      "桃園機場：連統停車場（連勝二場）",
      "桃園機場：日月亭平安停車場",
      "桃園機場：富士捷大園出國停車場",
      "桃園機場：連勝停車場",
      "桃園機場：嘟嘟房桃園機場外圍停車場",
      "台中機場：嘟嘟房臺中機場二站",
      "高雄機場：大程停車場",
      "高雄機場：大鵬停車場"
     ]
    }
   ]
  },
  {
   "tagline": "海外 1.5%、航空旅行社昇恆昌最高 2%",
   "keywords": [
    "台新銀行",
    "昇恆昌聯名卡"
   ],
   "colors": [
    "#7a5c2e",
    "#3b2c16"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "overseas": {
     "rate": 1.5,
     "label": "海外最高 1.5%"
    }
   },
   "rules": [
    {
     "cats": [
      "airline"
     ],
     "rate": 2,
     "cap": null,
     "label": "航空／旅行社／昇恆昌指定市區店最高 2%",
     "note": "上限與條件官網未完整列出。"
    }
   ],
   "notes": [
    "國內一般消費回饋率未在官網頁面取得。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "部分規則",
   "id": "taishin-everrich",
   "bank": "台新銀行",
   "name": "昇恆昌聯名卡",
   "sourceUrls": [
    "https://www.taishinbank.com.tw/TSB/personal/credit/intro/overview/cg009/card001/"
   ],
   "perks": [
    {
     "id": "taishin-ins",
     "type": "travel_insurance",
     "title": "旅遊平安險",
     "detail": "身故及失能保額依卡等，最高 5,000 萬（無限卡等級）",
     "tier": "台新信用卡（依卡等）",
     "conditions": [
      "以該卡支付公共運輸工具全額票款或 80% 以上團費"
     ],
     "sourceUrls": [
      "https://www.taishinbank.com.tw/TSB/personal/credit/intro/rights/insurance/right0202/"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "taishin-hsr",
     "type": "hsr",
     "title": "高鐵商務車廂升等",
     "detail": "商務車廂升等優惠價 NT$450／張",
     "tier": "白金卡以上卡級",
     "conditions": [
      "限高鐵網路訂票、T-EX App 或車站窗口刷卡購票",
      "自 2027/1/1 起台灣高鐵不再提供信用卡商務升等專案"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.taishinbank.com.tw/TS/TS02/TS0201/TS020104/TS02010404/TSB0095432"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple"
    },
    {
     "id": "taishin-lounge",
     "type": "airport",
     "sub": "lounge",
     "title": "國際機場貴賓室",
     "detail": "全年 2 次",
     "tier": "新光三越御璽／鈦金卡、昇恆昌御璽卡、Gogoro Rewards 聯名卡、太陽卡／玫瑰卡（限選「機場貴賓室」附加優惠者）",
     "conditions": [
      "自使用貴賓室日起至次月底前，海外刷卡累積 NT$30,000"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.taishinbank.com.tw/TSB/personal/credit/intro/rights/oversea/right0102/"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple"
    },
    {
     "id": "taishin-city",
     "type": "parking",
     "sub": "city",
     "title": "市區免費停車",
     "detail": "每日 2 小時，每期 10 小時（台灣聯通）",
     "tier": "御璽／鈦金／晶緻卡（含新光三越、大全聯、Richart、比漾等）、白金／金／普卡（含昇恆昌、大全聯）",
     "conditions": [
      "當月帳單新增消費 NT$12,000",
      "當月帳單新增消費達門檻，下期（結帳日後至次月結帳日）每卡每日 1 次"
     ],
     "start": "2026-02-01",
     "end": "2027-01-31",
     "sourceUrls": [
      "https://www.taishinbank.com.tw/TSB/personal/credit/intro/rights/parking/right0301/"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex",
     "lots": [
      "台灣聯通"
     ]
    }
   ]
  },
  {
   "tagline": "一般 0.5%，指定加碼類別滿額最高 1.2%",
   "keywords": [
    "台新銀行",
    "玫瑰卡"
   ],
   "colors": [
    "#c2185b",
    "#5c0b2b"
   ],
   "rewardUnit": "台新Point（信用卡）",
   "base": {
    "domestic": {
     "rate": 0.5,
     "label": "無指定加碼類別之消費 0.5%",
     "end": "2027-01-31"
    },
    "overseas": {
     "rate": 0.5,
     "label": "無指定加碼類別之消費 0.5%",
     "end": "2027-01-31"
    }
   },
   "rules": [],
   "notes": [
    "自選指定加碼類別滿額最高 1.2%（2026/2/1–2027/1/31 結帳帳單），類別與門檻未完整取得。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "id": "taishin-rose",
   "bank": "台新銀行",
   "name": "玫瑰卡",
   "sourceUrls": [
    "https://www.taishinbank.com.tw/TSB/personal/credit/intro/overview/cg013/card0001/"
   ],
   "perks": [
    {
     "id": "taishin-ins",
     "type": "travel_insurance",
     "title": "旅遊平安險",
     "detail": "身故及失能保額依卡等，最高 5,000 萬（無限卡等級）",
     "tier": "台新信用卡（依卡等）",
     "conditions": [
      "以該卡支付公共運輸工具全額票款或 80% 以上團費"
     ],
     "sourceUrls": [
      "https://www.taishinbank.com.tw/TSB/personal/credit/intro/rights/insurance/right0202/"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "taishin-lounge",
     "type": "airport",
     "sub": "lounge",
     "title": "國際機場貴賓室",
     "detail": "全年 2 次",
     "tier": "新光三越御璽／鈦金卡、昇恆昌御璽卡、Gogoro Rewards 聯名卡、太陽卡／玫瑰卡（限選「機場貴賓室」附加優惠者）",
     "conditions": [
      "自使用貴賓室日起至次月底前，海外刷卡累積 NT$30,000"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.taishinbank.com.tw/TSB/personal/credit/intro/rights/oversea/right0102/"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple"
    }
   ]
  },
  {
   "tagline": "一般 0.5%，指定加碼類別滿額最高 1.2%",
   "keywords": [
    "台新銀行",
    "太陽卡"
   ],
   "colors": [
    "#f39c12",
    "#7a4d06"
   ],
   "rewardUnit": "台新Point（信用卡）",
   "base": {
    "domestic": {
     "rate": 0.5,
     "label": "無指定加碼類別之消費 0.5%",
     "end": "2027-01-31"
    },
    "overseas": {
     "rate": 0.5,
     "label": "無指定加碼類別之消費 0.5%",
     "end": "2027-01-31"
    }
   },
   "rules": [],
   "notes": [
    "與玫瑰卡同一權益架構（官網同版面），指定類別未完整取得。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "id": "taishin-sun",
   "bank": "台新銀行",
   "name": "太陽卡",
   "sourceUrls": [
    "https://www.taishinbank.com.tw/TSB/personal/credit/intro/overview/cg012/card0001/"
   ],
   "perks": [
    {
     "id": "taishin-ins",
     "type": "travel_insurance",
     "title": "旅遊平安險",
     "detail": "身故及失能保額依卡等，最高 5,000 萬（無限卡等級）",
     "tier": "台新信用卡（依卡等）",
     "conditions": [
      "以該卡支付公共運輸工具全額票款或 80% 以上團費"
     ],
     "sourceUrls": [
      "https://www.taishinbank.com.tw/TSB/personal/credit/intro/rights/insurance/right0202/"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "taishin-lounge",
     "type": "airport",
     "sub": "lounge",
     "title": "國際機場貴賓室",
     "detail": "全年 2 次",
     "tier": "新光三越御璽／鈦金卡、昇恆昌御璽卡、Gogoro Rewards 聯名卡、太陽卡／玫瑰卡（限選「機場貴賓室」附加優惠者）",
     "conditions": [
      "自使用貴賓室日起至次月底前，海外刷卡累積 NT$30,000"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.taishinbank.com.tw/TSB/personal/credit/intro/rights/oversea/right0102/"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple"
    }
   ]
  },
  {
   "tagline": "週五～日新光三越 1.2%",
   "keywords": [
    "台新銀行",
    "新光三越無限／世界卡"
   ],
   "colors": [
    "#1a1a1a",
    "#c8102e"
   ],
   "rewardUnit": "台新Point（信用卡）",
   "base": {
    "domestic": {
     "rate": 0.3,
     "label": "一般消費 0.3%"
    },
    "overseas": {
     "rate": 0.3,
     "label": "一般消費 0.3%"
    }
   },
   "rules": [
    {
     "cats": [
      "skm"
     ],
     "rate": 1.2,
     "uncapped": 0.3,
     "cap": null,
     "needs": [
      "限週五～週日店內消費"
     ],
     "label": "週末新光三越加碼 0.9%",
     "note": "官網載明每月有回饋上限，數字未擷取到，請以官網為準。"
    }
   ],
   "notes": [],
   "lastVerified": "2026-12-06",
   "dataLevel": "部分規則",
   "id": "taishin-skm-inf",
   "bank": "台新銀行",
   "name": "新光三越無限／世界卡",
   "sourceUrls": [
    "https://www.taishinbank.com.tw/TSB/personal/credit/intro/overview/cg014/card0001/"
   ],
   "perks": [
    {
     "id": "taishin-ins",
     "type": "travel_insurance",
     "title": "旅遊平安險",
     "detail": "身故及失能保額依卡等，最高 5,000 萬（無限卡等級）",
     "tier": "台新信用卡（依卡等）",
     "conditions": [
      "以該卡支付公共運輸工具全額票款或 80% 以上團費"
     ],
     "sourceUrls": [
      "https://www.taishinbank.com.tw/TSB/personal/credit/intro/rights/insurance/right0202/"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "taishin-hsr",
     "type": "hsr",
     "title": "高鐵商務車廂升等",
     "detail": "商務車廂升等優惠價 NT$450／張",
     "tier": "白金卡以上卡級",
     "conditions": [
      "限高鐵網路訂票、T-EX App 或車站窗口刷卡購票",
      "自 2027/1/1 起台灣高鐵不再提供信用卡商務升等專案"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.taishinbank.com.tw/TS/TS02/TS0201/TS020104/TS02010404/TSB0095432"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple"
    },
    {
     "id": "taishin-lounge",
     "type": "airport",
     "sub": "lounge",
     "title": "國際機場貴賓室",
     "detail": "全年 4 次",
     "tier": "台新商務卡、台新雙幣卡、財富無限卡、尊爵世界卡、Mercedes-Benz 無限卡、新光三越無限／世界卡",
     "conditions": [
      "使用前 6 個月內（含當月）機票或團費合計 NT$30,000"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.taishinbank.com.tw/TSB/personal/credit/intro/rights/oversea/right0102/"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple"
    },
    {
     "id": "taishin-city",
     "type": "parking",
     "sub": "city",
     "title": "市區免費停車",
     "detail": "每日 3 小時，每期 40 小時（聯通／車麻吉）",
     "tier": "新光三越無限卡、新光三越世界卡",
     "conditions": [
      "當月帳單新增消費 NT$12,000",
      "當月帳單新增消費達門檻，下期（結帳日後至次月結帳日）每卡每日 1 次"
     ],
     "start": "2026-02-01",
     "end": "2027-01-31",
     "sourceUrls": [
      "https://www.taishinbank.com.tw/TSB/personal/credit/intro/rights/parking/right0301/"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex",
     "lots": [
      "台灣聯通",
      "車麻吉（Autopass）合作場站"
     ]
    },
    {
     "id": "taishin-air",
     "type": "airport",
     "sub": "parking",
     "title": "國際機場外圍停車禮遇",
     "detail": "全年 12 次，每次最高 30 天",
     "tier": "國泰航空世界卡、台新商務卡、新光三越無限／世界卡、Mercedes-Benz 無限卡",
     "conditions": [
      "6 個月內機票或團費合計 NT$30,000",
      "依卡別於使用前 3 或 6 個月內（含當月）以該卡支付當次機票或團費"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.taishinbank.com.tw/TSB/personal/credit/intro/rights/oversea/right0101/"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex",
     "lots": [
      "桃園機場：全勝出國停車場",
      "桃園機場：偉詮出國停車場",
      "桃園機場：連統停車場（連勝二場）",
      "桃園機場：日月亭平安停車場",
      "桃園機場：富士捷大園出國停車場",
      "桃園機場：連勝停車場",
      "桃園機場：嘟嘟房桃園機場外圍停車場",
      "台中機場：嘟嘟房臺中機場二站",
      "高雄機場：大程停車場",
      "高雄機場：大鵬停車場"
     ]
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "聯邦銀行",
    "聯邦銀行無限卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 0.8,
     "label": "國內一般消費 0.8%"
    },
    "overseas": {
     "rate": 2,
     "label": "國外一般消費 2%"
    }
   },
   "rules": [],
   "notes": [],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "id": "ubot-infinite",
   "bank": "聯邦銀行",
   "name": "聯邦銀行無限卡",
   "sourceUrls": [
    "https://card.ubot.com.tw/ecard_source/html/CardDetail/cardDetail101.htm"
   ],
   "perks": [
    {
     "id": "ubot-ins",
     "type": "travel_insurance",
     "title": "旅行平安險與旅遊不便險",
     "detail": "旅平險 5,000 萬、傷害醫療 300 萬、海外全程 1,000 萬；班機延誤 1 萬",
     "tier": "無限卡／世界卡（不含農金無限卡）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://card.ubot.com.tw/CardRights/Faq_q-16"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "ubot-city",
     "type": "parking",
     "sub": "city",
     "title": "市區免費臨時停車",
     "detail": "每日 1 次 2 小時，每月最多 5 次",
     "tier": "聯邦無限卡、微風無限／晶鑽／黑鑽無限卡",
     "conditions": [
      "前月一般消費 NT$8,000",
      "以單卡前月新增一般消費計算；每人每日 1 次、每次 2 小時（多卡不併用）；詮營配合至 2026/12/31"
     ],
     "start": "2026-02-01",
     "end": "2027-01-31",
     "sourceUrls": [
      "https://activity.ubot.com.tw/aws_act/freeparking/index.htm"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex",
     "lots": [
      "台灣聯通",
      "詮營停車場",
      "ViVi PARK",
      "中興嘟嘟房",
      "車麻吉（Autopass）合作場站"
     ]
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "聯邦銀行",
    "理財型無限卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "overseas": {
     "rate": 2,
     "label": "國外一般消費 2%"
    }
   },
   "rules": [],
   "notes": [
    "國內一般消費為紅利點數（20元1點），未換算。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "id": "ubot-wealth-inf",
   "bank": "聯邦銀行",
   "name": "理財型無限卡",
   "sourceUrls": [
    "https://card.ubot.com.tw/ecard_source/html/CardDetail/cardDetail104.htm"
   ],
   "perks": [
    {
     "id": "ubot-ins",
     "type": "travel_insurance",
     "title": "旅行平安險與旅遊不便險",
     "detail": "旅平險 5,000 萬、傷害醫療 300 萬、海外全程 1,000 萬；班機延誤 1 萬",
     "tier": "無限卡／世界卡（不含農金無限卡）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://card.ubot.com.tw/CardRights/Faq_q-16"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "聯邦銀行",
    "聯邦M世界卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 1,
     "label": "國內一般消費 1%"
    },
    "overseas": {
     "rate": 3,
     "label": "國外一般消費 3%"
    }
   },
   "rules": [],
   "notes": [
    "國外 3% 含實體、網路與歐洲地區交易；指定場景加碼比照 M卡未逐項確認。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "id": "ubot-mworld",
   "bank": "聯邦銀行",
   "name": "聯邦M世界卡",
   "sourceUrls": [
    "https://card.ubot.com.tw/ecard_source/html/CardDetail/cardDetail110.htm"
   ],
   "perks": [
    {
     "id": "ubot-ins",
     "type": "travel_insurance",
     "title": "旅行平安險與旅遊不便險",
     "detail": "旅平險 5,000 萬、傷害醫療 300 萬、海外全程 1,000 萬；班機延誤 1 萬",
     "tier": "無限卡／世界卡（不含農金無限卡）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://card.ubot.com.tw/CardRights/Faq_q-16"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "聯邦銀行",
    "理財型白金卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 0.7,
     "label": "國內一般消費 0.7%"
    },
    "overseas": {
     "rate": 0.7,
     "label": "國外一般消費 0.7%"
    }
   },
   "rules": [],
   "notes": [],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "id": "ubot-wealth-plat",
   "bank": "聯邦銀行",
   "name": "理財型白金卡",
   "sourceUrls": [
    "https://card.ubot.com.tw/ecard_source/html/CardDetail/cardDetail205.htm"
   ],
   "perks": [
    {
     "id": "ubot-ins",
     "type": "travel_insurance",
     "title": "旅行平安險與旅遊不便險",
     "detail": "旅平險 3,000 萬、海外全程 1,000 萬；班機延誤 1 萬",
     "tier": "理財型白金卡",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://card.ubot.com.tw/CardRights/Faq_q-16"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "ubot-city",
     "type": "parking",
     "sub": "city",
     "title": "市區免費臨時停車",
     "detail": "每日 1 次 2 小時，每月最多 5 次",
     "tier": "樂活御璽／鈦金卡、幸福御守御璽／鈦金／晶緻卡、理財型白金卡、八福公益鈦金卡、聯邦綠卡一卡通御璽卡（實體）",
     "conditions": [
      "前月一般消費 NT$12,000",
      "以單卡前月新增一般消費計算；每人每日 1 次、每次 2 小時（多卡不併用）；詮營配合至 2026/12/31"
     ],
     "start": "2026-02-01",
     "end": "2027-01-31",
     "sourceUrls": [
      "https://activity.ubot.com.tw/aws_act/freeparking/index.htm"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex",
     "lots": [
      "台灣聯通",
      "詮營停車場",
      "ViVi PARK",
      "中興嘟嘟房",
      "車麻吉（Autopass）合作場站"
     ]
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "聯邦銀行",
    "國民旅遊卡（一般民眾）"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 0.5,
     "label": "國內一般消費 0.5%"
    }
   },
   "rules": [],
   "notes": [
    "官網標示「一般消費最高 0.5%」。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "id": "ubot-ntc",
   "bank": "聯邦銀行",
   "name": "國民旅遊卡（一般民眾）",
   "sourceUrls": [
    "https://card.ubot.com.tw/ecard_source/html/CardDetail/cardDetail207.htm"
   ],
   "perks": [
    {
     "id": "ubot-ins",
     "type": "travel_insurance",
     "title": "旅行平安險與旅遊不便險",
     "detail": "旅平險依卡別：御璽／鈦金／晶緻 2,000～3,000 萬、白金卡 2,000～5,000 萬、金卡 1,200 萬、普卡 600～1,200 萬",
     "tier": "聯邦信用卡（依卡別）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://card.ubot.com.tw/CardRights/Faq_q-16"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "聯邦銀行",
    "樂活御璽卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 0.5,
     "label": "國內一般消費 0.5%"
    },
    "overseas": {
     "rate": 0.5,
     "label": "國外一般消費 0.5%"
    }
   },
   "rules": [],
   "notes": [],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "id": "ubot-lohas-sig",
   "bank": "聯邦銀行",
   "name": "樂活御璽卡",
   "sourceUrls": [
    "https://card.ubot.com.tw/ecard_source/html/CardDetail/cardDetail208.htm"
   ],
   "perks": [
    {
     "id": "ubot-ins",
     "type": "travel_insurance",
     "title": "旅行平安險與旅遊不便險",
     "detail": "旅平險 2,000 萬、傷害醫療 10 萬；班機延誤 1 萬",
     "tier": "樂活御璽／鈦金卡",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://card.ubot.com.tw/CardRights/Faq_q-16"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "ubot-city",
     "type": "parking",
     "sub": "city",
     "title": "市區免費臨時停車",
     "detail": "每日 1 次 2 小時，每月最多 5 次",
     "tier": "樂活御璽／鈦金卡、幸福御守御璽／鈦金／晶緻卡、理財型白金卡、八福公益鈦金卡、聯邦綠卡一卡通御璽卡（實體）",
     "conditions": [
      "前月一般消費 NT$12,000",
      "以單卡前月新增一般消費計算；每人每日 1 次、每次 2 小時（多卡不併用）；詮營配合至 2026/12/31"
     ],
     "start": "2026-02-01",
     "end": "2027-01-31",
     "sourceUrls": [
      "https://activity.ubot.com.tw/aws_act/freeparking/index.htm"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex",
     "lots": [
      "台灣聯通",
      "詮營停車場",
      "ViVi PARK",
      "中興嘟嘟房",
      "車麻吉（Autopass）合作場站"
     ]
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "聯邦銀行",
    "樂活鈦金卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 0.5,
     "label": "國內一般消費 0.5%"
    },
    "overseas": {
     "rate": 0.5,
     "label": "國外一般消費 0.5%"
    }
   },
   "rules": [],
   "notes": [],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "id": "ubot-lohas-ti",
   "bank": "聯邦銀行",
   "name": "樂活鈦金卡",
   "sourceUrls": [
    "https://card.ubot.com.tw/ecard_source/html/CardDetail/cardDetail209.htm"
   ],
   "perks": [
    {
     "id": "ubot-ins",
     "type": "travel_insurance",
     "title": "旅行平安險與旅遊不便險",
     "detail": "旅平險 2,000 萬、傷害醫療 10 萬；班機延誤 1 萬",
     "tier": "樂活御璽／鈦金卡",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://card.ubot.com.tw/CardRights/Faq_q-16"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "ubot-city",
     "type": "parking",
     "sub": "city",
     "title": "市區免費臨時停車",
     "detail": "每日 1 次 2 小時，每月最多 5 次",
     "tier": "樂活御璽／鈦金卡、幸福御守御璽／鈦金／晶緻卡、理財型白金卡、八福公益鈦金卡、聯邦綠卡一卡通御璽卡（實體）",
     "conditions": [
      "前月一般消費 NT$12,000",
      "以單卡前月新增一般消費計算；每人每日 1 次、每次 2 小時（多卡不併用）；詮營配合至 2026/12/31"
     ],
     "start": "2026-02-01",
     "end": "2027-01-31",
     "sourceUrls": [
      "https://activity.ubot.com.tw/aws_act/freeparking/index.htm"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex",
     "lots": [
      "台灣聯通",
      "詮營停車場",
      "ViVi PARK",
      "中興嘟嘟房",
      "車麻吉（Autopass）合作場站"
     ]
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "聯邦銀行",
    "聯邦旅遊卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 0.5,
     "label": "國內一般消費 0.5%"
    }
   },
   "rules": [],
   "notes": [
    "官網標示「一般消費最高 0.5%」。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "id": "ubot-travel",
   "bank": "聯邦銀行",
   "name": "聯邦旅遊卡",
   "sourceUrls": [
    "https://card.ubot.com.tw/ecard_source/html/CardDetail/cardDetail210.htm"
   ],
   "perks": [
    {
     "id": "ubot-ins",
     "type": "travel_insurance",
     "title": "旅行平安險與旅遊不便險",
     "detail": "旅平險依卡別：御璽／鈦金／晶緻 2,000～3,000 萬、白金卡 2,000～5,000 萬、金卡 1,200 萬、普卡 600～1,200 萬",
     "tier": "聯邦信用卡（依卡別）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://card.ubot.com.tw/CardRights/Faq_q-16"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "聯邦銀行",
    "農金聯名卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 0.5,
     "label": "國內一般消費 0.5%"
    },
    "overseas": {
     "rate": 0.5,
     "label": "國外一般消費 0.5%"
    }
   },
   "rules": [],
   "notes": [
    "家樂福及大統集團消費現金回饋每年度上限 5,000 元。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "id": "ubot-farmer",
   "bank": "聯邦銀行",
   "name": "農金聯名卡",
   "sourceUrls": [
    "https://card.ubot.com.tw/ecard_source/html/CardDetail/cardDetail402.htm"
   ],
   "perks": [
    {
     "id": "ubot-ins",
     "type": "travel_insurance",
     "title": "旅行平安險與旅遊不便險",
     "detail": "旅平險依卡別：御璽／鈦金／晶緻 2,000～3,000 萬、白金卡 2,000～5,000 萬、金卡 1,200 萬、普卡 600～1,200 萬",
     "tier": "聯邦信用卡（依卡別）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://card.ubot.com.tw/CardRights/Faq_q-16"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "聯邦銀行",
    "安麗精英聯名卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 0.3,
     "label": "國內一般消費 0.3%"
    },
    "overseas": {
     "rate": 0.3,
     "label": "國外一般消費 0.3%"
    }
   },
   "rules": [],
   "notes": [],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "id": "ubot-amway",
   "bank": "聯邦銀行",
   "name": "安麗精英聯名卡",
   "sourceUrls": [
    "https://card.ubot.com.tw/ecard_source/html/CardDetail/cardDetail403.htm"
   ],
   "perks": [
    {
     "id": "ubot-ins",
     "type": "travel_insurance",
     "title": "旅行平安險與旅遊不便險",
     "detail": "旅平險依卡別：御璽／鈦金／晶緻 2,000～3,000 萬、白金卡 2,000～5,000 萬、金卡 1,200 萬、普卡 600～1,200 萬",
     "tier": "聯邦信用卡（依卡別）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://card.ubot.com.tw/CardRights/Faq_q-16"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "聯邦銀行",
    "淡水信用合作社聯名卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 0.5,
     "label": "國內一般消費 0.5%"
    }
   },
   "rules": [],
   "notes": [
    "當期一般消費 3,000 元以下 0.3%、以上部分 0.5%；本站以 0.5% 估算。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "id": "ubot-tamsui",
   "bank": "聯邦銀行",
   "name": "淡水信用合作社聯名卡",
   "sourceUrls": [
    "https://card.ubot.com.tw/ecard_source/html/CardDetail/cardDetail405.htm"
   ],
   "perks": [
    {
     "id": "ubot-ins",
     "type": "travel_insurance",
     "title": "旅行平安險與旅遊不便險",
     "detail": "旅平險依卡別：御璽／鈦金／晶緻 2,000～3,000 萬、白金卡 2,000～5,000 萬、金卡 1,200 萬、普卡 600～1,200 萬",
     "tier": "聯邦信用卡（依卡別）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://card.ubot.com.tw/CardRights/Faq_q-16"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "聯邦銀行",
    "順發聯名卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 0.3,
     "label": "國內一般消費 0.3%"
    }
   },
   "rules": [],
   "notes": [
    "順發店內 0.8%（0.2% 會員迴轉金＋0.6% 銀行點）。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "id": "ubot-shunfa",
   "bank": "聯邦銀行",
   "name": "順發聯名卡",
   "sourceUrls": [
    "https://card.ubot.com.tw/ecard_source/html/CardDetail/cardDetail407.htm"
   ],
   "perks": [
    {
     "id": "ubot-ins",
     "type": "travel_insurance",
     "title": "旅行平安險與旅遊不便險",
     "detail": "旅平險依卡別：御璽／鈦金／晶緻 2,000～3,000 萬、白金卡 2,000～5,000 萬、金卡 1,200 萬、普卡 600～1,200 萬",
     "tier": "聯邦信用卡（依卡別）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://card.ubot.com.tw/CardRights/Faq_q-16"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "聯邦銀行",
    "聯邦MaiCoin聯名卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 0.5,
     "label": "國內一般消費 0.5%"
    },
    "overseas": {
     "rate": 0.5,
     "label": "國外一般消費 0.5%"
    }
   },
   "rules": [],
   "notes": [
    "回饋 U幣；前月消費達門檻可等級加碼最高 4.5%，未列入。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "id": "ubot-maicoin",
   "bank": "聯邦銀行",
   "name": "聯邦MaiCoin聯名卡",
   "sourceUrls": [
    "https://card.ubot.com.tw/ecard_source/html/CardDetail/cardDetail409.htm"
   ],
   "perks": [
    {
     "id": "ubot-ins",
     "type": "travel_insurance",
     "title": "旅行平安險與旅遊不便險",
     "detail": "旅平險依卡別：御璽／鈦金／晶緻 2,000～3,000 萬、白金卡 2,000～5,000 萬、金卡 1,200 萬、普卡 600～1,200 萬",
     "tier": "聯邦信用卡（依卡別）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://card.ubot.com.tw/CardRights/Faq_q-16"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "聯邦銀行",
    "桃園市民卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 1,
     "label": "國內一般消費 1%"
    },
    "overseas": {
     "rate": 1,
     "label": "國外一般消費 1%"
    }
   },
   "rules": [],
   "notes": [],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "id": "ubot-taoyuan",
   "bank": "聯邦銀行",
   "name": "桃園市民卡",
   "sourceUrls": [
    "https://card.ubot.com.tw/ecard_source/html/CardDetail/cardDetail504.htm"
   ],
   "perks": [
    {
     "id": "ubot-ins",
     "type": "travel_insurance",
     "title": "旅行平安險與旅遊不便險",
     "detail": "旅平險依卡別：御璽／鈦金／晶緻 2,000～3,000 萬、白金卡 2,000～5,000 萬、金卡 1,200 萬、普卡 600～1,200 萬",
     "tier": "聯邦信用卡（依卡別）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://card.ubot.com.tw/CardRights/Faq_q-16"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "聯邦銀行",
    "聯邦LINE Bank聯名卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 1,
     "label": "國內一般消費 1%"
    },
    "overseas": {
     "rate": 2.5,
     "label": "國外一般消費 2.5%"
    }
   },
   "rules": [],
   "notes": [
    "指定網購／影音／遊戲／購票加碼 3%、自動扣款禮加碼 5% 細則未逐項確認。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "id": "ubot-linebank",
   "bank": "聯邦銀行",
   "name": "聯邦LINE Bank聯名卡",
   "sourceUrls": [
    "https://card.ubot.com.tw/ecard_source/html/CardDetail/cardDetail601.htm"
   ],
   "perks": [
    {
     "id": "ubot-ins",
     "type": "travel_insurance",
     "title": "旅行平安險與旅遊不便險",
     "detail": "旅平險依卡別：御璽／鈦金／晶緻 2,000～3,000 萬、白金卡 2,000～5,000 萬、金卡 1,200 萬、普卡 600～1,200 萬",
     "tier": "聯邦信用卡（依卡別）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://card.ubot.com.tw/CardRights/Faq_q-16"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "聯邦銀行",
    "微風聯名卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {},
   "rules": [],
   "notes": [
    "紅利點數：每消費 30 元 1 點（官網未公告點數現金價值，未換算回饋率）。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "點數制",
   "id": "ubot-breeze",
   "bank": "聯邦銀行",
   "name": "微風聯名卡",
   "basePoints": "每消費 30 元 1 點",
   "sourceUrls": [
    "https://card.ubot.com.tw/ecard_source/html/CardDetail/cardDetail301.htm"
   ],
   "perks": [
    {
     "id": "ubot-ins",
     "type": "travel_insurance",
     "title": "旅行平安險與旅遊不便險",
     "detail": "旅平險依卡別：御璽／鈦金／晶緻 2,000～3,000 萬、白金卡 2,000～5,000 萬、金卡 1,200 萬、普卡 600～1,200 萬",
     "tier": "聯邦信用卡（依卡別）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://card.ubot.com.tw/CardRights/Faq_q-16"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "聯邦銀行",
    "微風廣場 Mini 卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {},
   "rules": [],
   "notes": [
    "紅利點數：每消費 30 元 1 點（官網未公告點數現金價值，未換算回饋率）。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "點數制",
   "id": "ubot-breeze-mini",
   "bank": "聯邦銀行",
   "name": "微風廣場 Mini 卡",
   "basePoints": "每消費 30 元 1 點",
   "sourceUrls": [
    "https://card.ubot.com.tw/ecard_source/html/CardDetail/cardDetail305.htm"
   ],
   "perks": [
    {
     "id": "ubot-ins",
     "type": "travel_insurance",
     "title": "旅行平安險與旅遊不便險",
     "detail": "旅平險依卡別：御璽／鈦金／晶緻 2,000～3,000 萬、白金卡 2,000～5,000 萬、金卡 1,200 萬、普卡 600～1,200 萬",
     "tier": "聯邦信用卡（依卡別）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://card.ubot.com.tw/CardRights/Faq_q-16"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "聯邦銀行",
    "聯邦世界卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {},
   "rules": [],
   "notes": [
    "官網卡片頁未列出回饋率。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "僅列名",
   "id": "ubot-worldcard",
   "bank": "聯邦銀行",
   "name": "聯邦世界卡",
   "sourceUrls": [
    "https://card.ubot.com.tw/ecard_source/html/CardDetail/cardDetail102.htm"
   ],
   "perks": [
    {
     "id": "ubot-ins",
     "type": "travel_insurance",
     "title": "旅行平安險與旅遊不便險",
     "detail": "旅平險 5,000 萬、傷害醫療 300 萬、海外全程 1,000 萬；班機延誤 1 萬",
     "tier": "無限卡／世界卡（不含農金無限卡）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://card.ubot.com.tw/CardRights/Faq_q-16"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "聯邦銀行",
    "微風無限卡／晶鑽／黑鑽無限卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {},
   "rules": [],
   "notes": [
    "官網卡片頁未列出回饋率（103、108、109）。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "僅列名",
   "id": "ubot-breeze-inf",
   "bank": "聯邦銀行",
   "name": "微風無限卡／晶鑽／黑鑽無限卡",
   "sourceUrls": [
    "https://card.ubot.com.tw/ecard_source/html/CardDetail/cardDetail103.htm",
    "https://card.ubot.com.tw/ecard_source/html/CardDetail/cardDetail108.htm",
    "https://card.ubot.com.tw/ecard_source/html/CardDetail/cardDetail109.htm"
   ],
   "perks": [
    {
     "id": "ubot-ins",
     "type": "travel_insurance",
     "title": "旅行平安險與旅遊不便險",
     "detail": "旅平險依卡別：御璽／鈦金／晶緻 2,000～3,000 萬、白金卡 2,000～5,000 萬、金卡 1,200 萬、普卡 600～1,200 萬",
     "tier": "聯邦信用卡（依卡別）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://card.ubot.com.tw/CardRights/Faq_q-16"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "ubot-city",
     "type": "parking",
     "sub": "city",
     "title": "市區免費臨時停車",
     "detail": "每日 1 次 2 小時，每月最多 5 次",
     "tier": "聯邦無限卡、微風無限／晶鑽／黑鑽無限卡",
     "conditions": [
      "前月一般消費 NT$8,000",
      "以單卡前月新增一般消費計算；每人每日 1 次、每次 2 小時（多卡不併用）；詮營配合至 2026/12/31"
     ],
     "start": "2026-02-01",
     "end": "2027-01-31",
     "sourceUrls": [
      "https://activity.ubot.com.tw/aws_act/freeparking/index.htm"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex",
     "lots": [
      "台灣聯通",
      "詮營停車場",
      "ViVi PARK",
      "中興嘟嘟房",
      "車麻吉（Autopass）合作場站"
     ]
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "聯邦銀行",
    "大立無限卡／大立百貨聯名卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {},
   "rules": [],
   "notes": [
    "官網卡片頁未列出回饋率。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "僅列名",
   "id": "ubot-tali-inf",
   "bank": "聯邦銀行",
   "name": "大立無限卡／大立百貨聯名卡",
   "sourceUrls": [
    "https://card.ubot.com.tw/ecard_source/html/CardDetail/cardDetail107.htm",
    "https://card.ubot.com.tw/ecard_source/html/CardDetail/cardDetail302.htm"
   ],
   "perks": [
    {
     "id": "ubot-ins",
     "type": "travel_insurance",
     "title": "旅行平安險與旅遊不便險",
     "detail": "旅平險依卡別：御璽／鈦金／晶緻 2,000～3,000 萬、白金卡 2,000～5,000 萬、金卡 1,200 萬、普卡 600～1,200 萬",
     "tier": "聯邦信用卡（依卡別）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://card.ubot.com.tw/CardRights/Faq_q-16"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "ubot-city",
     "type": "parking",
     "sub": "city",
     "title": "市區免費臨時停車",
     "detail": "每日 1 次 2 小時，每月不限次數",
     "tier": "珍鑽悠遊無限卡、大立無限卡、臻富金鑽悠遊無限卡",
     "conditions": [
      "前月任刷一筆",
      "以單卡前月新增一般消費計算；每人每日 1 次、每次 2 小時（多卡不併用）；詮營配合至 2026/12/31"
     ],
     "start": "2026-02-01",
     "end": "2027-01-31",
     "sourceUrls": [
      "https://activity.ubot.com.tw/aws_act/freeparking/index.htm"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex",
     "lots": [
      "台灣聯通",
      "詮營停車場",
      "ViVi PARK",
      "中興嘟嘟房",
      "車麻吉（Autopass）合作場站"
     ]
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "聯邦銀行",
    "全國加油聯名卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {},
   "rules": [],
   "notes": [
    "官網頁面僅列加油站優惠與停車、道路救援，未列一般消費回饋率。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "僅列名",
   "id": "ubot-quanguo",
   "bank": "聯邦銀行",
   "name": "全國加油聯名卡",
   "sourceUrls": [
    "https://card.ubot.com.tw/ecard_source/html/CardDetail/cardDetail401.htm"
   ],
   "perks": [
    {
     "id": "ubot-ins",
     "type": "travel_insurance",
     "title": "旅行平安險與旅遊不便險",
     "detail": "旅平險依卡別：御璽／鈦金／晶緻 2,000～3,000 萬、白金卡 2,000～5,000 萬、金卡 1,200 萬、普卡 600～1,200 萬",
     "tier": "聯邦信用卡（依卡別）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://card.ubot.com.tw/CardRights/Faq_q-16"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "ubot-city",
     "type": "parking",
     "sub": "city",
     "title": "市區免費臨時停車",
     "detail": "每日 1 次 2 小時，每月最多 5 次",
     "tier": "全國加油聯名卡",
     "conditions": [
      "前月一般消費 NT$12,000（不含全國加油站消費）",
      "以單卡前月新增一般消費計算；每人每日 1 次、每次 2 小時（多卡不併用）；詮營配合至 2026/12/31"
     ],
     "start": "2026-02-01",
     "end": "2027-01-31",
     "sourceUrls": [
      "https://activity.ubot.com.tw/aws_act/freeparking/index.htm"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex",
     "lots": [
      "台灣聯通",
      "詮營停車場",
      "ViVi PARK",
      "中興嘟嘟房",
      "車麻吉（Autopass）合作場站"
     ]
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "玉山銀行",
    "玉山雙幣信用卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 0.2,
     "label": "新增一般消費 0.2%"
    }
   },
   "rules": [],
   "notes": [
    "官網：指定卡別美國／歐盟地區最高 2%～2.5% 優惠，細則未取得。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "id": "esun-dual",
   "bank": "玉山銀行",
   "name": "玉山雙幣信用卡",
   "sourceUrls": [
    "https://www.esunbank.com/zh-tw/personal/credit-card/intro/bank-card/dualcurrency-card"
   ],
   "perks": [
    {
     "id": "esun-ins",
     "type": "travel_insurance",
     "title": "信用卡綜合保險（旅平險／不便險）",
     "detail": "保額依卡等；班機延誤：世界／無限／商務／雙幣卡 2 萬，鈦金／御璽／晶緻／白金卡 1 萬，金卡／普卡 7,000",
     "tier": "玉山信用卡（依卡等）",
     "conditions": [
      "以該卡支付公共運輸工具全額票款或 80% 以上團費",
      "機票或團費刷退即失效",
      "悠遊卡功能支付不適用"
     ],
     "start": "2026-04-01",
     "end": "2027-03-31",
     "sourceUrls": [
      "https://www.esunbank.com/zh-tw/-/media/ESUNBANK/Files/Credit-Card/travel-card/insurance.pdf"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "esun-air",
     "type": "airport",
     "sub": "parking",
     "title": "機場外圍停車優惠",
     "detail": "全年 4 次，每次最多 7 天（60 天內含機票／團費共 NT$30,000，或 180 天內 NT$200,000）",
     "tier": "全球企業卡（實體）、雙幣卡",
     "conditions": [
      "依卡別：往前 60 天新增消費（需含國際機票或國外團費）達門檻，或往前 180 天新增消費達門檻；進出場需本人持同卡號過卡並出示出國證明"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.esunbank.com/zh-tw/personal/credit-card/benefit/airport-parking"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex",
     "lots": [
      "桃園機場：連勝／連統停車場",
      "桃園機場：嘟嘟房（桃園機場）",
      "台中機場：嘟嘟房（台中機場二站）",
      "高雄機場：大鵬／大程國際停車場"
     ]
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "玉山銀行",
    "玉山悠遊聯名卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "玉山 e point（1點＝1元）",
   "base": {
    "domestic": {
     "rate": 0.2,
     "label": "新增一般消費 0.2%"
    },
    "overseas": {
     "rate": 0.2,
     "label": "國外一般消費 0.2%"
    }
   },
   "rules": [],
   "notes": [],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "id": "esun-easycard",
   "bank": "玉山銀行",
   "name": "玉山悠遊聯名卡",
   "sourceUrls": [
    "https://www.esunbank.com/zh-tw/personal/credit-card/intro/co-branded-card/easy-card"
   ],
   "perks": [
    {
     "id": "esun-ins",
     "type": "travel_insurance",
     "title": "信用卡綜合保險（旅平險／不便險）",
     "detail": "保額依卡等；班機延誤：世界／無限／商務／雙幣卡 2 萬，鈦金／御璽／晶緻／白金卡 1 萬，金卡／普卡 7,000",
     "tier": "玉山信用卡（依卡等）",
     "conditions": [
      "以該卡支付公共運輸工具全額票款或 80% 以上團費",
      "機票或團費刷退即失效",
      "悠遊卡功能支付不適用"
     ],
     "start": "2026-04-01",
     "end": "2027-03-31",
     "sourceUrls": [
      "https://www.esunbank.com/zh-tw/-/media/ESUNBANK/Files/Credit-Card/travel-card/insurance.pdf"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "玉山銀行",
    "玉山JCB晶緻悠遊卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 0.4,
     "label": "新增一般消費 0.4%"
    },
    "overseas": {
     "rate": 0.4,
     "label": "國外一般消費 0.4%"
    }
   },
   "rules": [],
   "notes": [
    "官網：每筆一般消費最高 0.4%。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "id": "esun-jcb",
   "bank": "玉山銀行",
   "name": "玉山JCB晶緻悠遊卡",
   "sourceUrls": [
    "https://www.esunbank.com/zh-tw/personal/credit-card/intro/bank-card/jcb-card"
   ],
   "perks": [
    {
     "id": "esun-ins",
     "type": "travel_insurance",
     "title": "信用卡綜合保險（旅平險／不便險）",
     "detail": "保額依卡等；班機延誤：世界／無限／商務／雙幣卡 2 萬，鈦金／御璽／晶緻／白金卡 1 萬，金卡／普卡 7,000",
     "tier": "玉山信用卡（依卡等）",
     "conditions": [
      "以該卡支付公共運輸工具全額票款或 80% 以上團費",
      "機票或團費刷退即失效",
      "悠遊卡功能支付不適用"
     ],
     "start": "2026-04-01",
     "end": "2027-03-31",
     "sourceUrls": [
      "https://www.esunbank.com/zh-tw/-/media/ESUNBANK/Files/Credit-Card/travel-card/insurance.pdf"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "玉山銀行",
    "玉山教師卡（鈦金／御璽）"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 0.4,
     "label": "新增一般消費 0.4%"
    },
    "overseas": {
     "rate": 0.4,
     "label": "國外一般消費 0.4%"
    }
   },
   "rules": [],
   "notes": [
    "官網：每筆一般消費最高 0.4%。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "id": "esun-teacher",
   "bank": "玉山銀行",
   "name": "玉山教師卡（鈦金／御璽）",
   "sourceUrls": [
    "https://www.esunbank.com/zh-tw/personal/credit-card/intro/bank-card/teacher-card"
   ],
   "perks": [
    {
     "id": "esun-ins",
     "type": "travel_insurance",
     "title": "信用卡綜合保險（旅平險／不便險）",
     "detail": "保額依卡等；班機延誤：世界／無限／商務／雙幣卡 2 萬，鈦金／御璽／晶緻／白金卡 1 萬，金卡／普卡 7,000",
     "tier": "玉山信用卡（依卡等）",
     "conditions": [
      "以該卡支付公共運輸工具全額票款或 80% 以上團費",
      "機票或團費刷退即失效",
      "悠遊卡功能支付不適用"
     ],
     "start": "2026-04-01",
     "end": "2027-03-31",
     "sourceUrls": [
      "https://www.esunbank.com/zh-tw/-/media/ESUNBANK/Files/Credit-Card/travel-card/insurance.pdf"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "玉山銀行",
    "玉山幸運鈦金卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 0.4,
     "label": "新增一般消費 0.4%"
    },
    "overseas": {
     "rate": 0.4,
     "label": "國外一般消費 0.4%"
    }
   },
   "rules": [],
   "notes": [
    "官網：每筆一般消費最高 0.4%。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "id": "esun-titanium",
   "bank": "玉山銀行",
   "name": "玉山幸運鈦金卡",
   "sourceUrls": [
    "https://www.esunbank.com/zh-tw/personal/credit-card/intro/bank-card/titanium-card"
   ],
   "perks": [
    {
     "id": "esun-ins",
     "type": "travel_insurance",
     "title": "信用卡綜合保險（旅平險／不便險）",
     "detail": "保額依卡等；班機延誤：世界／無限／商務／雙幣卡 2 萬，鈦金／御璽／晶緻／白金卡 1 萬，金卡／普卡 7,000",
     "tier": "玉山信用卡（依卡等）",
     "conditions": [
      "以該卡支付公共運輸工具全額票款或 80% 以上團費",
      "機票或團費刷退即失效",
      "悠遊卡功能支付不適用"
     ],
     "start": "2026-04-01",
     "end": "2027-03-31",
     "sourceUrls": [
      "https://www.esunbank.com/zh-tw/-/media/ESUNBANK/Files/Credit-Card/travel-card/insurance.pdf"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "玉山銀行",
    "玉山宏匯廣場聯名卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "玉山 e point（1點＝1元）",
   "base": {
    "domestic": {
     "rate": 0.2,
     "label": "新增一般消費 0.2%"
    },
    "overseas": {
     "rate": 0.2,
     "label": "國外一般消費 0.2%"
    }
   },
   "rules": [],
   "notes": [
    "館外一般消費 0.2%；館內權益另計。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "id": "esun-honhui",
   "bank": "玉山銀行",
   "name": "玉山宏匯廣場聯名卡",
   "sourceUrls": [
    "https://www.esunbank.com/zh-tw/personal/credit-card/intro/co-branded-card/Honhui-Plaza"
   ],
   "perks": [
    {
     "id": "esun-ins",
     "type": "travel_insurance",
     "title": "信用卡綜合保險（旅平險／不便險）",
     "detail": "保額依卡等；班機延誤：世界／無限／商務／雙幣卡 2 萬，鈦金／御璽／晶緻／白金卡 1 萬，金卡／普卡 7,000",
     "tier": "玉山信用卡（依卡等）",
     "conditions": [
      "以該卡支付公共運輸工具全額票款或 80% 以上團費",
      "機票或團費刷退即失效",
      "悠遊卡功能支付不適用"
     ],
     "start": "2026-04-01",
     "end": "2027-03-31",
     "sourceUrls": [
      "https://www.esunbank.com/zh-tw/-/media/ESUNBANK/Files/Credit-Card/travel-card/insurance.pdf"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "玉山銀行",
    "麗寶聯名卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "玉山 e point（1點＝1元）",
   "base": {
    "domestic": {
     "rate": 0.2,
     "label": "新增一般消費 0.2%"
    },
    "overseas": {
     "rate": 0.2,
     "label": "國外一般消費 0.2%"
    }
   },
   "rules": [],
   "notes": [
    "麗寶集團旅遊休閒事業消費享基本回饋 3 倍。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "id": "esun-lihpao",
   "bank": "玉山銀行",
   "name": "麗寶聯名卡",
   "sourceUrls": [
    "https://www.esunbank.com/zh-tw/personal/credit-card/intro/co-branded-card/LIH-PAO"
   ],
   "perks": [
    {
     "id": "esun-ins",
     "type": "travel_insurance",
     "title": "信用卡綜合保險（旅平險／不便險）",
     "detail": "保額依卡等；班機延誤：世界／無限／商務／雙幣卡 2 萬，鈦金／御璽／晶緻／白金卡 1 萬，金卡／普卡 7,000",
     "tier": "玉山信用卡（依卡等）",
     "conditions": [
      "以該卡支付公共運輸工具全額票款或 80% 以上團費",
      "機票或團費刷退即失效",
      "悠遊卡功能支付不適用"
     ],
     "start": "2026-04-01",
     "end": "2027-03-31",
     "sourceUrls": [
      "https://www.esunbank.com/zh-tw/-/media/ESUNBANK/Files/Credit-Card/travel-card/insurance.pdf"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "玉山銀行",
    "醫師尊榮御璽卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 0.6,
     "label": "新增一般消費 0.6%"
    },
    "overseas": {
     "rate": 0.6,
     "label": "國外一般消費 0.6%"
    }
   },
   "rules": [],
   "notes": [],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "id": "esun-doctor",
   "bank": "玉山銀行",
   "name": "醫師尊榮御璽卡",
   "sourceUrls": [
    "https://www.esunbank.com/zh-tw/personal/credit-card/intro/bank-card/doctor-card"
   ],
   "perks": [
    {
     "id": "esun-ins",
     "type": "travel_insurance",
     "title": "信用卡綜合保險（旅平險／不便險）",
     "detail": "保額依卡等；班機延誤：世界／無限／商務／雙幣卡 2 萬，鈦金／御璽／晶緻／白金卡 1 萬，金卡／普卡 7,000",
     "tier": "玉山信用卡（依卡等）",
     "conditions": [
      "以該卡支付公共運輸工具全額票款或 80% 以上團費",
      "機票或團費刷退即失效",
      "悠遊卡功能支付不適用"
     ],
     "start": "2026-04-01",
     "end": "2027-03-31",
     "sourceUrls": [
      "https://www.esunbank.com/zh-tw/-/media/ESUNBANK/Files/Credit-Card/travel-card/insurance.pdf"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "玉山銀行",
    "雙北市牙醫師公會會員卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 0.6,
     "label": "新增一般消費 0.6%"
    },
    "overseas": {
     "rate": 0.6,
     "label": "國外一般消費 0.6%"
    }
   },
   "rules": [],
   "notes": [],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "id": "esun-tda",
   "bank": "玉山銀行",
   "name": "雙北市牙醫師公會會員卡",
   "sourceUrls": [
    "https://www.esunbank.com/zh-tw/personal/credit-card/intro/co-branded-card/TDA"
   ],
   "perks": [
    {
     "id": "esun-ins",
     "type": "travel_insurance",
     "title": "信用卡綜合保險（旅平險／不便險）",
     "detail": "保額依卡等；班機延誤：世界／無限／商務／雙幣卡 2 萬，鈦金／御璽／晶緻／白金卡 1 萬，金卡／普卡 7,000",
     "tier": "玉山信用卡（依卡等）",
     "conditions": [
      "以該卡支付公共運輸工具全額票款或 80% 以上團費",
      "機票或團費刷退即失效",
      "悠遊卡功能支付不適用"
     ],
     "start": "2026-04-01",
     "end": "2027-03-31",
     "sourceUrls": [
      "https://www.esunbank.com/zh-tw/-/media/ESUNBANK/Files/Credit-Card/travel-card/insurance.pdf"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "玉山銀行",
    "中友百貨悠遊聯名卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "玉山 e point（1點＝1元）",
   "base": {
    "domestic": {
     "rate": 0.2,
     "label": "新增一般消費 0.2%"
    },
    "overseas": {
     "rate": 0.2,
     "label": "國外一般消費 0.2%"
    }
   },
   "rules": [],
   "notes": [],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "id": "esun-chungyo",
   "bank": "玉山銀行",
   "name": "中友百貨悠遊聯名卡",
   "sourceUrls": [
    "https://www.esunbank.com/zh-tw/personal/credit-card/intro/co-branded-card/chungyo-card"
   ],
   "perks": [
    {
     "id": "esun-ins",
     "type": "travel_insurance",
     "title": "信用卡綜合保險（旅平險／不便險）",
     "detail": "保額依卡等；班機延誤：世界／無限／商務／雙幣卡 2 萬，鈦金／御璽／晶緻／白金卡 1 萬，金卡／普卡 7,000",
     "tier": "玉山信用卡（依卡等）",
     "conditions": [
      "以該卡支付公共運輸工具全額票款或 80% 以上團費",
      "機票或團費刷退即失效",
      "悠遊卡功能支付不適用"
     ],
     "start": "2026-04-01",
     "end": "2027-03-31",
     "sourceUrls": [
      "https://www.esunbank.com/zh-tw/-/media/ESUNBANK/Files/Credit-Card/travel-card/insurance.pdf"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "玉山銀行",
    "賀寶芙悠遊聯名卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "玉山 e point（1點＝1元）",
   "base": {
    "domestic": {
     "rate": 0.2,
     "label": "新增一般消費 0.2%"
    },
    "overseas": {
     "rate": 0.2,
     "label": "國外一般消費 0.2%"
    }
   },
   "rules": [],
   "notes": [],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "id": "esun-herbalife",
   "bank": "玉山銀行",
   "name": "賀寶芙悠遊聯名卡",
   "sourceUrls": [
    "https://www.esunbank.com/zh-tw/personal/credit-card/intro/co-branded-card/herbalife-card"
   ],
   "perks": [
    {
     "id": "esun-ins",
     "type": "travel_insurance",
     "title": "信用卡綜合保險（旅平險／不便險）",
     "detail": "保額依卡等；班機延誤：世界／無限／商務／雙幣卡 2 萬，鈦金／御璽／晶緻／白金卡 1 萬，金卡／普卡 7,000",
     "tier": "玉山信用卡（依卡等）",
     "conditions": [
      "以該卡支付公共運輸工具全額票款或 80% 以上團費",
      "機票或團費刷退即失效",
      "悠遊卡功能支付不適用"
     ],
     "start": "2026-04-01",
     "end": "2027-03-31",
     "sourceUrls": [
      "https://www.esunbank.com/zh-tw/-/media/ESUNBANK/Files/Credit-Card/travel-card/insurance.pdf"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "玉山銀行",
    "玉山漢神巨蛋聯名卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "玉山 e point（1點＝1元）",
   "base": {
    "domestic": {
     "rate": 0.3,
     "label": "新增一般消費 0.3%"
    },
    "overseas": {
     "rate": 0.3,
     "label": "國外一般消費 0.3%"
    }
   },
   "rules": [],
   "notes": [
    "館外一般消費 0.3% 無上限。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "id": "esun-hanshin",
   "bank": "玉山銀行",
   "name": "玉山漢神巨蛋聯名卡",
   "sourceUrls": [
    "https://www.esunbank.com/zh-tw/personal/credit-card/intro/co-branded-card/hs-card"
   ],
   "perks": [
    {
     "id": "esun-ins",
     "type": "travel_insurance",
     "title": "信用卡綜合保險（旅平險／不便險）",
     "detail": "保額依卡等；班機延誤：世界／無限／商務／雙幣卡 2 萬，鈦金／御璽／晶緻／白金卡 1 萬，金卡／普卡 7,000",
     "tier": "玉山信用卡（依卡等）",
     "conditions": [
      "以該卡支付公共運輸工具全額票款或 80% 以上團費",
      "機票或團費刷退即失效",
      "悠遊卡功能支付不適用"
     ],
     "start": "2026-04-01",
     "end": "2027-03-31",
     "sourceUrls": [
      "https://www.esunbank.com/zh-tw/-/media/ESUNBANK/Files/Credit-Card/travel-card/insurance.pdf"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "玉山銀行",
    "玉山蘭城新月聯名卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "玉山 e point（1點＝1元）",
   "base": {
    "domestic": {
     "rate": 0.2,
     "label": "新增一般消費 0.2%"
    },
    "overseas": {
     "rate": 0.2,
     "label": "國外一般消費 0.2%"
    }
   },
   "rules": [],
   "notes": [],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "id": "esun-luna",
   "bank": "玉山銀行",
   "name": "玉山蘭城新月聯名卡",
   "sourceUrls": [
    "https://www.esunbank.com/zh-tw/personal/credit-card/intro/co-branded-card/luna-plaza"
   ],
   "perks": [
    {
     "id": "esun-ins",
     "type": "travel_insurance",
     "title": "信用卡綜合保險（旅平險／不便險）",
     "detail": "保額依卡等；班機延誤：世界／無限／商務／雙幣卡 2 萬，鈦金／御璽／晶緻／白金卡 1 萬，金卡／普卡 7,000",
     "tier": "玉山信用卡（依卡等）",
     "conditions": [
      "以該卡支付公共運輸工具全額票款或 80% 以上團費",
      "機票或團費刷退即失效",
      "悠遊卡功能支付不適用"
     ],
     "start": "2026-04-01",
     "end": "2027-03-31",
     "sourceUrls": [
      "https://www.esunbank.com/zh-tw/-/media/ESUNBANK/Files/Credit-Card/travel-card/insurance.pdf"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "玉山銀行",
    "LUXGEN亮點聯名卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "玉山 e point（1點＝1元）",
   "base": {
    "domestic": {
     "rate": 0.5,
     "label": "新增一般消費 0.5%"
    },
    "overseas": {
     "rate": 0.5,
     "label": "國外一般消費 0.5%"
    }
   },
   "rules": [],
   "notes": [
    "精選通路／LUXLIFE 服務中心加碼 1.5%（最高 2%），通路未逐項對應。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "id": "esun-luxgen",
   "bank": "玉山銀行",
   "name": "LUXGEN亮點聯名卡",
   "sourceUrls": [
    "https://www.esunbank.com/zh-tw/personal/credit-card/intro/co-branded-card/luxgen-card"
   ],
   "perks": [
    {
     "id": "esun-ins",
     "type": "travel_insurance",
     "title": "信用卡綜合保險（旅平險／不便險）",
     "detail": "保額依卡等；班機延誤：世界／無限／商務／雙幣卡 2 萬，鈦金／御璽／晶緻／白金卡 1 萬，金卡／普卡 7,000",
     "tier": "玉山信用卡（依卡等）",
     "conditions": [
      "以該卡支付公共運輸工具全額票款或 80% 以上團費",
      "機票或團費刷退即失效",
      "悠遊卡功能支付不適用"
     ],
     "start": "2026-04-01",
     "end": "2027-03-31",
     "sourceUrls": [
      "https://www.esunbank.com/zh-tw/-/media/ESUNBANK/Files/Credit-Card/travel-card/insurance.pdf"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "玉山銀行",
    "大江聯名卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "玉山 e point（1點＝1元）",
   "base": {
    "domestic": {
     "rate": 0.2,
     "label": "新增一般消費 0.2%"
    },
    "overseas": {
     "rate": 0.2,
     "label": "國外一般消費 0.2%"
    }
   },
   "rules": [],
   "notes": [],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "id": "esun-metrowalk",
   "bank": "玉山銀行",
   "name": "大江聯名卡",
   "sourceUrls": [
    "https://www.esunbank.com/zh-tw/personal/credit-card/intro/co-branded-card/metrowalk"
   ],
   "perks": [
    {
     "id": "esun-ins",
     "type": "travel_insurance",
     "title": "信用卡綜合保險（旅平險／不便險）",
     "detail": "保額依卡等；班機延誤：世界／無限／商務／雙幣卡 2 萬，鈦金／御璽／晶緻／白金卡 1 萬，金卡／普卡 7,000",
     "tier": "玉山信用卡（依卡等）",
     "conditions": [
      "以該卡支付公共運輸工具全額票款或 80% 以上團費",
      "機票或團費刷退即失效",
      "悠遊卡功能支付不適用"
     ],
     "start": "2026-04-01",
     "end": "2027-03-31",
     "sourceUrls": [
      "https://www.esunbank.com/zh-tw/-/media/ESUNBANK/Files/Credit-Card/travel-card/insurance.pdf"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "玉山銀行",
    "耐斯廣場NP聯名卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "玉山 e point（1點＝1元）",
   "base": {
    "domestic": {
     "rate": 0.2,
     "label": "新增一般消費 0.2%"
    },
    "overseas": {
     "rate": 0.2,
     "label": "國外一般消費 0.2%"
    }
   },
   "rules": [],
   "notes": [],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "id": "esun-nice",
   "bank": "玉山銀行",
   "name": "耐斯廣場NP聯名卡",
   "sourceUrls": [
    "https://www.esunbank.com/zh-tw/personal/credit-card/intro/co-branded-card/nice-card"
   ],
   "perks": [
    {
     "id": "esun-ins",
     "type": "travel_insurance",
     "title": "信用卡綜合保險（旅平險／不便險）",
     "detail": "保額依卡等；班機延誤：世界／無限／商務／雙幣卡 2 萬，鈦金／御璽／晶緻／白金卡 1 萬，金卡／普卡 7,000",
     "tier": "玉山信用卡（依卡等）",
     "conditions": [
      "以該卡支付公共運輸工具全額票款或 80% 以上團費",
      "機票或團費刷退即失效",
      "悠遊卡功能支付不適用"
     ],
     "start": "2026-04-01",
     "end": "2027-03-31",
     "sourceUrls": [
      "https://www.esunbank.com/zh-tw/-/media/ESUNBANK/Files/Credit-Card/travel-card/insurance.pdf"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "玉山銀行",
    "NISSAN悠遊聯名卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "玉山 e point（1點＝1元）",
   "base": {
    "domestic": {
     "rate": 0.2,
     "label": "新增一般消費 0.2%"
    },
    "overseas": {
     "rate": 0.2,
     "label": "國外一般消費 0.2%"
    }
   },
   "rules": [],
   "notes": [
    "加油最高 8%（滿額中油直營 4.8%＋中油 Pay 3%），條件未逐項確認。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "id": "esun-nissan",
   "bank": "玉山銀行",
   "name": "NISSAN悠遊聯名卡",
   "sourceUrls": [
    "https://www.esunbank.com/zh-tw/personal/credit-card/intro/co-branded-card/nissan-card"
   ],
   "perks": [
    {
     "id": "esun-ins",
     "type": "travel_insurance",
     "title": "信用卡綜合保險（旅平險／不便險）",
     "detail": "保額依卡等；班機延誤：世界／無限／商務／雙幣卡 2 萬，鈦金／御璽／晶緻／白金卡 1 萬，金卡／普卡 7,000",
     "tier": "玉山信用卡（依卡等）",
     "conditions": [
      "以該卡支付公共運輸工具全額票款或 80% 以上團費",
      "機票或團費刷退即失效",
      "悠遊卡功能支付不適用"
     ],
     "start": "2026-04-01",
     "end": "2027-03-31",
     "sourceUrls": [
      "https://www.esunbank.com/zh-tw/-/media/ESUNBANK/Files/Credit-Card/travel-card/insurance.pdf"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "玉山銀行",
    "玉山藥師御璽卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 1,
     "label": "新增一般消費 1%"
    },
    "overseas": {
     "rate": 1,
     "label": "國外一般消費 1%"
    }
   },
   "rules": [],
   "notes": [
    "國外實體消費最高 2%（條件未逐項確認）。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "id": "esun-pharmacist",
   "bank": "玉山銀行",
   "name": "玉山藥師御璽卡",
   "sourceUrls": [
    "https://www.esunbank.com/zh-tw/personal/credit-card/intro/bank-card/pharmacist-card"
   ],
   "perks": [
    {
     "id": "esun-ins",
     "type": "travel_insurance",
     "title": "信用卡綜合保險（旅平險／不便險）",
     "detail": "保額依卡等；班機延誤：世界／無限／商務／雙幣卡 2 萬，鈦金／御璽／晶緻／白金卡 1 萬，金卡／普卡 7,000",
     "tier": "玉山信用卡（依卡等）",
     "conditions": [
      "以該卡支付公共運輸工具全額票款或 80% 以上團費",
      "機票或團費刷退即失效",
      "悠遊卡功能支付不適用"
     ],
     "start": "2026-04-01",
     "end": "2027-03-31",
     "sourceUrls": [
      "https://www.esunbank.com/zh-tw/-/media/ESUNBANK/Files/Credit-Card/travel-card/insurance.pdf"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "玉山銀行",
    "山隆優油鈦金卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "玉山 e point（1點＝1元）",
   "base": {
    "domestic": {
     "rate": 0.2,
     "label": "新增一般消費 0.2%"
    }
   },
   "rules": [],
   "notes": [
    "店外一般消費 0.2%。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "id": "esun-shanloong",
   "bank": "玉山銀行",
   "name": "山隆優油鈦金卡",
   "sourceUrls": [
    "https://www.esunbank.com/zh-tw/personal/credit-card/intro/co-branded-card/shanloong-card"
   ],
   "perks": [
    {
     "id": "esun-ins",
     "type": "travel_insurance",
     "title": "信用卡綜合保險（旅平險／不便險）",
     "detail": "保額依卡等；班機延誤：世界／無限／商務／雙幣卡 2 萬，鈦金／御璽／晶緻／白金卡 1 萬，金卡／普卡 7,000",
     "tier": "玉山信用卡（依卡等）",
     "conditions": [
      "以該卡支付公共運輸工具全額票款或 80% 以上團費",
      "機票或團費刷退即失效",
      "悠遊卡功能支付不適用"
     ],
     "start": "2026-04-01",
     "end": "2027-03-31",
     "sourceUrls": [
      "https://www.esunbank.com/zh-tw/-/media/ESUNBANK/Files/Credit-Card/travel-card/insurance.pdf"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "玉山銀行",
    "啄木鳥悠遊聯名卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "玉山 e point（1點＝1元）",
   "base": {
    "domestic": {
     "rate": 0.2,
     "label": "新增一般消費 0.2%"
    },
    "overseas": {
     "rate": 0.2,
     "label": "國外一般消費 0.2%"
    }
   },
   "rules": [],
   "notes": [],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "id": "esun-woodpecker",
   "bank": "玉山銀行",
   "name": "啄木鳥悠遊聯名卡",
   "sourceUrls": [
    "https://www.esunbank.com/zh-tw/personal/credit-card/intro/co-branded-card/woodpeckers-card"
   ],
   "perks": [
    {
     "id": "esun-ins",
     "type": "travel_insurance",
     "title": "信用卡綜合保險（旅平險／不便險）",
     "detail": "保額依卡等；班機延誤：世界／無限／商務／雙幣卡 2 萬，鈦金／御璽／晶緻／白金卡 1 萬，金卡／普卡 7,000",
     "tier": "玉山信用卡（依卡等）",
     "conditions": [
      "以該卡支付公共運輸工具全額票款或 80% 以上團費",
      "機票或團費刷退即失效",
      "悠遊卡功能支付不適用"
     ],
     "start": "2026-04-01",
     "end": "2027-03-31",
     "sourceUrls": [
      "https://www.esunbank.com/zh-tw/-/media/ESUNBANK/Files/Credit-Card/travel-card/insurance.pdf"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "玉山銀行",
    "民間版國民旅遊卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 0.6,
     "label": "新增一般消費 0.6%"
    },
    "overseas": {
     "rate": 0.6,
     "label": "國外一般消費 0.6%"
    }
   },
   "rules": [],
   "notes": [
    "官網：每筆一般消費最高 0.6%。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "id": "esun-ntc-popular",
   "bank": "玉山銀行",
   "name": "民間版國民旅遊卡",
   "sourceUrls": [
    "https://www.esunbank.com/zh-tw/personal/credit-card/intro/bank-card/traveler-popular-card"
   ],
   "perks": [
    {
     "id": "esun-ins",
     "type": "travel_insurance",
     "title": "信用卡綜合保險（旅平險／不便險）",
     "detail": "保額依卡等；班機延誤：世界／無限／商務／雙幣卡 2 萬，鈦金／御璽／晶緻／白金卡 1 萬，金卡／普卡 7,000",
     "tier": "玉山信用卡（依卡等）",
     "conditions": [
      "以該卡支付公共運輸工具全額票款或 80% 以上團費",
      "機票或團費刷退即失效",
      "悠遊卡功能支付不適用"
     ],
     "start": "2026-04-01",
     "end": "2027-03-31",
     "sourceUrls": [
      "https://www.esunbank.com/zh-tw/-/media/ESUNBANK/Files/Credit-Card/travel-card/insurance.pdf"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "玉山銀行",
    "玉山無限卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 1,
     "label": "新增一般消費 1%"
    },
    "overseas": {
     "rate": 1,
     "label": "國外一般消費 1%"
    }
   },
   "rules": [],
   "notes": [
    "國外實體消費最高 2%（條件未逐項確認）。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "id": "esun-infinite",
   "bank": "玉山銀行",
   "name": "玉山無限卡",
   "sourceUrls": [
    "https://www.esunbank.com/zh-tw/personal/credit-card/intro/world-card/infinite-card"
   ],
   "perks": [
    {
     "id": "esun-ins",
     "type": "travel_insurance",
     "title": "信用卡綜合保險（旅平險／不便險）",
     "detail": "保額依卡等；班機延誤：世界／無限／商務／雙幣卡 2 萬，鈦金／御璽／晶緻／白金卡 1 萬，金卡／普卡 7,000",
     "tier": "玉山信用卡（依卡等）",
     "conditions": [
      "以該卡支付公共運輸工具全額票款或 80% 以上團費",
      "機票或團費刷退即失效",
      "悠遊卡功能支付不適用"
     ],
     "start": "2026-04-01",
     "end": "2027-03-31",
     "sourceUrls": [
      "https://www.esunbank.com/zh-tw/-/media/ESUNBANK/Files/Credit-Card/travel-card/insurance.pdf"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "國內 1%、國外 2% 無上限",
   "keywords": [
    "永豐銀行",
    "永豐現金回饋卡（Visa／JCB）"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 1,
     "label": "國內 1% 無上限"
    },
    "overseas": {
     "rate": 2,
     "label": "國外 2% 無上限"
    }
   },
   "rules": [],
   "notes": [
    "JCB 卡特選通路最高 5%（百貨、網購、日本），通路未逐項對應。",
    "卡優與官網其他頁面曾標示「停止申辦」，申辦狀態請以官網為準。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "id": "sinopac-cashback",
   "bank": "永豐銀行",
   "name": "永豐現金回饋卡（Visa／JCB）",
   "sourceUrls": [
    "https://bank.sinopac.com/sinopacBT/personal/credit-card/introduction/bankcard/cashcardvisa.html",
    "https://bank.sinopac.com/sinopacBT/personal/credit-card/introduction/bankcard/cashcardJCB.html"
   ],
   "perks": [
    {
     "id": "sinopac-ins",
     "type": "travel_insurance",
     "title": "旅行平安險與旅行不便險",
     "detail": "旅平險依卡等：御璽／鈦金／晶緻卡 2,000 萬、白金／金／普卡 500 萬；班機延誤白金卡以下 7,000、其他 1 萬",
     "tier": "永豐信用卡（依卡等）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://bank.sinopac.com/sinopacBT/personal/credit-card/card-right/travel.html",
      "https://bank.sinopac.com/upload/sinopac/fileResources/19b49e488f0000004c84.pdf"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "永豐銀行",
    "鈦豐卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 0.666,
     "label": "不限商家 0.666% 無上限"
    },
    "overseas": {
     "rate": 0.666,
     "label": "不限商家 0.666% 無上限"
    }
   },
   "rules": [],
   "notes": [
    "官網信用卡總覽標示「停止申辦」，既有卡友適用。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "id": "sinopac-titanfeng",
   "bank": "永豐銀行",
   "name": "鈦豐卡",
   "sourceUrls": [
    "https://bank.sinopac.com/sinopacBT/personal/credit-card/introduction/bankcard/discount-unlimite-card.html"
   ],
   "perks": [
    {
     "id": "sinopac-ins",
     "type": "travel_insurance",
     "title": "旅行平安險與旅行不便險",
     "detail": "旅平險依卡等：御璽／鈦金／晶緻卡 2,000 萬、白金／金／普卡 500 萬；班機延誤白金卡以下 7,000、其他 1 萬",
     "tier": "永豐信用卡（依卡等）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://bank.sinopac.com/sinopacBT/personal/credit-card/card-right/travel.html",
      "https://bank.sinopac.com/upload/sinopac/fileResources/19b49e488f0000004c84.pdf"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "永豐銀行",
    "Me Card"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 0.666,
     "label": "0.666% 無上限"
    },
    "overseas": {
     "rate": 0.666,
     "label": "0.666% 無上限"
    }
   },
   "rules": [],
   "notes": [],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "id": "sinopac-mecard",
   "bank": "永豐銀行",
   "name": "Me Card",
   "sourceUrls": [
    "https://bank.sinopac.com/sinopacBT/personal/credit-card/introduction/bankcard/me-card.html"
   ],
   "perks": [
    {
     "id": "sinopac-ins",
     "type": "travel_insurance",
     "title": "旅行平安險與旅行不便險",
     "detail": "旅平險依卡等：御璽／鈦金／晶緻卡 2,000 萬、白金／金／普卡 500 萬；班機延誤白金卡以下 7,000、其他 1 萬",
     "tier": "永豐信用卡（依卡等）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://bank.sinopac.com/sinopacBT/personal/credit-card/card-right/travel.html",
      "https://bank.sinopac.com/upload/sinopac/fileResources/19b49e488f0000004c84.pdf"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "永豐銀行",
    "永豐財富無限卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {},
   "rules": [],
   "notes": [
    "官網標示「現金回饋最高 1.68% 無上限」並列 0.68%／1.2%／1.68% 級距，條件未能確認，未列入。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "僅列名",
   "id": "sinopac-wealth-inf",
   "bank": "永豐銀行",
   "name": "永豐財富無限卡",
   "sourceUrls": [
    "https://bank.sinopac.com/sinopacBT/personal/credit-card/introduction/bankcard/wealth-unlimite-card.html"
   ],
   "perks": [
    {
     "id": "sinopac-ins",
     "type": "travel_insurance",
     "title": "旅行平安險與旅行不便險",
     "detail": "旅平險 5,000 萬、全程旅平險 1,000 萬；班機延誤每人 1 萬",
     "tier": "無限卡",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://bank.sinopac.com/sinopacBT/personal/credit-card/card-right/travel.html",
      "https://bank.sinopac.com/upload/sinopac/fileResources/19b49e488f0000004c84.pdf"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "sinopac-wealth-city",
     "type": "parking",
     "sub": "city",
     "title": "財富無限卡市區停車",
     "detail": "當月 10 次，每日 1 次、每次 2 小時（永傳會員升級為 30 次、每次最多 4 小時）",
     "tier": "永豐財富無限卡",
     "conditions": [
      "前月帳單財富無限卡新增一般消費 NT$10,000"
     ],
     "quota": "每卡戶每日 1 次、每月最多 30 次",
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://bank.sinopac.com/sinopacBT/personal/credit-card/introduction/bankcard/wealth-unlimite-card.html"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple",
     "lots": [
      "中興嘟嘟房",
      "台灣聯通"
     ]
    },
    {
     "id": "sinopac-wealth-transfer",
     "type": "airport",
     "sub": "transfer",
     "title": "國際機場接送",
     "detail": "永傳會員最高 6 次；前一年度一般消費達門檻最高 4 次免費機場接送",
     "tier": "永豐財富無限卡",
     "conditions": [
      "使用前須以本卡刷機票或團費達門檻",
      "國定連續假日需加價"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://bank.sinopac.com/sinopacBT/personal/credit-card/introduction/bankcard/wealth-unlimite-card.html"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "sinopac-wealth-hsr",
     "type": "hsr",
     "title": "高鐵商務車廂升等",
     "detail": "限量升等商務車廂；本優惠 2026/12/31 屆期，2027/1/1 起不再提供",
     "tier": "永豐財富無限卡",
     "conditions": [
      "限高鐵窗口、網路訂票、T-EX App 購買標準車廂對號座",
      "當月使用完畢"
     ],
     "end": "2026-12-31",
     "sourceUrls": [
      "https://bank.sinopac.com/sinopacBT/personal/credit-card/introduction/bankcard/wealth-unlimite-card.html"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "sinopac-air",
     "type": "airport",
     "sub": "parking",
     "title": "機場外圍停車",
     "detail": "不限次數，每次最長 10 天",
     "tier": "永豐財富無限卡",
     "conditions": [
      "以該卡支付本人出國機票全額或 80% 以上團費，單筆滿 NT$20,000（永傳／永富世界卡 NT$15,000），刷卡後 90 天內使用；需持實體卡進出場過卡"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://bank.sinopac.com/sinopacBT/personal/credit-card/card-right/airport-parking.html"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex",
     "lots": [
      "桃園機場：大園出國停車場",
      "桃園機場：連統出國停車場",
      "高雄機場：大程國際停車場"
     ]
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "永豐銀行",
    "永豐世界卡／永富世界卡／永傳世界卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {},
   "rules": [],
   "notes": [
    "官網列「1.2% 現金回饋」（世界卡）與「最高 6% 刷卡金」（永富），適用範圍未能確認，未列入。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "僅列名",
   "id": "sinopac-world",
   "bank": "永豐銀行",
   "name": "永豐世界卡／永富世界卡／永傳世界卡",
   "sourceUrls": [
    "https://bank.sinopac.com/sinopacBT/personal/credit-card/introduction/bankcard/word-card.html",
    "https://bank.sinopac.com/sinopacBT/personal/credit-card/introduction/bankcard/WBFU.html",
    "https://bank.sinopac.com/sinopacBT/personal/credit-card/introduction/bankcard/WBCH.html"
   ],
   "perks": [
    {
     "id": "sinopac-ins",
     "type": "travel_insurance",
     "title": "旅行平安險與旅行不便險",
     "detail": "旅平險 3,500 萬；班機延誤每人 1 萬",
     "tier": "世界卡",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://bank.sinopac.com/sinopacBT/personal/credit-card/card-right/travel.html",
      "https://bank.sinopac.com/upload/sinopac/fileResources/19b49e488f0000004c84.pdf"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "sinopac-air",
     "type": "airport",
     "sub": "parking",
     "title": "機場外圍停車",
     "detail": "一年 3 次，每次最長 7 天",
     "tier": "永豐銀行世界卡",
     "conditions": [
      "以該卡支付本人出國機票全額或 80% 以上團費，單筆滿 NT$20,000（永傳／永富世界卡 NT$15,000），刷卡後 90 天內使用；需持實體卡進出場過卡"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://bank.sinopac.com/sinopacBT/personal/credit-card/card-right/airport-parking.html"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex",
     "lots": [
      "桃園機場：大園出國停車場",
      "桃園機場：連統出國停車場",
      "高雄機場：大程國際停車場"
     ]
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "永豐銀行",
    "夢行卡（商務鈦金）"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {},
   "rules": [],
   "notes": [
    "官網：國內／國外消費最高 4% 現金回饋，條件未取得。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "僅列名",
   "id": "sinopac-dream",
   "bank": "永豐銀行",
   "name": "夢行卡（商務鈦金）",
   "sourceUrls": [
    "https://bank.sinopac.com/sinopacBT/personal/credit-card/introduction/bankcard/excellence-business-card.html"
   ],
   "perks": [
    {
     "id": "sinopac-ins",
     "type": "travel_insurance",
     "title": "旅行平安險與旅行不便險",
     "detail": "旅平險 2,000 萬；班機延誤每人 1 萬",
     "tier": "鈦金商務卡",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://bank.sinopac.com/sinopacBT/personal/credit-card/card-right/travel.html",
      "https://bank.sinopac.com/upload/sinopac/fileResources/19b49e488f0000004c84.pdf"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "華南銀行",
    "Love系列卡（LOVE晶緻悠遊聯名卡）"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {},
   "rules": [],
   "notes": [
    "官網：一般消費最高 2% 現金回饋、自動加值 10%，條件未取得。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "僅列名",
   "id": "hncb-love",
   "bank": "華南銀行",
   "name": "Love系列卡（LOVE晶緻悠遊聯名卡）",
   "sourceUrls": [
    "https://card.hncb.com.tw/wps/portal/HNCB/card/introduce/bonus_feedback_card/card_love_easy"
   ],
   "perks": [
    {
     "id": "hncb-ins",
     "type": "travel_insurance",
     "title": "旅遊綜合保險（旅平險／不便險）",
     "detail": "旅平險依卡等：普卡／金卡 500 萬、國旅金卡／COMBO 金卡 1,250 萬、御璽／鈦金／晶緻／白金卡 2,000 萬、無限／世界卡 2,500 萬、臺灣大學無限卡等 5,000 萬",
     "tier": "華南信用卡（依卡等）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "sourceUrls": [
      "https://www.hncb.com.tw/wps/portal/HNCB/card/benefit/card/travel_insurance"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "華南銀行",
    "臺灣大學卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 0.8,
     "label": "國內 0.8%～1%（以 0.8% 估）"
    },
    "overseas": {
     "rate": 1.5,
     "label": "海外 1.5%～2%（以 1.5% 估）"
    }
   },
   "rules": [],
   "notes": [
    "官網：國內 0.8%～1%、海外 1.5%～2%，級距條件未取得，以下限估算。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "id": "hncb-ntu",
   "bank": "華南銀行",
   "name": "臺灣大學卡",
   "sourceUrls": [
    "https://card.hncb.com.tw/wps/portal/HNCB/card/introduce/collabcard/card_ntu_cobrand"
   ],
   "perks": [
    {
     "id": "hncb-ins",
     "type": "travel_insurance",
     "title": "旅遊綜合保險（旅平險／不便險）",
     "detail": "旅平險依卡等：普卡／金卡 500 萬、國旅金卡／COMBO 金卡 1,250 萬、御璽／鈦金／晶緻／白金卡 2,000 萬、無限／世界卡 2,500 萬、臺灣大學無限卡等 5,000 萬",
     "tier": "華南信用卡（依卡等）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "sourceUrls": [
      "https://www.hncb.com.tw/wps/portal/HNCB/card/benefit/card/travel_insurance"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "華南銀行",
    "嘟嘟房聯名卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {},
   "rules": [
    {
     "cats": [
      "parking"
     ],
     "rate": 2.5,
     "cap": null,
     "label": "指定通路（嘟嘟房等）2.5%",
     "note": "官網載明有回饋上限，數字未取得。"
    }
   ],
   "notes": [
    "一般消費為紅利點數。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "部分規則",
   "id": "hncb-dudu",
   "bank": "華南銀行",
   "name": "嘟嘟房聯名卡",
   "sourceUrls": [
    "https://card.hncb.com.tw/wps/portal/HNCB/card/introduce/collabcard/card_dudu_cobrand"
   ],
   "perks": [
    {
     "id": "hncb-ins",
     "type": "travel_insurance",
     "title": "旅遊綜合保險（旅平險／不便險）",
     "detail": "旅平險依卡等：普卡／金卡 500 萬、國旅金卡／COMBO 金卡 1,250 萬、御璽／鈦金／晶緻／白金卡 2,000 萬、無限／世界卡 2,500 萬、臺灣大學無限卡等 5,000 萬",
     "tier": "華南信用卡（依卡等）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "sourceUrls": [
      "https://www.hncb.com.tw/wps/portal/HNCB/card/benefit/card/travel_insurance"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "hncb-dudu-cobrand",
     "type": "parking",
     "sub": "city",
     "title": "嘟嘟房臨時停車費8折優惠",
     "detail": "嘟嘟房臨時停車費8折優惠",
     "tier": "嘟嘟房聯名卡",
     "conditions": [
      "每月當期帳單累積一般消費達1,500元",
      "正、附卡每日及每月停車上限次數採分別計算，每日進出場限以3次為限，每月進出場限以30次為限",
      "超出次數部份或未符合當期帳單一般消費者，本行將以信用卡帳務處理方式於次期帳單收回當次額外1折優惠"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.hncb.com.tw/wps/portal/HNCB/card/introduce/collabcard/card_dudu_cobrand"
     ],
     "lastVerified": "2026-12-08",
     "complexity": "simple"
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "華南銀行",
    "COMBO Life卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "insurance": {
     "rate": 1,
     "label": "繳保費 1%（0.8% 現金＋0.2% 紅利）"
    }
   },
   "rules": [],
   "notes": [
    "一般消費紅利 25 元 1 點，點數價值未公告。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "點數制",
   "id": "hncb-combo",
   "bank": "華南銀行",
   "name": "COMBO Life卡",
   "basePoints": "一般消費 25 元 1 點",
   "sourceUrls": [
    "https://card.hncb.com.tw/wps/portal/HNCB/card/introduce/othercard/card_combo"
   ],
   "perks": [
    {
     "id": "hncb-ins",
     "type": "travel_insurance",
     "title": "旅遊綜合保險（旅平險／不便險）",
     "detail": "旅平險依卡等：普卡／金卡 500 萬、國旅金卡／COMBO 金卡 1,250 萬、御璽／鈦金／晶緻／白金卡 2,000 萬、無限／世界卡 2,500 萬、臺灣大學無限卡等 5,000 萬",
     "tier": "華南信用卡（依卡等）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "sourceUrls": [
      "https://www.hncb.com.tw/wps/portal/HNCB/card/benefit/card/travel_insurance"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "凱基銀行",
    "凱基現金回饋卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 0.7,
     "label": "國內一般消費 0.7% 刷卡金"
    },
    "overseas": {
     "rate": 2,
     "label": "國外消費（含國外網站）2%"
    }
   },
   "rules": [],
   "notes": [],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "id": "kgi-cashback",
   "bank": "凱基銀行",
   "name": "凱基現金回饋卡",
   "sourceUrls": [
    "https://www.kgibank.com.tw/zh-tw/personal/credit-card/list/cash-back-card"
   ],
   "perks": [
    {
     "id": "kgi-ins",
     "type": "travel_insurance",
     "title": "旅行平安險與旅遊不便險",
     "detail": "旅平險依卡等：御璽／鈦金卡 2,000 萬、白金／金卡 800 萬；班機延誤 1 萬（白金／金卡 7,000）",
     "tier": "凱基信用卡（依卡等）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.kgibank.com.tw/zh-tw/personal/credit-card/insurance-benefit"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "凱基銀行",
    "凱基人壽卡（無限／御璽）"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 1,
     "label": "國內一般消費 1% 刷卡金"
    },
    "overseas": {
     "rate": 1,
     "label": "國外消費 1%"
    }
   },
   "rules": [],
   "notes": [],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "id": "kgi-life-inf",
   "bank": "凱基銀行",
   "name": "凱基人壽卡（無限／御璽）",
   "sourceUrls": [
    "https://www.kgibank.com.tw/zh-tw/personal/credit-card/list/kgi-life-insurance-visa-infinite-card",
    "https://www.kgibank.com.tw/zh-tw/personal/credit-card/list/kgi-life-insurance-visa-signature-card"
   ],
   "perks": [
    {
     "id": "kgi-ins",
     "type": "travel_insurance",
     "title": "旅行平安險與旅遊不便險",
     "detail": "旅平險依卡等：御璽／鈦金卡 2,000 萬、白金／金卡 800 萬；班機延誤 1 萬（白金／金卡 7,000）",
     "tier": "凱基信用卡（依卡等）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.kgibank.com.tw/zh-tw/personal/credit-card/insurance-benefit"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "kgi-city",
     "type": "parking",
     "sub": "city",
     "title": "免費市區停車",
     "detail": "每月最多 10 次，每次 2 小時",
     "tier": "凱基人壽無限卡",
     "conditions": [
      "正、附卡當期帳單各別新增一般消費 NT$10,000，次月每日 1 次（部分場站不適用）"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.kgibank.com.tw/zh-tw/personal/credit-card/urbanparking"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex",
     "lots": [
      "中興嘟嘟房",
      "台灣聯通"
     ]
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "凱基銀行",
    "魔FUN悠遊御璽卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 0.5,
     "label": "國內外一般消費 0.5% 現金點"
    },
    "overseas": {
     "rate": 0.5,
     "label": "國內外一般消費 0.5%"
    }
   },
   "rules": [],
   "notes": [
    "連鎖影城、線上影音最高 50% 等加碼未列入。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "id": "kgi-morefun",
   "bank": "凱基銀行",
   "name": "魔FUN悠遊御璽卡",
   "sourceUrls": [
    "https://www.kgibank.com.tw/zh-tw/personal/credit-card/list/more-fun-visa-signature-card"
   ],
   "perks": [
    {
     "id": "kgi-ins",
     "type": "travel_insurance",
     "title": "旅行平安險與旅遊不便險",
     "detail": "旅平險依卡等：御璽／鈦金卡 2,000 萬、白金／金卡 800 萬；班機延誤 1 萬（白金／金卡 7,000）",
     "tier": "凱基信用卡（依卡等）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.kgibank.com.tw/zh-tw/personal/credit-card/insurance-benefit"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "凱基銀行",
    "凱基無限卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {},
   "rules": [],
   "notes": [
    "官網列「1%／2%／最高 2% 刷卡金無上限」，國內外對應未能確認，未列入。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "僅列名",
   "id": "kgi-infinite",
   "bank": "凱基銀行",
   "name": "凱基無限卡",
   "sourceUrls": [
    "https://www.kgibank.com.tw/zh-tw/personal/credit-card/list/visa-infinite-card"
   ],
   "perks": [
    {
     "id": "kgi-inf-perks",
     "type": "airport",
     "sub": "lounge",
     "title": "U.First 全球貴賓室與機場接送",
     "detail": "依財管會員等級提供 U.First 貴賓室與機場接送次數",
     "tier": "凱基銀行無限卡",
     "conditions": [
      "依正卡持卡人財管個人會員等級"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.kgibank.com.tw/zh-tw/personal/credit-card/list/visa-infinite-card"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "kgi-inf-dining",
     "type": "dining",
     "title": "五星美饌兩人同行一人免費",
     "detail": "指定餐廳兩人同行一人免費；日本米其林專屬套餐 92 折",
     "tier": "凱基銀行無限卡",
     "conditions": [],
     "quota": "正附卡合計每月 1 次",
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.kgibank.com.tw/zh-tw/personal/credit-card/list/visa-infinite-card"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "kgi-inf-hotel",
     "type": "hotel",
     "title": "國內精選飯店平日優惠價",
     "detail": "國內精選飯店平日優惠價",
     "tier": "凱基銀行無限卡",
     "conditions": [
      "指定飯店名單見官網"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.kgibank.com.tw/zh-tw/personal/credit-card/list/visa-infinite-card"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "kgi-inf-ins",
     "type": "travel_insurance",
     "title": "旅遊平安險最高 5,000 萬",
     "detail": "旅遊平安險最高 NT$5,000 萬",
     "tier": "凱基銀行無限卡",
     "conditions": [
      "需以該卡支付公共運輸票款或團費"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.kgibank.com.tw/zh-tw/personal/credit-card/list/visa-infinite-card"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple"
    },
    {
     "id": "kgi-city",
     "type": "parking",
     "sub": "city",
     "title": "免費市區停車",
     "detail": "每月最多 31 次，每次 3 小時",
     "tier": "凱基銀行無限卡（Private／Diamond 會員）",
     "conditions": [
      "正、附卡當期帳單各別新增一般消費 NT$10,000，次月每日 1 次（部分場站不適用）"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.kgibank.com.tw/zh-tw/personal/credit-card/urbanparking"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex",
     "lots": [
      "中興嘟嘟房",
      "台灣聯通"
     ]
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "凱基銀行",
    "雙幣哩程卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {},
   "rules": [],
   "notes": [
    "官網頁面未擷取到哩程比例（可能為 JS 或圖片），待補。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "僅列名",
   "id": "kgi-dualmiles",
   "bank": "凱基銀行",
   "name": "雙幣哩程卡",
   "sourceUrls": [
    "https://www.kgibank.com.tw/zh-tw/personal/credit-card/list/dual-currency-mileage-credit-card"
   ],
   "perks": [
    {
     "id": "kgi-ins",
     "type": "travel_insurance",
     "title": "旅行平安險與旅遊不便險",
     "detail": "旅平險依卡等：御璽／鈦金卡 2,000 萬、白金／金卡 800 萬；班機延誤 1 萬（白金／金卡 7,000）",
     "tier": "凱基信用卡（依卡等）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.kgibank.com.tw/zh-tw/personal/credit-card/insurance-benefit"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "彰化銀行",
    "彰銀VISA無限卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 0.8,
     "label": "國內一般消費 0.8%"
    },
    "overseas": {
     "rate": 1.8,
     "label": "國外一般消費 1.8%"
    }
   },
   "rules": [],
   "notes": [],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "id": "chb-infinite",
   "bank": "彰化銀行",
   "name": "彰銀VISA無限卡",
   "sourceUrls": [
    "https://www.bankchb.com/frontend/mashup.jsp?funcId=f0f6e5d215",
    "https://www.bankchb.com/frontend/mashup.jsp?funcId=de50b7fa15"
   ],
   "perks": [
    {
     "id": "chb-top-city",
     "type": "parking",
     "sub": "city",
     "title": "頂級卡市區停車",
     "detail": "前月一般消費 1 萬享每次 1 小時、2 萬享 2 小時、3 萬享 3 小時免費停車",
     "tier": "VISA 無限卡、mastercard 世界卡、馬偕認同卡（世界商務）",
     "conditions": [
      "前月新增一般消費達門檻（正附卡合併）",
      "每戶每日 1 次"
     ],
     "quota": "當月最多 10 次",
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.bankchb.com/chb_2a_resource/leap_do/gallery/1767062242845/2025%E5%BD%B0%E5%8C%96%E9%8A%80%E8%A1%8C%E9%A0%82%E7%B4%9A%E5%8D%A1%E5%8D%A1%E5%8F%8B%E9%99%84%E5%8A%A0%E6%9C%8D%E5%8B%99%E6%9A%A8%E4%BD%BF%E7%94%A8%E9%A0%88%E7%9F%A5-%E9%A0%82%E7%B4%9A115-1.pdf"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple",
     "lots": [
      "台灣聯通",
      "ViVi PARK"
     ]
    },
    {
     "id": "chb-top-transfer",
     "type": "airport",
     "sub": "transfer",
     "title": "頂級卡機場接送",
     "detail": "刷機票全額或團費 8 成單筆 2.5 萬可換 1 次、5 萬換 2 次指定區域單程接或送；年度一般消費 80 萬再加贈最多 4 次",
     "tier": "VISA 無限卡、mastercard 世界卡、馬偕認同卡（世界商務）",
     "conditions": [
      "限持卡人本人",
      "需事先預約",
      "指定區域外需補差價"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.bankchb.com/chb_2a_resource/leap_do/gallery/1767062242845/2025%E5%BD%B0%E5%8C%96%E9%8A%80%E8%A1%8C%E9%A0%82%E7%B4%9A%E5%8D%A1%E5%8D%A1%E5%8F%8B%E9%99%84%E5%8A%A0%E6%9C%8D%E5%8B%99%E6%9A%A8%E4%BD%BF%E7%94%A8%E9%A0%88%E7%9F%A5-%E9%A0%82%E7%B4%9A115-1.pdf"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "chb-top-hsr",
     "type": "hsr",
     "title": "頂級卡高鐵接送",
     "detail": "當月旅遊通路刷卡累計 1 萬元，6 個月內享指定區域 15 公里內免費單程高鐵接或送 1 次",
     "tier": "VISA 無限卡、mastercard 世界卡、馬偕認同卡（世界商務）",
     "conditions": [
      "限持卡人本人"
     ],
     "quota": "每歸戶每年 4 次（正附卡合併）",
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.bankchb.com/chb_2a_resource/leap_do/gallery/1767062242845/2025%E5%BD%B0%E5%8C%96%E9%8A%80%E8%A1%8C%E9%A0%82%E7%B4%9A%E5%8D%A1%E5%8D%A1%E5%8F%8B%E9%99%84%E5%8A%A0%E6%9C%8D%E5%8B%99%E6%9A%A8%E4%BD%BF%E7%94%A8%E9%A0%88%E7%9F%A5-%E9%A0%82%E7%B4%9A115-1.pdf"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple"
    },
    {
     "id": "chb-top-lounge",
     "type": "airport",
     "sub": "lounge",
     "title": "頂級卡機場貴賓室",
     "detail": "刷機票全額或團費 8 成單筆 2.5 萬可換 1 人次、5 萬換 2 人次；年度一般消費 80 萬再加贈最多 4 人次",
     "tier": "VISA 無限卡、mastercard 世界卡、馬偕認同卡（世界商務）",
     "conditions": [
      "限持卡人本人"
     ],
     "quota": "每歸戶 2 人次＋加碼最多 4 人次",
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.bankchb.com/chb_2a_resource/leap_do/gallery/1767062242845/2025%E5%BD%B0%E5%8C%96%E9%8A%80%E8%A1%8C%E9%A0%82%E7%B4%9A%E5%8D%A1%E5%8D%A1%E5%8F%8B%E9%99%84%E5%8A%A0%E6%9C%8D%E5%8B%99%E6%9A%A8%E4%BD%BF%E7%94%A8%E9%A0%88%E7%9F%A5-%E9%A0%82%E7%B4%9A115-1.pdf"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple"
    },
    {
     "id": "chb-road",
     "type": "other",
     "sub": "roadside",
     "title": "汽車道路救援",
     "detail": "白金卡等級以上，前月新增一般消費滿 NT$5,000 享一次免費道路救援",
     "tier": "白金卡等級（含）以上",
     "conditions": [
      "需提前登錄車牌號碼",
      "限行駛中車輛"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.bankchb.com/chb_2a_resource/leap_do/gallery/1767062242845/2025%E5%BD%B0%E5%8C%96%E9%8A%80%E8%A1%8C%E9%A0%82%E7%B4%9A%E5%8D%A1%E5%8D%A1%E5%8F%8B%E9%99%84%E5%8A%A0%E6%9C%8D%E5%8B%99%E6%9A%A8%E4%BD%BF%E7%94%A8%E9%A0%88%E7%9F%A5-%E9%A0%82%E7%B4%9A115-1.pdf"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple"
    },
    {
     "id": "chb-ins",
     "type": "travel_insurance",
     "title": "信用卡綜合保險（旅平險等）",
     "detail": "以承保信用卡支付全部公共運輸工具票款或 80% 以上團費，持卡人與配偶、未滿 25 歲未婚子女享保障；保額依卡等",
     "tier": "VISA 無限卡、mastercard 世界卡、馬偕認同卡（世界商務）",
     "conditions": [
      "需以該卡支付公共運輸票款或 80% 以上團費"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.bankchb.com/chb_2a_resource/leap_do/gallery/1767062242845/2025%E5%BD%B0%E5%8C%96%E9%8A%80%E8%A1%8C%E9%A0%82%E7%B4%9A%E5%8D%A1%E5%8D%A1%E5%8F%8B%E9%99%84%E5%8A%A0%E6%9C%8D%E5%8B%99%E6%9A%A8%E4%BD%BF%E7%94%A8%E9%A0%88%E7%9F%A5-%E9%A0%82%E7%B4%9A115-1.pdf"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "彰化銀行",
    "彰銀MasterCard世界卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 0.8,
     "label": "國內一般消費 0.8%"
    },
    "overseas": {
     "rate": 0.8,
     "label": "國外一般消費 0.8%"
    }
   },
   "rules": [],
   "notes": [],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "id": "chb-world",
   "bank": "彰化銀行",
   "name": "彰銀MasterCard世界卡",
   "sourceUrls": [
    "https://www.bankchb.com/frontend/mashup.jsp?funcId=1b99b30a15",
    "https://www.bankchb.com/frontend/mashup.jsp?funcId=de50b7fa15"
   ],
   "perks": [
    {
     "id": "chb-top-city",
     "type": "parking",
     "sub": "city",
     "title": "頂級卡市區停車",
     "detail": "前月一般消費 1 萬享每次 1 小時、2 萬享 2 小時、3 萬享 3 小時免費停車",
     "tier": "VISA 無限卡、mastercard 世界卡、馬偕認同卡（世界商務）",
     "conditions": [
      "前月新增一般消費達門檻（正附卡合併）",
      "每戶每日 1 次"
     ],
     "quota": "當月最多 10 次",
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.bankchb.com/chb_2a_resource/leap_do/gallery/1767062242845/2025%E5%BD%B0%E5%8C%96%E9%8A%80%E8%A1%8C%E9%A0%82%E7%B4%9A%E5%8D%A1%E5%8D%A1%E5%8F%8B%E9%99%84%E5%8A%A0%E6%9C%8D%E5%8B%99%E6%9A%A8%E4%BD%BF%E7%94%A8%E9%A0%88%E7%9F%A5-%E9%A0%82%E7%B4%9A115-1.pdf"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple",
     "lots": [
      "台灣聯通",
      "ViVi PARK"
     ]
    },
    {
     "id": "chb-top-transfer",
     "type": "airport",
     "sub": "transfer",
     "title": "頂級卡機場接送",
     "detail": "刷機票全額或團費 8 成單筆 2.5 萬可換 1 次、5 萬換 2 次指定區域單程接或送；年度一般消費 80 萬再加贈最多 4 次",
     "tier": "VISA 無限卡、mastercard 世界卡、馬偕認同卡（世界商務）",
     "conditions": [
      "限持卡人本人",
      "需事先預約",
      "指定區域外需補差價"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.bankchb.com/chb_2a_resource/leap_do/gallery/1767062242845/2025%E5%BD%B0%E5%8C%96%E9%8A%80%E8%A1%8C%E9%A0%82%E7%B4%9A%E5%8D%A1%E5%8D%A1%E5%8F%8B%E9%99%84%E5%8A%A0%E6%9C%8D%E5%8B%99%E6%9A%A8%E4%BD%BF%E7%94%A8%E9%A0%88%E7%9F%A5-%E9%A0%82%E7%B4%9A115-1.pdf"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "chb-top-hsr",
     "type": "hsr",
     "title": "頂級卡高鐵接送",
     "detail": "當月旅遊通路刷卡累計 1 萬元，6 個月內享指定區域 15 公里內免費單程高鐵接或送 1 次",
     "tier": "VISA 無限卡、mastercard 世界卡、馬偕認同卡（世界商務）",
     "conditions": [
      "限持卡人本人"
     ],
     "quota": "每歸戶每年 4 次（正附卡合併）",
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.bankchb.com/chb_2a_resource/leap_do/gallery/1767062242845/2025%E5%BD%B0%E5%8C%96%E9%8A%80%E8%A1%8C%E9%A0%82%E7%B4%9A%E5%8D%A1%E5%8D%A1%E5%8F%8B%E9%99%84%E5%8A%A0%E6%9C%8D%E5%8B%99%E6%9A%A8%E4%BD%BF%E7%94%A8%E9%A0%88%E7%9F%A5-%E9%A0%82%E7%B4%9A115-1.pdf"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple"
    },
    {
     "id": "chb-top-lounge",
     "type": "airport",
     "sub": "lounge",
     "title": "頂級卡機場貴賓室",
     "detail": "刷機票全額或團費 8 成單筆 2.5 萬可換 1 人次、5 萬換 2 人次；年度一般消費 80 萬再加贈最多 4 人次",
     "tier": "VISA 無限卡、mastercard 世界卡、馬偕認同卡（世界商務）",
     "conditions": [
      "限持卡人本人"
     ],
     "quota": "每歸戶 2 人次＋加碼最多 4 人次",
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.bankchb.com/chb_2a_resource/leap_do/gallery/1767062242845/2025%E5%BD%B0%E5%8C%96%E9%8A%80%E8%A1%8C%E9%A0%82%E7%B4%9A%E5%8D%A1%E5%8D%A1%E5%8F%8B%E9%99%84%E5%8A%A0%E6%9C%8D%E5%8B%99%E6%9A%A8%E4%BD%BF%E7%94%A8%E9%A0%88%E7%9F%A5-%E9%A0%82%E7%B4%9A115-1.pdf"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple"
    },
    {
     "id": "chb-road",
     "type": "other",
     "sub": "roadside",
     "title": "汽車道路救援",
     "detail": "白金卡等級以上，前月新增一般消費滿 NT$5,000 享一次免費道路救援",
     "tier": "白金卡等級（含）以上",
     "conditions": [
      "需提前登錄車牌號碼",
      "限行駛中車輛"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.bankchb.com/chb_2a_resource/leap_do/gallery/1767062242845/2025%E5%BD%B0%E5%8C%96%E9%8A%80%E8%A1%8C%E9%A0%82%E7%B4%9A%E5%8D%A1%E5%8D%A1%E5%8F%8B%E9%99%84%E5%8A%A0%E6%9C%8D%E5%8B%99%E6%9A%A8%E4%BD%BF%E7%94%A8%E9%A0%88%E7%9F%A5-%E9%A0%82%E7%B4%9A115-1.pdf"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple"
    },
    {
     "id": "chb-ins",
     "type": "travel_insurance",
     "title": "信用卡綜合保險（旅平險等）",
     "detail": "以承保信用卡支付全部公共運輸工具票款或 80% 以上團費，持卡人與配偶、未滿 25 歲未婚子女享保障；保額依卡等",
     "tier": "VISA 無限卡、mastercard 世界卡、馬偕認同卡（世界商務）",
     "conditions": [
      "需以該卡支付公共運輸票款或 80% 以上團費"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.bankchb.com/chb_2a_resource/leap_do/gallery/1767062242845/2025%E5%BD%B0%E5%8C%96%E9%8A%80%E8%A1%8C%E9%A0%82%E7%B4%9A%E5%8D%A1%E5%8D%A1%E5%8F%8B%E9%99%84%E5%8A%A0%E6%9C%8D%E5%8B%99%E6%9A%A8%E4%BD%BF%E7%94%A8%E9%A0%88%E7%9F%A5-%E9%A0%82%E7%B4%9A115-1.pdf"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "彰化銀行",
    "彰銀馬偕認同卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 1,
     "label": "國內一般消費 1%"
    },
    "overseas": {
     "rate": 3,
     "label": "國外一般消費 3%"
    }
   },
   "rules": [],
   "notes": [],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "id": "chb-mackay",
   "bank": "彰化銀行",
   "name": "彰銀馬偕認同卡",
   "sourceUrls": [
    "https://www.bankchb.com/frontend/mashup.jsp?funcId=84fdc35817",
    "https://www.bankchb.com/frontend/mashup.jsp?funcId=de50b7fa15"
   ],
   "perks": []
  },
  {
   "tagline": "",
   "keywords": [
    "彰化銀行",
    "彰銀商旅御璽Fun心卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 0.6,
     "label": "國內一般消費 0.6%"
    },
    "overseas": {
     "rate": 1.5,
     "label": "國外一般消費 1.5%"
    }
   },
   "rules": [],
   "notes": [],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "id": "chb-fun",
   "bank": "彰化銀行",
   "name": "彰銀商旅御璽Fun心卡",
   "sourceUrls": [
    "https://www.bankchb.com/frontend/mashup.jsp?funcId=d00fac3d15",
    "https://www.bankchb.com/frontend/mashup.jsp?funcId=de50b7fa15"
   ],
   "perks": []
  },
  {
   "tagline": "",
   "keywords": [
    "彰化銀行",
    "彰銀商務御璽卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 0.6,
     "label": "國內一般消費 0.6%"
    },
    "overseas": {
     "rate": 1.5,
     "label": "國外一般消費 1.5%"
    }
   },
   "rules": [],
   "notes": [],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "id": "chb-bizsig",
   "bank": "彰化銀行",
   "name": "彰銀商務御璽卡",
   "sourceUrls": [
    "https://www.bankchb.com/frontend/mashup.jsp?funcId=6e29a19a15",
    "https://www.bankchb.com/frontend/mashup.jsp?funcId=de50b7fa15"
   ],
   "perks": []
  },
  {
   "tagline": "",
   "keywords": [
    "陽信銀行",
    "陽信VISA曜晶卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "陽信現金紅利點數（1點＝1元）",
   "base": {
    "domestic": {
     "rate": 0.6,
     "label": "國內 0.6%"
    },
    "overseas": {
     "rate": 2.5,
     "label": "國外 2.5%"
    }
   },
   "rules": [],
   "notes": [
    "官網另列國外最高 3.1%，條件未取得。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "bank": "陽信銀行",
   "id": "sunny-crystal",
   "name": "陽信VISA曜晶卡",
   "sourceUrls": [
    "https://www.sunnybank.com.tw/net/Page/Tmenu/503"
   ],
   "perks": []
  },
  {
   "tagline": "",
   "keywords": [
    "陽信銀行",
    "陽信JCB晶緻卡（原JCB哆啦A夢晶緻卡）"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "陽信現金紅利點數（1點＝1元）",
   "base": {
    "domestic": {
     "rate": 1,
     "label": "基本回饋 1% 無上限"
    },
    "overseas": {
     "rate": 1,
     "label": "基本回饋 1% 無上限"
    }
   },
   "rules": [
    {
     "cats": [
      "japan"
     ],
     "rate": 3,
     "uncapped": 3,
     "label": "日本消費 3%（基本 1%＋加碼 2% 無上限）",
     "note": "官網另有日本指定藥妝加碼 7%（活動上限 200 點）及韓國、泰國加碼，活動期間未取得，未列入。"
    }
   ],
   "notes": [
    "綁定四大行動支付及外送平台加碼 4%（合計 5%），上限未取得，未列入。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "部分規則",
   "bank": "陽信銀行",
   "id": "sunny-jcb",
   "name": "陽信JCB晶緻卡（原JCB哆啦A夢晶緻卡）",
   "sourceUrls": [
    "https://www.sunnybank.com.tw/net/Page/Tmenu/500"
   ],
   "perks": []
  },
  {
   "tagline": "",
   "keywords": [
    "陽信銀行",
    "彭大家族聯名晶緻卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "陽信現金紅利點數（1點＝1元）",
   "base": {
    "domestic": {
     "rate": 1,
     "label": "基本回饋 1% 無上限"
    },
    "overseas": {
     "rate": 1,
     "label": "基本回饋 1% 無上限"
    }
   },
   "rules": [
    {
     "cats": [
      "japan"
     ],
     "rate": 3,
     "uncapped": 3,
     "label": "日本消費 3%（基本 1%＋加碼 2% 無上限）",
     "note": "官網另有日本指定藥妝加碼 7%（活動上限 200 點）及韓國、泰國加碼，活動期間未取得，未列入。"
    }
   ],
   "notes": [
    "行動支付及外送加碼 4%，上限未取得，未列入。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "部分規則",
   "bank": "陽信銀行",
   "id": "sunny-penda",
   "name": "彭大家族聯名晶緻卡",
   "sourceUrls": [
    "https://www.sunnybank.com.tw/net/Page/Tmenu/498"
   ],
   "perks": []
  },
  {
   "tagline": "",
   "keywords": [
    "陽信銀行",
    "陽信一卡通聯名鈦金卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "陽信現金紅利點數（1點＝1元）",
   "base": {
    "domestic": {
     "rate": 1.1,
     "label": "國內 1.1%（基本 0.5%＋加碼 0.6%）無上限"
    }
   },
   "rules": [],
   "notes": [
    "國內餐飲／指定通路加碼 3.9%（官網分別寫每月上限 200 點與 300 點，無法確認），未列入。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "bank": "陽信銀行",
   "id": "sunny-ipass",
   "name": "陽信一卡通聯名鈦金卡",
   "sourceUrls": [
    "https://www.sunnybank.com.tw/net/Page/Tmenu/501"
   ],
   "perks": []
  },
  {
   "tagline": "",
   "keywords": [
    "陽信銀行",
    "陽信MasterCard鈦金卡（已不再核發新卡）"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "陽信現金紅利點數（1點＝1元）",
   "base": {
    "insurance": {
     "rate": 1.1,
     "label": "國內保險 1.1%（加碼 0.5% 每月最高 1,000 點）"
    }
   },
   "rules": [],
   "notes": [
    "已不再核發新卡。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "點數制",
   "bank": "陽信銀行",
   "id": "sunny-titanium",
   "name": "陽信MasterCard鈦金卡（已不再核發新卡）",
   "basePoints": "現金紅利點數",
   "sourceUrls": [
    "https://www.sunnybank.com.tw/net/Page/Tmenu/259"
   ],
   "perks": []
  },
  {
   "tagline": "",
   "keywords": [
    "元大銀行",
    "元大鑽金智富卡（含智富悠遊／icash／iPASS聯名）"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "鑽金紅利（現金回饋）",
   "base": {
    "domestic": {
     "rate": 1.2,
     "label": "國內一般消費 1.2% 無上限、無門檻"
    },
    "overseas": {
     "rate": 2.2,
     "label": "海外一般消費 2.2% 無上限"
    }
   },
   "rules": [],
   "notes": [
    "鑽金會員等級指定通路加碼：鑽石 +10%（每戶每年上限 NT$30,000）、翡翠 +5%（NT$8,000）、鈦金 +3%（NT$3,000），指定通路未逐項對應，未列入。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "bank": "元大銀行",
   "id": "yuanta-diamond",
   "name": "元大鑽金智富卡（含智富悠遊／icash／iPASS聯名）",
   "sourceUrls": [
    "https://www.yuantabank.com.tw/bank/creditCard/creditCard/in.do?id=475cc91b9800000322db",
    "https://www.yuantabank.com.tw/bank/creditCard/creditCard/in.do?id=68a7acff90000000d16c",
    "https://www.yuantabank.com.tw/bank/creditCard/creditCard/in.do?id=470c0634cd0000059efa",
    "https://www.yuantabank.com.tw/bank/creditCard/creditCard/in.do?id=47bfb5ba85000006ef03"
   ],
   "perks": [
    {
     "id": "yuanta-diamond-perks-city",
     "type": "parking",
     "sub": "city",
     "title": "鑽金卡免費市區停車",
     "detail": "每天 1 次 1 小時",
     "tier": "元大鑽金卡系列",
     "conditions": [
      "前月帳單新增一般消費 NT$12,888",
      "正、附卡分別計算"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.yuantabank.com.tw/bank/creditCard/creditCard/in.do?id=275bac7b2e000004dddb"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple",
     "lots": [
      "指定停車場"
     ]
    },
    {
     "id": "yuanta-diamond-road",
     "type": "other",
     "sub": "roadside",
     "title": "鑽金卡道路救援",
     "detail": "每天 1 次、50 公里內免費道路救援",
     "tier": "元大鑽金卡系列",
     "conditions": [
      "需事先登錄汽車車號",
      "前月帳單新增一般消費 NT$12,888"
     ],
     "quota": "一年最多 6 次",
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.yuantabank.com.tw/bank/creditCard/creditCard/in.do?id=275bac7b2e000004dddb"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple"
    },
    {
     "id": "yuanta-diamond-lounge",
     "type": "airport",
     "sub": "lounge",
     "title": "環亞機場貴賓室優惠價",
     "detail": "環亞機場貴賓室每人每次優惠價 NT$850",
     "tier": "元大鑽金卡系列",
     "conditions": [
      "使用前 3 個月內（含當月）刷當次出國機票或團費，單筆 NT$20,000"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.yuantabank.com.tw/bank/creditCard/creditCard/in.do?id=275bac7b2e000004dddb"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple"
    },
    {
     "id": "yuanta-diamond-air",
     "type": "airport",
     "sub": "parking",
     "title": "機場外圍停車",
     "detail": "指定停車場每次免費 5 天",
     "tier": "元大鑽金卡系列",
     "conditions": [
      "使用前 3 個月內（含當月）刷當次出國機票或團費，單筆 NT$20,000",
      "需於刷卡日後 3 個月內使用"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.yuantabank.com.tw/bank/creditCard/creditCard/in.do?id=275bac7b2e000004dddb"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple",
     "lots": [
      "桃園機場：指定停車場"
     ]
    },
    {
     "id": "yuanta-diamond-ins",
     "type": "travel_insurance",
     "title": "旅遊平安險與不便險",
     "detail": "旅行平安險最高 NT$2,000 萬、旅遊不便險最高 NT$3 萬",
     "tier": "元大鑽金卡系列",
     "conditions": [
      "以該卡支付 80% 以上團費或全部公共運輸工具票款"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.yuantabank.com.tw/bank/creditCard/creditCard/in.do?id=275bac7b2e000004dddb"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple"
    },
    {
     "id": "yuanta-diamond-wifi",
     "type": "other",
     "sub": "wifi",
     "title": "海外 Wi-Fi 分享器",
     "detail": "該次海外行程最多 5 天免費租用行動上網分享器",
     "tier": "元大鑽金卡系列",
     "conditions": [
      "租借期間海外消費累計 NT$30,000"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.yuantabank.com.tw/bank/creditCard/creditCard/in.do?id=275bac7b2e000004dddb"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple"
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "元大銀行",
    "元大鑽金悠遊聯名卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "鑽金紅利（現金回饋）",
   "base": {
    "domestic": {
     "rate": 1.2,
     "label": "國內一般消費 1.2% 無上限、無門檻"
    },
    "overseas": {
     "rate": 2.2,
     "label": "海外一般消費 2.2% 無上限"
    }
   },
   "rules": [],
   "notes": [],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "bank": "元大銀行",
   "id": "yuanta-diamond-easy",
   "name": "元大鑽金悠遊聯名卡",
   "sourceUrls": [
    "https://www.yuantabank.com.tw/bank/creditCard/creditCard/in.do?id=6851bfce6700000373e2"
   ],
   "perks": [
    {
     "id": "yuanta-diamond-perks-city",
     "type": "parking",
     "sub": "city",
     "title": "鑽金卡免費市區停車",
     "detail": "每天 1 次 1 小時",
     "tier": "元大鑽金卡系列",
     "conditions": [
      "前月帳單新增一般消費 NT$12,888",
      "正、附卡分別計算"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.yuantabank.com.tw/bank/creditCard/creditCard/in.do?id=275bac7b2e000004dddb"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple",
     "lots": [
      "指定停車場"
     ]
    },
    {
     "id": "yuanta-diamond-road",
     "type": "other",
     "sub": "roadside",
     "title": "鑽金卡道路救援",
     "detail": "每天 1 次、50 公里內免費道路救援",
     "tier": "元大鑽金卡系列",
     "conditions": [
      "需事先登錄汽車車號",
      "前月帳單新增一般消費 NT$12,888"
     ],
     "quota": "一年最多 6 次",
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.yuantabank.com.tw/bank/creditCard/creditCard/in.do?id=275bac7b2e000004dddb"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple"
    },
    {
     "id": "yuanta-diamond-lounge",
     "type": "airport",
     "sub": "lounge",
     "title": "環亞機場貴賓室優惠價",
     "detail": "環亞機場貴賓室每人每次優惠價 NT$850",
     "tier": "元大鑽金卡系列",
     "conditions": [
      "使用前 3 個月內（含當月）刷當次出國機票或團費，單筆 NT$20,000"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.yuantabank.com.tw/bank/creditCard/creditCard/in.do?id=275bac7b2e000004dddb"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple"
    },
    {
     "id": "yuanta-diamond-air",
     "type": "airport",
     "sub": "parking",
     "title": "機場外圍停車",
     "detail": "指定停車場每次免費 5 天",
     "tier": "元大鑽金卡系列",
     "conditions": [
      "使用前 3 個月內（含當月）刷當次出國機票或團費，單筆 NT$20,000",
      "需於刷卡日後 3 個月內使用"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.yuantabank.com.tw/bank/creditCard/creditCard/in.do?id=275bac7b2e000004dddb"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple",
     "lots": [
      "桃園機場：指定停車場"
     ]
    },
    {
     "id": "yuanta-diamond-ins",
     "type": "travel_insurance",
     "title": "旅遊平安險與不便險",
     "detail": "旅行平安險最高 NT$2,000 萬、旅遊不便險最高 NT$3 萬",
     "tier": "元大鑽金卡系列",
     "conditions": [
      "以該卡支付 80% 以上團費或全部公共運輸工具票款"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.yuantabank.com.tw/bank/creditCard/creditCard/in.do?id=275bac7b2e000004dddb"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple"
    },
    {
     "id": "yuanta-diamond-wifi",
     "type": "other",
     "sub": "wifi",
     "title": "海外 Wi-Fi 分享器",
     "detail": "該次海外行程最多 5 天免費租用行動上網分享器",
     "tier": "元大鑽金卡系列",
     "conditions": [
      "租借期間海外消費累計 NT$30,000"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.yuantabank.com.tw/bank/creditCard/creditCard/in.do?id=275bac7b2e000004dddb"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple"
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "元大銀行",
    "元大鑽金icash聯名卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "鑽金紅利（現金回饋）",
   "base": {
    "domestic": {
     "rate": 1.2,
     "label": "國內一般消費 1.2% 無上限、無門檻"
    },
    "overseas": {
     "rate": 2.2,
     "label": "海外一般消費 2.2% 無上限"
    }
   },
   "rules": [],
   "notes": [],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "bank": "元大銀行",
   "id": "yuanta-diamond-icash",
   "name": "元大鑽金icash聯名卡",
   "sourceUrls": [
    "https://www.yuantabank.com.tw/bank/creditCard/creditCard/in.do?id=2752af9d700000004912"
   ],
   "perks": [
    {
     "id": "yuanta-diamond-perks-city",
     "type": "parking",
     "sub": "city",
     "title": "鑽金卡免費市區停車",
     "detail": "每天 1 次 1 小時",
     "tier": "元大鑽金卡系列",
     "conditions": [
      "前月帳單新增一般消費 NT$12,888",
      "正、附卡分別計算"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.yuantabank.com.tw/bank/creditCard/creditCard/in.do?id=275bac7b2e000004dddb"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple",
     "lots": [
      "指定停車場"
     ]
    },
    {
     "id": "yuanta-diamond-road",
     "type": "other",
     "sub": "roadside",
     "title": "鑽金卡道路救援",
     "detail": "每天 1 次、50 公里內免費道路救援",
     "tier": "元大鑽金卡系列",
     "conditions": [
      "需事先登錄汽車車號",
      "前月帳單新增一般消費 NT$12,888"
     ],
     "quota": "一年最多 6 次",
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.yuantabank.com.tw/bank/creditCard/creditCard/in.do?id=275bac7b2e000004dddb"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple"
    },
    {
     "id": "yuanta-diamond-lounge",
     "type": "airport",
     "sub": "lounge",
     "title": "環亞機場貴賓室優惠價",
     "detail": "環亞機場貴賓室每人每次優惠價 NT$850",
     "tier": "元大鑽金卡系列",
     "conditions": [
      "使用前 3 個月內（含當月）刷當次出國機票或團費，單筆 NT$20,000"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.yuantabank.com.tw/bank/creditCard/creditCard/in.do?id=275bac7b2e000004dddb"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple"
    },
    {
     "id": "yuanta-diamond-air",
     "type": "airport",
     "sub": "parking",
     "title": "機場外圍停車",
     "detail": "指定停車場每次免費 5 天",
     "tier": "元大鑽金卡系列",
     "conditions": [
      "使用前 3 個月內（含當月）刷當次出國機票或團費，單筆 NT$20,000",
      "需於刷卡日後 3 個月內使用"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.yuantabank.com.tw/bank/creditCard/creditCard/in.do?id=275bac7b2e000004dddb"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple",
     "lots": [
      "桃園機場：指定停車場"
     ]
    },
    {
     "id": "yuanta-diamond-ins",
     "type": "travel_insurance",
     "title": "旅遊平安險與不便險",
     "detail": "旅行平安險最高 NT$2,000 萬、旅遊不便險最高 NT$3 萬",
     "tier": "元大鑽金卡系列",
     "conditions": [
      "以該卡支付 80% 以上團費或全部公共運輸工具票款"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.yuantabank.com.tw/bank/creditCard/creditCard/in.do?id=275bac7b2e000004dddb"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple"
    },
    {
     "id": "yuanta-diamond-wifi",
     "type": "other",
     "sub": "wifi",
     "title": "海外 Wi-Fi 分享器",
     "detail": "該次海外行程最多 5 天免費租用行動上網分享器",
     "tier": "元大鑽金卡系列",
     "conditions": [
      "租借期間海外消費累計 NT$30,000"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.yuantabank.com.tw/bank/creditCard/creditCard/in.do?id=275bac7b2e000004dddb"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple"
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "元大銀行",
    "元大證券聯名卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "鑽金紅利（現金回饋）",
   "base": {
    "domestic": {
     "rate": 1.2,
     "label": "國內一般消費 1.2% 無上限、無門檻"
    },
    "overseas": {
     "rate": 2.2,
     "label": "海外一般消費 2.2% 無上限"
    }
   },
   "rules": [],
   "notes": [
    "鑽金會員等級指定通路加碼：鑽石 +10%（每戶每年上限 NT$30,000）、翡翠 +5%（NT$8,000）、鈦金 +3%（NT$3,000），指定通路未逐項對應，未列入。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "bank": "元大銀行",
   "id": "yuanta-sec",
   "name": "元大證券聯名卡",
   "sourceUrls": [
    "https://www.yuantabank.com.tw/bank/creditCard/creditCard/in.do?id=473f33ce38000002e0e9",
    "https://www.yuantabank.com.tw/bank/creditCard/creditCard/in.do?id=461462f877000006fa39",
    "https://www.yuantabank.com.tw/bank/creditCard/creditCard/in.do?id=5bedd3fe1d000000cadf"
   ],
   "perks": []
  },
  {
   "tagline": "",
   "keywords": [
    "元大銀行",
    "Hello Kitty鑽金聯名卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "鑽金紅利（現金回饋）",
   "base": {
    "domestic": {
     "rate": 1.2,
     "label": "國內一般消費 1.2% 無上限、無門檻"
    },
    "overseas": {
     "rate": 2.2,
     "label": "海外一般消費 2.2% 無上限"
    }
   },
   "rules": [],
   "notes": [],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "bank": "元大銀行",
   "id": "yuanta-kitty-diamond",
   "name": "Hello Kitty鑽金聯名卡",
   "sourceUrls": [
    "https://www.yuantabank.com.tw/bank/creditCard/creditCard/in.do?id=31c2b4611f000004dd12"
   ],
   "perks": [
    {
     "id": "yuanta-diamond-perks-city",
     "type": "parking",
     "sub": "city",
     "title": "鑽金卡免費市區停車",
     "detail": "每天 1 次 1 小時",
     "tier": "元大鑽金卡系列",
     "conditions": [
      "前月帳單新增一般消費 NT$12,888",
      "正、附卡分別計算"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.yuantabank.com.tw/bank/creditCard/creditCard/in.do?id=275bac7b2e000004dddb"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple",
     "lots": [
      "指定停車場"
     ]
    },
    {
     "id": "yuanta-diamond-road",
     "type": "other",
     "sub": "roadside",
     "title": "鑽金卡道路救援",
     "detail": "每天 1 次、50 公里內免費道路救援",
     "tier": "元大鑽金卡系列",
     "conditions": [
      "需事先登錄汽車車號",
      "前月帳單新增一般消費 NT$12,888"
     ],
     "quota": "一年最多 6 次",
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.yuantabank.com.tw/bank/creditCard/creditCard/in.do?id=275bac7b2e000004dddb"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple"
    },
    {
     "id": "yuanta-diamond-lounge",
     "type": "airport",
     "sub": "lounge",
     "title": "環亞機場貴賓室優惠價",
     "detail": "環亞機場貴賓室每人每次優惠價 NT$850",
     "tier": "元大鑽金卡系列",
     "conditions": [
      "使用前 3 個月內（含當月）刷當次出國機票或團費，單筆 NT$20,000"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.yuantabank.com.tw/bank/creditCard/creditCard/in.do?id=275bac7b2e000004dddb"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple"
    },
    {
     "id": "yuanta-diamond-air",
     "type": "airport",
     "sub": "parking",
     "title": "機場外圍停車",
     "detail": "指定停車場每次免費 5 天",
     "tier": "元大鑽金卡系列",
     "conditions": [
      "使用前 3 個月內（含當月）刷當次出國機票或團費，單筆 NT$20,000",
      "需於刷卡日後 3 個月內使用"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.yuantabank.com.tw/bank/creditCard/creditCard/in.do?id=275bac7b2e000004dddb"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple",
     "lots": [
      "桃園機場：指定停車場"
     ]
    },
    {
     "id": "yuanta-diamond-ins",
     "type": "travel_insurance",
     "title": "旅遊平安險與不便險",
     "detail": "旅行平安險最高 NT$2,000 萬、旅遊不便險最高 NT$3 萬",
     "tier": "元大鑽金卡系列",
     "conditions": [
      "以該卡支付 80% 以上團費或全部公共運輸工具票款"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.yuantabank.com.tw/bank/creditCard/creditCard/in.do?id=275bac7b2e000004dddb"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple"
    },
    {
     "id": "yuanta-diamond-wifi",
     "type": "other",
     "sub": "wifi",
     "title": "海外 Wi-Fi 分享器",
     "detail": "該次海外行程最多 5 天免費租用行動上網分享器",
     "tier": "元大鑽金卡系列",
     "conditions": [
      "租借期間海外消費累計 NT$30,000"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.yuantabank.com.tw/bank/creditCard/creditCard/in.do?id=275bac7b2e000004dddb"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple"
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "元大銀行",
    "Hello Kitty點數聯名卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "OPEN POINT",
   "base": {
    "domestic": {
     "rate": 1.2,
     "label": "國內 1.2% OPEN POINT"
    },
    "overseas": {
     "rate": 2.1,
     "label": "海外 2.1% OPEN POINT"
    }
   },
   "rules": [],
   "notes": [],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "bank": "元大銀行",
   "id": "yuanta-kitty-pts",
   "name": "Hello Kitty點數聯名卡",
   "sourceUrls": [
    "https://www.yuantabank.com.tw/bank/creditCard/creditCard/in.do?id=31c2ba30960000058da8"
   ],
   "perks": []
  },
  {
   "tagline": "",
   "keywords": [
    "元大銀行",
    "icash愛現晶緻／鈦金卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "鑽金紅利（現金回饋）",
   "base": {},
   "rules": [],
   "notes": [
    "官網：依消費類別最高 1%，每期上限 NT$1,000；各類別比率表未擷取到，未列入。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "僅列名",
   "bank": "元大銀行",
   "id": "yuanta-icash",
   "name": "icash愛現晶緻／鈦金卡",
   "sourceUrls": [
    "https://www.yuantabank.com.tw/bank/creditCard/creditCard/in.do?id=2c1210076e000001c44f"
   ],
   "perks": []
  },
  {
   "tagline": "",
   "keywords": [
    "元大銀行",
    "樂享晶緻／icash樂享卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "鑽金紅利（現金回饋）",
   "base": {},
   "rules": [],
   "notes": [
    "官網：一般通路當期滿 NT$3,000、指定通路（海外／餐廳／旅遊）滿 NT$6,000 享回饋（最高 2%），每期上限 NT$1,000（各 NT$500）；比率表未擷取到。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "僅列名",
   "bank": "元大銀行",
   "id": "yuanta-lexiang",
   "name": "樂享晶緻／icash樂享卡",
   "sourceUrls": [
    "https://www.yuantabank.com.tw/bank/creditCard/creditCard/in.do?id=2c1670b98f000005d1e2"
   ],
   "perks": []
  },
  {
   "tagline": "",
   "keywords": [
    "元大銀行",
    "Hello Kitty分享聯名卡／分享黑啤悠遊聯名卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "鑽金紅利（現金回饋）",
   "base": {},
   "rules": [],
   "notes": [
    "官網頁面未見回饋比率。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "僅列名",
   "bank": "元大銀行",
   "id": "yuanta-kitty-share",
   "name": "Hello Kitty分享聯名卡／分享黑啤悠遊聯名卡",
   "sourceUrls": [
    "https://www.yuantabank.com.tw/bank/creditCard/creditCard/in.do?id=31c2b8b0fd00000123c4",
    "https://www.yuantabank.com.tw/bank/creditCard/creditCard/in.do?id=68a79aa15f0000076ba9"
   ],
   "perks": []
  },
  {
   "tagline": "",
   "keywords": [
    "合作金庫",
    "合庫利High卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 1,
     "label": "國內一般消費 1%"
    },
    "overseas": {
     "rate": 1,
     "label": "國外一般消費 1%"
    }
   },
   "rules": [
    {
     "cats": [
      "japan"
     ],
     "rate": 3,
     "uncapped": 3,
     "end": "2026-12-31",
     "label": "日本一般消費 3%（基本 1%＋加碼 2%）",
     "note": "官網未載加碼上限。"
    },
    {
     "cats": [
      "@overseas"
     ],
     "exceptCats": [
      "japan"
     ],
     "rate": 2,
     "uncapped": 2,
     "end": "2026-12-31",
     "label": "其他國家一般消費 2%（基本 1%＋加碼 1%）",
     "note": "官網未載加碼上限。"
    }
   ],
   "notes": [
    "2026/7/1～12/31 核卡全新卡戶、數位申辦另享國內加碼各 1%（三個月內），未列入。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "id": "tcb-lihigh",
   "bank": "合作金庫",
   "name": "合庫利High卡",
   "sourceUrls": [
    "https://www.tcb-bank.com.tw/personal-banking/credit-card/intro/overview/ipass-intro"
   ],
   "perks": []
  },
  {
   "tagline": "",
   "keywords": [
    "合作金庫",
    "卡娜赫拉的小動物悠遊聯名卡（含無實體卡）"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 1,
     "label": "國內一般消費 1%"
    },
    "overseas": {
     "rate": 1,
     "label": "國外一般消費 1%"
    }
   },
   "rules": [],
   "notes": [
    "當期一般消費滿 2,999 元享三大通路加碼 10%（每通路上限 100 元、每卡 300 元），通路名稱未對應，未列入。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "id": "tcb-kanahei",
   "bank": "合作金庫",
   "name": "卡娜赫拉的小動物悠遊聯名卡（含無實體卡）",
   "sourceUrls": [
    "https://www.tcb-bank.com.tw/personal-banking/credit-card/intro/overview/kanahei",
    "https://www.tcb-bank.com.tw/personal-banking/credit-card/intro/overview/kanahei--virtual"
   ],
   "perks": []
  },
  {
   "tagline": "",
   "keywords": [
    "合作金庫",
    "卡娜赫拉的小動物icash聯名卡（夢想鑽現卡）"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 1,
     "label": "國內一般消費 1%"
    },
    "overseas": {
     "rate": 1,
     "label": "國外一般消費 1%"
    }
   },
   "rules": [
    {
     "cats": [
      "ecommerce",
      "momo",
      "shopee",
      "pchome",
      "coupang",
      "yahoo"
     ],
     "rate": 3,
     "uncapped": 3,
     "label": "網路購物 3%（含原 1%）",
     "note": "官網未載網購加碼上限；網購通路定義以官網為準。"
    }
   ],
   "notes": [],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "id": "tcb-kanahei-icash",
   "bank": "合作金庫",
   "name": "卡娜赫拉的小動物icash聯名卡（夢想鑽現卡）",
   "sourceUrls": [
    "https://www.tcb-bank.com.tw/personal-banking/credit-card/intro/overview/icash-kanahei"
   ],
   "perks": []
  },
  {
   "tagline": "",
   "keywords": [
    "合作金庫",
    "合庫無限金鑽卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 1,
     "label": "國內一般消費 1%"
    },
    "overseas": {
     "rate": 2.5,
     "label": "國外 2.5%"
    }
   },
   "rules": [],
   "notes": [
    "2026 年代繳壽險單筆 20 萬元以上再享 0.5%（每月上限 1 萬元）。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "id": "tcb-infinite",
   "bank": "合作金庫",
   "name": "合庫無限金鑽卡",
   "sourceUrls": [
    "https://www.tcb-bank.com.tw/personal-banking/credit-card/intro/overview/infinite"
   ],
   "perks": [
    {
     "id": "tcb-city",
     "type": "parking",
     "sub": "city",
     "title": "市區停車",
     "detail": "每卡戶當月享每日一次每次最多3小時",
     "tier": "無限金鑽卡",
     "conditions": [
      "上月一般消費達15,000元以上",
      "使用次數、優惠時數採正附卡合併計算；同一持卡人持有多張本行信用卡，適用正卡最高等級卡別之優惠規格",
      "免費停車優惠所指之當月係指該月６日至次月5日"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.tcb-bank.com.tw/personal-banking/credit-card/interests/parking2022"
     ],
     "lastVerified": "2026-12-08",
     "complexity": "simple"
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "合作金庫",
    "合庫世界卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 1,
     "label": "國內一般消費 1%"
    },
    "overseas": {
     "rate": 2.1,
     "label": "國外一般消費 2.1%"
    }
   },
   "rules": [],
   "notes": [],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "id": "tcb-world",
   "bank": "合作金庫",
   "name": "合庫世界卡",
   "sourceUrls": [
    "https://www.tcb-bank.com.tw/personal-banking/credit-card/intro/overview/world-card"
   ],
   "perks": [
    {
     "id": "tcb-city",
     "type": "parking",
     "sub": "city",
     "title": "市區停車",
     "detail": "每卡戶當月享每日一次每次最多2小時（每月上限15次）",
     "tier": "世界卡",
     "conditions": [
      "上月一般消費達10,000元以上",
      "使用次數、優惠時數採正附卡合併計算；同一持卡人持有多張本行信用卡，適用正卡最高等級卡別之優惠規格",
      "免費停車優惠所指之當月係指該月６日至次月5日"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.tcb-bank.com.tw/personal-banking/credit-card/interests/parking2022"
     ],
     "lastVerified": "2026-12-08",
     "complexity": "simple"
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "合作金庫",
    "合庫活力御璽卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 1,
     "label": "國內一般消費 1%"
    },
    "overseas": {
     "rate": 1.5,
     "label": "國外一般消費 1.5%"
    }
   },
   "rules": [],
   "notes": [],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "id": "tcb-energy",
   "bank": "合作金庫",
   "name": "合庫活力御璽卡",
   "sourceUrls": [
    "https://www.tcb-bank.com.tw/personal-banking/credit-card/intro/overview/energy"
   ],
   "perks": []
  },
  {
   "tagline": "",
   "keywords": [
    "合作金庫",
    "合庫台大醫院卡／一般醫院卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 1,
     "label": "國內一般消費 1%"
    },
    "overseas": {
     "rate": 2,
     "label": "國外一般消費 2%"
    }
   },
   "rules": [],
   "notes": [
    "四大通路最高 5%（含原 1%），通路未對應，未列入。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "id": "tcb-ntuh",
   "bank": "合作金庫",
   "name": "合庫台大醫院卡／一般醫院卡",
   "sourceUrls": [
    "https://www.tcb-bank.com.tw/personal-banking/credit-card/intro/overview/ntuh",
    "https://www.tcb-bank.com.tw/personal-banking/credit-card/intro/overview/tcb-hospital"
   ],
   "perks": []
  },
  {
   "tagline": "",
   "keywords": [
    "合作金庫",
    "合庫雙幣信用卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 0.3,
     "label": "國內一般消費 0.3%"
    },
    "overseas": {
     "rate": 2,
     "label": "國外一般消費 2%"
    }
   },
   "rules": [],
   "notes": [],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "id": "tcb-dual",
   "bank": "合作金庫",
   "name": "合庫雙幣信用卡",
   "sourceUrls": [
    "https://www.tcb-bank.com.tw/personal-banking/credit-card/intro/overview/dual"
   ],
   "perks": []
  },
  {
   "tagline": "",
   "keywords": [
    "合作金庫",
    "合庫御璽商旅卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 0.3,
     "label": "國內一般消費 0.3%"
    },
    "overseas": {
     "rate": 1.5,
     "label": "國外一般消費 1.5%"
    }
   },
   "rules": [],
   "notes": [],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "id": "tcb-profit",
   "bank": "合作金庫",
   "name": "合庫御璽商旅卡",
   "sourceUrls": [
    "https://www.tcb-bank.com.tw/personal-banking/credit-card/intro/overview/profit-visa-card"
   ],
   "perks": []
  },
  {
   "tagline": "",
   "keywords": [
    "合作金庫",
    "合庫i運動卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 0.5,
     "label": "國內一般消費 0.5%"
    },
    "overseas": {
     "rate": 1.5,
     "label": "國外一般消費 1.5%"
    }
   },
   "rules": [],
   "notes": [
    "三大通路加碼 5%，條件未取得，未列入。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "id": "tcb-isport",
   "bank": "合作金庫",
   "name": "合庫i運動卡",
   "sourceUrls": [
    "https://www.tcb-bank.com.tw/personal-banking/credit-card/intro/overview/i-sport"
   ],
   "perks": []
  },
  {
   "tagline": "",
   "keywords": [
    "合作金庫",
    "合庫iCash聯名卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 0.3,
     "label": "國內一般消費 0.3%"
    },
    "overseas": {
     "rate": 1.5,
     "label": "國外一般消費 1.5%"
    }
   },
   "rules": [
    {
     "cats": [
      "ecommerce",
      "momo",
      "shopee",
      "pchome",
      "coupang",
      "yahoo"
     ],
     "rate": 3,
     "uncapped": 0.3,
     "cap": 150,
     "capPeriod": "期",
     "needs": [
      "當期新增非網路一般消費滿 NT$3,000"
     ],
     "label": "網路消費 3%（含原 0.3%），每期上限 150 元"
    }
   ],
   "notes": [],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "id": "tcb-icash",
   "bank": "合作金庫",
   "name": "合庫iCash聯名卡",
   "sourceUrls": [
    "https://www.tcb-bank.com.tw/personal-banking/credit-card/intro/overview/icash"
   ],
   "perks": []
  },
  {
   "tagline": "",
   "keywords": [
    "合作金庫",
    "國立臺中科技大學認同卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 1,
     "label": "國內一般消費 1%"
    },
    "overseas": {
     "rate": 1.5,
     "label": "國外一般消費 1.5%"
    }
   },
   "rules": [],
   "notes": [
    "認同卡。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "id": "tcb-ntcust",
   "bank": "合作金庫",
   "name": "國立臺中科技大學認同卡",
   "sourceUrls": [
    "https://www.tcb-bank.com.tw/personal-banking/credit-card/intro/overview/cooperative12"
   ],
   "perks": []
  },
  {
   "tagline": "",
   "keywords": [
    "合作金庫",
    "國防醫學院鈦金悠遊認同卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 0.8,
     "label": "國內一般消費 0.8%"
    },
    "overseas": {
     "rate": 3,
     "label": "國外一般消費 3%"
    }
   },
   "rules": [],
   "notes": [
    "認同卡；國外含海外網購 3%。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "id": "tcb-ndmc",
   "bank": "合作金庫",
   "name": "國防醫學院鈦金悠遊認同卡",
   "sourceUrls": [
    "https://www.tcb-bank.com.tw/personal-banking/credit-card/intro/overview/cooperative19"
   ],
   "perks": []
  },
  {
   "tagline": "",
   "keywords": [
    "合作金庫",
    "信用合作社聯名卡（宜蘭信合社等 MasterCard鈦金）"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 0.5,
     "label": "國內一般消費 0.5%"
    },
    "overseas": {
     "rate": 1.5,
     "label": "國外一般消費 1.5%"
    }
   },
   "rules": [],
   "notes": [
    "以宜蘭信用合作社聯名卡官網為據；其他信合社聯名卡（彰化五信、高雄三信、台北五信、花蓮一信／二信、台中二信、臺南三信、嘉義三信）頁面結構相同，未逐一確認比率。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "id": "tcb-coop",
   "bank": "合作金庫",
   "name": "信用合作社聯名卡（宜蘭信合社等 MasterCard鈦金）",
   "sourceUrls": [
    "https://www.tcb-bank.com.tw/personal-banking/credit-card/intro/overview/cooperative08"
   ],
   "perks": []
  },
  {
   "tagline": "",
   "keywords": [
    "合作金庫",
    "i享樂生活卡（Mastercard／VISA）"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 1,
     "label": "國內現金回饋 1% 無上限"
    }
   },
   "rules": [],
   "notes": [
    "四大通路最高 5%，活動頁為 portal.tcb-bank.com.tw:8443 未擷取，未列入。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "id": "tcb-ijoy",
   "bank": "合作金庫",
   "name": "i享樂生活卡（Mastercard／VISA）",
   "sourceUrls": [
    "https://www.tcb-bank.com.tw/personal-banking/credit-card/intro/overview"
   ],
   "perks": []
  },
  {
   "tagline": "",
   "keywords": [
    "合作金庫",
    "合庫樂活卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {},
   "rules": [],
   "notes": [
    "官網：國內消費單筆回饋最高 9%，細則在活動頁未擷取。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "僅列名",
   "id": "tcb-lohas",
   "bank": "合作金庫",
   "name": "合庫樂活卡",
   "sourceUrls": [
    "https://www.tcb-bank.com.tw/personal-banking/credit-card/intro/overview"
   ],
   "perks": []
  },
  {
   "tagline": "",
   "keywords": [
    "合作金庫",
    "合庫無限卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {},
   "rules": [],
   "notes": [],
   "lastVerified": "2026-12-06",
   "dataLevel": "點數制",
   "id": "tcb-unlimit",
   "bank": "合作金庫",
   "name": "合庫無限卡",
   "basePoints": "國內一般消費每 20 元 2 點",
   "sourceUrls": [
    "https://www.tcb-bank.com.tw/personal-banking/credit-card/intro/overview/unlimit-card"
   ],
   "perks": [
    {
     "id": "tcb-city",
     "type": "parking",
     "sub": "city",
     "title": "市區停車",
     "detail": "每卡戶當月享每日一次每次最多2小時（每月上限15次）",
     "tier": "無限卡",
     "conditions": [
      "上月一般消費達10,000元以上",
      "使用次數、優惠時數採正附卡合併計算；同一持卡人持有多張本行信用卡，適用正卡最高等級卡別之優惠規格",
      "免費停車優惠所指之當月係指該月６日至次月5日"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.tcb-bank.com.tw/personal-banking/credit-card/interests/parking2022"
     ],
     "lastVerified": "2026-12-08",
     "complexity": "simple"
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "合作金庫",
    "合庫白金卡／白金商旅卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {},
   "rules": [],
   "notes": [],
   "lastVerified": "2026-12-06",
   "dataLevel": "點數制",
   "id": "tcb-platinum",
   "bank": "合作金庫",
   "name": "合庫白金卡／白金商旅卡",
   "basePoints": "每 25 元 1 點",
   "sourceUrls": [
    "https://www.tcb-bank.com.tw/personal-banking/credit-card/intro/overview/platinum-card",
    "https://www.tcb-bank.com.tw/personal-banking/credit-card/intro/overview/personal-business"
   ],
   "perks": []
  },
  {
   "tagline": "",
   "keywords": [
    "兆豐銀行",
    "宇宙明星BT21信用卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 0.3,
     "label": "基本回饋 0.3%"
    },
    "overseas": {
     "rate": 0.3,
     "label": "基本回饋 0.3%"
    }
   },
   "rules": [
    {
     "cats": [
      "@domestic"
     ],
     "rate": 1,
     "uncapped": 1,
     "needs": [
      "電子帳單（不含行動帳單）且取消紙本帳單"
     ],
     "label": "國內 1%（基本 0.3%＋電子帳單 0.7%）"
    },
    {
     "cats": [
      "@overseas"
     ],
     "rate": 2,
     "uncapped": 2,
     "needs": [
      "電子帳單（不含行動帳單）且取消紙本帳單"
     ],
     "label": "國外 2%（基本 0.3%＋電子帳單 0.7%＋國外 1%）"
    }
   ],
   "notes": [
    "指定支付加碼 2%（每期上限 200 元，需帳戶自扣）、優惠自由選 1%（月上限 200 元，需登錄）、台灣Pay 1.5%（月上限 100 元）未列入。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "bank": "兆豐銀行",
   "id": "mega-bt21",
   "name": "宇宙明星BT21信用卡",
   "sourceUrls": [
    "https://www.megabank.com.tw/personal/credit-card/card/overview/bt21creditcard"
   ],
   "perks": [
    {
     "id": "mega-ins",
     "type": "travel_insurance",
     "title": "信用卡綜合保險（旅平險／不便險）",
     "detail": "旅平險依卡等：御璽／鈦金／晶緻／白金卡 2,000 萬、金卡／普卡 500 萬；班機延誤 7,000",
     "tier": "兆豐信用卡（依卡等）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2025-12-31",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.megabank.com.tw/personal/credit-card/rights/insurance"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "mega-air",
     "type": "airport",
     "sub": "parking",
     "title": "機場外圍停車",
     "detail": "桃園每次最高 6 天、全年 15 天；高雄全年 15 天",
     "tier": "e秒刷卡、e秒Happy卡、BT21卡、Mega One卡、利多御璽卡、雙幣鈦金商旅卡、將來銀行聯名卡、Gogoro聯名卡、統一7-ELEVEN獅聯名卡、歐付寶悠遊、美福御璽、雅芳御璽悠遊、個人商旅卡 Plus／Basic、所有鈦金／晶緻／白金卡等",
     "conditions": [
      "另需使用前 6 個月新增一般消費合計 NT$60,000",
      "使用前 6 個月內以該卡刷機票或團費單筆 NT$20,000"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.megabank.com.tw/personal/credit-card/rights/airport-parking"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple",
     "lots": [
      "桃園機場：日月亭平安停車場",
      "桃園機場：富士捷大園停車場",
      "高雄機場：大程（大鵬）停車場"
     ]
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "兆豐銀行",
    "Mega One卡／Mega One一卡通聯名卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 0.5,
     "label": "國內基本 0.5% 無上限"
    },
    "overseas": {
     "rate": 1.5,
     "label": "國外基本 1.5% 無上限"
    }
   },
   "rules": [
    {
     "cats": [
      "@domestic"
     ],
     "rate": 1,
     "uncapped": 1,
     "needs": [
      "電子帳單（不含行動帳單）且取消紙本帳單"
     ],
     "label": "國內 1%（含電子帳單加碼 0.5%）"
    },
    {
     "cats": [
      "@overseas"
     ],
     "rate": 2.88,
     "uncapped": 2.88,
     "needs": [
      "電子帳單（不含行動帳單）且取消紙本帳單"
     ],
     "label": "國外 2.88%（含電子帳單加碼 1.38%）"
    }
   ],
   "notes": [
    "電子帳單＋帳戶自扣再加碼 0.12%（月上限 500 元）、優惠自由選 1%（月上限 200 元，需登錄）未列入。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "bank": "兆豐銀行",
   "id": "mega-one",
   "name": "Mega One卡／Mega One一卡通聯名卡",
   "sourceUrls": [
    "https://www.megabank.com.tw/personal/credit-card/card/overview/mega-one",
    "https://www.megabank.com.tw/personal/credit-card/card/overview/mega-one-business"
   ],
   "perks": [
    {
     "id": "mega-ins",
     "type": "travel_insurance",
     "title": "信用卡綜合保險（旅平險／不便險）",
     "detail": "旅平險依卡等：御璽／鈦金／晶緻／白金卡 2,000 萬、金卡／普卡 500 萬；班機延誤 7,000",
     "tier": "兆豐信用卡（依卡等）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2025-12-31",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.megabank.com.tw/personal/credit-card/rights/insurance"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "mega-air",
     "type": "airport",
     "sub": "parking",
     "title": "機場外圍停車",
     "detail": "桃園每次最高 6 天、全年 15 天；高雄全年 15 天",
     "tier": "e秒刷卡、e秒Happy卡、BT21卡、Mega One卡、利多御璽卡、雙幣鈦金商旅卡、將來銀行聯名卡、Gogoro聯名卡、統一7-ELEVEN獅聯名卡、歐付寶悠遊、美福御璽、雅芳御璽悠遊、個人商旅卡 Plus／Basic、所有鈦金／晶緻／白金卡等",
     "conditions": [
      "另需使用前 6 個月新增一般消費合計 NT$60,000",
      "使用前 6 個月內以該卡刷機票或團費單筆 NT$20,000"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.megabank.com.tw/personal/credit-card/rights/airport-parking"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple",
     "lots": [
      "桃園機場：日月亭平安停車場",
      "桃園機場：富士捷大園停車場",
      "高雄機場：大程（大鵬）停車場"
     ]
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "兆豐銀行",
    "兆豐無限卡／世界卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "overseas": {
     "rate": 1.5,
     "label": "國外消費 1.5%"
    },
    "insurance": {
     "rate": 1,
     "label": "國內保費 1%"
    }
   },
   "rules": [
    {
     "cats": [
      "@overseas"
     ],
     "rate": 2.5,
     "uncapped": 2.5,
     "needs": [
      "電子帳單（不含行動帳單）且取消紙本帳單"
     ],
     "label": "國外 2.5%（含電子帳單加碼 1%）",
     "note": "電子帳單加碼不適用英國及歐洲經濟區。"
    }
   ],
   "notes": [
    "國內一般消費為紅利點數，點數價值未公告。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "部分規則",
   "bank": "兆豐銀行",
   "id": "mega-infinite",
   "name": "兆豐無限卡／世界卡",
   "basePoints": "國內消費（不含保費）每 25 元 1 點",
   "sourceUrls": [
    "https://www.megabank.com.tw/personal/credit-card/card/overview/infinite",
    "https://www.megabank.com.tw/personal/credit-card/card/overview/world"
   ],
   "perks": [
    {
     "id": "mega-ins",
     "type": "travel_insurance",
     "title": "信用卡綜合保險（旅平險／不便險）",
     "detail": "旅平險 5,000 萬、傷害醫療 10 萬、海外全程旅平險 100 萬；班機延誤 7,000",
     "tier": "無限卡、世界卡",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2025-12-31",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.megabank.com.tw/personal/credit-card/rights/insurance"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "mega-inf-dining",
     "type": "dining",
     "title": "美福飯店餐廳 85 折",
     "detail": "台北美福大飯店彩匯自助餐廳、潮粵坊、晴山日本料理、米香台菜、GMT 義大利餐廳 85 折",
     "tier": "兆豐無限卡",
     "conditions": [],
     "sourceUrls": [
      "https://www.megabank.com.tw/personal/credit-card/card/infinite"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple"
    },
    {
     "id": "mega-inf-hsr",
     "type": "hsr",
     "title": "紅利兌換高鐵商務車廂升等",
     "detail": "購買高鐵標準車廂對號座，可用紅利點數兌換升等商務車廂",
     "tier": "兆豐無限卡",
     "conditions": [],
     "quota": "每次 2 張、每月 4 張",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.megabank.com.tw/personal/credit-card/card/infinite"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple"
    },
    {
     "id": "mega-inf-hotel",
     "type": "hotel",
     "title": "Agoda 訂 3 晚送 1 晚",
     "detail": "Agoda × VISA 無限卡：預訂參與活動飯店 3 晚免費贈送其中 1 晚",
     "tier": "兆豐無限卡",
     "conditions": [
      "限 Agoda 參與優惠活動之飯店"
     ],
     "sourceUrls": [
      "https://www.megabank.com.tw/personal/credit-card/card/infinite"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "mega-inf-bday",
     "type": "other",
     "sub": "birthday",
     "title": "嬌蘭生日禮",
     "detail": "生日當月至嬌蘭指定專櫃兌換生日禮",
     "tier": "兆豐無限卡",
     "conditions": [],
     "quota": "每人限兌換 1 次",
     "sourceUrls": [
      "https://www.megabank.com.tw/personal/credit-card/card/infinite"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple"
    },
    {
     "id": "mega-air",
     "type": "airport",
     "sub": "parking",
     "title": "機場外圍停車",
     "detail": "桃園、高雄各全年 30 天",
     "tier": "世界卡、無限卡、美福聯名無限卡",
     "conditions": [
      "使用前 6 個月內以該卡刷機票或團費單筆 NT$20,000"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.megabank.com.tw/personal/credit-card/rights/airport-parking"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple",
     "lots": [
      "桃園機場：日月亭平安停車場",
      "桃園機場：富士捷大園停車場",
      "高雄機場：大程（大鵬）停車場"
     ]
    },
    {
     "id": "mega-city",
     "type": "parking",
     "sub": "city",
     "title": "市區停車（紅利折抵）",
     "detail": "紅利 300 點折抵 1 小時",
     "tier": "兆豐無限卡、世界卡",
     "conditions": [
      "無消費限制",
      "以紅利點數折抵停車費，每日 1 次、每次上限 3 小時；限實體卡過卡"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.megabank.com.tw/personal/credit-card/rights/city-parking"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex",
     "lots": [
      "台灣聯通",
      "中興嘟嘟房",
      "ViVi PARK",
      "車麻吉（Autopass）合作場站"
     ]
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "兆豐銀行",
    "利多御璽卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 0.6,
     "label": "國內非網購 0.6% 無上限"
    },
    "overseas": {
     "rate": 2,
     "label": "國外基本 2% 無上限"
    }
   },
   "rules": [
    {
     "cats": [
      "ecommerce",
      "momo",
      "shopee",
      "pchome",
      "coupang",
      "yahoo"
     ],
     "rate": 1,
     "uncapped": 1,
     "label": "國內網路購物 1% 無上限"
    },
    {
     "cats": [
      "@overseas"
     ],
     "rate": 3,
     "uncapped": 3,
     "needs": [
      "電子帳單（不含行動帳單）且取消紙本帳單",
      "當期有國內一般消費"
     ],
     "label": "國外 3%（基本 2%＋加碼 1%）"
    }
   ],
   "notes": [
    "國外再加碼 0.1%（需登錄＋帳戶自扣，每期上限 500 元）、行動支付最高 9.1% 未列入。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "bank": "兆豐銀行",
   "id": "mega-lido",
   "name": "利多御璽卡",
   "sourceUrls": [
    "https://www.megabank.com.tw/personal/credit-card/card/overview/cash-rebate-biz"
   ],
   "perks": [
    {
     "id": "mega-ins",
     "type": "travel_insurance",
     "title": "信用卡綜合保險（旅平險／不便險）",
     "detail": "旅平險依卡等：御璽／鈦金／晶緻／白金卡 2,000 萬、金卡／普卡 500 萬；班機延誤 7,000",
     "tier": "兆豐信用卡（依卡等）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2025-12-31",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.megabank.com.tw/personal/credit-card/rights/insurance"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "mega-air",
     "type": "airport",
     "sub": "parking",
     "title": "機場外圍停車",
     "detail": "桃園每次最高 6 天、全年 15 天；高雄全年 15 天",
     "tier": "e秒刷卡、e秒Happy卡、BT21卡、Mega One卡、利多御璽卡、雙幣鈦金商旅卡、將來銀行聯名卡、Gogoro聯名卡、統一7-ELEVEN獅聯名卡、歐付寶悠遊、美福御璽、雅芳御璽悠遊、個人商旅卡 Plus／Basic、所有鈦金／晶緻／白金卡等",
     "conditions": [
      "另需使用前 6 個月新增一般消費合計 NT$60,000",
      "使用前 6 個月內以該卡刷機票或團費單筆 NT$20,000"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.megabank.com.tw/personal/credit-card/rights/airport-parking"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple",
     "lots": [
      "桃園機場：日月亭平安停車場",
      "桃園機場：富士捷大園停車場",
      "高雄機場：大程（大鵬）停車場"
     ]
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "兆豐銀行",
    "兆豐雙幣鈦金商旅卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 0.5,
     "label": "國內基本 0.5%"
    },
    "overseas": {
     "rate": 1.5,
     "label": "國外基本 1.5%"
    }
   },
   "rules": [
    {
     "cats": [
      "@domestic"
     ],
     "rate": 1,
     "uncapped": 1,
     "needs": [
      "電子帳單（不含行動帳單）且取消紙本帳單"
     ],
     "label": "國內 1%（含電子帳單加碼 0.5%）"
    },
    {
     "cats": [
      "@overseas"
     ],
     "rate": 2.5,
     "uncapped": 2.5,
     "needs": [
      "電子帳單（不含行動帳單）且取消紙本帳單"
     ],
     "label": "國外 2.5%（含電子帳單加碼 1%）"
    }
   ],
   "notes": [],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "bank": "兆豐銀行",
   "id": "mega-dual",
   "name": "兆豐雙幣鈦金商旅卡",
   "sourceUrls": [
    "https://www.megabank.com.tw/personal/credit-card/card/overview/dual-currency"
   ],
   "perks": [
    {
     "id": "mega-ins",
     "type": "travel_insurance",
     "title": "信用卡綜合保險（旅平險／不便險）",
     "detail": "旅平險依卡等：御璽／鈦金／晶緻／白金卡 2,000 萬、金卡／普卡 500 萬；班機延誤 7,000",
     "tier": "兆豐信用卡（依卡等）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2025-12-31",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.megabank.com.tw/personal/credit-card/rights/insurance"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "mega-air",
     "type": "airport",
     "sub": "parking",
     "title": "機場外圍停車",
     "detail": "桃園每次最高 6 天、全年 15 天；高雄全年 15 天",
     "tier": "e秒刷卡、e秒Happy卡、BT21卡、Mega One卡、利多御璽卡、雙幣鈦金商旅卡、將來銀行聯名卡、Gogoro聯名卡、統一7-ELEVEN獅聯名卡、歐付寶悠遊、美福御璽、雅芳御璽悠遊、個人商旅卡 Plus／Basic、所有鈦金／晶緻／白金卡等",
     "conditions": [
      "另需使用前 6 個月新增一般消費合計 NT$60,000",
      "使用前 6 個月內以該卡刷機票或團費單筆 NT$20,000"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.megabank.com.tw/personal/credit-card/rights/airport-parking"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple",
     "lots": [
      "桃園機場：日月亭平安停車場",
      "桃園機場：富士捷大園停車場",
      "高雄機場：大程（大鵬）停車場"
     ]
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "兆豐銀行",
    "兆豐Gogoro聯名卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 1,
     "label": "國內一般消費 1% 無上限"
    },
    "overseas": {
     "rate": 2,
     "label": "國外一般消費 2% 無上限"
    }
   },
   "rules": [
    {
     "cats": [
      "applepay"
     ],
     "rate": 2,
     "uncapped": 1,
     "cap": 50,
     "capPeriod": "期",
     "needs": [
      "完成任務 1、2、3"
     ],
     "label": "Apple Pay 加碼 1%（每期上限 50 元）"
    }
   ],
   "notes": [
    "Gogoro 門市／網路商店 2%（每期上限 1,000 元）；Gogoro Network 電池資費最高 16%。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "bank": "兆豐銀行",
   "id": "mega-gogoro",
   "name": "兆豐Gogoro聯名卡",
   "sourceUrls": [
    "https://www.megabank.com.tw/personal/credit-card/card/overview/gogoro"
   ],
   "perks": [
    {
     "id": "mega-ins",
     "type": "travel_insurance",
     "title": "信用卡綜合保險（旅平險／不便險）",
     "detail": "旅平險依卡等：御璽／鈦金／晶緻／白金卡 2,000 萬、金卡／普卡 500 萬；班機延誤 7,000",
     "tier": "兆豐信用卡（依卡等）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2025-12-31",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.megabank.com.tw/personal/credit-card/rights/insurance"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "mega-air",
     "type": "airport",
     "sub": "parking",
     "title": "機場外圍停車",
     "detail": "桃園每次最高 6 天、全年 15 天；高雄全年 15 天",
     "tier": "e秒刷卡、e秒Happy卡、BT21卡、Mega One卡、利多御璽卡、雙幣鈦金商旅卡、將來銀行聯名卡、Gogoro聯名卡、統一7-ELEVEN獅聯名卡、歐付寶悠遊、美福御璽、雅芳御璽悠遊、個人商旅卡 Plus／Basic、所有鈦金／晶緻／白金卡等",
     "conditions": [
      "另需使用前 6 個月新增一般消費合計 NT$60,000",
      "使用前 6 個月內以該卡刷機票或團費單筆 NT$20,000"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.megabank.com.tw/personal/credit-card/rights/airport-parking"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple",
     "lots": [
      "桃園機場：日月亭平安停車場",
      "桃園機場：富士捷大園停車場",
      "高雄機場：大程（大鵬）停車場"
     ]
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "兆豐銀行",
    "e秒刷卡（含悠遊／一卡通聯名、萬事通金融信用卡）"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 0.5,
     "label": "非網路一般消費 0.5% 無上限"
    }
   },
   "rules": [
    {
     "cats": [
      "ecommerce",
      "momo",
      "shopee",
      "pchome",
      "coupang",
      "yahoo"
     ],
     "rate": 2.5,
     "uncapped": 0,
     "cap": 200,
     "capPeriod": "期",
     "label": "網路購物 2.5%（每期上限 200 元）"
    },
    {
     "cats": [
      "ecommerce",
      "momo",
      "shopee",
      "pchome",
      "coupang",
      "yahoo"
     ],
     "rate": 3,
     "uncapped": 0.5,
     "cap": 200,
     "capPeriod": "期",
     "needs": [
      "電子帳單（不含行動帳單）且取消紙本帳單",
      "前期帳單本行帳戶自動扣繳"
     ],
     "label": "網購 3%（再加碼 0.5% 無上限）"
    }
   ],
   "notes": [
    "國外一般消費比率官網未明列，未列入；全新卡友指定支付加碼 1%（12 個月，每期上限 100 元）未列入。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "bank": "兆豐銀行",
   "id": "mega-esecond",
   "name": "e秒刷卡（含悠遊／一卡通聯名、萬事通金融信用卡）",
   "sourceUrls": [
    "https://www.megabank.com.tw/personal/credit-card/card/overview/young2",
    "https://www.megabank.com.tw/personal/credit-card/card/overview/young",
    "https://www.megabank.com.tw/personal/credit-card/card/overview/young-combo"
   ],
   "perks": [
    {
     "id": "mega-ins",
     "type": "travel_insurance",
     "title": "信用卡綜合保險（旅平險／不便險）",
     "detail": "旅平險依卡等：御璽／鈦金／晶緻／白金卡 2,000 萬、金卡／普卡 500 萬；班機延誤 7,000",
     "tier": "兆豐信用卡（依卡等）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2025-12-31",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.megabank.com.tw/personal/credit-card/rights/insurance"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "mega-air",
     "type": "airport",
     "sub": "parking",
     "title": "機場外圍停車",
     "detail": "桃園每次最高 6 天、全年 15 天；高雄全年 15 天",
     "tier": "e秒刷卡、e秒Happy卡、BT21卡、Mega One卡、利多御璽卡、雙幣鈦金商旅卡、將來銀行聯名卡、Gogoro聯名卡、統一7-ELEVEN獅聯名卡、歐付寶悠遊、美福御璽、雅芳御璽悠遊、個人商旅卡 Plus／Basic、所有鈦金／晶緻／白金卡等",
     "conditions": [
      "另需使用前 6 個月新增一般消費合計 NT$60,000",
      "使用前 6 個月內以該卡刷機票或團費單筆 NT$20,000"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.megabank.com.tw/personal/credit-card/rights/airport-parking"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple",
     "lots": [
      "桃園機場：日月亭平安停車場",
      "桃園機場：富士捷大園停車場",
      "高雄機場：大程（大鵬）停車場"
     ]
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "兆豐銀行",
    "e秒Happy卡（含悠遊聯名、金融信用卡）"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {},
   "rules": [
    {
     "cats": [
      "ecommerce",
      "momo",
      "shopee",
      "pchome",
      "coupang",
      "yahoo"
     ],
     "rate": 2.5,
     "uncapped": 0,
     "cap": 200,
     "capPeriod": "期",
     "label": "網路購物 2.5%（每期上限 200 元）"
    },
    {
     "cats": [
      "agoda",
      "booking",
      "klook",
      "eztravel"
     ],
     "rate": 5,
     "uncapped": 0,
     "cap": 400,
     "capPeriod": "期",
     "label": "指定旅遊平台網購 5%（2.5%＋2.5%，各每期上限 200 元）",
     "note": "指定旅遊平台清單以官網為準。"
    }
   ],
   "notes": [
    "非網路一般消費比率頁面列 0.4%／0.1%／1.5% 等數字，對應條件未能確認，未列入。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "部分規則",
   "bank": "兆豐銀行",
   "id": "mega-happy",
   "name": "e秒Happy卡（含悠遊聯名、金融信用卡）",
   "sourceUrls": [
    "https://www.megabank.com.tw/personal/credit-card/card/overview/happy2",
    "https://www.megabank.com.tw/personal/credit-card/card/overview/happy",
    "https://www.megabank.com.tw/personal/credit-card/card/overview/happycombo"
   ],
   "perks": [
    {
     "id": "mega-ins",
     "type": "travel_insurance",
     "title": "信用卡綜合保險（旅平險／不便險）",
     "detail": "旅平險依卡等：御璽／鈦金／晶緻／白金卡 2,000 萬、金卡／普卡 500 萬；班機延誤 7,000",
     "tier": "兆豐信用卡（依卡等）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2025-12-31",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.megabank.com.tw/personal/credit-card/rights/insurance"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "mega-air",
     "type": "airport",
     "sub": "parking",
     "title": "機場外圍停車",
     "detail": "桃園每次最高 6 天、全年 15 天；高雄全年 15 天",
     "tier": "e秒刷卡、e秒Happy卡、BT21卡、Mega One卡、利多御璽卡、雙幣鈦金商旅卡、將來銀行聯名卡、Gogoro聯名卡、統一7-ELEVEN獅聯名卡、歐付寶悠遊、美福御璽、雅芳御璽悠遊、個人商旅卡 Plus／Basic、所有鈦金／晶緻／白金卡等",
     "conditions": [
      "另需使用前 6 個月新增一般消費合計 NT$60,000",
      "使用前 6 個月內以該卡刷機票或團費單筆 NT$20,000"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.megabank.com.tw/personal/credit-card/rights/airport-parking"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple",
     "lots": [
      "桃園機場：日月亭平安停車場",
      "桃園機場：富士捷大園停車場",
      "高雄機場：大程（大鵬）停車場"
     ]
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "兆豐銀行",
    "統一7-ELEVEN獅聯名卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "overseas": {
     "rate": 1.5,
     "label": "國外一般消費 1.5% 無上限"
    }
   },
   "rules": [],
   "notes": [
    "icash Pay 綁卡 7-ELEVEN 門市單筆滿 150 元加碼 10% OPENPOINT 等活動，期間與上限未逐項取得，未列入。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "部分規則",
   "bank": "兆豐銀行",
   "id": "mega-unilions",
   "name": "統一7-ELEVEN獅聯名卡",
   "basePoints": "國內一般消費每 25 元 1 點",
   "sourceUrls": [
    "https://www.megabank.com.tw/personal/credit-card/card/overview/unilions"
   ],
   "perks": [
    {
     "id": "mega-ins",
     "type": "travel_insurance",
     "title": "信用卡綜合保險（旅平險／不便險）",
     "detail": "旅平險依卡等：御璽／鈦金／晶緻／白金卡 2,000 萬、金卡／普卡 500 萬；班機延誤 7,000",
     "tier": "兆豐信用卡（依卡等）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2025-12-31",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.megabank.com.tw/personal/credit-card/rights/insurance"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "mega-air",
     "type": "airport",
     "sub": "parking",
     "title": "機場外圍停車",
     "detail": "桃園每次最高 6 天、全年 15 天；高雄全年 15 天",
     "tier": "e秒刷卡、e秒Happy卡、BT21卡、Mega One卡、利多御璽卡、雙幣鈦金商旅卡、將來銀行聯名卡、Gogoro聯名卡、統一7-ELEVEN獅聯名卡、歐付寶悠遊、美福御璽、雅芳御璽悠遊、個人商旅卡 Plus／Basic、所有鈦金／晶緻／白金卡等",
     "conditions": [
      "另需使用前 6 個月新增一般消費合計 NT$60,000",
      "使用前 6 個月內以該卡刷機票或團費單筆 NT$20,000"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.megabank.com.tw/personal/credit-card/rights/airport-parking"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple",
     "lots": [
      "桃園機場：日月亭平安停車場",
      "桃園機場：富士捷大園停車場",
      "高雄機場：大程（大鵬）停車場"
     ]
    },
    {
     "id": "mega-city",
     "type": "parking",
     "sub": "city",
     "title": "市區停車（紅利折抵）",
     "detail": "紅利 500 點折抵 1 小時",
     "tier": "個人商旅卡 Basic、統一7-ELEVEN獅聯名卡、中興保全聯名卡、Mega 白金／普卡／晶緻卡等",
     "conditions": [
      "無消費限制",
      "以紅利點數折抵停車費，每日 1 次、每次上限 3 小時；限實體卡過卡"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.megabank.com.tw/personal/credit-card/rights/city-parking"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex",
     "lots": [
      "台灣聯通",
      "中興嘟嘟房",
      "ViVi PARK",
      "車麻吉（Autopass）合作場站"
     ]
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "兆豐銀行",
    "將來銀行聯名卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 1,
     "label": "新增一般消費 1% 無上限"
    },
    "overseas": {
     "rate": 1,
     "label": "新增一般消費 1% 無上限"
    }
   },
   "rules": [],
   "notes": [
    "外送／影音／遊戲／共享租車加碼 10%（新戶）未列入。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "bank": "兆豐銀行",
   "id": "mega-nextbank",
   "name": "將來銀行聯名卡",
   "sourceUrls": [
    "https://www.megabank.com.tw/personal/credit-card/card/overview/next-bank"
   ],
   "perks": [
    {
     "id": "mega-ins",
     "type": "travel_insurance",
     "title": "信用卡綜合保險（旅平險／不便險）",
     "detail": "旅平險依卡等：御璽／鈦金／晶緻／白金卡 2,000 萬、金卡／普卡 500 萬；班機延誤 7,000",
     "tier": "兆豐信用卡（依卡等）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2025-12-31",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.megabank.com.tw/personal/credit-card/rights/insurance"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "mega-air",
     "type": "airport",
     "sub": "parking",
     "title": "機場外圍停車",
     "detail": "桃園每次最高 6 天、全年 15 天；高雄全年 15 天",
     "tier": "e秒刷卡、e秒Happy卡、BT21卡、Mega One卡、利多御璽卡、雙幣鈦金商旅卡、將來銀行聯名卡、Gogoro聯名卡、統一7-ELEVEN獅聯名卡、歐付寶悠遊、美福御璽、雅芳御璽悠遊、個人商旅卡 Plus／Basic、所有鈦金／晶緻／白金卡等",
     "conditions": [
      "另需使用前 6 個月新增一般消費合計 NT$60,000",
      "使用前 6 個月內以該卡刷機票或團費單筆 NT$20,000"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.megabank.com.tw/personal/credit-card/rights/airport-parking"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple",
     "lots": [
      "桃園機場：日月亭平安停車場",
      "桃園機場：富士捷大園停車場",
      "高雄機場：大程（大鵬）停車場"
     ]
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "兆豐銀行",
    "中鼎集團CTCI/ECOVE認同卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 0.5,
     "label": "國內 0.5%（綁電子帳單 1%）"
    }
   },
   "rules": [
    {
     "cats": [
      "@domestic"
     ],
     "rate": 1,
     "uncapped": 1,
     "needs": [
      "電子帳單（不含行動帳單）且取消紙本帳單"
     ],
     "label": "國內一般消費 1%"
    }
   ],
   "notes": [
    "認同卡；國外最高 1.6% 條件未取得。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "bank": "兆豐銀行",
   "id": "mega-ctci",
   "name": "中鼎集團CTCI/ECOVE認同卡",
   "sourceUrls": [
    "https://www.megabank.com.tw/personal/credit-card/card/overview/ctciecove-card"
   ],
   "perks": [
    {
     "id": "mega-ins",
     "type": "travel_insurance",
     "title": "信用卡綜合保險（旅平險／不便險）",
     "detail": "旅平險依卡等：御璽／鈦金／晶緻／白金卡 2,000 萬、金卡／普卡 500 萬；班機延誤 7,000",
     "tier": "兆豐信用卡（依卡等）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2025-12-31",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.megabank.com.tw/personal/credit-card/rights/insurance"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "兆豐銀行",
    "雅芳御璽悠遊聯名卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 0.5,
     "label": "店外一般消費 0.5% 無上限"
    }
   },
   "rules": [],
   "notes": [
    "雅芳通路 1%（每月上限 400 元）。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "bank": "兆豐銀行",
   "id": "mega-avon",
   "name": "雅芳御璽悠遊聯名卡",
   "sourceUrls": [
    "https://www.megabank.com.tw/personal/credit-card/card/overview/avon"
   ],
   "perks": [
    {
     "id": "mega-ins",
     "type": "travel_insurance",
     "title": "信用卡綜合保險（旅平險／不便險）",
     "detail": "旅平險依卡等：御璽／鈦金／晶緻／白金卡 2,000 萬、金卡／普卡 500 萬；班機延誤 7,000",
     "tier": "兆豐信用卡（依卡等）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2025-12-31",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.megabank.com.tw/personal/credit-card/rights/insurance"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "mega-air",
     "type": "airport",
     "sub": "parking",
     "title": "機場外圍停車",
     "detail": "桃園每次最高 6 天、全年 15 天；高雄全年 15 天",
     "tier": "e秒刷卡、e秒Happy卡、BT21卡、Mega One卡、利多御璽卡、雙幣鈦金商旅卡、將來銀行聯名卡、Gogoro聯名卡、統一7-ELEVEN獅聯名卡、歐付寶悠遊、美福御璽、雅芳御璽悠遊、個人商旅卡 Plus／Basic、所有鈦金／晶緻／白金卡等",
     "conditions": [
      "另需使用前 6 個月新增一般消費合計 NT$60,000",
      "使用前 6 個月內以該卡刷機票或團費單筆 NT$20,000"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.megabank.com.tw/personal/credit-card/rights/airport-parking"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple",
     "lots": [
      "桃園機場：日月亭平安停車場",
      "桃園機場：富士捷大園停車場",
      "高雄機場：大程（大鵬）停車場"
     ]
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "兆豐銀行",
    "兆豐悠遊聯名卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 0.25,
     "label": "當月 3 萬元以下 0.25%"
    }
   },
   "rules": [],
   "notes": [
    "級距：當月消費 3 萬以下 0.25%、3～8 萬部分 0.5%、8 萬以上部分 1%；每期上限 1,000 元。本站以最低級距估算。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "bank": "兆豐銀行",
   "id": "mega-easycard",
   "name": "兆豐悠遊聯名卡",
   "sourceUrls": [
    "https://www.megabank.com.tw/personal/credit-card/card/overview/easycard"
   ],
   "perks": [
    {
     "id": "mega-ins",
     "type": "travel_insurance",
     "title": "信用卡綜合保險（旅平險／不便險）",
     "detail": "旅平險依卡等：御璽／鈦金／晶緻／白金卡 2,000 萬、金卡／普卡 500 萬；班機延誤 7,000",
     "tier": "兆豐信用卡（依卡等）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2025-12-31",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.megabank.com.tw/personal/credit-card/rights/insurance"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "兆豐銀行",
    "中興保全聯名卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 0.2,
     "label": "國內外一般消費 0.2%"
    },
    "overseas": {
     "rate": 0.2,
     "label": "0.2%"
    }
   },
   "rules": [],
   "notes": [],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "bank": "兆豐銀行",
   "id": "mega-secom",
   "name": "中興保全聯名卡",
   "sourceUrls": [
    "https://www.megabank.com.tw/personal/credit-card/card/overview/secom"
   ],
   "perks": [
    {
     "id": "mega-ins",
     "type": "travel_insurance",
     "title": "信用卡綜合保險（旅平險／不便險）",
     "detail": "旅平險依卡等：御璽／鈦金／晶緻／白金卡 2,000 萬、金卡／普卡 500 萬；班機延誤 7,000",
     "tier": "兆豐信用卡（依卡等）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2025-12-31",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.megabank.com.tw/personal/credit-card/rights/insurance"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "mega-city",
     "type": "parking",
     "sub": "city",
     "title": "市區停車（紅利折抵）",
     "detail": "紅利 500 點折抵 1 小時",
     "tier": "個人商旅卡 Basic、統一7-ELEVEN獅聯名卡、中興保全聯名卡、Mega 白金／普卡／晶緻卡等",
     "conditions": [
      "無消費限制",
      "以紅利點數折抵停車費，每日 1 次、每次上限 3 小時；限實體卡過卡"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.megabank.com.tw/personal/credit-card/rights/city-parking"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex",
     "lots": [
      "台灣聯通",
      "中興嘟嘟房",
      "ViVi PARK",
      "車麻吉（Autopass）合作場站"
     ]
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "兆豐銀行",
    "美福聯名無限卡／御璽卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {},
   "rules": [],
   "notes": [
    "美福食集最高 2%（每月上限 1,000 元）、國外最高 1.5%，基本回饋條件未取得。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "僅列名",
   "bank": "兆豐銀行",
   "id": "mega-mayfull",
   "name": "美福聯名無限卡／御璽卡",
   "sourceUrls": [
    "https://www.megabank.com.tw/personal/credit-card/card/overview/mayfull"
   ],
   "perks": [
    {
     "id": "mega-ins",
     "type": "travel_insurance",
     "title": "信用卡綜合保險（旅平險／不便險）",
     "detail": "旅平險依卡等：御璽／鈦金／晶緻／白金卡 2,000 萬、金卡／普卡 500 萬；班機延誤 7,000",
     "tier": "兆豐信用卡（依卡等）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2025-12-31",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.megabank.com.tw/personal/credit-card/rights/insurance"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "mega-city",
     "type": "parking",
     "sub": "city",
     "title": "市區停車（紅利折抵）",
     "detail": "紅利 400 點折抵 1 小時",
     "tier": "美福聯名卡（無限／御璽）",
     "conditions": [
      "前月有新增一般消費",
      "以紅利點數折抵停車費，每日 1 次、每次上限 3 小時；限實體卡過卡"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.megabank.com.tw/personal/credit-card/rights/city-parking"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex",
     "lots": [
      "台灣聯通",
      "中興嘟嘟房",
      "ViVi PARK",
      "車麻吉（Autopass）合作場站"
     ]
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "兆豐銀行",
    "海悅國際聯名卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {},
   "rules": [],
   "notes": [
    "官網：最高 1.5% 無上限、台灣Pay 1.5%，基本比率未能確認。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "僅列名",
   "bank": "兆豐銀行",
   "id": "mega-hiyes",
   "name": "海悅國際聯名卡",
   "sourceUrls": [
    "https://www.megabank.com.tw/personal/credit-card/card/overview/hiyescard"
   ],
   "perks": [
    {
     "id": "mega-ins",
     "type": "travel_insurance",
     "title": "信用卡綜合保險（旅平險／不便險）",
     "detail": "旅平險依卡等：御璽／鈦金／晶緻／白金卡 2,000 萬、金卡／普卡 500 萬；班機延誤 7,000",
     "tier": "兆豐信用卡（依卡等）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2025-12-31",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.megabank.com.tw/personal/credit-card/rights/insurance"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "兆豐銀行",
    "歐付寶悠遊聯名卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {},
   "rules": [],
   "notes": [
    "回饋為歐付寶紅利點數，一般比率未取得。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "僅列名",
   "bank": "兆豐銀行",
   "id": "mega-opay",
   "name": "歐付寶悠遊聯名卡",
   "sourceUrls": [
    "https://www.megabank.com.tw/personal/credit-card/card/overview/opay"
   ],
   "perks": [
    {
     "id": "mega-ins",
     "type": "travel_insurance",
     "title": "信用卡綜合保險（旅平險／不便險）",
     "detail": "旅平險依卡等：御璽／鈦金／晶緻／白金卡 2,000 萬、金卡／普卡 500 萬；班機延誤 7,000",
     "tier": "兆豐信用卡（依卡等）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2025-12-31",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.megabank.com.tw/personal/credit-card/rights/insurance"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "mega-air",
     "type": "airport",
     "sub": "parking",
     "title": "機場外圍停車",
     "detail": "桃園每次最高 6 天、全年 15 天；高雄全年 15 天",
     "tier": "e秒刷卡、e秒Happy卡、BT21卡、Mega One卡、利多御璽卡、雙幣鈦金商旅卡、將來銀行聯名卡、Gogoro聯名卡、統一7-ELEVEN獅聯名卡、歐付寶悠遊、美福御璽、雅芳御璽悠遊、個人商旅卡 Plus／Basic、所有鈦金／晶緻／白金卡等",
     "conditions": [
      "另需使用前 6 個月新增一般消費合計 NT$60,000",
      "使用前 6 個月內以該卡刷機票或團費單筆 NT$20,000"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.megabank.com.tw/personal/credit-card/rights/airport-parking"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple",
     "lots": [
      "桃園機場：日月亭平安停車場",
      "桃園機場：富士捷大園停車場",
      "高雄機場：大程（大鵬）停車場"
     ]
    }
   ]
  },
  {
   "tagline": "限本行邀請；日本 3%、國外 1.5%、國內 1%",
   "keywords": [
    "台北富邦",
    "富邦IMPERIAL尊御世界卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 0.5,
     "label": "一般消費 0.5%（未符合條件）",
     "end": "2026-12-31"
    },
    "overseas": {
     "rate": 0.5,
     "label": "一般消費 0.5%（未符合條件）",
     "end": "2026-12-31"
    },
    "insurance": {
     "rate": 0.5,
     "label": "保費 0.5%（或分期 0 利率二選一）",
     "end": "2026-12-31"
    }
   },
   "rules": [
    {
     "cats": [
      "@domestic"
     ],
     "rate": 1,
     "uncapped": 1,
     "needs": [
      "本行帳戶自動扣繳卡費或電子帳單（取消實體帳單）擇一"
     ],
     "start": "2026-04-01",
     "end": "2026-12-31",
     "label": "國內一般消費 1% 無上限"
    },
    {
     "cats": [
      "@overseas"
     ],
     "exceptCats": [
      "japan"
     ],
     "rate": 1.5,
     "uncapped": 1.5,
     "needs": [
      "本行帳戶自動扣繳卡費或電子帳單（取消實體帳單）擇一"
     ],
     "start": "2026-04-01",
     "end": "2026-12-31",
     "label": "國外其他地區 1.5% 無上限"
    },
    {
     "cats": [
      "japan"
     ],
     "rate": 3,
     "uncapped": 3,
     "needs": [
      "本行帳戶自動扣繳卡費或電子帳單（取消實體帳單）擇一"
     ],
     "start": "2026-04-01",
     "end": "2026-12-31",
     "label": "日本地區一般消費 3% 無上限"
    }
   ],
   "notes": [
    "限本行邀請申辦。",
    "優惠期間 2026/4/1～2026/12/31（2026/5～2027/1 帳單），2027 年權益待官網公告。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "bank": "台北富邦",
   "id": "fubon-imperial",
   "name": "富邦IMPERIAL尊御世界卡",
   "sourceUrls": [
    "https://www.fubon.com/banking/personal/credit_card/all_card/imperial/imperial.htm"
   ],
   "perks": [
    {
     "id": "fubon-ins",
     "type": "travel_insurance",
     "title": "旅遊平安險與旅遊不便險",
     "detail": "旅平險 5,000 萬、傷害醫療 100 萬、海外全程旅平險 1,000 萬；班機延誤每人 1 萬",
     "tier": "富邦IMPERIAL尊御世界卡",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.fubon.com/banking/Personal/credit_card/trip_insurance/trip_insurance.htm"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "fubon-air",
     "type": "airport",
     "sub": "parking",
     "title": "機場外圍停車",
     "detail": "全年不限次數，每戶每次最高 30 天",
     "tier": "尊御世界卡（智富／恆富理財會員）",
     "conditions": [
      "單筆機團費 NT$10,000",
      "使用前 180 天內以該卡支付機票或團費，單筆達門檻"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.fubon.com/banking/Personal/credit_card/airport_parking/airport_parking.htm"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex",
     "lots": [
      "桃園機場：星威停車場",
      "台中機場：展伸停車場",
      "高雄機場：大鵬／大程停車場"
     ]
    },
    {
     "id": "fubon-city",
     "type": "parking",
     "sub": "city",
     "title": "市區停車",
     "detail": "每日 3 小時",
     "tier": "尊御世界卡（智富／恆富理財會員）",
     "conditions": [
      "前期帳單新增一般消費 NT$10,000",
      "前期帳單新增一般消費達門檻，正附卡合計每日 1 次、每期帳單上限 10 次"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.fubon.com/banking/personal/credit_card/local_parking/local_parking.htm"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple",
     "lots": [
      "中興嘟嘟房",
      "台灣聯通"
     ]
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "台北富邦",
    "富邦富利生活卡（含悠遊／icash聯名）"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {},
   "rules": [],
   "notes": [
    "點數現金價值未於產品頁公告，無法換算 %。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "點數制",
   "bank": "台北富邦",
   "id": "fubon-lifestyle",
   "name": "富邦富利生活卡（含悠遊／icash聯名）",
   "basePoints": "NT$20＝1 點；8 大生活通路 5 倍（NT$20＝5 點），當期滿 NT$3,000 始累積",
   "sourceUrls": [
    "https://www.fubon.com/banking/personal/credit_card/all_card/lifestyle/lifestyle.htm"
   ],
   "perks": [
    {
     "id": "fubon-ins",
     "type": "travel_insurance",
     "title": "旅遊平安險與旅遊不便險",
     "detail": "旅平險依卡等：世界／無限卡 3,500 萬、鈦金／御璽／晶緻卡 2,000 萬、白金卡 1,500 萬、金卡 1,000 萬、普卡 500 萬",
     "tier": "富邦信用卡（依卡等）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.fubon.com/banking/Personal/credit_card/trip_insurance/trip_insurance.htm"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "台北富邦",
    "富邦A money卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 0.7,
     "label": "新增一般消費 0.7% 無上限（不含保費）",
     "end": "2026-12-31"
    },
    "overseas": {
     "rate": 0.7,
     "label": "0.7% 無上限",
     "end": "2026-12-31"
    },
    "insurance": {
     "rate": 0.5,
     "label": "保費 0.5%（或分期二選一）"
    }
   },
   "rules": [],
   "notes": [],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "bank": "台北富邦",
   "id": "fubon-amoney",
   "name": "富邦A money卡",
   "sourceUrls": [
    "https://www.fubon.com/banking/personal/credit_card/all_card/amoney/amoney.htm"
   ],
   "perks": [
    {
     "id": "fubon-ins",
     "type": "travel_insurance",
     "title": "旅遊平安險與旅遊不便險",
     "detail": "旅平險依卡等：世界／無限卡 3,500 萬、鈦金／御璽／晶緻卡 2,000 萬、白金卡 1,500 萬、金卡 1,000 萬、普卡 500 萬",
     "tier": "富邦信用卡（依卡等）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.fubon.com/banking/Personal/credit_card/trip_insurance/trip_insurance.htm"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "台北富邦",
    "富邦采盟聯名卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 1,
     "label": "一般消費 1% 無上限"
    }
   },
   "rules": [],
   "notes": [],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "bank": "台北富邦",
   "id": "fubon-dutyfree",
   "name": "富邦采盟聯名卡",
   "sourceUrls": [
    "https://www.fubon.com/banking/personal/credit_card/all_card/dutyfree/dutyfree.htm"
   ],
   "perks": [
    {
     "id": "fubon-ins",
     "type": "travel_insurance",
     "title": "旅遊平安險與旅遊不便險",
     "detail": "旅平險依卡等：世界／無限卡 3,500 萬、鈦金／御璽／晶緻卡 2,000 萬、白金卡 1,500 萬、金卡 1,000 萬、普卡 500 萬",
     "tier": "富邦信用卡（依卡等）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.fubon.com/banking/Personal/credit_card/trip_insurance/trip_insurance.htm"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "台北富邦",
    "富邦財神卡／財神悠遊聯名卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 0.5,
     "label": "一般消費 0.5% 無上限",
     "end": "2026-12-31"
    },
    "overseas": {
     "rate": 0.5,
     "label": "0.5%",
     "end": "2026-12-31"
    }
   },
   "rules": [],
   "notes": [],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "bank": "台北富邦",
   "id": "fubon-fortune",
   "name": "富邦財神卡／財神悠遊聯名卡",
   "sourceUrls": [
    "https://www.fubon.com/banking/personal/credit_card/all_card/fortune/fortune.htm"
   ],
   "perks": [
    {
     "id": "fubon-ins",
     "type": "travel_insurance",
     "title": "旅遊平安險與旅遊不便險",
     "detail": "旅平險依卡等：世界／無限卡 3,500 萬、鈦金／御璽／晶緻卡 2,000 萬、白金卡 1,500 萬、金卡 1,000 萬、普卡 500 萬",
     "tier": "富邦信用卡（依卡等）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.fubon.com/banking/Personal/credit_card/trip_insurance/trip_insurance.htm"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "台北富邦",
    "台灣大哥大悠遊聯名卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "現金回饋",
   "base": {},
   "rules": [
    {
     "cats": [
      "telecom",
      "utilities"
     ],
     "rate": 2,
     "uncapped": 0.5,
     "cap": 225,
     "capPeriod": "期",
     "label": "台灣大電信費／凱擘等指定寬頻、有線電視費 2%（每期上限 NT$300）",
     "note": "官網：2% 每期回饋上限 NT$300，超出以 0.5% 計；cap 換算為加碼部分上限約 225 元。限台灣大哥大與指定業者。"
    }
   ],
   "notes": [
    "一般消費基本回饋未取得。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "部分規則",
   "bank": "台北富邦",
   "id": "fubon-twm",
   "name": "台灣大哥大悠遊聯名卡",
   "sourceUrls": [
    "https://www.fubon.com/banking/personal/credit_card/all_card/twmobile_s/twmobile_s.htm"
   ],
   "perks": [
    {
     "id": "fubon-ins",
     "type": "travel_insurance",
     "title": "旅遊平安險與旅遊不便險",
     "detail": "旅平險依卡等：世界／無限卡 3,500 萬、鈦金／御璽／晶緻卡 2,000 萬、白金卡 1,500 萬、金卡 1,000 萬、普卡 500 萬",
     "tier": "富邦信用卡（依卡等）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.fubon.com/banking/Personal/credit_card/trip_insurance/trip_insurance.htm"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "國內外 1%、國外實體 2.5% 無上限",
   "keywords": [
    "中國信託",
    "中信銀行卡"
   ],
   "colors": [
    "#0b6e4f",
    "#053b2a"
   ],
   "rewardUnit": "中信點（1 點＝1 元）",
   "base": {
    "domestic": {
     "rate": 1,
     "label": "國內一般消費 1% 無上限"
    },
    "overseas": {
     "rate": 1,
     "label": "國外一般消費 1% 無上限"
    }
   },
   "rules": [
    {
     "cats": [
      "@overseas"
     ],
     "rate": 2.5,
     "uncapped": 2.5,
     "label": "國外實體商店 2.5%（1%＋加碼 1.5%）",
     "note": "限國外實體商店，國外網路消費為 1%。"
    },
    {
     "cats": [
      "autoload"
     ],
     "rate": 10,
     "uncapped": 0,
     "cap": 50,
     "capUnit": "點",
     "capPeriod": "月",
     "needs": [
      "悠遊卡當月自動加值滿 NT$500"
     ],
     "label": "悠遊卡自動加值 10%"
    }
   ],
   "notes": [],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "bank": "中國信託",
   "id": "ctbc-bankcard",
   "name": "中信銀行卡",
   "sourceUrls": [
    "https://www.ctbcbank.com/twrbo/zh_tw/cc_index/cc_product/cc_introduction_index/B_CTBCPoint.html"
   ],
   "perks": [
    {
     "id": "ctbc-ins",
     "type": "travel_insurance",
     "title": "旅行平安險",
     "detail": "身故及失能保額依卡別，最高 5,000 萬（鼎極卡等級），移靈費用 3 萬",
     "tier": "中國信託信用卡（依卡別）",
     "conditions": [
      "以該卡支付公共運輸工具全額票款或 80% 以上團費"
     ],
     "sourceUrls": [
      "https://www.ctbcbank.com/twrbo/zh_tw/cc_index/cc_additional/cc_add_index/cc_add_ins_travel.html"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "國內外 1%、國外實體 2.5%；Q4 亞洲旅遊／指定網購最高 5%",
   "keywords": [
    "中國信託",
    "商旅鈦金卡"
   ],
   "colors": [
    "#4b5563",
    "#1f2937"
   ],
   "rewardUnit": "中信點（1 點＝1 元）",
   "base": {
    "domestic": {
     "rate": 1,
     "label": "國內一般消費 1%"
    },
    "overseas": {
     "rate": 1,
     "label": "國外一般消費 1%"
    }
   },
   "rules": [
    {
     "cats": [
      "@overseas"
     ],
     "rate": 2.5,
     "uncapped": 2.5,
     "label": "國外實體商店 2.5%"
    },
    {
     "cats": [
      "japan",
      "korea"
     ],
     "rate": 5,
     "uncapped": 2.5,
     "cap": 300,
     "capPeriod": "月",
     "needs": [
      "需登錄"
     ],
     "quota": "每月限量 4,000 名",
     "start": "2026-10-01",
     "end": "2026-12-31",
     "label": "亞洲地區實體商店最高 5%",
     "note": "適用日本、韓國、香港、澳門、泰國、新加坡、越南、馬來西亞、印尼實體商店。"
    },
    {
     "cats": [
      "shopee",
      "momo",
      "coupang"
     ],
     "rate": 5,
     "uncapped": 1,
     "cap": 300,
     "capPeriod": "月",
     "needs": [
      "需登錄"
     ],
     "quota": "每月限量 3,000 名",
     "start": "2026-10-01",
     "end": "2026-12-31",
     "label": "蝦皮／momo／酷澎最高 5%"
    }
   ],
   "notes": [],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "bank": "中國信託",
   "id": "ctbc-ep-titanium",
   "name": "商旅鈦金卡",
   "sourceUrls": [
    "https://www.ctbcbank.com/twrbo/zh_tw/cc_index/cc_product/cc_introduction_index/B_EP_Titanium.html"
   ],
   "perks": [
    {
     "id": "ctbc-ins",
     "type": "travel_insurance",
     "title": "旅行平安險",
     "detail": "身故及失能保額依卡別，最高 5,000 萬（鼎極卡等級），移靈費用 3 萬",
     "tier": "中國信託信用卡（依卡別）",
     "conditions": [
      "以該卡支付公共運輸工具全額票款或 80% 以上團費"
     ],
     "sourceUrls": [
      "https://www.ctbcbank.com/twrbo/zh_tw/cc_index/cc_additional/cc_add_index/cc_add_ins_travel.html"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "保險 1.68%、量販超市與餐廳 1%",
   "keywords": [
    "中國信託",
    "寰遊美國運通卡"
   ],
   "colors": [
    "#1b4f8c",
    "#0c2547"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 0.6,
     "label": "其他產業 0.6% 無上限"
    },
    "overseas": {
     "rate": 0.6,
     "label": "國外消費 0.6% 無上限"
    },
    "insurance": {
     "rate": 1.68,
     "label": "保險 1.68% 無上限"
    }
   },
   "rules": [
    {
     "cats": [
      "supermarket",
      "dining",
      "pxmart",
      "carrefour",
      "cafe"
     ],
     "rate": 1,
     "uncapped": 1,
     "label": "量販超市、餐廳 1% 無上限",
     "note": "限本行正面表列且符合美國運通行業代碼之商店。"
    }
   ],
   "notes": [],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "bank": "中國信託",
   "id": "ctbc-hae",
   "name": "寰遊美國運通卡",
   "sourceUrls": [
    "https://www.ctbcbank.com/twrbo/zh_tw/cc_index/cc_product/cc_introduction_index/B_HAE.html"
   ],
   "perks": [
    {
     "id": "ctbc-ins",
     "type": "travel_insurance",
     "title": "旅行平安險",
     "detail": "身故及失能保額依卡別，最高 5,000 萬（鼎極卡等級），移靈費用 3 萬",
     "tier": "中國信託信用卡（依卡別）",
     "conditions": [
      "以該卡支付公共運輸工具全額票款或 80% 以上團費"
     ],
     "sourceUrls": [
      "https://www.ctbcbank.com/twrbo/zh_tw/cc_index/cc_additional/cc_add_index/cc_add_ins_travel.html"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "國內 0.8%、國外 1.2% 現金回饋",
   "keywords": [
    "中國信託",
    "鼎極世界卡（含各聯名鼎極世界卡）"
   ],
   "colors": [
    "#2b2b2b",
    "#000"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 0.8,
     "label": "國內消費 0.8%"
    },
    "overseas": {
     "rate": 1.2,
     "label": "國外消費 1.2%"
    }
   },
   "rules": [],
   "notes": [
    "鼎極無限卡／極緻卡為紅利點數制：國內 3 倍、國外 5 倍（含原 1 倍），點數價值未公告，未列入。",
    "漢神、台北101、大葉髙島屋、南紡等聯名鼎極世界卡同為國內 0.8%／國外 1.2%。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "bank": "中國信託",
   "id": "ctbc-top-world",
   "name": "鼎極世界卡（含各聯名鼎極世界卡）",
   "sourceUrls": [
    "https://www.ctbcbank.com/twrbo/zh_tw/cc_index/cc_product/cc_introduction_index/B_Top.html",
    "https://www.ctbcbank.com/twrbo/zh_tw/cc_index/cc_product/cc_introduction_index/C_HanShin_K.html"
   ],
   "perks": [
    {
     "id": "ctbc-ins",
     "type": "travel_insurance",
     "title": "旅行平安險",
     "detail": "身故及失能保額依卡別，最高 5,000 萬（鼎極卡等級），移靈費用 3 萬",
     "tier": "中國信託信用卡（依卡別）",
     "conditions": [
      "以該卡支付公共運輸工具全額票款或 80% 以上團費"
     ],
     "sourceUrls": [
      "https://www.ctbcbank.com/twrbo/zh_tw/cc_index/cc_additional/cc_add_index/cc_add_ins_travel.html"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "ctbc-air",
     "type": "airport",
     "sub": "parking",
     "title": "國際機場停車",
     "detail": "全年不限次數，每戶每次最高 30 天",
     "tier": "鼎極卡系列（中國信託／Global Mall／LINE Pay／TAIPEI 101／大葉髙島屋／中信兄弟／中華電信／南紡／漢神等鼎極卡）、uniopen世界卡、財管鼎鑽卡、中華航空鼎尊／璀燦無限卡、萬豪鼎尊無限／無限卡、遠東SOGO鼎尊無限／無限卡、大中華攜手飛無限／商務御璽卡、LEXUS商務世界卡、中國信託商務卡",
     "conditions": [
      "前 1 個月帳單新增消費滿 NT$20,000；或前 3 個月累計滿 NT$100,000；或前 12 個月累計滿 NT$600,000。桃園機場請先預約"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.ctbcbank.com/twrbo/zh_tw/cc_index/cc_additional/cc_add_index/cc_add_airportparking.html"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple",
     "lots": [
      "桃園機場：日月亭平安停車場",
      "桃園機場：大園出國停車場（第三停車場）",
      "高雄機場：大程國際停車場"
     ]
    },
    {
     "id": "ctbc-city",
     "type": "parking",
     "sub": "city",
     "title": "市區停車優惠",
     "detail": "每日 1 次、每次最多 2 小時，每月上限 10 次",
     "tier": "鼎極卡系列（中國信託／Global Mall／LINE Pay／TAIPEI 101／大葉髙島屋／中信兄弟／中華電信／南紡／紙風車等鼎極卡）、uniopen世界卡、ANA 無限／極緻／商務御璽卡、大中華攜手飛無限／商務御璽卡、中華航空鼎尊／璀璨無限卡、中國信託商務卡",
     "conditions": [
      "每戶前 1 個月帳單新增消費 NT$20,000；或前 3 個月累計 NT$100,000；或前 12 個月累計 NT$600,000（正附卡合併）"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.ctbcbank.com/twrbo/zh_tw/cc_index/cc_additional/cc_add_index/cc_add_urbanpark.html"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple",
     "lots": [
      "中興嘟嘟房",
      "台灣聯通",
      "24TPS 永固便利",
      "詮營停車場",
      "車麻吉（Autopass）合作場站"
     ]
    }
   ]
  },
  {
   "tagline": "國內 0.5% 無上限；國內月消費滿額國外最高 2.5%",
   "keywords": [
    "中國信託",
    "現金回饋鈦金卡（含漢神／101／大葉髙島屋鈦金聯名）"
   ],
   "colors": [
    "#6b7280",
    "#374151"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 0.5,
     "label": "國內 0.5% 無上限"
    },
    "overseas": {
     "rate": 0.5,
     "label": "國外基本 0.5%"
    }
   },
   "rules": [
    {
     "cats": [
      "@overseas"
     ],
     "rate": 2.5,
     "uncapped": 2.5,
     "needs": [
      "當期國內新增消費 NT$100,000 以上"
     ],
     "label": "國外最高 2.5%（國內月消費 10 萬以上）",
     "note": "國外回饋率依國內新增消費分級：0–19,999 元 0.5%；20,000–39,999 元 1%；40,000–99,999 元 1.5%；100,000 元以上 2.5%。"
    },
    {
     "cats": [
      "@overseas"
     ],
     "rate": 1.5,
     "uncapped": 1.5,
     "needs": [
      "當期國內新增消費 NT$40,000–99,999"
     ],
     "label": "國外 1.5%（國內月消費 4–10 萬）"
    },
    {
     "cats": [
      "@overseas"
     ],
     "rate": 1,
     "uncapped": 1,
     "needs": [
      "當期國內新增消費 NT$20,000–39,999"
     ],
     "label": "國外 1%（國內月消費 2–4 萬）"
    }
   ],
   "notes": [],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "bank": "中國信託",
   "id": "ctbc-cash-titanium",
   "name": "現金回饋鈦金卡（含漢神／101／大葉髙島屋鈦金聯名）",
   "sourceUrls": [
    "https://www.ctbcbank.com/twrbo/zh_tw/cc_index/cc_product/cc_introduction_index/C_HanShin_K.html",
    "https://www.ctbcbank.com/twrbo/zh_tw/cc_index/cc_product/cc_introduction_index/C_TAIPEI101.html"
   ],
   "perks": [
    {
     "id": "ctbc-ins",
     "type": "travel_insurance",
     "title": "旅行平安險",
     "detail": "身故及失能保額依卡別，最高 5,000 萬（鼎極卡等級），移靈費用 3 萬",
     "tier": "中國信託信用卡（依卡別）",
     "conditions": [
      "以該卡支付公共運輸工具全額票款或 80% 以上團費"
     ],
     "sourceUrls": [
      "https://www.ctbcbank.com/twrbo/zh_tw/cc_index/cc_additional/cc_add_index/cc_add_ins_travel.html"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "館內最高 3%、國外實體最高 3%",
   "keywords": [
    "中國信託",
    "台北101尊榮鼎極卡"
   ],
   "colors": [
    "#3a3a3a",
    "#111"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 1,
     "label": "國內消費 1% 無上限"
    },
    "overseas": {
     "rate": 1.2,
     "label": "國外消費 1.2% 無上限"
    }
   },
   "rules": [
    {
     "cats": [
      "@overseas"
     ],
     "rate": 3,
     "uncapped": 1.2,
     "cap": 2500,
     "capPeriod": "季",
     "start": "2026-07-01",
     "end": "2026-12-31",
     "label": "國外實體商店最高 3%（加碼 1.8%）"
    }
   ],
   "notes": [
    "台北101 館內最高 3%（含國內 1%＋2% 101Point），本站無台北101 類別，未列入計算。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "bank": "中國信託",
   "id": "ctbc-taipei101-top",
   "name": "台北101尊榮鼎極卡",
   "sourceUrls": [
    "https://www.ctbcbank.com/twrbo/zh_tw/cc_index/cc_product/cc_introduction_index/C_TAIPEI101.html"
   ],
   "perks": [
    {
     "id": "ctbc-ins",
     "type": "travel_insurance",
     "title": "旅行平安險",
     "detail": "身故及失能保額依卡別，最高 5,000 萬（鼎極卡等級），移靈費用 3 萬",
     "tier": "中國信託信用卡（依卡別）",
     "conditions": [
      "以該卡支付公共運輸工具全額票款或 80% 以上團費"
     ],
     "sourceUrls": [
      "https://www.ctbcbank.com/twrbo/zh_tw/cc_index/cc_additional/cc_add_index/cc_add_ins_travel.html"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "ctbc-air",
     "type": "airport",
     "sub": "parking",
     "title": "國際機場停車",
     "detail": "全年不限次數，每戶每次最高 30 天",
     "tier": "鼎極卡系列（中國信託／Global Mall／LINE Pay／TAIPEI 101／大葉髙島屋／中信兄弟／中華電信／南紡／漢神等鼎極卡）、uniopen世界卡、財管鼎鑽卡、中華航空鼎尊／璀燦無限卡、萬豪鼎尊無限／無限卡、遠東SOGO鼎尊無限／無限卡、大中華攜手飛無限／商務御璽卡、LEXUS商務世界卡、中國信託商務卡",
     "conditions": [
      "前 1 個月帳單新增消費滿 NT$20,000；或前 3 個月累計滿 NT$100,000；或前 12 個月累計滿 NT$600,000。桃園機場請先預約"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.ctbcbank.com/twrbo/zh_tw/cc_index/cc_additional/cc_add_index/cc_add_airportparking.html"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple",
     "lots": [
      "桃園機場：日月亭平安停車場",
      "桃園機場：大園出國停車場（第三停車場）",
      "高雄機場：大程國際停車場"
     ]
    },
    {
     "id": "ctbc-city",
     "type": "parking",
     "sub": "city",
     "title": "市區停車優惠",
     "detail": "每日 1 次、每次最多 2 小時，每月上限 10 次",
     "tier": "鼎極卡系列（中國信託／Global Mall／LINE Pay／TAIPEI 101／大葉髙島屋／中信兄弟／中華電信／南紡／紙風車等鼎極卡）、uniopen世界卡、ANA 無限／極緻／商務御璽卡、大中華攜手飛無限／商務御璽卡、中華航空鼎尊／璀璨無限卡、中國信託商務卡",
     "conditions": [
      "每戶前 1 個月帳單新增消費 NT$20,000；或前 3 個月累計 NT$100,000；或前 12 個月累計 NT$600,000（正附卡合併）"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.ctbcbank.com/twrbo/zh_tw/cc_index/cc_additional/cc_add_index/cc_add_urbanpark.html"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple",
     "lots": [
      "中興嘟嘟房",
      "台灣聯通",
      "24TPS 永固便利",
      "詮營停車場",
      "車麻吉（Autopass）合作場站"
     ]
    },
    {
     "id": "ctbc-101-mall",
     "type": "parking",
     "sub": "mall",
     "title": "台北101 館內停車",
     "detail": "信義區免費停車最高 4 小時（依卡別）",
     "tier": "TAIPEI 101 聯名卡",
     "conditions": [],
     "sourceUrls": [
      "https://www.ctbcbank.com/twrbo/zh_tw/cc_index/cc_product/cc_introduction_index/C_TAIPEI101.html"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple",
     "lots": [
      "台北101"
     ]
    }
   ]
  },
  {
   "tagline": "館外 0.5%、館內 0.8% 起",
   "keywords": [
    "中國信託",
    "Mitsui Shopping Park LaLaport聯名卡"
   ],
   "colors": [
    "#d1495b",
    "#6b1d2a"
   ],
   "rewardUnit": "中信點（1 點＝1 元）",
   "base": {
    "domestic": {
     "rate": 0.5,
     "label": "館外一般消費 0.5% 無上限"
    },
    "overseas": {
     "rate": 0.5,
     "label": "館外一般消費 0.5% 無上限"
    }
   },
   "rules": [
    {
     "cats": [
      "streaming",
      "agoda",
      "booking"
     ],
     "rate": 2,
     "uncapped": 0.5,
     "label": "海外訂閱／網購／訂房平台 2%（JCB 卡）",
     "needs": [
      "限 JCB 卡、需為海外平台交易"
     ],
     "note": "如 Spotify、Netflix、Agoda、Booking.com 等海外商戶。"
    }
   ],
   "notes": [
    "LaLaport 館內 0.8%，館內特別回饋最高 6%（加碼每月上限 500 點），本站無 LaLaport 類別，未列入。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "bank": "中國信託",
   "id": "ctbc-lalaport",
   "name": "Mitsui Shopping Park LaLaport聯名卡",
   "sourceUrls": [
    "https://www.ctbcbank.com/twrbo/zh_tw/cc_index/cc_product/cc_introduction_index/C_LaLaport.html"
   ],
   "perks": [
    {
     "id": "ctbc-ins",
     "type": "travel_insurance",
     "title": "旅行平安險",
     "detail": "身故及失能保額依卡別，最高 5,000 萬（鼎極卡等級），移靈費用 3 萬",
     "tier": "中國信託信用卡（依卡別）",
     "conditions": [
      "以該卡支付公共運輸工具全額票款或 80% 以上團費"
     ],
     "sourceUrls": [
      "https://www.ctbcbank.com/twrbo/zh_tw/cc_index/cc_additional/cc_add_index/cc_add_ins_travel.html"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "ctbc-lala-mall",
     "type": "parking",
     "sub": "mall",
     "title": "Mitsui Shopping Park LaLaport 館內停車",
     "detail": "天天免費停車 2 小時（每卡每日 1 次）",
     "tier": "聯名卡",
     "conditions": [],
     "sourceUrls": [
      "https://www.ctbcbank.com/twrbo/zh_tw/cc_index/cc_product/cc_introduction_index/C_LaLaport.html"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple",
     "lots": [
      "Mitsui Shopping Park LaLaport"
     ]
    }
   ]
  },
  {
   "tagline": "館內最高 3%、館外 0.5%",
   "keywords": [
    "中國信託",
    "漢神洲際聯名卡（台中）"
   ],
   "colors": [
    "#8a1538",
    "#3d0918"
   ],
   "rewardUnit": "中信點（1 點＝1 元）",
   "base": {
    "domestic": {
     "rate": 0.5,
     "label": "館外一般消費 0.5% 無上限"
    },
    "overseas": {
     "rate": 0.5,
     "label": "館外一般消費 0.5%"
    }
   },
   "rules": [],
   "notes": [
    "漢神洲際館內 1% 無上限＋加碼 2%（極緻卡月上限 7,500 點、晶緻卡 2,500 點），本站無漢神類別，未列入。",
    "國外消費官網標示最高 2%（等值），條件未完整取得。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "bank": "中國信託",
   "id": "ctbc-hanshin",
   "name": "漢神洲際聯名卡（台中）",
   "sourceUrls": [
    "https://www.ctbcbank.com/twrbo/zh_tw/cc_index/cc_product/cc_introduction_index/C_HanShin.html"
   ],
   "perks": [
    {
     "id": "ctbc-ins",
     "type": "travel_insurance",
     "title": "旅行平安險",
     "detail": "身故及失能保額依卡別，最高 5,000 萬（鼎極卡等級），移靈費用 3 萬",
     "tier": "中國信託信用卡（依卡別）",
     "conditions": [
      "以該卡支付公共運輸工具全額票款或 80% 以上團費"
     ],
     "sourceUrls": [
      "https://www.ctbcbank.com/twrbo/zh_tw/cc_index/cc_additional/cc_add_index/cc_add_ins_travel.html"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "ctbc-hanshin-mall",
     "type": "parking",
     "sub": "mall",
     "title": "台中漢神洲際購物廣場 館內停車",
     "detail": "免費停車最高 4 小時，漢神 Plus App 會員加贈 1 小時",
     "tier": "聯名卡",
     "conditions": [],
     "start": "2026-04-10",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.ctbcbank.com/twrbo/zh_tw/cc_index/cc_product/cc_introduction_index/C_HanShin.html"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple",
     "lots": [
      "台中漢神洲際購物廣場"
     ]
    }
   ]
  },
  {
   "tagline": "1% Hami Point 無上限、代扣電信費 2%",
   "keywords": [
    "中國信託",
    "中華電信聯名卡"
   ],
   "colors": [
    "#00609c",
    "#002f4d"
   ],
   "rewardUnit": "Hami Point（1 點＝1 元）",
   "base": {
    "domestic": {
     "rate": 1,
     "label": "一般消費 1% 無上限"
    }
   },
   "rules": [
    {
     "cats": [
      "telecom"
     ],
     "rate": 2,
     "uncapped": 1,
     "cap": 500,
     "capUnit": "點",
     "capPeriod": "筆",
     "needs": [
      "定期代扣繳中華電信電信費"
     ],
     "label": "代扣中華電信電信費 2%"
    }
   ],
   "notes": [
    "七大生活通路最高 3%、Hami Pay 掃碼最高 3%（2026/7/1–12/31，每戶每月上限 300 點）：通路清單未完整取得，未列入計算。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "bank": "中國信託",
   "id": "ctbc-cht",
   "name": "中華電信聯名卡",
   "sourceUrls": [
    "https://www.ctbcbank.com/twrbo/zh_tw/cc_index/cc_product/cc_introduction_index/C_CHT.html"
   ],
   "perks": [
    {
     "id": "ctbc-ins",
     "type": "travel_insurance",
     "title": "旅行平安險",
     "detail": "身故及失能保額依卡別，最高 5,000 萬（鼎極卡等級），移靈費用 3 萬",
     "tier": "中國信託信用卡（依卡別）",
     "conditions": [
      "以該卡支付公共運輸工具全額票款或 80% 以上團費"
     ],
     "sourceUrls": [
      "https://www.ctbcbank.com/twrbo/zh_tw/cc_index/cc_additional/cc_add_index/cc_add_ins_travel.html"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "國內 1%、加油量販旅遊國外 2%",
   "keywords": [
    "中國信託",
    "和泰聯名卡"
   ],
   "colors": [
    "#c8102e",
    "#5c0715"
   ],
   "rewardUnit": "和泰Points（1 點＝1 元）",
   "base": {
    "domestic": {
     "rate": 1,
     "label": "國內消費 1% 無上限"
    }
   },
   "rules": [
    {
     "cats": [
      "cpc",
      "supermarket",
      "travel",
      "@overseas",
      "pxmart",
      "carrefour",
      "agoda",
      "booking",
      "klook",
      "eztravel",
      "airline"
     ],
     "rate": 2,
     "uncapped": 1,
     "cap": 800,
     "capUnit": "點",
     "capPeriod": "月",
     "start": "2026-07-01",
     "end": "2026-12-31",
     "label": "指定加油／量販／旅遊、國外消費 2%",
     "note": "加油限中信收單之中油直營與加盟站。"
    }
   ],
   "notes": [
    "yoxi、iRent、HOTAI購商城等指定通路最高 10%（需綁和泰Pay／登錄）未列入。",
    "TOYOTA／Lexus 購車尾款 0.6%。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "bank": "中國信託",
   "id": "ctbc-hotai",
   "name": "和泰聯名卡",
   "sourceUrls": [
    "https://www.ctbcbank.com/twrbo/zh_tw/cc_index/cc_product/cc_introduction_index/C_HOTAI.html"
   ],
   "perks": [
    {
     "id": "ctbc-ins",
     "type": "travel_insurance",
     "title": "旅行平安險",
     "detail": "身故及失能保額依卡別，最高 5,000 萬（鼎極卡等級），移靈費用 3 萬",
     "tier": "中國信託信用卡（依卡別）",
     "conditions": [
      "以該卡支付公共運輸工具全額票款或 80% 以上團費"
     ],
     "sourceUrls": [
      "https://www.ctbcbank.com/twrbo/zh_tw/cc_index/cc_additional/cc_add_index/cc_add_ins_travel.html"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "中國信託",
    "中信兄弟聯名卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "紅利點數",
   "base": {},
   "rules": [],
   "notes": [
    "紅利點數：每 NT$10＝1 點超象點；國內一般 3 倍、國外 5 倍（指定卡別）；超象點 100 點折 NT$3（官網未公告固定點數現金價值，未換算回饋率）。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "點數制",
   "bank": "中國信託",
   "id": "ctbc-brothers",
   "name": "中信兄弟聯名卡",
   "basePoints": "每 NT$10＝1 點超象點；國內一般 3 倍、國外 5 倍（指定卡別）；超象點 100 點折 NT$3",
   "sourceUrls": [
    "https://www.ctbcbank.com/twrbo/zh_tw/cc_index/cc_product/cc_introduction_index/C_Brothers.html"
   ],
   "perks": [
    {
     "id": "ctbc-ins",
     "type": "travel_insurance",
     "title": "旅行平安險",
     "detail": "身故及失能保額依卡別，最高 5,000 萬（鼎極卡等級），移靈費用 3 萬",
     "tier": "中國信託信用卡（依卡別）",
     "conditions": [
      "以該卡支付公共運輸工具全額票款或 80% 以上團費"
     ],
     "sourceUrls": [
      "https://www.ctbcbank.com/twrbo/zh_tw/cc_index/cc_additional/cc_add_index/cc_add_ins_travel.html"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "中國信託",
    "LEXUS聯名卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "紅利點數",
   "base": {},
   "rules": [],
   "notes": [
    "紅利點數：國內 3 倍紅利、國外／中油／Lexus 據點 5 倍；1,000 點折 Lexus 消費 NT$80（官網未公告固定點數現金價值，未換算回饋率）。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "點數制",
   "bank": "中國信託",
   "id": "ctbc-lexus",
   "name": "LEXUS聯名卡",
   "basePoints": "國內 3 倍紅利、國外／中油／Lexus 據點 5 倍；1,000 點折 Lexus 消費 NT$80",
   "sourceUrls": [
    "https://www.ctbcbank.com/twrbo/zh_tw/cc_index/cc_product/cc_introduction_index/C_LEXUS.html"
   ],
   "perks": [
    {
     "id": "ctbc-ins",
     "type": "travel_insurance",
     "title": "旅行平安險",
     "detail": "身故及失能保額依卡別，最高 5,000 萬（鼎極卡等級），移靈費用 3 萬",
     "tier": "中國信託信用卡（依卡別）",
     "conditions": [
      "以該卡支付公共運輸工具全額票款或 80% 以上團費"
     ],
     "sourceUrls": [
      "https://www.ctbcbank.com/twrbo/zh_tw/cc_index/cc_additional/cc_add_index/cc_add_ins_travel.html"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "中國信託",
    "Global Mall聯名卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "紅利點數",
   "base": {},
   "rules": [],
   "notes": [
    "紅利點數：無限卡國內 3 倍、國外 5 倍；御璽卡館內／時尚族群／國外 3 倍；白金卡 NT$30＝1 點（官網未公告固定點數現金價值，未換算回饋率）。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "點數制",
   "bank": "中國信託",
   "id": "ctbc-globalmall",
   "name": "Global Mall聯名卡",
   "basePoints": "無限卡國內 3 倍、國外 5 倍；御璽卡館內／時尚族群／國外 3 倍；白金卡 NT$30＝1 點",
   "sourceUrls": [
    "https://www.ctbcbank.com/twrbo/zh_tw/cc_index/cc_product/cc_introduction_index/C_Globalmall.html"
   ],
   "perks": [
    {
     "id": "ctbc-ins",
     "type": "travel_insurance",
     "title": "旅行平安險",
     "detail": "身故及失能保額依卡別，最高 5,000 萬（鼎極卡等級），移靈費用 3 萬",
     "tier": "中國信託信用卡（依卡別）",
     "conditions": [
      "以該卡支付公共運輸工具全額票款或 80% 以上團費"
     ],
     "sourceUrls": [
      "https://www.ctbcbank.com/twrbo/zh_tw/cc_index/cc_additional/cc_add_index/cc_add_ins_travel.html"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "ctbc-gm-mall",
     "type": "parking",
     "sub": "mall",
     "title": "Global Mall 環球購物中心 館內停車",
     "detail": "消費滿額享館內免費停車，最高 4 小時（依卡等）",
     "tier": "聯名卡",
     "conditions": [],
     "sourceUrls": [
      "https://www.ctbcbank.com/twrbo/zh_tw/cc_index/cc_product/cc_introduction_index/C_Globalmall.html"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple",
     "lots": [
      "Global Mall 環球購物中心"
     ]
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "中國信託",
    "秀泰聯名卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "紅利點數",
   "base": {},
   "rules": [],
   "notes": [
    "紅利點數：晶緻卡館內／時尚族群／國外 3 倍；白金卡 NT$30＝1 點；秀泰影城 100 點折 NT$10（官網未公告固定點數現金價值，未換算回饋率）。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "點數制",
   "bank": "中國信託",
   "id": "ctbc-showtime",
   "name": "秀泰聯名卡",
   "basePoints": "晶緻卡館內／時尚族群／國外 3 倍；白金卡 NT$30＝1 點；秀泰影城 100 點折 NT$10",
   "sourceUrls": [
    "https://www.ctbcbank.com/twrbo/zh_tw/cc_index/cc_product/cc_introduction_index/C_SHOWTIME.html"
   ],
   "perks": [
    {
     "id": "ctbc-ins",
     "type": "travel_insurance",
     "title": "旅行平安險",
     "detail": "身故及失能保額依卡別，最高 5,000 萬（鼎極卡等級），移靈費用 3 萬",
     "tier": "中國信託信用卡（依卡別）",
     "conditions": [
      "以該卡支付公共運輸工具全額票款或 80% 以上團費"
     ],
     "sourceUrls": [
      "https://www.ctbcbank.com/twrbo/zh_tw/cc_index/cc_additional/cc_add_index/cc_add_ins_travel.html"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "ctbc-showtime-mall",
     "type": "parking",
     "sub": "mall",
     "title": "秀泰生活 館內停車",
     "detail": "當日 1 小時免費停車（可與消費折抵併用）",
     "tier": "聯名卡",
     "conditions": [],
     "sourceUrls": [
      "https://www.ctbcbank.com/twrbo/zh_tw/cc_index/cc_product/cc_introduction_index/C_SHOWTIME.html"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple",
     "lots": [
      "秀泰生活"
     ]
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "中國信託",
    "大葉高島屋聯名卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "紅利點數",
   "base": {},
   "rules": [],
   "notes": [
    "紅利點數：御璽／晶緻卡館內 3 倍、館外 1–3 倍、國外 3 倍（官網未公告固定點數現金價值，未換算回饋率）。",
    "世界卡國內 0.8%／國外 1.2% 見「鼎極世界卡」；鈦金卡見「現金回饋鈦金卡」。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "點數制",
   "bank": "中國信託",
   "id": "ctbc-dayeh",
   "name": "大葉高島屋聯名卡",
   "basePoints": "御璽／晶緻卡館內 3 倍、館外 1–3 倍、國外 3 倍",
   "sourceUrls": [
    "https://www.ctbcbank.com/twrbo/zh_tw/cc_index/cc_product/cc_introduction_index/C_DayehTakashimaya.html"
   ],
   "perks": [
    {
     "id": "ctbc-ins",
     "type": "travel_insurance",
     "title": "旅行平安險",
     "detail": "身故及失能保額依卡別，最高 5,000 萬（鼎極卡等級），移靈費用 3 萬",
     "tier": "中國信託信用卡（依卡別）",
     "conditions": [
      "以該卡支付公共運輸工具全額票款或 80% 以上團費"
     ],
     "sourceUrls": [
      "https://www.ctbcbank.com/twrbo/zh_tw/cc_index/cc_additional/cc_add_index/cc_add_ins_travel.html"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "ctbc-dayeh-mall",
     "type": "parking",
     "sub": "mall",
     "title": "大葉髙島屋 館內停車",
     "detail": "極緻／無限／世界卡當日 4 小時；御璽／鈦金／晶緻卡當日 3 小時",
     "tier": "聯名卡",
     "conditions": [],
     "sourceUrls": [
      "https://www.ctbcbank.com/twrbo/zh_tw/cc_index/cc_product/cc_introduction_index/C_DayehTakashimaya.html"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple",
     "lots": [
      "大葉髙島屋"
     ]
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "中國信託",
    "南紡購物中心聯名卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "紅利點數",
   "base": {},
   "rules": [],
   "notes": [
    "紅利點數：當月滿 NT$3,000 每 NT$30＝1 點，最高 3 倍；1,000 點折 NT$80（官網未公告固定點數現金價值，未換算回饋率）。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "點數制",
   "bank": "中國信託",
   "id": "ctbc-tsdreammall",
   "name": "南紡購物中心聯名卡",
   "basePoints": "當月滿 NT$3,000 每 NT$30＝1 點，最高 3 倍；1,000 點折 NT$80",
   "sourceUrls": [
    "https://www.ctbcbank.com/twrbo/zh_tw/cc_index/cc_product/cc_introduction_index/C_TSDreamMall.html"
   ],
   "perks": [
    {
     "id": "ctbc-ins",
     "type": "travel_insurance",
     "title": "旅行平安險",
     "detail": "身故及失能保額依卡別，最高 5,000 萬（鼎極卡等級），移靈費用 3 萬",
     "tier": "中國信託信用卡（依卡別）",
     "conditions": [
      "以該卡支付公共運輸工具全額票款或 80% 以上團費"
     ],
     "sourceUrls": [
      "https://www.ctbcbank.com/twrbo/zh_tw/cc_index/cc_additional/cc_add_index/cc_add_ins_travel.html"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "ctbc-tsdm-mall",
     "type": "parking",
     "sub": "mall",
     "title": "南紡購物中心 館內停車",
     "detail": "無限卡平日當日免費、假日 4 小時；御璽卡當日 3 小時；白金卡當日 2 小時（含館內其他優惠每日上限 6 小時）",
     "tier": "聯名卡",
     "conditions": [],
     "sourceUrls": [
      "https://www.ctbcbank.com/twrbo/zh_tw/cc_index/cc_product/cc_introduction_index/C_TSDreamMall.html"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple",
     "lots": [
      "南紡購物中心"
     ]
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "中國信託",
    "紅利御璽卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "紅利點數",
   "base": {},
   "rules": [],
   "notes": [
    "紅利點數：自選 Lifestyle 族群 3 倍紅利（含原 1 倍）無上限（官網未公告固定點數現金價值，未換算回饋率）。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "點數制",
   "bank": "中國信託",
   "id": "ctbc-bonus-sig",
   "name": "紅利御璽卡",
   "basePoints": "自選 Lifestyle 族群 3 倍紅利（含原 1 倍）無上限",
   "sourceUrls": [
    "https://www.ctbcbank.com/twrbo/zh_tw/cc_index/cc_product/cc_introduction_index/B_Bounspoint_Signature.html"
   ],
   "perks": [
    {
     "id": "ctbc-ins",
     "type": "travel_insurance",
     "title": "旅行平安險",
     "detail": "身故及失能保額依卡別，最高 5,000 萬（鼎極卡等級），移靈費用 3 萬",
     "tier": "中國信託信用卡（依卡別）",
     "conditions": [
      "以該卡支付公共運輸工具全額票款或 80% 以上團費"
     ],
     "sourceUrls": [
      "https://www.ctbcbank.com/twrbo/zh_tw/cc_index/cc_additional/cc_add_index/cc_add_ins_travel.html"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "國內外 0.5%；餐廳／量販超市／加油最高 2%",
   "keywords": [
    "星展銀行",
    "eco永續優選PLUS卡"
   ],
   "colors": [
    "#388e3c",
    "#1b5e20"
   ],
   "rewardUnit": "現金紅利（1 點＝1 元）",
   "base": {
    "domestic": {
     "rate": 0.5,
     "label": "國內一般消費 0.5% 無上限",
     "start": "2026-01-01",
     "end": "2026-12-31"
    },
    "overseas": {
     "rate": 0.5,
     "label": "國外一般消費 0.5% 無上限",
     "start": "2026-01-01",
     "end": "2026-12-31"
    }
   },
   "rules": [
    {
     "cats": [
      "dining",
      "supermarket",
      "gas",
      "pxmart",
      "carrefour",
      "cpc",
      "cafe"
     ],
     "rate": 2,
     "uncapped": 0.5,
     "cap": 300,
     "capUnit": "點",
     "capPeriod": "期",
     "label": "國內優選通路 2%（餐廳／量販超市／加油站）",
     "note": "依 VISA／Mastercard 行業代碼認定。",
     "start": "2026-01-01",
     "end": "2026-12-31"
    }
   ],
   "notes": [],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "bank": "星展銀行",
   "id": "dbs-eco-plus",
   "name": "eco永續優選PLUS卡",
   "sourceUrls": [
    "https://www.dbs.com.tw/personal-zh/cards/dbs-credit-cards/eco-plus"
   ],
   "perks": []
  },
  {
   "tagline": "國內 0.8%、海外 2.5% 現金回饋",
   "keywords": [
    "星展銀行",
    "炫晶御璽卡／炫晶鈦金卡"
   ],
   "colors": [
    "#e91e63",
    "#6a0f30"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 0.8,
     "label": "國內消費 0.8%",
     "start": "2026-01-01",
     "end": "2026-12-31"
    },
    "overseas": {
     "rate": 2.5,
     "label": "海外消費 2.5%",
     "start": "2026-01-01",
     "end": "2026-12-31"
    }
   },
   "rules": [],
   "notes": [],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "bank": "星展銀行",
   "id": "dbs-livefresh",
   "name": "炫晶御璽卡／炫晶鈦金卡",
   "sourceUrls": [
    "https://www.dbs.com.tw/personal-zh/cards/dbs-credit-cards/livefresh",
    "https://www.dbs.com.tw/personal-zh/cards/dbs-credit-cards/livefresh-titanium"
   ],
   "perks": [
    {
     "id": "dbs-livefresh-city",
     "type": "parking",
     "sub": "city",
     "title": "炫晶卡市區免費停車",
     "detail": "次月每日 1 次，最長 2 小時",
     "tier": "炫晶御璽卡／炫晶鈦金卡",
     "conditions": [
      "當月刷卡新增消費 NT$20,000（當月底前入帳）"
     ],
     "sourceUrls": [
      "https://www.dbs.com.tw/personal-zh/cards/dbs-credit-cards/livefresh"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple",
     "lots": [
      "台灣聯通"
     ]
    }
   ]
  },
  {
   "tagline": "國內 1%、國外 2%；指定交通旅遊 3%",
   "keywords": [
    "遠東商銀",
    "樂行卡"
   ],
   "colors": [
    "#00838f",
    "#004d54"
   ],
   "rewardUnit": "刷卡金",
   "base": {
    "domestic": {
     "rate": 1,
     "label": "國內一般消費 1% 無上限",
     "start": "2026-07-01",
     "end": "2026-12-31",
     "note": "當期帳單一般消費需滿 NT$3,000。"
    },
    "overseas": {
     "rate": 2,
     "label": "國外消費 2% 無上限",
     "start": "2026-07-01",
     "end": "2026-12-31",
     "note": "不含歐洲指定國家實體商店；當期一般消費需滿 NT$3,000。"
    }
   },
   "rules": [
    {
     "cats": [
      "gas",
      "autoload",
      "taxi",
      "airline",
      "klook",
      "cpc"
     ],
     "rate": 3,
     "uncapped": 1,
     "cap": 300,
     "capPeriod": "期",
     "needs": [
      "需登錄",
      "當期一般消費滿 NT$3,000",
      "不適用行動支付"
     ],
     "start": "2026-07-01",
     "end": "2026-12-31",
     "label": "指定交通／旅遊 3%",
     "note": "國內加油、悠遊卡自動加值、台灣大車隊／yoxi／Uber、Gogoro／Tesla 等充電、iRent／WeMo／GoShare、航空公司機票（不含旅行社／旅遊網站）、KKday、Klook；限台幣交易。"
    }
   ],
   "notes": [
    "日韓新泰美單月滿 NT$60,000 加贈 NT$600（需登錄）未列入。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "bank": "遠東商銀",
   "id": "feib-lexing",
   "name": "樂行卡",
   "sourceUrls": [
    "https://www.feib.com.tw/upload/creditcard/HWCard/index.html"
   ],
   "perks": [
    {
     "id": "feib-ins",
     "type": "travel_insurance",
     "title": "旅行平安險與旅遊不便險",
     "detail": "旅平險依卡別：普卡／金卡 750 萬、白金／御璽／晶緻／鈦金卡 2,000 萬；班機延誤 1 萬",
     "tier": "遠東信用卡（依卡別）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2026-07-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.feib.com.tw/detail?id=180"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "feib-lexing-city",
     "type": "parking",
     "sub": "city",
     "title": "樂行卡市區免費停車",
     "detail": "次月每日 1 次，每次最高 2 小時",
     "tier": "樂行卡",
     "conditions": [
      "當月一般消費滿 NT$15,000 且當月入帳"
     ],
     "sourceUrls": [
      "https://www.feib.com.tw/upload/creditcard/HWCard/index.html"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple",
     "lots": [
      "中興嘟嘟房",
      "24TPS 永固便利"
     ]
    }
   ]
  },
  {
   "tagline": "海外單月滿 3 萬最高 2%（需登錄）",
   "keywords": [
    "遠東商銀",
    "頂級快樂卡"
   ],
   "colors": [
    "#1a237e",
    "#0b1040"
   ],
   "rewardUnit": "刷卡金",
   "base": {},
   "rules": [
    {
     "cats": [
      "@overseas"
     ],
     "rate": 2,
     "uncapped": 0,
     "cap": 9000,
     "capPeriod": "月",
     "needs": [
      "需於消費當月登錄",
      "單月海外累積滿 NT$30,000（每 3 萬回饋 600 元）"
     ],
     "start": "2026-07-01",
     "end": "2026-12-31",
     "label": "海外刷卡滿額 2%",
     "note": "以每滿 NT$30,000 回饋 NT$600 刷卡金計，未滿 3 萬的部分無回饋；不含歐洲指定國家實體商店。累積滿 50 萬每季再加 NT$5,000。"
    }
   ],
   "notes": [
    "國內一般消費回饋率未於產品頁取得。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "部分規則",
   "bank": "遠東商銀",
   "id": "feib-premier-happy",
   "name": "頂級快樂卡",
   "sourceUrls": [
    "https://www.feib.com.tw/upload/creditcard/HappyCardinfinite/index.html"
   ],
   "perks": [
    {
     "id": "feib-ins",
     "type": "travel_insurance",
     "title": "旅行平安險與旅遊不便險",
     "detail": "旅平險 5,000 萬、傷害醫療 100 萬；班機延誤 1 萬",
     "tier": "遠東頂級快樂卡",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2026-07-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.feib.com.tw/detail?id=180"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "外幣消費 1.5%（需登錄）",
   "keywords": [
    "遠東商銀",
    "New Century 世界卡／無限卡"
   ],
   "colors": [
    "#263238",
    "#000"
   ],
   "rewardUnit": "刷卡金",
   "base": {},
   "rules": [
    {
     "cats": [
      "@overseas"
     ],
     "rate": 1.5,
     "uncapped": 1.5,
     "needs": [
      "需登錄（登錄當月起計算）"
     ],
     "label": "外幣消費 1.5% 無上限",
     "note": "指定地區每月登錄再加碼 1%（最高 2.5%），地區清單未取得，未列入。"
    }
   ],
   "notes": [
    "國內一般消費累積 HAPPY GO 點數，未換算。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "部分規則",
   "bank": "遠東商銀",
   "id": "feib-newcentury",
   "name": "New Century 世界卡／無限卡",
   "sourceUrls": [
    "https://www.feib.com.tw/upload/creditcard/NCTOP/index.html"
   ],
   "perks": [
    {
     "id": "feib-ins",
     "type": "travel_insurance",
     "title": "旅行平安險與旅遊不便險",
     "detail": "旅平險 3,500 萬、傷害醫療 10 萬；班機延誤 1 萬",
     "tier": "世界卡、無限卡（New Century）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2026-07-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.feib.com.tw/detail?id=180"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "feib-nc-city",
     "type": "parking",
     "sub": "city",
     "title": "New Century 卡市區停車",
     "detail": "次月免費 2 小時；每卡每月每一停車場最多 5 次",
     "tier": "New Century 世界卡／無限卡",
     "conditions": [
      "當月任刷 1 筆一般消費（正附卡分開計算）"
     ],
     "sourceUrls": [
      "https://www.feib.com.tw/upload/creditcard/NCTOP/index.html"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple",
     "lots": [
      "中興嘟嘟房",
      "24TPS 永固便利"
     ]
    }
   ]
  },
  {
   "tagline": "",
   "keywords": [
    "遠東商銀",
    "C'est Moi 我的卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "HAPPY GO 點數",
   "base": {},
   "rules": [],
   "notes": [
    "HAPPY GO 點數現金價值未於產品頁公告，未換算回饋率。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "點數制",
   "bank": "遠東商銀",
   "id": "feib-cestmoi",
   "name": "C'est Moi 我的卡",
   "basePoints": "每 NT$100＝1 點；指定類別 3 倍、遠東百貨／SOGO／巨城／friDay 4 倍（當期一般消費滿 NT$5,000）",
   "sourceUrls": [
    "https://www.feib.com.tw/upload/creditcard/CestMOI/index.html"
   ],
   "perks": [
    {
     "id": "feib-ins",
     "type": "travel_insurance",
     "title": "旅行平安險與旅遊不便險",
     "detail": "旅平險依卡別：普卡／金卡 750 萬、白金／御璽／晶緻／鈦金卡 2,000 萬；班機延誤 1 萬",
     "tier": "遠東信用卡（依卡別）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2026-07-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.feib.com.tw/detail?id=180"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "feib-cest-mall",
     "type": "parking",
     "sub": "mall",
     "title": "遠東百貨 館內停車",
     "detail": "當日刷滿 NT$500 享免費停車 4 小時",
     "tier": "C'est Moi 我的卡",
     "conditions": [],
     "sourceUrls": [
      "https://www.feib.com.tw/upload/creditcard/CestMOI/index.html"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple",
     "lots": [
      "遠東百貨"
     ]
    }
   ]
  },
  {
   "tagline": "依單筆金額 0.1%～1.2%，無上限",
   "keywords": [
    "高雄銀行",
    "高雄going鈦金卡"
   ],
   "colors": [
    "#00897b",
    "#004d40"
   ],
   "rewardUnit": "現金回饋",
   "base": {},
   "rules": [
    {
     "cats": [
      "@domestic",
      "@overseas"
     ],
     "rate": 1.2,
     "uncapped": 1.2,
     "minTxn": 150000,
     "label": "單筆滿 NT$150,000 回饋 1.2%"
    },
    {
     "cats": [
      "@domestic",
      "@overseas"
     ],
     "rate": 1,
     "uncapped": 1,
     "minTxn": 100000,
     "label": "單筆滿 NT$100,000 回饋 1%"
    },
    {
     "cats": [
      "@domestic",
      "@overseas"
     ],
     "rate": 0.7,
     "uncapped": 0.7,
     "minTxn": 50000,
     "label": "單筆滿 NT$50,000 回饋 0.7%"
    },
    {
     "cats": [
      "@domestic",
      "@overseas"
     ],
     "rate": 0.5,
     "uncapped": 0.5,
     "minTxn": 30000,
     "label": "單筆滿 NT$30,000 回饋 0.5%"
    },
    {
     "cats": [
      "@domestic",
      "@overseas"
     ],
     "rate": 0.4,
     "uncapped": 0.4,
     "minTxn": 10000,
     "label": "單筆滿 NT$10,000 回饋 0.4%"
    },
    {
     "cats": [
      "@domestic",
      "@overseas"
     ],
     "rate": 0.3,
     "uncapped": 0.3,
     "minTxn": 3000,
     "label": "單筆滿 NT$3,000 回饋 0.3%"
    },
    {
     "cats": [
      "@domestic",
      "@overseas"
     ],
     "rate": 0.1,
     "uncapped": 0.1,
     "minTxn": 1000,
     "label": "單筆滿 NT$1,000 回饋 0.1%"
    }
   ],
   "notes": [
    "回饋比例依「單筆刷卡金額」分級；單筆未滿 NT$1,000 無回饋。",
    "排除預借現金、稅費、規費、醫療費、學雜費、公共事業費用、分期付款等。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "bank": "高雄銀行",
   "id": "bok-going",
   "name": "高雄going鈦金卡",
   "sourceUrls": [
    "https://www.bok.com.tw/card-rights-and-benefits-1",
    "https://www.bok.com.tw/card-apply-1"
   ],
   "perks": []
  },
  {
   "tagline": "依每月刷卡金額 0.1%～0.6%",
   "keywords": [
    "高雄銀行",
    "高雄銀行一般卡（金卡）"
   ],
   "colors": [
    "#c9a227",
    "#6b5410"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 0.1,
     "label": "每月刷卡未滿 1 萬 0.1%",
     "note": "每月刷卡 1 萬 0.2%、2 萬 0.3%、4 萬 0.4%、6 萬 0.5%、8 萬以上 0.6%（依當月總額分級，本站以最低級距計）。"
    },
    "overseas": {
     "rate": 0.1,
     "label": "每月刷卡未滿 1 萬 0.1%"
    }
   },
   "rules": [
    {
     "cats": [
      "@domestic",
      "@overseas"
     ],
     "rate": 0.3,
     "uncapped": 0.3,
     "minTxn": 5000,
     "label": "單筆滿 NT$5,000 再加 0.2%（以最低級距 0.1% 計）"
    }
   ],
   "notes": [],
   "lastVerified": "2026-12-06",
   "dataLevel": "部分規則",
   "bank": "高雄銀行",
   "id": "bok-gold",
   "name": "高雄銀行一般卡（金卡）",
   "sourceUrls": [
    "https://www.bok.com.tw/card-rights-and-benefits-1"
   ],
   "perks": []
  },
  {
   "tagline": "一般消費 1%（自動扣繳）",
   "keywords": [
    "三信銀行",
    "樂活卡（白金卡／普卡）"
   ],
   "colors": [
    "#7cb342",
    "#33691e"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 1,
     "label": "一般消費 1%",
     "note": "需辦理任一金融機構自動轉帳扣款；未辦理者減 0.1%（0.9%）。"
    },
    "overseas": {
     "rate": 1,
     "label": "一般消費 1%"
    }
   },
   "rules": [],
   "notes": [],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "bank": "三信銀行",
   "id": "cota-lohas",
   "name": "樂活卡（白金卡／普卡）",
   "sourceUrls": [
    "https://www.cotabank.com.tw/card/doc/card_pdf_feedback.pdf"
   ],
   "perks": []
  },
  {
   "tagline": "當期一般消費滿 NT$1,001 享 0.7%",
   "keywords": [
    "三信銀行",
    "三信商業銀行信用卡（一般晶片卡）"
   ],
   "colors": [
    "#546e7a",
    "#263238"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 0.7,
     "label": "當期一般消費 1,001 元以上 0.7%",
     "note": "需自動轉帳扣款；未辦理者減 0.2%（0.5%）。當期 1,000 元以下不回饋。"
    },
    "overseas": {
     "rate": 0.7,
     "label": "當期一般消費 1,001 元以上 0.7%"
    }
   },
   "rules": [],
   "notes": [],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "bank": "三信銀行",
   "id": "cota-chip",
   "name": "三信商業銀行信用卡（一般晶片卡）",
   "sourceUrls": [
    "https://www.cotabank.com.tw/card/doc/card_pdf_feedback.pdf"
   ],
   "perks": []
  },
  {
   "tagline": "國外 2.5% 無上限",
   "keywords": [
    "台中銀行",
    "世界卡"
   ],
   "colors": [
    "#37474f",
    "#102027"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "overseas": {
     "rate": 2.5,
     "label": "國外消費 2.5% 無上限",
     "start": "2026-01-01",
     "end": "2026-12-31",
     "note": "帳單列示國別非 TW 之消費。"
    }
   },
   "rules": [],
   "notes": [
    "國內一般消費每 NT$20＝1 點紅利，點數價值未公告，未換算。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "bank": "台中銀行",
   "id": "tcbb-world",
   "name": "世界卡",
   "sourceUrls": [
    "https://www.tcbbank.com.tw/CreditCard/J_Credit_World/index.html"
   ],
   "perks": [
    {
     "id": "tcbb-world-city",
     "type": "parking",
     "sub": "city",
     "title": "世界卡台灣聯通免費停車",
     "detail": "次月於台灣聯通配合據點免費停車（時數依官網，當月未用完不累積）",
     "tier": "世界卡",
     "conditions": [
      "本月帳單世界卡一般消費 NT$3,000"
     ],
     "sourceUrls": [
      "https://www.tcbbank.com.tw/CreditCard/J_Credit_World/index.html"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple",
     "lots": [
      "台灣聯通"
     ]
    }
   ]
  },
  {
   "tagline": "國內 0.5%、國外 2%；指定通路最高 3%",
   "keywords": [
    "臺灣企銀",
    "藝FUN悠遊御璽卡"
   ],
   "colors": [
    "#6a1b9a",
    "#2e0854"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 0.5,
     "label": "國內一般消費 0.5%"
    },
    "overseas": {
     "rate": 2,
     "label": "國外消費 2%"
    }
   },
   "rules": [
    {
     "cats": [
      "agoda",
      "booking",
      "klook"
     ],
     "rate": 3,
     "uncapped": 0.5,
     "cap": 500,
     "capPeriod": "月",
     "needs": [
      "需登錄",
      "當月一般消費滿 NT$6,000",
      "限指定通路"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "label": "指定通路國內加碼 2.5%",
     "note": "指定通路含 OPENTIX、義大遊樂世界等藝文休閒及訂房平台；完整清單見官網，本站僅套用旅遊訂房類。"
    }
   ],
   "notes": [
    "台灣Pay 掃碼另加 1.5%（每期上限 100 元）。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "bank": "臺灣企銀",
   "id": "tbb-artfun",
   "name": "藝FUN悠遊御璽卡",
   "sourceUrls": [
    "https://www.tbb.com.tw/zh-tw/personal/cards/products/overview/artfun-easy-creditcard"
   ],
   "perks": [
    {
     "id": "tbb-dudu-city",
     "type": "parking",
     "sub": "city",
     "title": "嘟嘟房市區免費停車",
     "detail": "每日 1 次、每次最多 2 小時，每月上限 15 次",
     "tier": "藝FUN悠遊御璽卡、永續生活鈦金卡、銀色之愛商務御璽／鈦金商旅卡",
     "conditions": [
      "消費滿額（門檻詳見官網）"
     ],
     "sourceUrls": [
      "https://www.tbb.com.tw/zh-tw/personal/cards/products/overview/artfun-easy-creditcard"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple",
     "lots": [
      "中興嘟嘟房"
     ]
    }
   ]
  },
  {
   "tagline": "國內 0.5%、國外 1.5% 無上限；綠色通路最高 10%",
   "keywords": [
    "臺灣企銀",
    "永續生活卡（悠遊／一卡通）"
   ],
   "colors": [
    "#2e7d32",
    "#1b5e20"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 0.5,
     "label": "國內一般消費 0.5% 無上限"
    },
    "overseas": {
     "rate": 1.5,
     "label": "國外消費 1.5% 無上限"
    }
   },
   "rules": [],
   "notes": [
    "Hokii 數位會員且本行帳戶自動扣繳：國外最高 2.5%、國內最高 1.5%（加碼級距未完整取得，未列入）。",
    "綠色餐廳／戶外用品／生機商店、綠色交通最高 10%（當期滿 6,000 元並登錄，加碼每月上限 300 元），本站無對應類別。",
    "台灣Pay 掃碼另加 1.5%（每月上限 100 元）。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "bank": "臺灣企銀",
   "id": "tbb-greenlife",
   "name": "永續生活卡（悠遊／一卡通）",
   "sourceUrls": [
    "https://www.tbb.com.tw/zh-tw/personal/cards/products/overview/greenlife-easy-creditcard",
    "https://www.tbb.com.tw/zh-tw/personal/cards/products/overview/greenlife-ipass-creditcard"
   ],
   "perks": [
    {
     "id": "tbb-dudu-city",
     "type": "parking",
     "sub": "city",
     "title": "嘟嘟房市區免費停車",
     "detail": "每日 1 次、每次最多 2 小時，每月上限 15 次",
     "tier": "藝FUN悠遊御璽卡、永續生活鈦金卡、銀色之愛商務御璽／鈦金商旅卡",
     "conditions": [
      "消費滿額（門檻詳見官網）"
     ],
     "sourceUrls": [
      "https://www.tbb.com.tw/zh-tw/personal/cards/products/overview/artfun-easy-creditcard"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple",
     "lots": [
      "中興嘟嘟房"
     ]
    }
   ]
  },
  {
   "tagline": "國外 2%、國內差旅 0.6%、國內 0.4%",
   "keywords": [
    "臺灣企銀",
    "銀色之愛鈦商卡（一卡通／悠遊）"
   ],
   "colors": [
    "#90a4ae",
    "#455a64"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 0.4,
     "label": "國內一般消費 0.4% 無上限"
    },
    "overseas": {
     "rate": 2,
     "label": "國外消費 2% 無上限"
    },
    "insurance": {
     "rate": 0.4,
     "label": "保費 0.4%"
    }
   },
   "rules": [
    {
     "cats": [
      "travel",
      "rail",
      "agoda",
      "booking",
      "klook",
      "eztravel",
      "airline"
     ],
     "rate": 0.6,
     "uncapped": 0.6,
     "label": "國內差旅消費 0.6%"
    }
   ],
   "notes": [
    "新臺幣保費單筆 10 萬以上並登錄，另有滿萬送百加碼（最高 1.5%）未列入。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "bank": "臺灣企銀",
   "id": "tbb-silver",
   "name": "銀色之愛鈦商卡（一卡通／悠遊）",
   "sourceUrls": [
    "https://www.tbb.com.tw/zh-tw/personal/cards/products/overview/eldercaring-creditcard"
   ],
   "perks": [
    {
     "id": "tbb-dudu-city",
     "type": "parking",
     "sub": "city",
     "title": "嘟嘟房市區免費停車",
     "detail": "每日 1 次、每次最多 2 小時，每月上限 15 次",
     "tier": "藝FUN悠遊御璽卡、永續生活鈦金卡、銀色之愛商務御璽／鈦金商旅卡",
     "conditions": [
      "消費滿額（門檻詳見官網）"
     ],
     "sourceUrls": [
      "https://www.tbb.com.tw/zh-tw/personal/cards/products/overview/artfun-easy-creditcard"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple",
     "lots": [
      "中興嘟嘟房"
     ]
    }
   ]
  },
  {
   "tagline": "每期依消費級距 0.2%～0.75%",
   "keywords": [
    "臺灣企銀",
    "得利COMBO卡"
   ],
   "colors": [
    "#ef6c00",
    "#7a3600"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 0.2,
     "label": "當期一般消費 1～49,999 元 0.2%",
     "start": "2026-01-01",
     "end": "2026-12-31",
     "note": "5 萬起 0.3%、更高級距 0.4%～0.5%，20 萬以上（限白金卡）0.75%；本站以最低級距計。"
    },
    "overseas": {
     "rate": 0.2,
     "label": "當期一般消費 1～49,999 元 0.2%",
     "start": "2026-01-01",
     "end": "2026-12-31"
    }
   },
   "rules": [],
   "notes": [],
   "lastVerified": "2026-12-06",
   "dataLevel": "部分規則",
   "bank": "臺灣企銀",
   "id": "tbb-combo",
   "name": "得利COMBO卡",
   "sourceUrls": [
    "https://www.tbb.com.tw/zh-tw/personal/cards/products/overview/daily-combo-creditcard"
   ],
   "perks": []
  },
  {
   "tagline": "國內一般消費 1% 無上限",
   "keywords": [
    "土地銀行",
    "icash2.0聯名鈦金卡"
   ],
   "colors": [
    "#e53935",
    "#7f0000"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 1,
     "label": "國內一般消費 1% 無上限",
     "start": "2026-01-01",
     "end": "2027-12-31"
    }
   },
   "rules": [],
   "notes": [],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "bank": "土地銀行",
   "id": "land-icash",
   "name": "icash2.0聯名鈦金卡",
   "sourceUrls": [
    "https://www.landbank.com.tw/Bulletin/Detail/3c01a21b-e857-481a-afa5-adf800984a6f?code=C100"
   ],
   "perks": []
  },
  {
   "tagline": "國內 1%、國外 2%、日韓 3%",
   "keywords": [
    "上海商銀",
    "簡單卡（VISA／萬事達）"
   ],
   "colors": [
    "#00acc1",
    "#006064"
   ],
   "rewardUnit": "現金回饋（折抵次期帳單）",
   "base": {
    "domestic": {
     "rate": 1,
     "label": "國內一般消費 1%"
    },
    "overseas": {
     "rate": 2,
     "label": "國外消費 2%"
    }
   },
   "rules": [
    {
     "cats": [
      "japan",
      "korea"
     ],
     "rate": 3,
     "uncapped": 3,
     "label": "日韓實體（面對面）消費 3%",
     "note": "非面對面交易為 2%。"
    }
   ],
   "notes": [],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "bank": "上海商銀",
   "id": "scsb-simple",
   "name": "簡單卡（VISA／萬事達）",
   "sourceUrls": [
    "https://www.scsb.com.tw/content/card/card03.html",
    "https://www.scsb.com.tw/content/card/card18.html"
   ],
   "perks": [
    {
     "id": "scsb-ins",
     "type": "travel_insurance",
     "title": "旅遊平安險與旅遊不便險",
     "detail": "旅平險 3,000 萬、傷害醫療每人 10 萬；班機延誤 1 萬",
     "tier": "商務卡及白金卡同等級（含簡單卡、小小兵卡、極緻卡、商務御璽卡）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.scsb.com.tw/content/card/card04_a.html"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "scsb-hsr",
     "type": "hsr",
     "title": "高鐵商務車廂升等",
     "detail": "紅利 9,500 點或加價 NT$450 升等商務車廂 1 張（不限張數）",
     "tier": "全卡友",
     "conditions": [
      "限高鐵網路訂票「信用卡優惠專區」、T-EX App 信用卡專區或車站窗口刷卡購票",
      "當月先扣點或付費，次月退還",
      "感應式交易不適用"
     ],
     "quota": "每卡每月最多 2 張免費升等",
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.scsb.com.tw/content/card/files/card012/card012_Download02_1.pdf"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "scsb-city",
     "type": "parking",
     "sub": "city",
     "title": "市區停車優惠",
     "detail": "每日 1 小時",
     "tier": "其他卡別（不含法人卡、公司商務卡、悠遊 Debit 卡）",
     "conditions": [
      "前月刷卡消費 NT$20,000",
      "前月刷卡消費需於當月底前請款",
      "限實體卡過卡，行動支付不適用",
      "車麻吉需開啟「卡友免費停車自動折」"
     ],
     "quota": "每卡每日 1 次、每月最多 3 次",
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.scsb.com.tw/content/card/files/card012/card012_Download02_1.pdf"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple",
     "lots": [
      "中興嘟嘟房",
      "台灣聯通",
      "ViVi PARK",
      "車麻吉（Autopass）合作場站"
     ]
    }
   ]
  },
  {
   "tagline": "國內 1.234%、國外 2.234%",
   "keywords": [
    "上海商銀",
    "小小兵Bello回饋卡"
   ],
   "colors": [
    "#fdd835",
    "#1565c0"
   ],
   "rewardUnit": "現金回饋（折抵次期帳單）",
   "base": {
    "domestic": {
     "rate": 1.234,
     "label": "國內一般消費 1.234%"
    },
    "overseas": {
     "rate": 2.234,
     "label": "國外一般消費 2.234%"
    }
   },
   "rules": [
    {
     "cats": [
      "cinema"
     ],
     "rate": 12,
     "uncapped": 1.234,
     "cap": 200,
     "capPeriod": "期",
     "label": "六大國內指定影城 12%",
     "note": "秀泰、威秀、新光、國賓等請款名稱之影城。"
    }
   ],
   "notes": [
    "全球環球影城樂園 10%（每期上限 500 元）。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "bank": "上海商銀",
   "id": "scsb-minions",
   "name": "小小兵Bello回饋卡",
   "sourceUrls": [
    "https://www.scsb.com.tw/content/card/card03.html",
    "https://www.scsb.com.tw/content/card/card18.html"
   ],
   "perks": [
    {
     "id": "scsb-ins",
     "type": "travel_insurance",
     "title": "旅遊平安險與旅遊不便險",
     "detail": "旅平險 3,000 萬、傷害醫療每人 10 萬；班機延誤 1 萬",
     "tier": "商務卡及白金卡同等級（含簡單卡、小小兵卡、極緻卡、商務御璽卡）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.scsb.com.tw/content/card/card04_a.html"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "scsb-hsr",
     "type": "hsr",
     "title": "高鐵商務車廂升等",
     "detail": "紅利 9,500 點或加價 NT$450 升等商務車廂 1 張（不限張數）",
     "tier": "全卡友",
     "conditions": [
      "限高鐵網路訂票「信用卡優惠專區」、T-EX App 信用卡專區或車站窗口刷卡購票",
      "當月先扣點或付費，次月退還",
      "感應式交易不適用"
     ],
     "quota": "每卡每月最多 2 張免費升等",
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.scsb.com.tw/content/card/files/card012/card012_Download02_1.pdf"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "scsb-city",
     "type": "parking",
     "sub": "city",
     "title": "市區停車優惠",
     "detail": "每日 1 小時",
     "tier": "其他卡別（不含法人卡、公司商務卡、悠遊 Debit 卡）",
     "conditions": [
      "前月刷卡消費 NT$20,000",
      "前月刷卡消費需於當月底前請款",
      "限實體卡過卡，行動支付不適用",
      "車麻吉需開啟「卡友免費停車自動折」"
     ],
     "quota": "每卡每日 1 次、每月最多 3 次",
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.scsb.com.tw/content/card/files/card012/card012_Download02_1.pdf"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple",
     "lots": [
      "中興嘟嘟房",
      "台灣聯通",
      "ViVi PARK",
      "車麻吉（Autopass）合作場站"
     ]
    }
   ]
  },
  {
   "tagline": "國外 1.5%",
   "keywords": [
    "上海商銀",
    "小小兵BeeDo分期卡"
   ],
   "colors": [
    "#fbc02d",
    "#0d47a1"
   ],
   "rewardUnit": "現金回饋（折抵次期帳單）",
   "base": {
    "overseas": {
     "rate": 1.5,
     "label": "國外消費 1.5%"
    }
   },
   "rules": [],
   "notes": [
    "單筆滿 3 千自動分 3 期；國內消費回饋未列。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "基本回饋",
   "bank": "上海商銀",
   "id": "scsb-minions-inst",
   "name": "小小兵BeeDo分期卡",
   "sourceUrls": [
    "https://www.scsb.com.tw/content/card/card03.html"
   ],
   "perks": [
    {
     "id": "scsb-ins",
     "type": "travel_insurance",
     "title": "旅遊平安險與旅遊不便險",
     "detail": "旅平險 3,000 萬、傷害醫療每人 10 萬；班機延誤 1 萬",
     "tier": "商務卡及白金卡同等級（含簡單卡、小小兵卡、極緻卡、商務御璽卡）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.scsb.com.tw/content/card/card04_a.html"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "scsb-hsr",
     "type": "hsr",
     "title": "高鐵商務車廂升等",
     "detail": "紅利 9,500 點或加價 NT$450 升等商務車廂 1 張（不限張數）",
     "tier": "全卡友",
     "conditions": [
      "限高鐵網路訂票「信用卡優惠專區」、T-EX App 信用卡專區或車站窗口刷卡購票",
      "當月先扣點或付費，次月退還",
      "感應式交易不適用"
     ],
     "quota": "每卡每月最多 2 張免費升等",
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.scsb.com.tw/content/card/files/card012/card012_Download02_1.pdf"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "一般 0.8%、指定通路 3.8%、中港日幣 2%",
   "keywords": [
    "上海商銀",
    "TeresaCard 悠遊極緻卡"
   ],
   "colors": [
    "#ad1457",
    "#560027"
   ],
   "rewardUnit": "現金回饋（折抵次期帳單）",
   "base": {
    "domestic": {
     "rate": 0.8,
     "label": "一般消費 0.8%"
    },
    "overseas": {
     "rate": 0.8,
     "label": "一般消費 0.8%"
    }
   },
   "rules": [
    {
     "cats": [
      "japan"
     ],
     "rate": 2,
     "uncapped": 0.8,
     "cap": 1000,
     "capPeriod": "月",
     "needs": [
      "日幣交易且商店登記國別為日本"
     ],
     "label": "指定外幣 2%（中國／香港／日本當地幣別）"
    }
   ],
   "notes": [
    "國內指定通路 3.8%（每月上限 380 元），指定通路清單未取得，未列入。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "bank": "上海商銀",
   "id": "scsb-teresa",
   "name": "TeresaCard 悠遊極緻卡",
   "sourceUrls": [
    "https://www.scsb.com.tw/content/card/card03.html",
    "https://www.scsb.com.tw/content/card/card18.html"
   ],
   "perks": [
    {
     "id": "scsb-ins",
     "type": "travel_insurance",
     "title": "旅遊平安險與旅遊不便險",
     "detail": "旅平險 3,000 萬、傷害醫療每人 10 萬；班機延誤 1 萬",
     "tier": "商務卡及白金卡同等級（含簡單卡、小小兵卡、極緻卡、商務御璽卡）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.scsb.com.tw/content/card/card04_a.html"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "scsb-hsr",
     "type": "hsr",
     "title": "高鐵商務車廂升等",
     "detail": "紅利 9,500 點或加價 NT$450 升等商務車廂 1 張（不限張數）",
     "tier": "全卡友",
     "conditions": [
      "限高鐵網路訂票「信用卡優惠專區」、T-EX App 信用卡專區或車站窗口刷卡購票",
      "當月先扣點或付費，次月退還",
      "感應式交易不適用"
     ],
     "quota": "每卡每月最多 2 張免費升等",
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.scsb.com.tw/content/card/files/card012/card012_Download02_1.pdf"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "scsb-city",
     "type": "parking",
     "sub": "city",
     "title": "市區停車優惠",
     "detail": "每日 1 小時",
     "tier": "其他卡別（不含法人卡、公司商務卡、悠遊 Debit 卡）",
     "conditions": [
      "前月刷卡消費 NT$20,000",
      "前月刷卡消費需於當月底前請款",
      "限實體卡過卡，行動支付不適用",
      "車麻吉需開啟「卡友免費停車自動折」"
     ],
     "quota": "每卡每日 1 次、每月最多 3 次",
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.scsb.com.tw/content/card/files/card012/card012_Download02_1.pdf"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple",
     "lots": [
      "中興嘟嘟房",
      "台灣聯通",
      "ViVi PARK",
      "車麻吉（Autopass）合作場站"
     ]
    }
   ]
  },
  {
   "tagline": "消費 0.3%、加油 1%",
   "keywords": [
    "上海商銀",
    "悠遊聯名卡（悠遊ONE／悠遊白金／普卡）"
   ],
   "colors": [
    "#43a047",
    "#1b5e20"
   ],
   "rewardUnit": "現金回饋（折抵次期帳單）",
   "base": {
    "domestic": {
     "rate": 0.3,
     "label": "一般消費 0.3% 無上限"
    },
    "overseas": {
     "rate": 0.3,
     "label": "一般消費 0.3%"
    }
   },
   "rules": [
    {
     "cats": [
      "gas",
      "cpc"
     ],
     "rate": 1,
     "uncapped": 0,
     "cap": 1000,
     "capPeriod": "期",
     "label": "加油站 1% 加油回饋金"
    }
   ],
   "notes": [],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "bank": "上海商銀",
   "id": "scsb-easyone",
   "name": "悠遊聯名卡（悠遊ONE／悠遊白金／普卡）",
   "sourceUrls": [
    "https://www.scsb.com.tw/content/card/card03.html",
    "https://www.scsb.com.tw/content/card/card18.html"
   ],
   "perks": [
    {
     "id": "scsb-ins",
     "type": "travel_insurance",
     "title": "旅遊平安險與旅遊不便險",
     "detail": "旅平險依卡別：世界商務卡 5,000 萬、白金卡同等級 3,000 萬、金卡 2,000 萬、普卡 1,000 萬",
     "tier": "上海商銀信用卡（依卡別）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.scsb.com.tw/content/card/card04_a.html"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "scsb-hsr",
     "type": "hsr",
     "title": "高鐵商務車廂升等",
     "detail": "紅利 9,500 點或加價 NT$450 升等商務車廂 1 張（不限張數）",
     "tier": "全卡友",
     "conditions": [
      "限高鐵網路訂票「信用卡優惠專區」、T-EX App 信用卡專區或車站窗口刷卡購票",
      "當月先扣點或付費，次月退還",
      "感應式交易不適用"
     ],
     "quota": "每卡每月最多 2 張免費升等",
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.scsb.com.tw/content/card/files/card012/card012_Download02_1.pdf"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "scsb-city",
     "type": "parking",
     "sub": "city",
     "title": "市區停車優惠",
     "detail": "每日 1 小時",
     "tier": "其他卡別（不含法人卡、公司商務卡、悠遊 Debit 卡）",
     "conditions": [
      "前月刷卡消費 NT$20,000",
      "前月刷卡消費需於當月底前請款",
      "限實體卡過卡，行動支付不適用",
      "車麻吉需開啟「卡友免費停車自動折」"
     ],
     "quota": "每卡每日 1 次、每月最多 3 次",
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.scsb.com.tw/content/card/files/card012/card012_Download02_1.pdf"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple",
     "lots": [
      "中興嘟嘟房",
      "台灣聯通",
      "ViVi PARK",
      "車麻吉（Autopass）合作場站"
     ]
    },
    {
     "id": "scsb-air",
     "type": "airport",
     "sub": "parking",
     "title": "國際機場週邊免費停車",
     "detail": "免費天數依卡別",
     "tier": "依卡別（天數以附加服務查詢網為準）",
     "conditions": [
      "限出國停車，不適用臨時停車",
      "先到先停，無法預約"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.scsb.com.tw/content/card/files/card012/card012_Download02_1.pdf"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex",
     "lots": [
      "桃園機場：星威停車場",
      "桃園機場：大園停車場（第三停車場）",
      "台中機場：展伸停車場",
      "高雄機場：大程國際停車場"
     ]
    }
   ]
  },
  {
   "tagline": "國內 0.6%、國外 1.5%",
   "keywords": [
    "上海商銀",
    "利倍卡（利倍商務御璽卡）"
   ],
   "colors": [
    "#5d4037",
    "#2e1a12"
   ],
   "rewardUnit": "現金回饋（折抵次期帳單）",
   "base": {
    "domestic": {
     "rate": 0.6,
     "label": "國內 0.6%"
    },
    "overseas": {
     "rate": 1.5,
     "label": "國外 1.5%"
    }
   },
   "rules": [],
   "notes": [],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "bank": "上海商銀",
   "id": "scsb-libei",
   "name": "利倍卡（利倍商務御璽卡）",
   "sourceUrls": [
    "https://www.scsb.com.tw/content/card/card03.html"
   ],
   "perks": [
    {
     "id": "scsb-ins",
     "type": "travel_insurance",
     "title": "旅遊平安險與旅遊不便險",
     "detail": "旅平險 3,000 萬、傷害醫療每人 10 萬；班機延誤 1 萬",
     "tier": "商務卡及白金卡同等級（含簡單卡、小小兵卡、極緻卡、商務御璽卡）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.scsb.com.tw/content/card/card04_a.html"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "scsb-hsr",
     "type": "hsr",
     "title": "高鐵商務車廂升等",
     "detail": "紅利 9,500 點或加價 NT$450 升等商務車廂 1 張（不限張數）",
     "tier": "全卡友",
     "conditions": [
      "限高鐵網路訂票「信用卡優惠專區」、T-EX App 信用卡專區或車站窗口刷卡購票",
      "當月先扣點或付費，次月退還",
      "感應式交易不適用"
     ],
     "quota": "每卡每月最多 2 張免費升等",
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.scsb.com.tw/content/card/files/card012/card012_Download02_1.pdf"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "scsb-city",
     "type": "parking",
     "sub": "city",
     "title": "市區停車優惠",
     "detail": "每日 1 小時",
     "tier": "其他卡別（不含法人卡、公司商務卡、悠遊 Debit 卡）",
     "conditions": [
      "前月刷卡消費 NT$20,000",
      "前月刷卡消費需於當月底前請款",
      "限實體卡過卡，行動支付不適用",
      "車麻吉需開啟「卡友免費停車自動折」"
     ],
     "quota": "每卡每日 1 次、每月最多 3 次",
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.scsb.com.tw/content/card/files/card012/card012_Download02_1.pdf"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple",
     "lots": [
      "中興嘟嘟房",
      "台灣聯通",
      "ViVi PARK",
      "車麻吉（Autopass）合作場站"
     ]
    }
   ]
  },
  {
   "tagline": "國外 2.2%、國內 1.2%",
   "keywords": [
    "上海商銀",
    "牙醫師全聯會世界悠遊卡"
   ],
   "colors": [
    "#1e88e5",
    "#0d47a1"
   ],
   "rewardUnit": "現金回饋（折抵次期帳單）",
   "base": {
    "domestic": {
     "rate": 1.2,
     "label": "國內消費 1.2%"
    },
    "overseas": {
     "rate": 2.2,
     "label": "國外消費 2.2%"
    }
   },
   "rules": [],
   "notes": [
    "限牙醫師申辦。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "bank": "上海商銀",
   "id": "scsb-dentist",
   "name": "牙醫師全聯會世界悠遊卡",
   "sourceUrls": [
    "https://www.scsb.com.tw/content/card/card03.html"
   ],
   "perks": [
    {
     "id": "scsb-ins",
     "type": "travel_insurance",
     "title": "旅遊平安險與旅遊不便險",
     "detail": "旅平險依卡別：世界商務卡 5,000 萬、白金卡同等級 3,000 萬、金卡 2,000 萬、普卡 1,000 萬",
     "tier": "上海商銀信用卡（依卡別）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.scsb.com.tw/content/card/card04_a.html"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "scsb-hsr",
     "type": "hsr",
     "title": "高鐵商務車廂升等",
     "detail": "紅利 9,500 點或加價 NT$450 升等商務車廂 1 張（不限張數）",
     "tier": "全卡友",
     "conditions": [
      "限高鐵網路訂票「信用卡優惠專區」、T-EX App 信用卡專區或車站窗口刷卡購票",
      "當月先扣點或付費，次月退還",
      "感應式交易不適用"
     ],
     "quota": "每卡每月最多 2 張免費升等",
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.scsb.com.tw/content/card/files/card012/card012_Download02_1.pdf"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    },
    {
     "id": "scsb-city",
     "type": "parking",
     "sub": "city",
     "title": "市區停車優惠",
     "detail": "每日 3 小時",
     "tier": "世界商務卡、傳富理財世界商務卡、牙醫師公會認同卡（含牙醫師世界卡）、國防醫學院校友會聯名卡",
     "conditions": [
      "前月刷卡消費 NT$10,000",
      "前月刷卡消費需於當月底前請款",
      "限實體卡過卡，行動支付不適用",
      "車麻吉需開啟「卡友免費停車自動折」"
     ],
     "quota": "每卡每日 1 次、每月最多 5 次",
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.scsb.com.tw/content/card/files/card012/card012_Download02_1.pdf"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "simple",
     "lots": [
      "中興嘟嘟房",
      "台灣聯通",
      "ViVi PARK",
      "車麻吉（Autopass）合作場站"
     ]
    },
    {
     "id": "scsb-air",
     "type": "airport",
     "sub": "parking",
     "title": "國際機場週邊免費停車",
     "detail": "免費天數依卡別",
     "tier": "依卡別（天數以附加服務查詢網為準）",
     "conditions": [
      "限出國停車，不適用臨時停車",
      "先到先停，無法預約"
     ],
     "start": "2026-01-01",
     "end": "2026-12-31",
     "sourceUrls": [
      "https://www.scsb.com.tw/content/card/files/card012/card012_Download02_1.pdf"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex",
     "lots": [
      "桃園機場：星威停車場",
      "桃園機場：大園停車場（第三停車場）",
      "台中機場：展伸停車場",
      "高雄機場：大程國際停車場"
     ]
    }
   ]
  },
  {
   "tagline": "國內最高 1%、海外 2.2%",
   "keywords": [
    "臺灣銀行",
    "GreenGO 綠行卡"
   ],
   "colors": [
    "#8d6e63",
    "#3e2723"
   ],
   "rewardUnit": "刷卡金（當期折抵）",
   "base": {
    "domestic": {
     "rate": 0.5,
     "label": "國內基本 0.5%",
     "end": "2026-12-31"
    },
    "overseas": {
     "rate": 2.2,
     "label": "海外一般消費 2.2% 無上限",
     "end": "2026-12-31"
    }
   },
   "rules": [
    {
     "cats": [
      "@domestic"
     ],
     "rate": 1,
     "uncapped": 1,
     "needs": [
      "電子帳單",
      "臺銀帳戶自動授扣"
     ],
     "end": "2026-12-31",
     "label": "國內一般消費 1%"
    },
    {
     "cats": [
      "autoload"
     ],
     "rate": 5,
     "uncapped": 0,
     "cap": 300,
     "capPeriod": "月",
     "needs": [
      "電子帳單",
      "臺銀帳戶自動授扣",
      "綁定台灣Pay"
     ],
     "end": "2026-12-31",
     "label": "一卡通自動加值（低碳出行）5%",
     "note": "自動加值非一般消費，無 1% 基本回饋；綠色消費加碼每月合計上限舊戶 300 元、新戶 500 元。"
    }
   ],
   "notes": [
    "綠色通路、低碳出行 +5%、行動支付 +1%（擇優），需綁台灣Pay；綠色通路清單本站無對應類別。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "完整",
   "id": "bot-greengo",
   "bank": "臺灣銀行",
   "name": "GreenGO 綠行卡",
   "sourceUrls": [
    "https://wwwap.bot.com.tw/greengocard/"
   ],
   "perks": []
  },
  {
   "tagline": "",
   "keywords": [
    "華南銀行",
    "SnY信用卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "紅利點數",
   "base": {},
   "rules": [],
   "notes": [
    "紅利點數現金價值未於產品頁公告，未換算回饋率。"
   ],
   "lastVerified": "2026-12-06",
   "dataLevel": "點數制",
   "id": "hncb-sny",
   "bank": "華南銀行",
   "name": "SnY信用卡",
   "basePoints": "當期新增一般消費滿 NT$1,000 享 3 倍紅利（含原 1 倍），每期紅利上限 3,000 點",
   "sourceUrls": [
    "https://card.hncb.com.tw/wps/portal/HNCB/card/introduce/bonus_feedback_card/card_sny"
   ],
   "perks": [
    {
     "id": "hncb-ins",
     "type": "travel_insurance",
     "title": "旅遊綜合保險（旅平險／不便險）",
     "detail": "旅平險依卡等：普卡／金卡 500 萬、國旅金卡／COMBO 金卡 1,250 萬、御璽／鈦金／晶緻／白金卡 2,000 萬、無限／世界卡 2,500 萬、臺灣大學無限卡等 5,000 萬",
     "tier": "華南信用卡（依卡等）",
     "conditions": [
      "以該卡支付全額公共運輸工具票款或 80% 以上團費"
     ],
     "sourceUrls": [
      "https://www.hncb.com.tw/wps/portal/HNCB/card/benefit/card/travel_insurance"
     ],
     "lastVerified": "2026-12-07",
     "complexity": "complex"
    }
   ]
  },
  {
   "tagline": "海外實體外幣 3.2% 無上限",
   "keywords": [
    "第一銀行",
    "GLORY+世界卡"
   ],
   "colors": [
    "#1a1a2e",
    "#4a4a6a"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "overseas": {
     "start": "2026-01-01",
     "end": "2026-12-31",
     "rate": 1.2,
     "label": "外幣一般消費 15 元 3 點（官網：約等同 1.2%）"
    }
   },
   "rules": [
    {
     "start": "2026-01-01",
     "end": "2026-12-31",
     "cats": [
      "@overseas"
     ],
     "rate": 3.2,
     "uncapped": 3.2,
     "needs": [
      "限海外實體店家（面對面、非新臺幣）"
     ],
     "label": "海外實體外幣消費 3.2% 無上限",
     "note": "加碼 2% 現金回饋＋紅利 15 元 3 點（官網：約等同 1.2%）。"
    }
   ],
   "notes": [
    "國內一般消費為紅利點數（15 元 1 點），官網未公告國內點數現金價值，未換算。",
    "世界卡保費最高 1.4%（依級距）未列入。"
   ],
   "lastVerified": "2026-12-09",
   "dataLevel": "部分規則",
   "bank": "第一銀行",
   "id": "firstbank-glory",
   "name": "GLORY+世界卡",
   "basePoints": "新臺幣一般消費每 15 元 1 點；外幣一般消費每 15 元 3 點",
   "sourceUrls": [
    "https://card.firstbank.com.tw/sites/card/zh_TW/1565690685886",
    "https://card.firstbank.com.tw/sites/card/zh_TW/1565696960462"
   ],
   "perks": []
  },
  {
   "tagline": "海外實體最高 3.3% 無上限、國內 0.6% 起",
   "keywords": [
    "第一銀行",
    "鈦金商旅卡"
   ],
   "colors": [
    "#455a64",
    "#1c313a"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 0.6,
     "label": "國內一般消費 0.6%（當月 10 萬以內）",
     "start": "2026-01-01",
     "end": "2026-12-31",
     "note": "當月新臺幣一般消費 10 萬元以內 0.6%、10 萬～100 萬 0.8%、100 萬以上 1%（累進計算）；本站以第一級距計。"
    },
    "overseas": {
     "rate": 1.5,
     "label": "海外外幣消費 1.5% 無上限（含網路）",
     "start": "2026-07-01",
     "end": "2026-12-31"
    }
   },
   "rules": [
    {
     "start": "2026-07-01",
     "end": "2026-12-31",
     "cats": [
      "@overseas"
     ],
     "rate": 3.3,
     "uncapped": 3.3,
     "needs": [
      "限海外實體店家（面對面交易）",
      "需電子帳單"
     ],
     "label": "海外外幣實體店家最高 3.3% 無上限",
     "note": "1.5%＋實體店家加碼 0.8%＋電子帳單加碼 1%；網路交易只有 1.5%。"
    }
   ],
   "notes": [
    "精選通路 3% 現金回饋（需登錄、每期上限 300 元、限量 1.5 萬名）通路清單未在活動頁以文字列出，未列入計算。"
   ],
   "lastVerified": "2026-12-09",
   "dataLevel": "完整",
   "bank": "第一銀行",
   "id": "firstbank-titanium-biz",
   "name": "鈦金商旅卡",
   "sourceUrls": [
    "https://card.firstbank.com.tw/sites/card/zh_TW/1565697403650",
    "https://card.firstbank.com.tw/sites/card/zh_TW/1565703613419",
    "https://card.firstbank.com.tw/sites/card/zh_TW/1565704100960"
   ],
   "perks": []
  },
  {
   "tagline": "海外實體最高 3.3% 無上限、國內 0.6% 起",
   "keywords": [
    "第一銀行",
    "雙幣鈦金商旅卡"
   ],
   "colors": [
    "#37474f",
    "#102027"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 0.6,
     "label": "國內一般消費 0.6%（當月 10 萬以內）",
     "start": "2026-01-01",
     "end": "2026-12-31",
     "note": "當月新臺幣一般消費 10 萬元以內 0.6%、10 萬～100 萬 0.8%、100 萬以上 1%（累進計算）；本站以第一級距計。"
    },
    "overseas": {
     "rate": 1.5,
     "label": "海外外幣消費 1.5% 無上限（含網路）",
     "start": "2026-07-01",
     "end": "2026-12-31"
    }
   },
   "rules": [
    {
     "start": "2026-07-01",
     "end": "2026-12-31",
     "cats": [
      "@overseas"
     ],
     "rate": 3.3,
     "uncapped": 3.3,
     "needs": [
      "限海外實體店家（面對面交易）",
      "需電子帳單"
     ],
     "label": "海外外幣實體店家最高 3.3% 無上限",
     "note": "1.5%＋實體店家加碼 0.8%＋電子帳單加碼 1%；網路交易只有 1.5%。"
    }
   ],
   "notes": [
    "精選通路 3% 現金回饋（需登錄、每期上限 300 元、限量 1.5 萬名）通路清單未在活動頁以文字列出，未列入計算。",
    "雙幣卡外幣回饋先以當日匯率換算新臺幣再計算。"
   ],
   "lastVerified": "2026-12-09",
   "dataLevel": "完整",
   "bank": "第一銀行",
   "id": "firstbank-dual",
   "name": "雙幣鈦金商旅卡",
   "sourceUrls": [
    "https://card.firstbank.com.tw/sites/card/zh_TW/1565690708955",
    "https://card.firstbank.com.tw/sites/card/zh_TW/1565703613419",
    "https://card.firstbank.com.tw/sites/card/zh_TW/1565704100960"
   ],
   "perks": []
  },
  {
   "tagline": "海外實體最高 3% 無上限",
   "keywords": [
    "第一銀行",
    "御璽商旅卡"
   ],
   "colors": [
    "#283593",
    "#0d1342"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 0.6,
     "label": "國內一般消費 0.6%（當月 10 萬以內）",
     "start": "2026-01-01",
     "end": "2026-12-31",
     "note": "當月新臺幣一般消費 10 萬元以內 0.6%、10 萬～100 萬 0.8%、100 萬以上 1%（累進計算）；本站以第一級距計。"
    },
    "overseas": {
     "rate": 1.5,
     "label": "海外外幣消費 1.5%（含網路）",
     "start": "2026-07-01",
     "end": "2026-12-31"
    }
   },
   "rules": [
    {
     "start": "2026-07-01",
     "end": "2026-12-31",
     "cats": [
      "@overseas"
     ],
     "rate": 3,
     "uncapped": 3,
     "needs": [
      "限海外實體店家（面對面交易）",
      "需電子帳單"
     ],
     "label": "海外外幣實體店家最高 3% 無上限",
     "note": "1.5%＋實體店家加碼 0.5%＋電子帳單加碼 1%。"
    }
   ],
   "notes": [
    "精選通路 3% 現金回饋（需登錄、每期上限 300 元、限量 1.5 萬名）通路清單未在活動頁以文字列出，未列入計算。"
   ],
   "lastVerified": "2026-12-09",
   "dataLevel": "部分規則",
   "bank": "第一銀行",
   "id": "firstbank-signature-biz",
   "name": "御璽商旅卡",
   "sourceUrls": [
    "https://card.firstbank.com.tw/sites/card/zh_TW/1565690685615",
    "https://card.firstbank.com.tw/sites/card/zh_TW/1565703619792",
    "https://card.firstbank.com.tw/sites/card/zh_TW/1565704100960"
   ],
   "perks": []
  },
  {
   "tagline": "國內 1% 無上限、日韓實體 3.5%",
   "keywords": [
    "第一銀行",
    "一卡通聯名卡"
   ],
   "colors": [
    "#00a0e9",
    "#00507a"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "start": "2026-01-01",
     "end": "2026-12-31",
     "rate": 1,
     "label": "一般消費 1% 無上限"
    },
    "overseas": {
     "start": "2026-01-01",
     "end": "2026-12-31",
     "rate": 1,
     "label": "一般消費 1% 無上限"
    }
   },
   "rules": [
    {
     "start": "2026-01-01",
     "end": "2026-12-31",
     "cats": [
      "japan",
      "korea"
     ],
     "rate": 3.5,
     "uncapped": 3.5,
     "needs": [
      "限日韓實體店家、當地幣別",
      "需電子帳單＋本行帳戶自動扣繳"
     ],
     "label": "日韓海外實體 3.5% 無上限"
    }
   ],
   "notes": [
    "週一至週五指定連鎖早餐店加碼 4%（合計 5%，加碼每月上限 300 元）：本站無早餐店類別，未列入。",
    "生日饗宴最高 2% 未列入。"
   ],
   "lastVerified": "2026-12-09",
   "dataLevel": "完整",
   "bank": "第一銀行",
   "id": "firstbank-ipass",
   "name": "一卡通聯名卡",
   "sourceUrls": [
    "https://card.firstbank.com.tw/sites/card/zh_TW/1565690688542",
    "https://card.firstbank.com.tw/sites/card/zh_TW/1565691180638",
    "https://card.firstbank.com.tw/sites/card/zh_TW/1565698547009",
    "https://card.firstbank.com.tw/sites/card/zh_TW/1565709834153"
   ],
   "perks": []
  },
  {
   "tagline": "樂活通路最高 5%（月上限 200 元）",
   "keywords": [
    "第一銀行",
    "Living Green綠活卡"
   ],
   "colors": [
    "#43a047",
    "#1b5e20"
   ],
   "rewardUnit": "現金回饋",
   "base": {},
   "rules": [
    {
     "start": "2026-07-01",
     "end": "2026-12-31",
     "cats": [
      "rail",
      "autoload"
     ],
     "rate": 5,
     "uncapped": 0,
     "cap": 200,
     "capPeriod": "月",
     "minTxn": 1000,
     "needs": [
      "需登錄"
     ],
     "label": "樂活通路 5%（單筆滿 1,000 元）",
     "note": "五大通路：節能共享（YouBike2.0、Gogoro、iRent、WeMo…）、大眾運輸（日本 SUICA 儲值、臺鐵、高鐵、自動加值）、健身運動、有機綠活；五大通路合併每戶每月上限 200 元。本站只套用臺鐵／高鐵與自動加值。"
    }
   ],
   "notes": [
    "一般消費為紅利點數 15 元 1 點，官網未公告點數現金價值，未換算。",
    "台灣Pay 掃碼 1.5% 現金回饋。"
   ],
   "lastVerified": "2026-12-09",
   "dataLevel": "部分規則",
   "bank": "第一銀行",
   "id": "firstbank-green",
   "name": "Living Green綠活卡",
   "basePoints": "一般消費 15 元 1 點",
   "sourceUrls": [
    "https://card.firstbank.com.tw/sites/card/zh_TW/1565690685690",
    "https://card.firstbank.com.tw/sites/card/zh_TW/1565705148928"
   ],
   "perks": []
  },
  {
   "tagline": "一般 0.5% 無上限；百貨／海外實體最高 3.5%",
   "keywords": [
    "第一銀行",
    "Wonderful星璨卡"
   ],
   "colors": [
    "#8e24aa",
    "#38006b"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "start": "2026-01-01",
     "end": "2026-12-31",
     "rate": 0.5,
     "label": "一般消費 0.5% 無上限"
    },
    "overseas": {
     "start": "2026-01-01",
     "end": "2026-12-31",
     "rate": 0.5,
     "label": "一般消費 0.5% 無上限"
    }
   },
   "rules": [
    {
     "start": "2026-01-01",
     "end": "2026-12-31",
     "cats": [
      "momo",
      "shopee",
      "travel",
      "airline",
      "telecom",
      "jkopay",
      "agoda",
      "booking",
      "klook",
      "eztravel"
     ],
     "rate": 1.5,
     "uncapped": 0.5,
     "cap": 500,
     "capPeriod": "期",
     "label": "指定通路加碼 1%（每期上限 500 元）",
     "note": "十大指定通路含 momo、FriDay、蝦皮、露天、Gomaji、街口、Pi 錢包、國內旅行社、航空公司、五大電信等；完整清單見官網。"
    },
    {
     "start": "2026-07-01",
     "end": "2026-12-31",
     "cats": [
      "department",
      "@overseas",
      "skm",
      "sogo"
     ],
     "rate": 3.5,
     "uncapped": 0.5,
     "cap": 300,
     "capPeriod": "月",
     "needs": [
      "需登錄",
      "需電子帳單或本行帳戶扣繳",
      "海外限實體店家、當地幣別"
     ],
     "quota": "限量 2 萬名",
     "label": "精選通路加碼 3%（百貨／海外實體）"
    }
   ],
   "notes": [
    "Curves 消費滿額最高 12.7% 未列入。"
   ],
   "lastVerified": "2026-12-09",
   "dataLevel": "完整",
   "bank": "第一銀行",
   "id": "firstbank-wonderful",
   "name": "Wonderful星璨卡",
   "sourceUrls": [
    "https://card.firstbank.com.tw/sites/card/zh_TW/1565690686302",
    "https://card.firstbank.com.tw/sites/card/zh_TW/1565691532762",
    "https://card.firstbank.com.tw/sites/card/zh_TW/1565705350045",
    "https://card.firstbank.com.tw/sites/card/zh_TW/1565709749406"
   ],
   "perks": []
  },
  {
   "tagline": "icash Pay／全支付等便利支付 3%",
   "keywords": [
    "第一銀行",
    "icash聯名卡"
   ],
   "colors": [
    "#e91e63",
    "#880e4f"
   ],
   "rewardUnit": "現金回饋",
   "base": {},
   "rules": [
    {
     "start": "2026-07-01",
     "end": "2026-12-31",
     "cats": [
      "icashpay",
      "pxpay"
     ],
     "exceptCats": [
      "seven",
      "pxmart"
     ],
     "rate": 3,
     "uncapped": 0,
     "cap": 300,
     "capPeriod": "月",
     "label": "便利支付 3%（月上限 300 元）",
     "note": "綁定 icash Pay（排除 7-ELEVEN 實體及 APP）、全支付（排除全聯、大全聯）、HGPAY、中油PAY、寶雅pay 等。"
    },
    {
     "start": "2026-07-01",
     "end": "2026-12-31",
     "cats": [
      "autoload"
     ],
     "rate": 2,
     "uncapped": 0,
     "cap": 50,
     "capPeriod": "月",
     "needs": [
      "當月一般消費滿 NT$2,000"
     ],
     "label": "icash 自動加值 2%（月上限 50 元）"
    }
   ],
   "notes": [
    "7-ELEVEN 門市以 icash Pay 綁卡單筆滿 150 元加贈 10% OPENPOINT（每帳戶每月 100 點、全體每月 5 萬點，近月皆於月中額滿），未列入。",
    "一般消費紅利 15 元 1 點，點數價值未公告，未換算。"
   ],
   "lastVerified": "2026-12-09",
   "dataLevel": "部分規則",
   "bank": "第一銀行",
   "id": "firstbank-icash",
   "name": "icash聯名卡",
   "basePoints": "一般消費 15 元 1 點",
   "sourceUrls": [
    "https://card.firstbank.com.tw/sites/card/zh_TW/1565690689020",
    "https://card.firstbank.com.tw/sites/card/zh_TW/1565710318429",
    "https://card.firstbank.com.tw/sites/card/zh_TW/1565705469150"
   ],
   "perks": []
  },
  {
   "tagline": "悠遊付綁卡 3%（每期上限 300 元）",
   "keywords": [
    "第一銀行",
    "悠遊聯名卡"
   ],
   "colors": [
    "#1565c0",
    "#002f6c"
   ],
   "rewardUnit": "現金回饋",
   "base": {},
   "rules": [
    {
     "start": "2026-07-01",
     "end": "2026-12-31",
     "cats": [
      "easywallet"
     ],
     "rate": 3,
     "uncapped": 0,
     "cap": 300,
     "capPeriod": "期",
     "needs": [
      "需登錄",
      "需電子帳單或本行帳戶自扣"
     ],
     "label": "悠遊付綁卡 3%"
    }
   ],
   "notes": [
    "JCB 晶緻悠遊聯名卡：每月登錄後自動加值 500 元或其倍數享 10% 現金回饋（每卡每年限登錄 3 次），未列入計算。"
   ],
   "lastVerified": "2026-12-09",
   "dataLevel": "部分規則",
   "bank": "第一銀行",
   "id": "firstbank-easycard",
   "name": "悠遊聯名卡",
   "basePoints": "紅利點數（官網活動頁）",
   "sourceUrls": [
    "https://card.firstbank.com.tw/sites/card/zh_TW/1565690707171",
    "https://card.firstbank.com.tw/sites/card/zh_TW/1565692899468",
    "https://card.firstbank.com.tw/sites/card/zh_TW/1565691116102"
   ],
   "perks": []
  },
  {
   "tagline": "精選蔬食餐廳 3%、週二里仁卡友日",
   "keywords": [
    "第一銀行",
    "里仁為美福智聯名卡"
   ],
   "colors": [
    "#689f38",
    "#33691e"
   ],
   "rewardUnit": "現金回饋",
   "base": {},
   "rules": [],
   "notes": [
    "精選蔬食餐廳單筆滿 1,000 元 3%（需登錄、每月上限 300 元、2026/7/1～12/31）：本站無蔬食餐廳類別，未列入。",
    "每週二里仁單筆滿 1,000 元送 30 元（每月上限 150 元）。",
    "一卡通自動加值 2%（每月上限 50 元，需登錄）。"
   ],
   "lastVerified": "2026-12-09",
   "dataLevel": "僅列名",
   "bank": "第一銀行",
   "id": "firstbank-lirein",
   "name": "里仁為美福智聯名卡",
   "sourceUrls": [
    "https://card.firstbank.com.tw/sites/card/zh_TW/1565690709113",
    "https://card.firstbank.com.tw/sites/card/zh_TW/1565709849644",
    "https://card.firstbank.com.tw/sites/card/zh_TW/1565709799814",
    "https://card.firstbank.com.tw/sites/card/zh_TW/1565709845374"
   ],
   "perks": []
  },
  {
   "tagline": "百貨單筆滿千 3%",
   "keywords": [
    "第一銀行",
    "曼黛瑪璉聯名卡"
   ],
   "colors": [
    "#d81b60",
    "#880e4f"
   ],
   "rewardUnit": "現金回饋",
   "base": {},
   "rules": [
    {
     "start": "2026-01-01",
     "end": "2026-12-31",
     "cats": [
      "department",
      "skm",
      "sogo"
     ],
     "rate": 3,
     "uncapped": 0,
     "cap": 300,
     "capPeriod": "月",
     "minTxn": 1000,
     "needs": [
      "需登錄"
     ],
     "label": "百貨公司 3%（單筆滿 1,000 元）"
    }
   ],
   "notes": [
    "一般消費紅利 15 元 1 點，點數價值未公告，未換算。"
   ],
   "lastVerified": "2026-12-09",
   "dataLevel": "部分規則",
   "bank": "第一銀行",
   "id": "firstbank-maidenform",
   "name": "曼黛瑪璉聯名卡",
   "basePoints": "一般消費 15 元 1 點",
   "sourceUrls": [
    "https://card.firstbank.com.tw/sites/card/zh_TW/1565691116612",
    "https://card.firstbank.com.tw/sites/card/zh_TW/1565710017187"
   ],
   "perks": []
  },
  {
   "tagline": "當月滿 1 萬 0.7% 無上限",
   "keywords": [
    "第一銀行",
    "媚儷鈦金卡"
   ],
   "colors": [
    "#ad1457",
    "#560027"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "start": "2026-01-01",
     "end": "2026-12-31",
     "rate": 0.1,
     "label": "當月一般消費未滿 1 萬 0.1%",
     "note": "當月累積一般消費達 1 萬元 0.7%（無上限）；本站以 0.1% 計。"
    },
    "overseas": {
     "start": "2026-01-01",
     "end": "2026-12-31",
     "rate": 0.1,
     "label": "當月一般消費未滿 1 萬 0.1%"
    }
   },
   "rules": [],
   "notes": [
    "21 家大型百貨或東森、momo、VIVA 電視購物單筆滿 1 萬元，再加碼 60～100 元（每日 1 次）。"
   ],
   "lastVerified": "2026-12-09",
   "dataLevel": "部分規則",
   "bank": "第一銀行",
   "id": "firstbank-meili",
   "name": "媚儷鈦金卡",
   "sourceUrls": [
    "https://card.firstbank.com.tw/sites/card/zh_TW/1565690706975",
    "https://card.firstbank.com.tw/sites/card/zh_TW/1565691565429",
    "https://card.firstbank.com.tw/sites/card/zh_TW/1565691565013"
   ],
   "perks": []
  },
  {
   "tagline": "當期滿 5,000 元 0.5%",
   "keywords": [
    "第一銀行",
    "i-Fun愛玩樂卡"
   ],
   "colors": [
    "#ff7043",
    "#bf360c"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "start": "2026-01-01",
     "end": "2026-12-31",
     "rate": 0.3,
     "label": "當期一般消費未滿 5,000 元 0.3%",
     "note": "當期帳單一般消費 5,000 元以上 0.5%；本站以 0.3% 計。"
    },
    "overseas": {
     "start": "2026-01-01",
     "end": "2026-12-31",
     "rate": 0.3,
     "label": "當期一般消費未滿 5,000 元 0.3%"
    }
   },
   "rules": [],
   "notes": [],
   "lastVerified": "2026-12-09",
   "dataLevel": "完整",
   "bank": "第一銀行",
   "id": "firstbank-ifun",
   "name": "i-Fun愛玩樂卡",
   "sourceUrls": [
    "https://card.firstbank.com.tw/sites/card/zh_TW/1565690691075",
    "https://card.firstbank.com.tw/sites/card/zh_TW/1565691571701"
   ],
   "perks": []
  },
  {
   "tagline": "海外外幣 1.5% 無上限",
   "keywords": [
    "第一銀行",
    "白金商旅卡"
   ],
   "colors": [
    "#78909c",
    "#37474f"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "start": "2026-01-01",
     "end": "2026-12-31",
     "rate": 0.1,
     "label": "國內一般消費 0.1% 無上限"
    },
    "overseas": {
     "start": "2026-01-01",
     "end": "2026-12-31",
     "rate": 1.5,
     "label": "海外外幣一般消費 1.5% 無上限"
    }
   },
   "rules": [
    {
     "start": "2026-01-01",
     "end": "2026-12-31",
     "cats": [
      "travel",
      "rail",
      "airline",
      "agoda",
      "booking",
      "klook",
      "eztravel"
     ],
     "rate": 0.5,
     "uncapped": 0.5,
     "label": "國內差旅消費 0.5% 無上限"
    }
   ],
   "notes": [],
   "lastVerified": "2026-12-09",
   "dataLevel": "完整",
   "bank": "第一銀行",
   "id": "firstbank-plat-biz",
   "name": "白金商旅卡",
   "sourceUrls": [
    "https://card.firstbank.com.tw/sites/card/zh_TW/1565690711519",
    "https://card.firstbank.com.tw/sites/card/zh_TW/1565691749884",
    "https://card.firstbank.com.tw/sites/card/zh_TW/1565691751085",
    "https://card.firstbank.com.tw/sites/card/zh_TW/1565691752220"
   ],
   "perks": []
  },
  {
   "tagline": "依當期消費 0.2%～0.8%",
   "keywords": [
    "第一銀行",
    "i-FIRST生活卡"
   ],
   "colors": [
    "#0277bd",
    "#01579b"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "start": "2026-01-01",
     "end": "2026-12-31",
     "rate": 0.2,
     "label": "當期一般消費 0.2% 起",
     "note": "1～20,000 元 0.2%、20,001～50,000 元 0.5%、50,001 元以上 0.8%（分段計算）；本站以 0.2% 計。"
    },
    "overseas": {
     "start": "2026-01-01",
     "end": "2026-12-31",
     "rate": 0.2,
     "label": "當期一般消費 0.2% 起"
    }
   },
   "rules": [
    {
     "start": "2026-01-01",
     "end": "2026-12-31",
     "cats": [
      "utilities",
      "telecom"
     ],
     "rate": 0.2,
     "uncapped": 0.2,
     "label": "自動代扣繳水費／電費／中華電信／瓦斯 0.2%",
     "note": "限信用卡自動代扣繳，不含第三方支付代繳。"
    }
   ],
   "notes": [],
   "lastVerified": "2026-12-09",
   "dataLevel": "部分規則",
   "bank": "第一銀行",
   "id": "firstbank-ifirst",
   "name": "i-FIRST生活卡",
   "sourceUrls": [
    "https://card.firstbank.com.tw/sites/card/zh_TW/1565690690429",
    "https://card.firstbank.com.tw/sites/card/zh_TW/1565691604929"
   ],
   "perks": []
  },
  {
   "tagline": "",
   "keywords": [
    "第一銀行",
    "菁英御璽卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "紅利點數",
   "base": {},
   "rules": [],
   "notes": [
    "紅利點數：一般消費 15 元 1 點（官網未公告點數現金價值，未換算）。"
   ],
   "lastVerified": "2026-12-09",
   "dataLevel": "點數制",
   "bank": "第一銀行",
   "id": "firstbank-elite",
   "name": "菁英御璽卡",
   "basePoints": "一般消費 15 元 1 點",
   "sourceUrls": [
    "https://card.firstbank.com.tw/sites/card/zh_TW/1565690709705",
    "https://card.firstbank.com.tw/sites/card/zh_TW/1565692769163"
   ],
   "perks": []
  },
  {
   "tagline": "",
   "keywords": [
    "第一銀行",
    "由你分期卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "紅利點數",
   "base": {},
   "rules": [],
   "notes": [
    "紅利點數：一般消費 15 元 1 點（官網未公告點數現金價值，未換算）。"
   ],
   "lastVerified": "2026-12-09",
   "dataLevel": "點數制",
   "bank": "第一銀行",
   "id": "firstbank-installment",
   "name": "由你分期卡",
   "basePoints": "一般消費 15 元 1 點",
   "sourceUrls": [
    "https://card.firstbank.com.tw/sites/card/zh_TW/1565690690918",
    "https://card.firstbank.com.tw/sites/card/zh_TW/1565691565523"
   ],
   "perks": []
  },
  {
   "tagline": "",
   "keywords": [
    "第一銀行",
    "尊榮白金卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "紅利點數",
   "base": {},
   "rules": [],
   "notes": [
    "紅利點數：一般消費 15 元 1 點（官網未公告點數現金價值，未換算）。"
   ],
   "lastVerified": "2026-12-09",
   "dataLevel": "點數制",
   "bank": "第一銀行",
   "id": "firstbank-prestige-plat",
   "name": "尊榮白金卡",
   "basePoints": "一般消費 15 元 1 點",
   "sourceUrls": [
    "https://card.firstbank.com.tw/sites/card/zh_TW/1565690707092",
    "https://card.firstbank.com.tw/sites/card/zh_TW/1565691547893"
   ],
   "perks": []
  },
  {
   "tagline": "",
   "keywords": [
    "第一銀行",
    "JCB晶緻卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "紅利點數",
   "base": {},
   "rules": [],
   "notes": [
    "紅利點數：一般消費 15 元 1 點（官網未公告點數現金價值，未換算）。"
   ],
   "lastVerified": "2026-12-09",
   "dataLevel": "點數制",
   "bank": "第一銀行",
   "id": "firstbank-jcb",
   "name": "JCB晶緻卡",
   "basePoints": "一般消費 15 元 1 點",
   "sourceUrls": [
    "https://card.firstbank.com.tw/sites/card/zh_TW/1565693973713",
    "https://card.firstbank.com.tw/sites/card/zh_TW/1565693976631"
   ],
   "perks": []
  },
  {
   "tagline": "",
   "keywords": [
    "第一銀行",
    "義享天地聯名卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "紅利點數",
   "base": {},
   "rules": [],
   "notes": [
    "官網：指定通路刷卡紅利最高 6 倍、義享時尚廣場指定餐飲最高 20%、精選通路最高 3% 刷卡金（2026/7/1～12/31）；活動頁未以文字列出基本回饋率與通路清單，未列入計算。"
   ],
   "lastVerified": "2026-12-09",
   "dataLevel": "僅列名",
   "bank": "第一銀行",
   "id": "firstbank-yixiang",
   "name": "義享天地聯名卡",
   "sourceUrls": [
    "https://card.firstbank.com.tw/sites/card/zh_TW/1565690685988",
    "https://card.firstbank.com.tw/sites/card/zh_TW/1565711896136"
   ],
   "perks": []
  },
  {
   "tagline": "",
   "keywords": [
    "第一銀行",
    "環貫綠佳利聯名卡"
   ],
   "colors": [
    "#555",
    "#222"
   ],
   "rewardUnit": "紅利點數",
   "base": {},
   "rules": [],
   "notes": [
    "官網卡片頁只列紅利點數回饋與台亞加油站現省，未載明一般消費回饋率，未列入計算。"
   ],
   "lastVerified": "2026-12-09",
   "dataLevel": "僅列名",
   "bank": "第一銀行",
   "id": "firstbank-huanguan",
   "name": "環貫綠佳利聯名卡",
   "sourceUrls": [
    "https://card.firstbank.com.tw/sites/card/zh_TW/1565690711455"
   ],
   "perks": []
  },
  {
   "tagline": "",
   "keywords": [
    "美國運通",
    "簽帳白金卡"
   ],
   "colors": [
    "#b0bec5",
    "#546e7a"
   ],
   "rewardUnit": "會員酬賓積分",
   "base": {},
   "rules": [],
   "notes": [
    "「會員酬賓」積分：每消費 NT$30＝1 積分（官網未公告積分現金價值，未換算回饋率）。",
    "積分可 1:1 兌換五大航空哩程。",
    "年費 NT$36,800。"
   ],
   "lastVerified": "2026-12-09",
   "dataLevel": "點數制",
   "bank": "美國運通",
   "id": "amex-plat",
   "name": "簽帳白金卡",
   "basePoints": "每消費 NT$30＝1 積分",
   "sourceUrls": [
    "https://www.americanexpress.com/zh-tw/charge-cards/plat/"
   ],
   "perks": []
  },
  {
   "tagline": "",
   "keywords": [
    "美國運通",
    "耀金卡（簽帳金卡）"
   ],
   "colors": [
    "#c9a227",
    "#6b5410"
   ],
   "rewardUnit": "會員酬賓積分",
   "base": {},
   "rules": [],
   "notes": [
    "「會員酬賓」積分：每消費 NT$30＝1 積分（官網未公告積分現金價值，未換算回饋率）。",
    "星巴克、Uber Eats、Expedia、KLOOK 指定消費刷卡金年度回饋最高 NT$4,400（依官網活動），未列入計算。",
    "年費 NT$8,500。"
   ],
   "lastVerified": "2026-12-09",
   "dataLevel": "點數制",
   "bank": "美國運通",
   "id": "amex-gold",
   "name": "耀金卡（簽帳金卡）",
   "basePoints": "每消費 NT$30＝1 積分",
   "sourceUrls": [
    "https://www.americanexpress.com/zh-tw/charge-cards/gold/"
   ],
   "perks": []
  },
  {
   "tagline": "",
   "keywords": [
    "美國運通",
    "簽帳卡"
   ],
   "colors": [
    "#2e7d32",
    "#1b5e20"
   ],
   "rewardUnit": "會員酬賓積分",
   "base": {},
   "rules": [],
   "notes": [
    "「會員酬賓」積分：每消費 NT$30＝1 積分（官網未公告積分現金價值，未換算回饋率）。",
    "年費 NT$1,800。"
   ],
   "lastVerified": "2026-12-09",
   "dataLevel": "點數制",
   "bank": "美國運通",
   "id": "amex-green",
   "name": "簽帳卡",
   "basePoints": "每消費 NT$30＝1 積分",
   "sourceUrls": [
    "https://www.americanexpress.com/zh-tw/charge-cards/green/"
   ],
   "perks": []
  },
  {
   "tagline": "",
   "keywords": [
    "美國運通",
    "信用白金卡"
   ],
   "colors": [
    "#90a4ae",
    "#37474f"
   ],
   "rewardUnit": "會員酬賓積分",
   "base": {},
   "rules": [],
   "notes": [
    "「會員酬賓」積分：每消費 NT$30＝1 積分（官網未公告積分現金價值，未換算回饋率）。",
    "續卡禮：前 12 個月消費達 30 萬或 50 萬元並繳次年年費，最優 NT$18.75＝1 積分(哩)。",
    "年費 NT$8,500。"
   ],
   "lastVerified": "2026-12-09",
   "dataLevel": "點數制",
   "bank": "美國運通",
   "id": "amex-plat-credit",
   "name": "信用白金卡",
   "basePoints": "每消費 NT$30＝1 積分",
   "sourceUrls": [
    "https://www.americanexpress.com/zh-tw/credit-cards/grcc-plat/"
   ],
   "perks": []
  },
  {
   "tagline": "",
   "keywords": [
    "美國運通",
    "晶華珍饌信用白金卡"
   ],
   "colors": [
    "#4e342e",
    "#1b0000"
   ],
   "rewardUnit": "會員酬賓積分",
   "base": {},
   "rules": [],
   "notes": [
    "「會員酬賓」積分：每消費 NT$30＝1 積分（官網未公告積分現金價值，未換算回饋率）。",
    "續卡禮：前 12 個月消費達 30 萬或 50 萬元並繳次年年費，最優 NT$18.75＝1 積分(哩)。",
    "台北晶華酒店 7 家餐廳用餐 5 折起。",
    "年費 NT$19,800。"
   ],
   "lastVerified": "2026-12-09",
   "dataLevel": "點數制",
   "bank": "美國運通",
   "id": "amex-regent",
   "name": "晶華珍饌信用白金卡",
   "basePoints": "每消費 NT$30＝1 積分",
   "sourceUrls": [
    "https://www.americanexpress.com/zh-tw/credit-cards/regent-plat/"
   ],
   "perks": []
  },
  {
   "tagline": "國內最優 20 元 1 哩、海外最優 15 元 1 哩",
   "keywords": [
    "美國運通",
    "長榮航空簽帳金卡"
   ],
   "colors": [
    "#00704a",
    "#003d28"
   ],
   "rewardUnit": "長榮航空無限萬哩遊哩程",
   "base": {
    "domestic": {
     "perMile": 20,
     "label": "國內消費每月首 2,000 哩 NT$20＝1 哩",
     "note": "基本為每滿 NT$25＝1 哩；每月首 2,000 哩國內最優 NT$20＝1 哩（免登錄）。超過後以 NT$25＝1 哩計。"
    },
    "overseas": {
     "perMile": 15,
     "label": "海外消費每月首 2,000 哩 NT$15＝1 哩",
     "note": "超過每月首 2,000 哩後以 NT$25＝1 哩計。"
    }
   },
   "rules": [
    {
     "cats": [
      "airline"
     ],
     "perMile": 15,
     "label": "購買長榮航空機票／長榮假期 每月首 2,000 哩 NT$15＝1 哩"
    }
   ],
   "notes": [
    "年費 NT$2,500。"
   ],
   "lastVerified": "2026-12-09",
   "dataLevel": "完整",
   "bank": "美國運通",
   "id": "amex-eva-gold",
   "name": "長榮航空簽帳金卡",
   "type": "miles",
   "sourceUrls": [
    "https://www.americanexpress.com/zh-tw/charge-cards/eva-gold/"
   ],
   "perks": []
  },
  {
   "tagline": "NT$25＝1 哩，海外與長榮機票再加碼 50%",
   "keywords": [
    "美國運通",
    "長榮航空簽帳白金卡"
   ],
   "colors": [
    "#004d40",
    "#00251a"
   ],
   "rewardUnit": "長榮航空無限萬哩遊哩程",
   "base": {
    "domestic": {
     "perMile": 25,
     "label": "消費每滿 NT$25＝1 哩"
    },
    "overseas": {
     "perMile": 16.7,
     "label": "海外 NT$25＝1 哩＋加碼 50%（約 NT$16.7＝1 哩）"
    }
   },
   "rules": [
    {
     "cats": [
      "airline"
     ],
     "perMile": 16.7,
     "label": "長榮航空機票／長榮假期 NT$25＝1 哩＋加碼 50%（約 NT$16.7＝1 哩）"
    }
   ],
   "notes": [
    "年費 NT$36,800。"
   ],
   "lastVerified": "2026-12-09",
   "dataLevel": "完整",
   "bank": "美國運通",
   "id": "amex-eva-plat",
   "name": "長榮航空簽帳白金卡",
   "type": "miles",
   "sourceUrls": [
    "https://www.americanexpress.com/zh-tw/charge-cards/eva-plat/"
   ],
   "perks": []
  },
  {
   "tagline": "國內 NT$18＝1 點、海外最優 NT$6＝1 點",
   "keywords": [
    "台灣樂天",
    "樂翔卡（無限卡／御璽卡）"
   ],
   "colors": [
    "#8b0000",
    "#3d0000"
   ],
   "rewardUnit": "樂翔積分",
   "base": {},
   "rules": [],
   "notes": [
    "樂翔積分：國內消費每滿 NT$18 累積 1 點；海外消費無限卡每滿 NT$6、御璽卡每滿 NT$12 累積 1 點（適用期間 2026/7/1～2027/6/30）。",
    "每戶每月回饋上限：無限卡 60,000 點、御璽卡 5,000 點。",
    "官網未公告積分固定現金價值，未換算回饋率。",
    "年費：無限卡 NT$15,000、御璽卡 NT$3,000。"
   ],
   "lastVerified": "2026-12-09",
   "dataLevel": "點數制",
   "bank": "台灣樂天",
   "id": "rakuten-lexiang",
   "name": "樂翔卡（無限卡／御璽卡）",
   "basePoints": "國內每滿 NT$18＝1 點；海外每滿 NT$6（無限卡）／NT$12（御璽卡）＝1 點",
   "sourceUrls": [
    "https://www.card.rakuten.com.tw/corp/ads/11.xhtml"
   ],
   "perks": []
  },
  {
   "tagline": "國內 0.5% 無上限、日韓實體 2% 無上限",
   "keywords": [
    "台灣樂天",
    "樂虎卡（台灣虎航聯名卡）"
   ],
   "colors": [
    "#ffb300",
    "#1a1a1a"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 0.5,
     "label": "國內消費 0.5% 刷卡金無上限",
     "start": "2026-01-07",
     "end": "2026-12-31"
    }
   },
   "rules": [
    {
     "cats": [
      "japan",
      "korea"
     ],
     "rate": 2,
     "uncapped": 2,
     "needs": [
      "限日本／韓國實體消費"
     ],
     "label": "指定海外（日本／韓國）實體 2% 無上限",
     "start": "2026-01-07",
     "end": "2026-12-31"
    }
   ],
   "notes": [
    "國內指定通路再加碼 2.5% tigerpoints（每期帳單最高 500 tigerpoints）：回饋為台灣虎航點數，通路清單未逐一對應，未列入計算。",
    "日韓以外的海外消費回饋官網活動頁未載明，未列入。"
   ],
   "lastVerified": "2026-12-09",
   "dataLevel": "部分規則",
   "bank": "台灣樂天",
   "id": "rakuten-tiger",
   "name": "樂虎卡（台灣虎航聯名卡）",
   "sourceUrls": [
    "https://www.card.rakuten.com.tw/corp/ads/16.xhtml"
   ],
   "perks": []
  },
  {
   "tagline": "樂天市場、桃猿指定店面最高 5%",
   "keywords": [
    "台灣樂天",
    "樂天桃猿卡（鈦金卡／世界卡）"
   ],
   "colors": [
    "#7b1fa2",
    "#2a0a3a"
   ],
   "rewardUnit": "現金回饋",
   "base": {},
   "rules": [],
   "notes": [
    "精選通路（2026/5/1～2027/4/30）：鈦金卡於台灣樂天市場、桃猿指定實體店面 1%（每期上限 NT$500）、Rakuten Kobo／樂天旅遊 1.5%；世界卡上述通路 5%（每期上限 NT$888）。本站無對應類別，未列入計算。",
    "一般消費基本回饋官網卡片頁未載明。"
   ],
   "lastVerified": "2026-12-09",
   "dataLevel": "僅列名",
   "bank": "台灣樂天",
   "id": "rakuten-monkeys",
   "name": "樂天桃猿卡（鈦金卡／世界卡）",
   "sourceUrls": [
    "https://www.card.rakuten.com.tw/corp/ads/09.xhtml"
   ],
   "perks": []
  },
  {
   "tagline": "國內 1%、國外實體 1.5%",
   "keywords": [
    "安泰銀行",
    "VISA御璽卡"
   ],
   "colors": [
    "#1a237e",
    "#000051"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 1,
     "label": "國內消費 1%",
     "end": "2026-12-31",
     "note": "限指定搭配電子帳單始享現金回饋。"
    }
   },
   "rules": [
    {
     "cats": [
      "@overseas"
     ],
     "rate": 1.5,
     "uncapped": 1.5,
     "needs": [
      "限國外實體通路",
      "需電子帳單"
     ],
     "label": "國外實體通路 1.5%",
     "end": "2026-12-31"
    }
   ],
   "notes": [
    "國、內外消費回饋適用至 115 年（2026）12 月 31 日。",
    "官網只列「國內」與「國外實體通路」兩種回饋，國外網路消費回饋未載明，未列入。"
   ],
   "lastVerified": "2026-12-09",
   "dataLevel": "完整",
   "bank": "安泰銀行",
   "id": "entie-signature",
   "name": "VISA御璽卡",
   "sourceUrls": [
    "https://www.entiebank.com.tw/EntieWebMigrateFiles/1120813/1120813.htm"
   ],
   "perks": []
  },
  {
   "tagline": "綁 Google Pay 0.3%",
   "keywords": [
    "安泰銀行",
    "VISA分期白金卡"
   ],
   "colors": [
    "#607d8b",
    "#263238"
   ],
   "rewardUnit": "現金回饋",
   "base": {},
   "rules": [
    {
     "cats": [
      "applepay"
     ],
     "rate": 0.3,
     "uncapped": 0.3,
     "label": "綁定 Google Pay 消費 0.3% 現金回饋",
     "note": "官網只寫 Google Pay；Apple Pay 不適用。"
    }
   ],
   "notes": [
    "主打 3、6、12 期分期 0 利率 0 手續費。"
   ],
   "lastVerified": "2026-12-09",
   "dataLevel": "部分規則",
   "bank": "安泰銀行",
   "id": "entie-inst-plat",
   "name": "VISA分期白金卡",
   "sourceUrls": [
    "https://www.entiebank.com.tw/EntieWebMigrateFiles/1120813/1120813.htm"
   ],
   "perks": []
  },
  {
   "tagline": "依當期累積 0.25%～1.2%，行動支付／海外最高 2.7%",
   "keywords": [
    "安泰銀行",
    "Mastercard鈦金卡"
   ],
   "colors": [
    "#4a148c",
    "#12005e"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 0.25,
     "label": "當期累積 5,000～49,999 元 0.25%",
     "note": "依當期帳單累積消費：5 萬～9.9 萬 0.35%、10 萬～29.9 萬 0.65%、30 萬～59.9 萬 1%、60 萬以上 1.2%，無上限；本站以最低級距計（當期未滿 5,000 元官網未列回饋）。"
    },
    "overseas": {
     "rate": 0.75,
     "label": "最低級距 0.25%＋國外加碼 0.5%",
     "note": "海外最高 1.7%（1.2%＋0.5%）。"
    }
   },
   "rules": [
    {
     "cats": [
      "linepay",
      "jkopay"
     ],
     "rate": 1.75,
     "uncapped": 1.75,
     "needs": [
      "每月需登錄",
      "需電子帳單"
     ],
     "label": "綁街口／LINE Pay 國內消費加碼 1.5%",
     "note": "國內原回饋最高 1.2%＋加碼 1.5%＝最高 2.7%；本站以最低級距 0.25%＋1.5% 計。",
     "start": "2026-08-01",
     "end": "2027-07-31"
    },
    {
     "cats": [
      "@overseas"
     ],
     "rate": 1.75,
     "uncapped": 1.75,
     "needs": [
      "每月需登錄",
      "需電子帳單"
     ],
     "label": "海外一般消費加碼 1%",
     "note": "海外原回饋最高 1.7%＋加碼 1%＝最高 2.7%；本站以最低級距 0.75%＋1% 計。",
     "start": "2026-08-01",
     "end": "2027-07-31"
    }
   ],
   "notes": [
    "資料取自官網卡片頁圖片（專屬優惠、限時加碼專案）；級距門檻取自同系列悠遊鈦金卡官網級距表。"
   ],
   "lastVerified": "2026-12-09",
   "dataLevel": "部分規則",
   "bank": "安泰銀行",
   "id": "entie-titanium",
   "name": "Mastercard鈦金卡",
   "sourceUrls": [
    "https://www.entiebank.com.tw/EntieWebMigrateFiles/1150608/1150608a.htm",
    "https://www.entiebank.com.tw/EntieWebMigrateFiles/1090280/1090280.htm"
   ],
   "perks": []
  },
  {
   "tagline": "綁 LINE Pay／街口 國內 0.5% 無上限",
   "keywords": [
    "安泰銀行",
    "Mastercard分期卡"
   ],
   "colors": [
    "#e65100",
    "#ac1900"
   ],
   "rewardUnit": "現金回饋",
   "base": {},
   "rules": [
    {
     "cats": [
      "linepay",
      "jkopay"
     ],
     "rate": 0.5,
     "uncapped": 0.5,
     "label": "LINE Pay／街口支付綁卡國內一般消費 0.5% 無上限",
     "start": "2026-08-01",
     "end": "2027-07-31"
    }
   ],
   "notes": [
    "主打 3／6／12 期分期 0 利率；其他消費回饋官網未載明。",
    "資料取自官網卡片頁圖片。"
   ],
   "lastVerified": "2026-12-09",
   "dataLevel": "部分規則",
   "bank": "安泰銀行",
   "id": "entie-inst",
   "name": "Mastercard分期卡",
   "sourceUrls": [
    "https://www.entiebank.com.tw/EntieWebMigrateFiles/1150608/1150608b.htm"
   ],
   "perks": []
  },
  {
   "tagline": "國外 2%、國內單筆滿 2,000 元 1%",
   "keywords": [
    "土地銀行",
    "極緻卡（JCB一卡通極緻卡）"
   ],
   "colors": [
    "#263238",
    "#000a12"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "overseas": {
     "rate": 2,
     "label": "國外消費不限金額 2% 無上限"
    }
   },
   "rules": [
    {
     "cats": [
      "@domestic"
     ],
     "rate": 1,
     "uncapped": 1,
     "minTxn": 2000,
     "label": "國內每筆滿 NT$2,000 回饋 1% 無上限"
    }
   ],
   "notes": [
    "國內單筆未滿 2,000 元官網未列回饋。",
    "持卡人應繳足最低應繳金額以上方享有回饋。"
   ],
   "lastVerified": "2026-12-09",
   "dataLevel": "完整",
   "bank": "土地銀行",
   "id": "land-ultimate",
   "name": "極緻卡（JCB一卡通極緻卡）",
   "sourceUrls": [
    "https://oi.landbank.com.tw/product/28"
   ],
   "perks": []
  },
  {
   "tagline": "國外 1%、國內依單筆 0.3%～1%",
   "keywords": [
    "土地銀行",
    "白金商務卡"
   ],
   "colors": [
    "#78909c",
    "#37474f"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "overseas": {
     "rate": 1,
     "label": "國外消費不限金額 1% 無上限"
    }
   },
   "rules": [
    {
     "cats": [
      "@domestic"
     ],
     "rate": 1,
     "uncapped": 1,
     "minTxn": 100000,
     "label": "國內 單筆滿 NT$100,000 1%"
    },
    {
     "cats": [
      "@domestic"
     ],
     "rate": 0.8,
     "uncapped": 0.8,
     "minTxn": 30000,
     "label": "國內 單筆滿 NT$30,000 0.8%"
    },
    {
     "cats": [
      "@domestic"
     ],
     "rate": 0.5,
     "uncapped": 0.5,
     "minTxn": 10000,
     "label": "國內 單筆滿 NT$10,000 0.5%"
    },
    {
     "cats": [
      "@domestic"
     ],
     "rate": 0.3,
     "uncapped": 0.3,
     "minTxn": 2500,
     "label": "國內 單筆滿 NT$2,500 0.3%"
    }
   ],
   "notes": [
    "國內單筆未滿 2,500 元無回饋。房貸／消貸客戶專用版另有卡片頁。"
   ],
   "lastVerified": "2026-12-09",
   "dataLevel": "完整",
   "bank": "土地銀行",
   "id": "land-plat-biz",
   "name": "白金商務卡",
   "sourceUrls": [
    "https://oi.landbank.com.tw/product/29",
    "https://oi.landbank.com.tw/product/31",
    "https://oi.landbank.com.tw/product/30"
   ],
   "perks": []
  },
  {
   "tagline": "國內 1% 無上限、國外 2%",
   "keywords": [
    "土地銀行",
    "JCB一卡通聯名晶緻卡"
   ],
   "colors": [
    "#00838f",
    "#004d40"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 1,
     "label": "國內一般消費 1% 無上限",
     "end": "2027-12-31",
     "note": "原為單筆 2,500 元起 0.3%～1% 級距；116 年（2027）12/31 前國內一般消費一律 1% 無上限。"
    },
    "overseas": {
     "rate": 2,
     "label": "國外消費 1%＋加碼 1%＝2% 無上限",
     "end": "2027-01-31",
     "note": "2027/1/31 後國外為 1%。"
    }
   },
   "rules": [],
   "notes": [
    "持卡人應繳足最低應繳金額以上方享有回饋。"
   ],
   "lastVerified": "2026-12-09",
   "dataLevel": "完整",
   "bank": "土地銀行",
   "id": "land-ipass-jcb",
   "name": "JCB一卡通聯名晶緻卡",
   "sourceUrls": [
    "https://oi.landbank.com.tw/product/37"
   ],
   "perks": []
  },
  {
   "tagline": "國內 1% 無上限、國外 2%",
   "keywords": [
    "土地銀行",
    "羽麟閃耀卡／Do Do運動卡"
   ],
   "colors": [
    "#f9a825",
    "#c17900"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 1,
     "label": "國內一般消費 1% 無上限",
     "end": "2027-12-31",
     "note": "原為單筆 2,500 元起 0.3%～1% 級距；116 年（2027）12/31 前國內一般消費一律 1% 無上限。"
    },
    "overseas": {
     "rate": 2,
     "label": "國外消費 1%＋加碼 1%＝2% 無上限",
     "end": "2027-01-31",
     "note": "2027/1/31 後國外為 1%。"
    }
   },
   "rules": [],
   "notes": [
    "每筆一般消費另提撥 0.2% 推廣運動回饋金（非持卡人回饋）。",
    "Do Do 運動卡另見 product/62。",
    "持卡人應繳足最低應繳金額以上方享有回饋。"
   ],
   "lastVerified": "2026-12-09",
   "dataLevel": "完整",
   "bank": "土地銀行",
   "id": "land-yulin-dodo",
   "name": "羽麟閃耀卡／Do Do運動卡",
   "sourceUrls": [
    "https://oi.landbank.com.tw/product/61"
   ],
   "perks": []
  },
  {
   "tagline": "國內 1% 無上限、國外 2%",
   "keywords": [
    "土地銀行",
    "圓山大飯店JCB一卡通聯名卡"
   ],
   "colors": [
    "#b71c1c",
    "#7f0000"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 1,
     "label": "國內一般消費 1% 無上限",
     "end": "2027-12-31",
     "note": "原為單筆 2,500 元起 0.3%～1% 級距；116 年（2027）12/31 前國內一般消費一律 1% 無上限。"
    },
    "overseas": {
     "rate": 2,
     "label": "國外消費 1%＋加碼 1%＝2% 無上限",
     "end": "2027-01-31",
     "note": "2027/1/31 後國外為 1%。"
    }
   },
   "rules": [],
   "notes": [
    "持卡人應繳足最低應繳金額以上方享有回饋。"
   ],
   "lastVerified": "2026-12-09",
   "dataLevel": "完整",
   "bank": "土地銀行",
   "id": "land-grandhotel",
   "name": "圓山大飯店JCB一卡通聯名卡",
   "sourceUrls": [
    "https://oi.landbank.com.tw/product/26"
   ],
   "perks": []
  },
  {
   "tagline": "依單筆 0.2%～0.4%",
   "keywords": [
    "土地銀行",
    "國際信用卡"
   ],
   "colors": [
    "#5d4037",
    "#321911"
   ],
   "rewardUnit": "現金回饋",
   "base": {},
   "rules": [
    {
     "cats": [
      "@domestic",
      "@overseas"
     ],
     "rate": 0.4,
     "uncapped": 0.4,
     "minTxn": 10000,
     "label": "一般消費 單筆滿 NT$10,000 0.4%"
    },
    {
     "cats": [
      "@domestic",
      "@overseas"
     ],
     "rate": 0.3,
     "uncapped": 0.3,
     "minTxn": 5000,
     "label": "一般消費 單筆滿 NT$5,000 0.3%"
    },
    {
     "cats": [
      "@domestic",
      "@overseas"
     ],
     "rate": 0.2,
     "uncapped": 0.2,
     "minTxn": 2500,
     "label": "一般消費 單筆滿 NT$2,500 0.2%"
    }
   ],
   "notes": [
    "單筆未滿 2,500 元無回饋。房貸／消貸客戶專用版另有卡片頁。"
   ],
   "lastVerified": "2026-12-09",
   "dataLevel": "完整",
   "bank": "土地銀行",
   "id": "land-intl",
   "name": "國際信用卡",
   "sourceUrls": [
    "https://oi.landbank.com.tw/product/36",
    "https://oi.landbank.com.tw/product/35",
    "https://oi.landbank.com.tw/product/34"
   ],
   "perks": []
  },
  {
   "tagline": "依當月總額 0.2%～0.4%",
   "keywords": [
    "土地銀行",
    "康鉑晶片卡"
   ],
   "colors": [
    "#6d4c41",
    "#40241a"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 0.2,
     "label": "當月一般消費 2,500～9,999 元 0.2%",
     "note": "1 萬～29,999 元 0.3%、3 萬以上 0.4%（依當月總額）；本站以最低級距計。"
    },
    "overseas": {
     "rate": 0.2,
     "label": "當月一般消費 2,500～9,999 元 0.2%"
    }
   },
   "rules": [],
   "notes": [],
   "lastVerified": "2026-12-09",
   "dataLevel": "部分規則",
   "bank": "土地銀行",
   "id": "land-combo",
   "name": "康鉑晶片卡",
   "sourceUrls": [
    "https://oi.landbank.com.tw/product/33",
    "https://oi.landbank.com.tw/product/32"
   ],
   "perks": []
  },
  {
   "tagline": "當月一般消費 0.4%",
   "keywords": [
    "土地銀行",
    "菁英康鉑晶片卡"
   ],
   "colors": [
    "#4e342e",
    "#1b0000"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 0.4,
     "label": "依當月一般消費總金額 0.4%"
    },
    "overseas": {
     "rate": 0.4,
     "label": "依當月一般消費總金額 0.4%"
    }
   },
   "rules": [],
   "notes": [],
   "lastVerified": "2026-12-09",
   "dataLevel": "完整",
   "bank": "土地銀行",
   "id": "land-elite-combo",
   "name": "菁英康鉑晶片卡",
   "sourceUrls": [
    "https://oi.landbank.com.tw/product/22"
   ],
   "perks": []
  },
  {
   "tagline": "",
   "keywords": [
    "華泰銀行",
    "VISA金卡"
   ],
   "colors": [
    "#c9a227",
    "#6b5410"
   ],
   "rewardUnit": "紅利點數",
   "base": {},
   "rules": [],
   "notes": [
    "紅利點數：當期新增消費 20 元 1 點（官網未公告點數現金價值，未換算）。",
    "官網卡片申辦頁目前只列 VISA 金卡、JCB 晶緻卡；卡優清單的「旗艦卡」在官網查無。"
   ],
   "lastVerified": "2026-12-09",
   "dataLevel": "點數制",
   "id": "hwatai-visa-gold",
   "bank": "華泰銀行",
   "name": "VISA金卡",
   "basePoints": "當期新增消費 20 元 1 點",
   "sourceUrls": [
    "https://www.hwataibank.com.tw/personal/card01-01-01/",
    "https://www.hwataibank.com.tw/personal/card01-02-01/"
   ],
   "perks": []
  },
  {
   "tagline": "",
   "keywords": [
    "華泰銀行",
    "JCB晶緻卡"
   ],
   "colors": [
    "#1565c0",
    "#002f6c"
   ],
   "rewardUnit": "紅利點數",
   "base": {},
   "rules": [],
   "notes": [
    "紅利點數：當期新增消費 20 元 1 點（官網未公告點數現金價值，未換算）。"
   ],
   "lastVerified": "2026-12-09",
   "dataLevel": "點數制",
   "id": "hwatai-jcb",
   "bank": "華泰銀行",
   "name": "JCB晶緻卡",
   "basePoints": "當期新增消費 20 元 1 點",
   "sourceUrls": [
    "https://www.hwataibank.com.tw/personal/card01-01-01/",
    "https://www.hwataibank.com.tw/personal/card01-02-01/"
   ],
   "perks": []
  },
  {
   "tagline": "國內 1%～1.2%、國外 2.2% 無上限",
   "keywords": [
    "臺灣銀行",
    "一卡通鈦金商旅卡"
   ],
   "colors": [
    "#00897b",
    "#00251a"
   ],
   "rewardUnit": "現金回饋",
   "base": {},
   "rules": [
    {
     "cats": [
      "@domestic"
     ],
     "rate": 1,
     "uncapped": 1,
     "minTxn": 501,
     "label": "國內一般消費 1%（當期第 1～10 萬元）",
     "note": "當期 10 萬元以上部分 1.2%。單筆 500 元以下不列入回饋。",
     "start": "2026-01-01",
     "end": "2026-12-31"
    },
    {
     "cats": [
      "@domestic"
     ],
     "rate": 1.2,
     "uncapped": 1.2,
     "minTxn": 501,
     "needs": [
      "本行帳戶自動授扣＋電子帳單"
     ],
     "label": "國內 1%＋自動授扣與電子帳單加碼 0.2%",
     "start": "2026-01-01",
     "end": "2026-12-31"
    },
    {
     "cats": [
      "@overseas"
     ],
     "rate": 2.2,
     "uncapped": 2.2,
     "minTxn": 501,
     "label": "海外一律 2.2% 無上限",
     "start": "2026-01-01",
     "end": "2026-12-31"
    }
   ],
   "notes": [],
   "lastVerified": "2026-12-09",
   "dataLevel": "完整",
   "bank": "臺灣銀行",
   "id": "bot-ipass-titanium",
   "name": "一卡通鈦金商旅卡",
   "sourceUrls": [
    "https://www.bot.com.tw/tw/personal-banking/credit-card/card-friends-benefits/cash-bonus",
    "https://ecard.bot.com.tw/Pages/Cards/P10.html"
   ],
   "perks": []
  },
  {
   "tagline": "國內外 0.6%，自動授扣 0.8%",
   "keywords": [
    "臺灣銀行",
    "Combo地球儀白金卡（COMBO蝴蝶卡／地球卡）"
   ],
   "colors": [
    "#1976d2",
    "#004ba0"
   ],
   "rewardUnit": "現金回饋",
   "base": {},
   "rules": [
    {
     "cats": [
      "@domestic",
      "@overseas"
     ],
     "rate": 0.6,
     "uncapped": 0.6,
     "minTxn": 501,
     "label": "國內／海外基本回饋 0.6%",
     "start": "2026-01-01",
     "end": "2026-12-31"
    },
    {
     "cats": [
      "@domestic",
      "@overseas"
     ],
     "rate": 0.8,
     "uncapped": 0.8,
     "minTxn": 501,
     "needs": [
      "本行帳戶自動授扣"
     ],
     "label": "0.6%＋本行帳戶自動授扣加碼 0.2%",
     "start": "2026-01-01",
     "end": "2026-12-31"
    }
   ],
   "notes": [
    "單筆 500 元以下不列入回饋。"
   ],
   "lastVerified": "2026-12-09",
   "dataLevel": "完整",
   "bank": "臺灣銀行",
   "id": "bot-combo",
   "name": "Combo地球儀白金卡（COMBO蝴蝶卡／地球卡）",
   "sourceUrls": [
    "https://www.bot.com.tw/tw/personal-banking/credit-card/card-friends-benefits/cash-bonus",
    "https://ecard.bot.com.tw/Pages/Cards/P3.html"
   ],
   "perks": []
  },
  {
   "tagline": "國內依當期分段 0.2%～1.2%、海外 1.5%",
   "keywords": [
    "臺灣銀行",
    "鈦金商旅卡"
   ],
   "colors": [
    "#455a64",
    "#1c313a"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 0.2,
     "label": "當期 2,000 元起分段回饋（最低 0.2%）",
     "note": "當期新增一般消費分段計算：第 1～1,999 元不回饋、2,000～4,999 元 0.2%、5,000～9,999 元 0.4%、1 萬～59,999 元 0.6%、6 萬～99,999 元 0.8%、10 萬以上 1%（鈦金商旅卡 10 萬～29.9 萬 1%、30 萬以上 1.2%）；本站以 0.2% 計。",
     "start": "2026-01-01",
     "end": "2026-12-31"
    },
    "overseas": {
     "rate": 1.5,
     "label": "海外消費一律 1.5%",
     "start": "2026-01-01",
     "end": "2026-12-31"
    }
   },
   "rules": [],
   "notes": [],
   "lastVerified": "2026-12-09",
   "dataLevel": "部分規則",
   "bank": "臺灣銀行",
   "id": "bot-titanium-biz",
   "name": "鈦金商旅卡",
   "sourceUrls": [
    "https://www.bot.com.tw/tw/personal-banking/credit-card/card-friends-benefits/cash-bonus"
   ],
   "perks": []
  },
  {
   "tagline": "國內依當期分段 0.2%～1%、海外 1.7%",
   "keywords": [
    "臺灣銀行",
    "祝福卡／金鑽商旅白金卡"
   ],
   "colors": [
    "#ad1457",
    "#78002e"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 0.2,
     "label": "當期 2,000 元起分段回饋（最低 0.2%）",
     "note": "當期新增一般消費分段計算：第 1～1,999 元不回饋、2,000～4,999 元 0.2%、5,000～9,999 元 0.4%、1 萬～59,999 元 0.6%、6 萬～99,999 元 0.8%、10 萬以上 1%（鈦金商旅卡 10 萬～29.9 萬 1%、30 萬以上 1.2%）；本站以 0.2% 計。",
     "start": "2026-01-01",
     "end": "2026-12-31"
    },
    "overseas": {
     "rate": 1.7,
     "label": "海外 1.5%＋金鑽卡／祝福卡加碼 0.2%",
     "start": "2026-01-01",
     "end": "2026-12-31"
    }
   },
   "rules": [],
   "notes": [
    "祝福認同卡另提撥消費 0.3% 回饋金予財團法人基督教論壇基金會（非持卡人回饋）。"
   ],
   "lastVerified": "2026-12-09",
   "dataLevel": "部分規則",
   "bank": "臺灣銀行",
   "id": "bot-blessing",
   "name": "祝福卡／金鑽商旅白金卡",
   "sourceUrls": [
    "https://www.bot.com.tw/tw/personal-banking/credit-card/card-friends-benefits/cash-bonus",
    "https://ecard.bot.com.tw/Pages/Cards/P4.html",
    "https://ecard.bot.com.tw/Pages/Cards/P9.html"
   ],
   "perks": []
  },
  {
   "tagline": "國內外依當期分段 0.2%～1%",
   "keywords": [
    "臺灣銀行",
    "白金卡"
   ],
   "colors": [
    "#9e9e9e",
    "#424242"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 0.2,
     "label": "當期 2,000 元起分段回饋（最低 0.2%）",
     "note": "當期新增一般消費分段計算：第 1～1,999 元不回饋、2,000～4,999 元 0.2%、5,000～9,999 元 0.4%、1 萬～59,999 元 0.6%、6 萬～99,999 元 0.8%、10 萬以上 1%（鈦金商旅卡 10 萬～29.9 萬 1%、30 萬以上 1.2%）；本站以 0.2% 計。",
     "start": "2026-01-01",
     "end": "2026-12-31"
    },
    "overseas": {
     "rate": 0.2,
     "label": "海外併入國內消費分段計算",
     "start": "2026-01-01",
     "end": "2026-12-31"
    }
   },
   "rules": [],
   "notes": [],
   "lastVerified": "2026-12-09",
   "dataLevel": "部分規則",
   "bank": "臺灣銀行",
   "id": "bot-platinum",
   "name": "白金卡",
   "sourceUrls": [
    "https://www.bot.com.tw/tw/personal-banking/credit-card/card-friends-benefits/cash-bonus",
    "https://ecard.bot.com.tw/Pages/Cards/P5.html"
   ],
   "perks": []
  },
  {
   "tagline": "分段回饋再加碼 8.88% 黃金點數",
   "keywords": [
    "臺灣銀行",
    "金采卡（金采白金卡／金采鈦商卡）"
   ],
   "colors": [
    "#ffb300",
    "#c68400"
   ],
   "rewardUnit": "黃金點數（1 點＝NT$1，換購黃金存摺）",
   "base": {
    "domestic": {
     "rate": 0.2,
     "label": "當期 2,000 元起分段回饋（最低 0.2%）再加碼 8.88%",
     "note": "當期新增一般消費分段計算：第 1～1,999 元不回饋、2,000～4,999 元 0.2%、5,000～9,999 元 0.4%、1 萬～59,999 元 0.6%、6 萬～99,999 元 0.8%、10 萬以上 1%（鈦金商旅卡 10 萬～29.9 萬 1%、30 萬以上 1.2%）；本站以 0.2% 計。所得點數再加碼 8.88% 為黃金點數（1 點＝NT$1），累積 200 點以上可換購黃金存摺。本站未計 8.88% 加碼。",
     "start": "2026-01-01",
     "end": "2026-12-31"
    },
    "overseas": {
     "rate": 0.2,
     "label": "海外併入分段計算",
     "start": "2026-01-01",
     "end": "2026-12-31"
    }
   },
   "rules": [],
   "notes": [],
   "lastVerified": "2026-12-09",
   "dataLevel": "部分規則",
   "bank": "臺灣銀行",
   "id": "bot-goldcolor",
   "name": "金采卡（金采白金卡／金采鈦商卡）",
   "sourceUrls": [
    "https://www.bot.com.tw/tw/personal-banking/credit-card/card-friends-benefits/cash-bonus",
    "https://ecard.bot.com.tw/Pages/Cards/P5.html"
   ],
   "perks": []
  },
  {
   "tagline": "國內 0.5% 起、海外 1%",
   "keywords": [
    "臺灣銀行",
    "一卡通導盲犬認同卡"
   ],
   "colors": [
    "#6d4c41",
    "#40241a"
   ],
   "rewardUnit": "現金回饋",
   "base": {},
   "rules": [
    {
     "cats": [
      "@domestic"
     ],
     "rate": 0.5,
     "uncapped": 0.5,
     "minTxn": 501,
     "label": "國內基本回饋 0.5%（當期第 1～10 萬元）",
     "note": "自動授扣＋電子帳單 +0.2%、薪轉戶／房貸戶 +0.2%、築巢優利貸 +0.1%；10 萬元以上部分 1%。",
     "start": "2026-01-01",
     "end": "2026-12-31"
    },
    {
     "cats": [
      "@overseas"
     ],
     "rate": 1,
     "uncapped": 1,
     "minTxn": 501,
     "label": "海外一律 1%",
     "start": "2026-01-01",
     "end": "2026-12-31"
    }
   ],
   "notes": [
    "單筆 500 元以下不列入回饋。"
   ],
   "lastVerified": "2026-12-09",
   "dataLevel": "完整",
   "bank": "臺灣銀行",
   "id": "bot-guidedog",
   "name": "一卡通導盲犬認同卡",
   "sourceUrls": [
    "https://www.bot.com.tw/tw/personal-banking/credit-card/card-friends-benefits/cash-bonus",
    "https://ecard.bot.com.tw/Pages/Cards/P11.html"
   ],
   "perks": []
  },
  {
   "tagline": "國內 0.5%、國外 1.5%",
   "keywords": [
    "合作金庫",
    "台北市第五信用合作社聯名卡（MasterCard鈦金悠遊卡）"
   ],
   "colors": [
    "#2e7d32",
    "#1b5e20"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 0.5,
     "label": "國內一般消費 0.5% 現金回饋"
    },
    "overseas": {
     "rate": 1.5,
     "label": "國外一般消費 1.5% 現金回饋"
    }
   },
   "rules": [],
   "notes": [],
   "lastVerified": "2026-12-09",
   "dataLevel": "完整",
   "bank": "合作金庫",
   "id": "tcb-coop-tp5",
   "name": "台北市第五信用合作社聯名卡（MasterCard鈦金悠遊卡）",
   "sourceUrls": [
    "https://www.tcb-bank.com.tw/personal-banking/credit-card/intro/overview/cooperative11"
   ],
   "perks": []
  },
  {
   "tagline": "國內外 1%，房貸戶再 +0.2%",
   "keywords": [
    "合作金庫",
    "VISA御璽愛家卡（房貸戶限定）"
   ],
   "colors": [
    "#ef6c00",
    "#b53d00"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 1,
     "label": "國內一般消費 1%"
    },
    "overseas": {
     "rate": 1,
     "label": "國外一般消費 1%"
    }
   },
   "rules": [
    {
     "cats": [
      "@domestic",
      "@overseas"
     ],
     "rate": 1.2,
     "uncapped": 1.2,
     "needs": [
      "本行房貸仍有餘額且繳息正常"
     ],
     "label": "房貸戶 1%＋0.2%"
    },
    {
     "cats": [
      "utilities",
      "telecom"
     ],
     "rate": 0.2,
     "uncapped": 0,
     "cap": 300,
     "capPeriod": "月",
     "label": "代扣指定公用事業費用 0.2%（每月上限 300 元）"
    }
   ],
   "notes": [
    "當期新增一般消費達 2,999 元，指定 3C 居家百貨加碼 5%（每月上限 300 元）：通路清單本站無對應類別，未列入。",
    "限本行房貸戶申辦正卡。"
   ],
   "lastVerified": "2026-12-09",
   "dataLevel": "完整",
   "bank": "合作金庫",
   "id": "tcb-house",
   "name": "VISA御璽愛家卡（房貸戶限定）",
   "sourceUrls": [
    "https://www.tcb-bank.com.tw/personal-banking/credit-card/intro/overview/house-loan"
   ],
   "perks": []
  },
  {
   "tagline": "依存款平均餘額 0.1%～0.8%",
   "keywords": [
    "合作金庫",
    "晶片COMBO卡（Combo鈦金卡）"
   ],
   "colors": [
    "#5d4037",
    "#321911"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 0.1,
     "label": "活期性存款近 3 個月平均餘額 49,999 元以下 0.1%",
     "note": "5 萬以上 0.3%、20 萬以上 0.5%、200 萬以上 0.8%；每月現金回饋上限 1,000 元。本站以最低級距計。"
    },
    "overseas": {
     "rate": 0.1,
     "label": "同國內級距"
    }
   },
   "rules": [],
   "notes": [],
   "lastVerified": "2026-12-09",
   "dataLevel": "部分規則",
   "bank": "合作金庫",
   "id": "tcb-combo",
   "name": "晶片COMBO卡（Combo鈦金卡）",
   "sourceUrls": [
    "https://www.tcb-bank.com.tw/personal-banking/credit-card/intro/overview/combo"
   ],
   "perks": []
  },
  {
   "tagline": "漢來美食餐廳 9 折",
   "keywords": [
    "合作金庫",
    "漢來美食聯名卡（一卡通晶緻／鈦金悠遊／世界卡）"
   ],
   "colors": [
    "#8d6e63",
    "#5f4339"
   ],
   "rewardUnit": "現金回饋",
   "base": {},
   "rules": [],
   "notes": [
    "官網：漢來美食餐廳（含島語）消費享 9 折；另有卡友日、生日禮。活動頁未載明一般消費回饋率，未列入計算。"
   ],
   "lastVerified": "2026-12-09",
   "dataLevel": "僅列名",
   "bank": "合作金庫",
   "id": "tcb-hanlai",
   "name": "漢來美食聯名卡（一卡通晶緻／鈦金悠遊／世界卡）",
   "sourceUrls": [
    "https://portal.tcb-bank.com.tw:8443/Campaign/Hanlai2023/index.html"
   ],
   "perks": []
  },
  {
   "tagline": "指定通路 10%、LINE TAXI 20%（每月合計上限 NT$400）；海外 1.5%",
   "keywords": [
    "MySense",
    "My Sense",
    "台中銀行",
    "MySense悠遊御璽卡"
   ],
   "colors": [
    "#1a237e",
    "#0d1442"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "overseas": {
     "rate": 1.5,
     "label": "國外消費不限通路 1.5% 無上限",
     "start": "2026-01-01",
     "end": "2026-12-31"
    }
   },
   "rules": [
    {
     "cats": [
      "taxi"
     ],
     "rate": 20,
     "uncapped": 0,
     "cap": 100,
     "capPeriod": "月",
     "needs": [
      "限 LINE TAXI",
      "限以信用卡方式支付",
      "當期帳單一般消費滿 NT$2,000（不含自動加值、指定通路）"
     ],
     "label": "LINE TAXI 20% 現金回饋（每月每戶上限 NT$100）",
     "start": "2026-01-06",
     "end": "2027-01-05"
    },
    {
     "cats": [
      "rail"
     ],
     "rate": 10,
     "uncapped": 0,
     "cap": 300,
     "capPeriod": "月",
     "needs": [
      "限台灣高鐵網路訂票、T-EX App、車站窗口／自動售票機刷卡購票（不含悠遊卡購票）",
      "當期帳單一般消費滿 NT$2,000（不含自動加值、指定通路）"
     ],
     "label": "指定通路 10%：高鐵購票（每月每戶上限 NT$300）",
     "note": "台鐵不適用。",
     "start": "2026-01-06",
     "end": "2027-01-05"
    },
    {
     "cats": [
      "linepay",
      "jkopay",
      "ubereats",
      "foodpanda",
      "streaming"
     ],
     "rate": 10,
     "uncapped": 0,
     "cap": 300,
     "capPeriod": "月",
     "needs": [
      "當期帳單一般消費滿 NT$2,000（不含自動加值、指定通路）"
     ],
     "label": "指定通路 10%（每月每戶上限 NT$300）",
     "note": "指定通路：LINE Pay、街口支付、Uber Eats、foodpanda、Netflix、愛奇藝、KKBOX、Spotify、Disney+（數位訂閱只限這 5 家）。",
     "start": "2026-01-06",
     "end": "2027-01-05"
    },
    {
     "cats": [
      "autoload"
     ],
     "rate": 10,
     "uncapped": 0,
     "cap": 300,
     "capPeriod": "月",
     "needs": [
      "限全聯福利中心門市悠遊卡自動加值 NT$500 或 NT$1,000",
      "當期帳單一般消費滿 NT$2,000（不含自動加值、指定通路）"
     ],
     "label": "指定通路 10%：全聯悠遊自動加值（每月每戶上限 NT$300）",
     "start": "2026-01-06",
     "end": "2027-01-05"
    }
   ],
   "notes": [
    "國內一般消費無回饋：官網註明「本卡別無紅利回饋點數」。",
    "指定通路 10% 與 LINE TAXI 20% 每月每戶合計最高回饋 NT$400（本站以各自上限計算，未合併）。",
    "指定通路以帳單明細顯示之通路名稱為準；透過第三方支付（LINE Pay、街口除外）支付者視為一般消費，不予回饋。",
    "卡友另有愛買單筆滿 NT$600 送 NT$100 抵用券（每月限量）等優惠。"
   ],
   "lastVerified": "2026-12-10",
   "dataLevel": "完整",
   "bank": "台中銀行",
   "id": "tcbb-mysense",
   "name": "MySense悠遊御璽卡",
   "sourceUrls": [
    "https://www.tcbbank.com.tw/CreditCard/J_Credit_MySense_01.html",
    "https://www.tcbbank.com.tw/CreditCard/J_02.html"
   ],
   "perks": []
  },
  {
   "tagline": "海外單筆滿千、旅行社／機票 1.5%；保費最高 1.5%",
   "keywords": [
    "樂購",
    "樂購商旅白金卡",
    "樂購普卡",
    "台中銀行",
    "樂購卡"
   ],
   "colors": [
    "#263238",
    "#000a12"
   ],
   "rewardUnit": "現金回饋",
   "base": {},
   "rules": [
    {
     "cats": [
      "@overseas"
     ],
     "rate": 1.5,
     "uncapped": 1.5,
     "minTxn": 1000,
     "needs": [
      "單筆消費達 NT$1,000",
      "不含境外投資平台交易、預借現金及賭場兌換籌碼"
     ],
     "label": "海外刷卡單筆滿 NT$1,000 享 1.5% 現金回饋",
     "start": "2026-01-01",
     "end": "2026-12-31"
    },
    {
     "cats": [
      "travel",
      "agoda",
      "booking",
      "klook",
      "eztravel",
      "airline"
     ],
     "rate": 1.5,
     "uncapped": 1.5,
     "needs": [
      "以商店登記之行業類別為旅行社、國際／國內航線為準"
     ],
     "label": "旅行社、航空機票 1.5% 現金回饋",
     "note": "例：Booking.com、Agoda、Klook、KKDAY、Hotels.com、Expedia、Trip.com、可樂旅遊、雄獅、易遊網等；以收單機構登記之行業代號判斷。",
     "start": "2026-01-01",
     "end": "2026-12-31"
    },
    {
     "cats": [
      "insurance"
     ],
     "rate": 1,
     "uncapped": 1,
     "minTxn": 20000,
     "needs": [
      "單筆保費 NT$2 萬～20 萬",
      "不適用第三方支付"
     ],
     "label": "保險單筆 2 萬～20 萬元 1% 現金回饋",
     "start": "2026-01-01",
     "end": "2026-12-31"
    },
    {
     "cats": [
      "insurance"
     ],
     "rate": 1.2,
     "uncapped": 1.2,
     "minTxn": 200000,
     "needs": [
      "單筆保費 NT$20 萬～50 萬",
      "不適用第三方支付"
     ],
     "label": "保險單筆 20 萬～50 萬元 1.2% 現金回饋",
     "start": "2026-01-01",
     "end": "2026-12-31"
    },
    {
     "cats": [
      "insurance"
     ],
     "rate": 1.5,
     "uncapped": 1.5,
     "minTxn": 500000,
     "needs": [
      "單筆保費 NT$50 萬以上",
      "不適用第三方支付"
     ],
     "label": "保險單筆 50 萬元以上 1.5% 現金回饋",
     "start": "2026-01-01",
     "end": "2026-12-31"
    }
   ],
   "notes": [
    "適用卡別：樂購普卡、樂購商旅白金卡（樂購鈦金卡已暫停新申請）。",
    "三大通路現金回饋無上限；各通路限擇一回饋不合併計算；不適用 LINE Pay、街口、Pi 錢包、悠遊付、歐付寶等第三方支付。",
    "其他一般消費每滿 NT$20 享紅利 1 點（點數價值未公告，未換算）；保費未滿 2 萬元為紅利點數。"
   ],
   "lastVerified": "2026-12-10",
   "dataLevel": "部分規則",
   "bank": "台中銀行",
   "id": "tcbb-lego",
   "name": "樂購卡",
   "sourceUrls": [
    "https://www.tcbbank.com.tw/CreditCard/J_Credit_Lego_01.html",
    "https://www.tcbbank.com.tw/CreditCard/J_02.html"
   ],
   "perks": []
  },
  {
   "tagline": "不分國內外 0.8% 無上限；日韓 1.55%",
   "keywords": [
    "JCB現金回饋",
    "台中銀行",
    "JCB現金回饋晶緻卡"
   ],
   "colors": [
    "#6d6d6d",
    "#3a3a3a"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 0.8,
     "label": "一般消費 0.8% 無上限（不分國內外）",
     "start": "2026-01-01",
     "end": "2026-12-31"
    },
    "overseas": {
     "rate": 0.8,
     "label": "一般消費 0.8% 無上限（不分國內外）",
     "start": "2026-01-01",
     "end": "2026-12-31"
    }
   },
   "rules": [
    {
     "cats": [
      "japan",
      "korea"
     ],
     "rate": 1.55,
     "uncapped": 1.55,
     "needs": [
      "帳單交易幣別為 JPY／KRW 且國別非 TW"
     ],
     "label": "日本、韓國消費再加碼 0.75%（合計 1.55%）",
     "start": "2026-01-01",
     "end": "2026-12-31"
    }
   ],
   "notes": [
    "現金回饋以每筆交易採無條件捨去法，計算至新臺幣元；本卡別無紅利點數。",
    "官網「全部信用卡」標示：自 115 年 1 月 1 日起暫停新申請，既有卡友權益不受影響。",
    "卡友另有新光影城 2D 全票 66 折、台灣聯通／ViViPARK 市區免費停車（本月一般消費 NT$6,600 以上，次月每日 1 次最多 2 小時、每月最高 6 小時）。"
   ],
   "lastVerified": "2026-12-10",
   "dataLevel": "完整",
   "bank": "台中銀行",
   "id": "tcbb-jcb-cash",
   "name": "JCB現金回饋晶緻卡",
   "sourceUrls": [
    "https://www.tcbbank.com.tw/CreditCard/J_Credit_JCBFeedba.html",
    "https://www.tcbbank.com.tw/CreditCard/J_02.html"
   ],
   "perks": []
  },
  {
   "tagline": "不分國內外 0.8% 無上限；日韓 1.55%",
   "keywords": [
    "JCB現金回饋",
    "悠遊",
    "台中銀行",
    "JCB現金回饋悠遊晶緻卡"
   ],
   "colors": [
    "#7b6d5a",
    "#3e3528"
   ],
   "rewardUnit": "現金回饋",
   "base": {
    "domestic": {
     "rate": 0.8,
     "label": "一般消費 0.8% 無上限（不分國內外）",
     "start": "2026-01-01",
     "end": "2026-12-31"
    },
    "overseas": {
     "rate": 0.8,
     "label": "一般消費 0.8% 無上限（不分國內外）",
     "start": "2026-01-01",
     "end": "2026-12-31"
    }
   },
   "rules": [
    {
     "cats": [
      "japan",
      "korea"
     ],
     "rate": 1.55,
     "uncapped": 1.55,
     "needs": [
      "帳單交易幣別為 JPY／KRW 且國別非 TW"
     ],
     "label": "日本、韓國消費再加碼 0.75%（合計 1.55%）",
     "start": "2026-01-01",
     "end": "2026-12-31"
    }
   ],
   "notes": [
    "現金回饋以每筆交易採無條件捨去法，計算至新臺幣元；本卡別無紅利點數。",
    "官網「全部信用卡」標示：自 115 年 1 月 1 日起暫停新申請，既有卡友權益不受影響。",
    "卡友另有新光影城 2D 全票 66 折、台灣聯通／ViViPARK 市區免費停車（本月一般消費 NT$6,600 以上，次月每日 1 次最多 2 小時、每月最高 6 小時）。"
   ],
   "lastVerified": "2026-12-10",
   "dataLevel": "完整",
   "bank": "台中銀行",
   "id": "tcbb-jcb-cash-easy",
   "name": "JCB現金回饋悠遊晶緻卡",
   "sourceUrls": [
    "https://www.tcbbank.com.tw/CreditCard/J_Credit_JCBFeedba.html",
    "https://www.tcbbank.com.tw/CreditCard/J_02.html"
   ],
   "perks": []
  }
 ]
};
