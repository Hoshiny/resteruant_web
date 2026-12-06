const STORE_INFO = {
  zhName: "點蘊園",
  enName: "DYY PLANT KITCHEN",
  slogan: "好好吃飯，好好生活",
  storyTitle: "每一次微小的選擇，都是給自己的一份溫柔。",
  storyBody: "從一餐、一點、一步開始，慢慢累積對自己的愛護，也慢慢蘊成一方，守護自己的健康園地。\n願點蘊園，成為那個溫暖的起點。",
  setMealNote: "任選主餐 / 烤餅 / 沙拉 / 派，加價 NT$ 120 升級溫潤套餐（含每日手作小菜＋暖胃湯品＋手作甜點＋飲品）。",
  address: "桃園市中壢區青商路373號",
  hours: "週一至週五 11:00 ~ 14:00\n週六、日及例假日 10:00 ~ 17:00",
  closedDay: "每週三公休",
  phone: "0967-168-169",
  bookingUrl: "",
  lineUrl: "",
  fbUrl: "",
  igUrl: ""
};

const CATEGORY_INFO = [
  { name: "主餐類", en: "MAIN DISHES", desc: "大地穀物與旬味時蔬的溫潤交響", cover: "images/1.jpg" },
  { name: "烤餅類", en: "ARTISAN QUESADILLA", desc: "薄脆餅香包裹濃郁起司與慢燉時蔬", cover: "images/2.jpg" },
  { name: "沙拉類", en: "GARDEN SALADS", desc: "新鮮原型食材與特調植物系醬汁", cover: "images/3.jpg" },
  { name: "派類", en: "SAVORY QUICHE", desc: "手工酥脆派皮與滑嫩蛋奶烘烤香氣", cover: "images/6.jpg" },
  { name: "甜點類", en: "HANDMADE DESSERTS", desc: "無負擔的天然甘甜與手作溫度", cover: "" },
  { name: "湯品類", en: "WARMING SOUPS", desc: "整顆鮮蔬慢火熬煮的暖心湯底", cover: "" },
  { name: "小菜類", en: "SIDE DISHES", desc: "每日現作清爽開胃小品", cover: "" },
  { name: "飲料類", en: "TEA & COFFEE", desc: "手沖精品咖啡與無咖啡因養生草本茶", cover: "" }
];

