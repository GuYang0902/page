/**
 * 精确时间工具：纯前端逻辑，无后端依赖。
 * 时间与日期用 Intl 按 IANA 时区格式化；日出日落用 SunCalc(NOAA) 算法按经纬度计算。
 */

export interface City {
  id: string;
  name: string;
  nameEn: string;
  country: string;
  tz: string;         // IANA 时区
  lat: number;
  lon: number;
}

export const CITIES: City[] = [
  { id: 'beijing',    name: '北京',   nameEn: 'Beijing',    country: '中国', tz: 'Asia/Shanghai',     lat: 39.9042,  lon: 116.4074 },
  { id: 'shanghai',   name: '上海',   nameEn: 'Shanghai',   country: '中国', tz: 'Asia/Shanghai',     lat: 31.2304,  lon: 121.4737 },
  { id: 'guangzhou',  name: '广州',   nameEn: 'Guangzhou',  country: '中国', tz: 'Asia/Shanghai',     lat: 23.1291,  lon: 113.2644 },
  { id: 'shenzhen',   name: '深圳',   nameEn: 'Shenzhen',   country: '中国', tz: 'Asia/Shanghai',     lat: 22.5431,  lon: 114.0579 },
  { id: 'chengdu',    name: '成都',   nameEn: 'Chengdu',    country: '中国', tz: 'Asia/Shanghai',     lat: 30.5728,  lon: 104.0668 },
  { id: 'hongkong',   name: '香港',   nameEn: 'Hong Kong',  country: '中国', tz: 'Asia/Hong_Kong',    lat: 22.3193,  lon: 114.1694 },
  { id: 'macao',      name: '澳门',   nameEn: 'Macao',      country: '中国', tz: 'Asia/Macao',        lat: 22.1987,  lon: 113.5439 },
  { id: 'taipei',     name: '台北',   nameEn: 'Taipei',     country: '中国', tz: 'Asia/Taipei',       lat: 25.0330,  lon: 121.5654 },
  { id: 'tokyo',      name: '东京',   nameEn: 'Tokyo',      country: '日本', tz: 'Asia/Tokyo',        lat: 35.6762,  lon: 139.6503 },
  { id: 'seoul',      name: '首尔',   nameEn: 'Seoul',      country: '韩国', tz: 'Asia/Seoul',        lat: 37.5665,  lon: 126.9780 },
  { id: 'singapore',  name: '新加坡', nameEn: 'Singapore',  country: '新加坡', tz: 'Asia/Singapore',  lat: 1.3521,   lon: 103.8198 },
  { id: 'bangkok',    name: '曼谷',   nameEn: 'Bangkok',    country: '泰国', tz: 'Asia/Bangkok',      lat: 13.7563,  lon: 100.5018 },
  { id: 'dubai',      name: '迪拜',   nameEn: 'Dubai',      country: '阿联酋', tz: 'Asia/Dubai',      lat: 25.2048,  lon: 55.2708 },
  { id: 'london',     name: '伦敦',   nameEn: 'London',     country: '英国', tz: 'Europe/London',     lat: 51.5074,  lon: -0.1278 },
  { id: 'paris',      name: '巴黎',   nameEn: 'Paris',      country: '法国', tz: 'Europe/Paris',      lat: 48.8566,  lon: 2.3522 },
  { id: 'berlin',     name: '柏林',   nameEn: 'Berlin',     country: '德国', tz: 'Europe/Berlin',     lat: 52.5200,  lon: 13.4050 },
  { id: 'moscow',     name: '莫斯科', nameEn: 'Moscow',     country: '俄罗斯', tz: 'Europe/Moscow',   lat: 55.7558,  lon: 37.6173 },
  { id: 'newyork',    name: '纽约',   nameEn: 'New York',   country: '美国', tz: 'America/New_York',  lat: 40.7128,  lon: -74.0060 },
  { id: 'losangeles', name: '洛杉矶', nameEn: 'Los Angeles',country: '美国', tz: 'America/Los_Angeles',lat: 34.0522, lon: -118.2437 },
  { id: 'sydney',     name: '悉尼',   nameEn: 'Sydney',     country: '澳大利亚', tz: 'Australia/Sydney',lat: -33.8688,lon: 151.2093 },
];

