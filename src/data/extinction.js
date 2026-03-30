// Extinction possibility data based on 2024 Japan Policy Council report
// Source: 人口戦略会議「消滅可能性自治体」2024年版
// Prefecture-level extinction scores (0=safe, 1=extinct by 2100)
// extinction_year: estimated year of significant depopulation (null = survives)

const EXTINCTION_DATA = {
  // 北海道・東北 (high risk)
  "01": { name: "北海道", score: 0.72, extinction_year: 2055, population_2024: 5140000 },
  "02": { name: "青森県", score: 0.85, extinction_year: 2045, population_2024: 1200000 },
  "03": { name: "岩手県", score: 0.80, extinction_year: 2048, population_2024: 1180000 },
  "04": { name: "宮城県", score: 0.45, extinction_year: 2078, population_2024: 2280000 },
  "05": { name: "秋田県", score: 0.92, extinction_year: 2038, population_2024: 920000 },
  "06": { name: "山形県", score: 0.82, extinction_year: 2046, population_2024: 1040000 },
  "07": { name: "福島県", score: 0.75, extinction_year: 2052, population_2024: 1800000 },
  // 関東
  "08": { name: "茨城県", score: 0.55, extinction_year: 2072, population_2024: 2860000 },
  "09": { name: "栃木県", score: 0.50, extinction_year: 2075, population_2024: 1920000 },
  "10": { name: "群馬県", score: 0.50, extinction_year: 2075, population_2024: 1940000 },
  "11": { name: "埼玉県", score: 0.20, extinction_year: null, population_2024: 7340000 },
  "12": { name: "千葉県", score: 0.22, extinction_year: null, population_2024: 6280000 },
  "13": { name: "東京都", score: 0.05, extinction_year: null, population_2024: 14000000 },
  "14": { name: "神奈川県", score: 0.10, extinction_year: null, population_2024: 9240000 },
  // 中部
  "15": { name: "新潟県", score: 0.78, extinction_year: 2050, population_2024: 2160000 },
  "16": { name: "富山県", score: 0.62, extinction_year: 2065, population_2024: 1020000 },
  "17": { name: "石川県", score: 0.55, extinction_year: 2070, population_2024: 1120000 },
  "18": { name: "福井県", score: 0.60, extinction_year: 2067, population_2024: 760000 },
  "19": { name: "山梨県", score: 0.65, extinction_year: 2062, population_2024: 800000 },
  "20": { name: "長野県", score: 0.58, extinction_year: 2069, population_2024: 2040000 },
  "21": { name: "岐阜県", score: 0.55, extinction_year: 2072, population_2024: 1980000 },
  "22": { name: "静岡県", score: 0.42, extinction_year: 2080, population_2024: 3620000 },
  "23": { name: "愛知県", score: 0.18, extinction_year: null, population_2024: 7540000 },
  // 近畿
  "24": { name: "三重県", score: 0.52, extinction_year: 2074, population_2024: 1760000 },
  "25": { name: "滋賀県", score: 0.35, extinction_year: null, population_2024: 1420000 },
  "26": { name: "京都府", score: 0.30, extinction_year: null, population_2024: 2560000 },
  "27": { name: "大阪府", score: 0.15, extinction_year: null, population_2024: 8820000 },
  "28": { name: "兵庫県", score: 0.28, extinction_year: null, population_2024: 5440000 },
  "29": { name: "奈良県", score: 0.58, extinction_year: 2068, population_2024: 1320000 },
  "30": { name: "和歌山県", score: 0.80, extinction_year: 2048, population_2024: 920000 },
  // 中国
  "31": { name: "鳥取県", score: 0.78, extinction_year: 2050, population_2024: 540000 },
  "32": { name: "島根県", score: 0.82, extinction_year: 2046, population_2024: 660000 },
  "33": { name: "岡山県", score: 0.48, extinction_year: 2076, population_2024: 1880000 },
  "34": { name: "広島県", score: 0.38, extinction_year: 2082, population_2024: 2800000 },
  "35": { name: "山口県", score: 0.75, extinction_year: 2052, population_2024: 1320000 },
  // 四国
  "36": { name: "徳島県", score: 0.78, extinction_year: 2050, population_2024: 720000 },
  "37": { name: "香川県", score: 0.60, extinction_year: 2066, population_2024: 960000 },
  "38": { name: "愛媛県", score: 0.72, extinction_year: 2054, population_2024: 1320000 },
  "39": { name: "高知県", score: 0.85, extinction_year: 2044, population_2024: 680000 },
  // 九州・沖縄
  "40": { name: "福岡県", score: 0.22, extinction_year: null, population_2024: 5140000 },
  "41": { name: "佐賀県", score: 0.65, extinction_year: 2062, population_2024: 800000 },
  "42": { name: "長崎県", score: 0.80, extinction_year: 2048, population_2024: 1280000 },
  "43": { name: "熊本県", score: 0.55, extinction_year: 2071, population_2024: 1740000 },
  "44": { name: "大分県", score: 0.68, extinction_year: 2058, population_2024: 1120000 },
  "45": { name: "宮崎県", score: 0.70, extinction_year: 2056, population_2024: 1060000 },
  "46": { name: "鹿児島県", score: 0.72, extinction_year: 2054, population_2024: 1560000 },
  "47": { name: "沖縄県", score: 0.25, extinction_year: null, population_2024: 1480000 },
};

// Total Japan population by year (projection)
const POPULATION_PROJECTION = {
  2025: 124000000,
  2030: 121000000,
  2035: 117000000,
  2040: 113000000,
  2045: 108000000,
  2050: 103000000,
  2055: 97000000,
  2060: 92000000,
  2065: 86000000,
  2070: 81000000,
  2075: 75000000,
  2080: 70000000,
  2085: 65000000,
  2090: 61000000,
  2095: 57000000,
  2100: 53000000,
};

function getPopulationForYear(year) {
  const years = Object.keys(POPULATION_PROJECTION).map(Number).sort((a, b) => a - b);
  if (year <= years[0]) return POPULATION_PROJECTION[years[0]];
  if (year >= years[years.length - 1]) return POPULATION_PROJECTION[years[years.length - 1]];
  const lower = years.filter(y => y <= year).pop();
  const upper = years.filter(y => y >= year)[0];
  if (lower === upper) return POPULATION_PROJECTION[lower];
  const t = (year - lower) / (upper - lower);
  return Math.round(POPULATION_PROJECTION[lower] * (1 - t) + POPULATION_PROJECTION[upper] * t);
}