const MENU_ITEMS = [
  { id: "M01", category: "主餐類", name: "野蔬松子青醬麵", price: 180, tags: ["五辛素", "招牌推薦"], description: "現打羅勒青醬拌入彈牙義大利麵，佐炙烤櫛瓜、野菇與香脆松子。", image: "1.jpg", isFeatured: true, status: "上架" },
  { id: "M02", category: "主餐類", name: "點蘊九味蔬食餐", price: 180, tags: ["蛋奶素", "招牌推薦"], description: "紫米飯搭配九種當季旬味時蔬與手作玉子燒，一次品嚐大地豐饒。", image: "9.jpg", isFeatured: true, status: "上架" },
  { id: "M03", category: "主餐類", name: "牛肝菌野菇麵", price: 230, tags: ["五辛素"], description: "嚴選香氣濃郁的牛肝菌與多種鮮菇慢火熬煮，每一口都是森林氣息。", image: "", isFeatured: false, status: "上架" },
  { id: "M04", category: "主餐類", name: "天貝咖哩飯", price: 230, tags: ["全素"], description: "高蛋白發酵天貝搭配溫潤香料咖哩與養生紫米飯。", image: "", isFeatured: false, status: "上架" },
  { id: "M05", category: "主餐類", name: "清燉菇菇豆腐煲", price: 230, tags: ["全素"], description: "多種鮮菇與嫩豆腐慢火清燉，湯頭甘甜暖胃，無負擔的溫柔滋味。", image: "", isFeatured: false, status: "上架" },

  { id: "Q01", category: "烤餅類", name: "普羅旺斯蔬香烤餅", price: 150, tags: ["蛋奶素", "招牌推薦"], description: "薄脆餅皮包裹普羅旺斯燉菜與香濃起司，微焦餅香與鮮甜時蔬交織。", image: "2.jpg", isFeatured: true, status: "上架" },
  { id: "Q02", category: "烤餅類", name: "馬鈴薯起司烤餅", price: 150, tags: ["蛋奶素", "招牌推薦"], description: "綿密鬆軟的馬鈴薯泥融合雙色乳酪，金黃酥脆、奶香濃郁。", image: "4.jpg", isFeatured: true, status: "上架" },
  { id: "Q03", category: "烤餅類", name: "辣椒乳酪松子烤餅", price: 150, tags: ["蛋奶素", "微辣", "招牌推薦"], description: "微辣青辣椒提味，搭配滑順乳酪與烘焙松子，層次豐富開胃。", image: "5.jpg", isFeatured: true, status: "上架" },

  { id: "S01", category: "沙拉類", name: "費塔油醋田園沙拉", price: 230, tags: ["蛋奶素", "招牌推薦"], description: "新鮮酪梨、炙烤甜玉米與貝殼麵，拌入費塔起司與清爽油醋醬。", image: "3.jpg", isFeatured: true, status: "上架" },
  { id: "S02", category: "沙拉類", name: "五色鮮蔬藜麥沙拉", price: 230, tags: ["全素", "無麩質", "招牌推薦"], description: "紅藜麥紫米、酪梨與五色鮮脆時蔬，搭配特調植物優格醬，輕盈飽足。", image: "8.jpg", isFeatured: true, status: "上架" },
  { id: "S03", category: "沙拉類", name: "烤蔬菜盤", price: 230, tags: ["全素"], description: "當季根莖與鮮蔬低溫烘烤，鎖住天然清甜水分與焦香。", image: "", isFeatured: false, status: "上架" },

  { id: "P01", category: "派類", name: "綜合菇菇鹹派", price: 0, tags: ["蛋奶素", "招牌推薦"], description: "手工酥脆派皮填滿厚實炒野菇與滑嫩蛋奶餡，現烤出爐香氣撲鼻。", image: "6.jpg", isFeatured: true, status: "上架" },
  { id: "P02", category: "派類", name: "青花椰田園鹹派", price: 0, tags: ["蛋奶素", "招牌推薦"], description: "鮮綠青花椰菜與田園時蔬融入金黃蛋奶餡，外酥內嫩的經典手作。", image: "7.jpg", isFeatured: true, status: "上架" },

  { id: "D01", category: "甜點類", name: "雪球餅乾", price: 30, tags: ["蛋奶素", "套餐甜點"], description: "入口即化的酥鬆手工小餅乾，裹上細緻糖粉如初雪般溫柔。", image: "", isFeatured: false, status: "上架" },
  { id: "D02", category: "甜點類", name: "椰棗能量球", price: 30, tags: ["全素", "無精緻糖", "套餐甜點"], description: "天然椰棗與堅果低溫揉製，無添加精緻糖的純粹健康小點。", image: "", isFeatured: false, status: "上架" },
  { id: "D03", category: "甜點類", name: "南瓜小甜點", price: 30, tags: ["蛋奶素", "套餐甜點"], description: "嚴選栗子南瓜製作，保留食材自然甘甜與綿密口感。", image: "", isFeatured: false, status: "上架" },
  { id: "D04", category: "甜點類", name: "起司蛋糕", price: 150, tags: ["蛋奶素", "套餐甜點"], description: "濃醇乳酪與微酸果香平衡，口感綿密細緻。", image: "", isFeatured: false, status: "上架" },
  { id: "D05", category: "甜點類", name: "水果 / 檸檬派", price: 150, tags: ["蛋奶素"], description: "酸甜清新的現榨檸檬凝乳與當季鮮果，搭配酥香塔皮。", image: "", isFeatured: false, status: "上架" },
  { id: "D06", category: "甜點類", name: "奇亞籽杯 (水果)", price: 120, tags: ["全素", "無麩質"], description: "植物奶浸泡飽滿奇亞籽，鋪上新鮮季節水果，清爽無負擔。", image: "", isFeatured: false, status: "上架" },
  { id: "D07", category: "甜點類", name: "米穀粉蛋糕", price: 160, tags: ["蛋奶素", "無麩質"], description: "以台灣在地米穀粉取代麵粉，口感濕潤Q彈、散發淡雅米香。", image: "", isFeatured: false, status: "上架" },
  { id: "D08", category: "甜點類", name: "無麩質甜點", price: 160, tags: ["無麩質"], description: "專為麩質敏感族群設計的安心手作甜點（依當日供應為主）。", image: "", isFeatured: false, status: "上架" },
  { id: "D09", category: "甜點類", name: "法式可麗餅 / 水果鬆餅", price: 120, tags: ["蛋奶素", "隱藏菜單"], description: "主廚不定期手作限定，搭配當季新鮮水果與天然楓糖。", image: "", isFeatured: false, status: "隱藏" },

  { id: "T01", category: "湯品類", name: "南瓜暖胃湯", price: 90, tags: ["全素", "套餐湯品"], description: "整顆南瓜慢火熬煮成濃郁金黃湯底，溫潤順口、暖心暖胃。", image: "", isFeatured: false, status: "上架" },
  { id: "T02", category: "湯品類", name: "玉米濃湯", price: 90, tags: ["蛋奶素", "套餐湯品"], description: "香甜玉米粒熬煮，不加人工勾芡的純粹自然濃郁。", image: "", isFeatured: false, status: "上架" },
  { id: "T03", category: "湯品類", name: "奶油白菜湯", price: 90, tags: ["蛋奶素", "套餐湯品"], description: "清甜大白菜與香醇鮮奶油燉煮，口感滑順柔和。", image: "", isFeatured: false, status: "上架" },
  { id: "T04", category: "湯品類", name: "絲瓜濃湯", price: 90, tags: ["全素", "季節限定", "套餐湯品"], description: "夏季限定翠綠絲瓜熬製，清甜爽口。", image: "", isFeatured: false, status: "上架" },
  { id: "T05", category: "湯品類", name: "蕃茄系列清湯", price: 90, tags: ["全素"], description: "新鮮牛蕃茄與多種根莖蔬菜熬煮，微酸開胃。", image: "", isFeatured: false, status: "上架" },
  { id: "T06", category: "湯品類", name: "家常清湯", price: 90, tags: ["全素"], description: "每日依時令新鮮蔬菜熬製的清爽湯品。", image: "", isFeatured: false, status: "上架" },
  { id: "T07", category: "湯品類", name: "昆布．牛蒡 / 山藥湯", price: 90, tags: ["全素"], description: "日式昆布搭配滋補牛蒡與山藥，湯頭清澈甘醇。", image: "", isFeatured: false, status: "上架" },

  { id: "A01", category: "小菜類", name: "海帶芽", price: 45, tags: ["全素", "套餐小菜"], description: "每日手作開胃小菜。", image: "", isFeatured: false, status: "上架" },
  { id: "A02", category: "小菜類", name: "小黃瓜", price: 45, tags: ["全素", "套餐小菜"], description: "每日手作開胃小菜。", image: "", isFeatured: false, status: "上架" },

  { id: "B01", category: "飲料類", name: "美式咖啡 - 熱 / 冰", price: 150, tags: ["全素", "無糖無奶"], description: "", image: "", isFeatured: false, status: "上架" },
  { id: "B02", category: "飲料類", name: "拿鐵咖啡 - 熱 / 冰", price: 180, tags: ["全素", "無糖"], description: "", image: "", isFeatured: false, status: "上架" },
  { id: "B03", category: "飲料類", name: "焦糖咖啡 - 熱 / 冰", price: 190, tags: ["全素", "有糖"], description: "", image: "", isFeatured: false, status: "上架" },
  { id: "B04", category: "飲料類", name: "蕎麥茶 - 熱 / 冰", price: 130, tags: ["全素", "無糖"], description: "", image: "", isFeatured: false, status: "上架" },
  { id: "B05", category: "飲料類", name: "玄米茶 - 熱 / 冰", price: 130, tags: ["全素", "無糖"], description: "", image: "", isFeatured: false, status: "上架" },
  { id: "B06", category: "飲料類", name: "養生茶 - 熱", price: 150, tags: ["全素", "食材甜"], description: "", image: "", isFeatured: false, status: "上架" },
  { id: "B07", category: "飲料類", name: "水果茶 - 熱 / 冰", price: 180, tags: ["全素", "微糖"], description: "", image: "", isFeatured: false, status: "上架" }
];