const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

/** 二十四节气近似日期（月, 日, 中文, 英文） */
const SOLAR_TERMS: Array<[number, number, string, string]> = [
  [1, 6, '小寒', 'Minor Cold'], [1, 20, '大寒', 'Major Cold'],
  [2, 4, '立春', 'Beginning of Spring'], [2, 19, '雨水', 'Rain Water'],
  [3, 6, '惊蛰', 'Awakening of Insects'], [3, 21, '春分', 'Spring Equinox'],
  [4, 5, '清明', 'Pure Brightness'], [4, 20, '谷雨', 'Grain Rain'],
  [5, 6, '立夏', 'Beginning of Summer'], [5, 21, '小满', 'Grain Buds'],
  [6, 6, '芒种', 'Grain in Ear'], [6, 21, '夏至', 'Summer Solstice'],
  [7, 7, '小暑', 'Minor Heat'], [7, 23, '大暑', 'Major Heat'],
  [8, 8, '立秋', 'Beginning of Autumn'], [8, 23, '处暑', 'End of Heat'],
  [9, 8, '白露', 'White Dew'], [9, 23, '秋分', 'Autumn Equinox'],
  [10, 8, '寒露', 'Cold Dew'], [10, 24, '霜降', 'Frost Descent'],
  [11, 8, '立冬', 'Beginning of Winter'], [11, 22, '小雪', 'Minor Snow'],
  [12, 7, '大雪', 'Major Snow'], [12, 21, '冬至', 'Winter Solstice'],
];

export interface ZonedParts {
  year: number;
  month: number;   // 1-12
  day: number;
  hour: string;    // "00"-"23"
  minute: string;
  second: string;
  weekdayIndex: number; // 0=Sunday
}

/** 取某个时区下的年月日时分秒（用于时钟与日期展示） */
export function getZonedParts(date: Date, tz: string): ZonedParts {
  const fmt = new Intl.DateTimeFormat('en-GB', {
    timeZone: tz,
    year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit',
    hour12: false,
  });
  const p: Record<string, string> = {};
  for (const part of fmt.formatToParts(date)) p[part.type] = part.value;
  const hour = p.hour === '24' ? '00' : p.hour;
  const year = Number(p.year), month = Number(p.month), day = Number(p.day);
  return {
    year, month, day, hour, minute: p.minute, second: p.second,
    weekdayIndex: new Date(Date.UTC(year, month - 1, day)).getUTCDay(),
  };
}

/** ISO 8601 周数 */
export function isoWeek(year: number, month: number, day: number): number {
  const d = new Date(Date.UTC(year, month - 1, day));
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  return Math.ceil((((d.getTime() - yearStart.getTime()) / 86400000) + 1) / 7);
}

/** time.is 风格日期串：Monday, 21 December, 2026, week 52 */
export function formatDateLine(z: ZonedParts): string {
  const week = isoWeek(z.year, z.month, z.day);
  return `${WEEKDAYS[z.weekdayIndex]}, ${z.day} ${MONTHS[z.month - 1]}, ${z.year}, week ${week}`;
}

/** 当天附近的节气；没有则返回 null */
export function nearestTerm(month: number, day: number): { zh: string; en: string } | null {
  let best: { zh: string; en: string; diff: number } | null = null;
  for (const [m, d, zh, en] of SOLAR_TERMS) {
    // 用「同年序号日」比较，跨年边界也能正确比较 1/1 与 12/31
    const target = (m - 1) * 31 + d;
    const cur = (month - 1) * 31 + day;
    const diff = Math.abs(cur - target);
    if (diff <= 1 && (!best || diff < best.diff)) best = { zh, en, diff };
  }
  return best ? { zh: best.zh, en: best.en } : null;
}

/** 时区标签，如 GMT+08:00 */
export function tzOffsetLabel(date: Date, tz: string): string {
  const part = new Intl.DateTimeFormat('en-US', { timeZone: tz, timeZoneName: 'longOffset' })
    .formatToParts(date).find((p) => p.type === 'timeZoneName');
  return part?.value ?? tz;
}

/* ---------------- 日出日落（SunCalc / NOAA 算法） ---------------- */
const RAD = (d: number) => d * Math.PI / 180;
const J2000 = 2451545;
const J1970 = 2440588;
const DAY_MS = 86400000;

const toJulian = (date: Date) => date.valueOf() / DAY_MS - 0.5 + J1970;
const toDays = (date: Date) => toJulian(date) - J2000;
const fromJulian = (j: number) => new Date((j + 0.5 - J1970) * DAY_MS);
const solarMeanAnomaly = (d: number) => RAD((357.5291 + 0.98560028 * d) % 360);
function eclipticLongitude(M: number) {
  const C = RAD(1.9148) * Math.sin(M) + RAD(0.02) * Math.sin(2 * M) + RAD(0.0003) * Math.sin(3 * M);
  return M + C + RAD(102.9372) + Math.PI;
}
const declination = (L: number, B: number) => Math.asin(Math.sin(L) * Math.sin(B));
const julianCycle = (d: number, lw: number) => Math.round(d - 0.0009 - lw / (2 * Math.PI));
const approxTransit = (Ht: number, lw: number, n: number) => 0.0009 + (Ht + lw) / (2 * Math.PI) + n;
const solarTransitJ = (ds: number, M: number, L: number) => J2000 + ds + 0.0053 * Math.sin(M) - 0.0069 * Math.sin(2 * L);
const hourAngle = (h: number, phi: number, d: number) =>
  Math.acos((Math.sin(h) - Math.sin(phi) * Math.sin(d)) / (Math.cos(phi) * Math.cos(d)));
function getSetJ(h: number, lw: number, phi: number, dec: number, n: number, M: number, L: number) {
  const w = hourAngle(h, phi, dec);
  return solarTransitJ(approxTransit(w, lw, n), M, L);
}

export interface SunInfo {
  sunrise: Date | null;
  sunset: Date | null;
  daylightMinutes: number;
  polar: boolean; // 极昼或极夜
}

/** 计算某地某天的日出日落（UTC 的 Date，展示时再按城市时区格式化） */
export function sunTimes(date: Date, lat: number, lon: number): SunInfo {
  const lw = RAD(-lon);
  const phi = RAD(lat);
  const d = toDays(date);
  const n = julianCycle(d, lw);
  const ds = approxTransit(0, lw, n);
  const M = solarMeanAnomaly(ds);
  const L = eclipticLongitude(M);
  const dec = declination(L, RAD(23.4397));
  const jNoon = solarTransitJ(ds, M, L);
  const h = RAD(-0.833); // 日出/日落太阳中心高度，含大气折射修正
  const jSet = getSetJ(h, lw, phi, dec, n, M, L);
  if (Number.isNaN(jSet)) {
    return { sunrise: null, sunset: null, daylightMinutes: 0, polar: true };
  }
  const jRise = jNoon - (jSet - jNoon);
  const sunrise = fromJulian(jRise);
  const sunset = fromJulian(jSet);
  return {
    sunrise,
    sunset,
    daylightMinutes: Math.round((sunset.getTime() - sunrise.getTime()) / 60000),
    polar: false,
  };
}

/** 把时长（分钟）格式化为 "10h 36m" */
export function formatDuration(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${h}h ${String(m).padStart(2, '0')}m`;
}

/** 把 UTC Date 按城市时区格式化为 HH:MM */
export function formatHm(date: Date, tz: string): string {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: tz, hour: '2-digit', minute: '2-digit', hour12: false,
  }).format(date);
}
