// 相册数据：唯一数据源，首页 LIFE 区块与 /album 页面共用
// 新增照片：把图片放进 public/album/，在这里加一条即可（w/h 填图片真实尺寸，瀑布流用它做占位）
export interface Photo {
  /** 文件名（public/album/ 下） */
  src: string;
  /** 备注文案（hover 浮层大字） */
  caption: string;
  /** 拍摄日期（hover 浮层小字，可任意设置） */
  date: string;
  /** 分类：与 CATEGORIES 对应 */
  category: Category;
  /** 图片真实宽度（px），瀑布流按原始比例渲染 */
  w: number;
  /** 图片真实高度（px），瀑布流按原始比例渲染 */
  h: number;
}

export type Category = '城市' | '自然' | '生活' | '旅行';

export const CATEGORIES: Category[] = ['城市', '自然', '生活', '旅行'];

const W = 800; // 横图统一宽度
const H = 600; // 横图统一高度

export const PHOTOS: Photo[] = [
  // ── 自然 ──
  { src: 'p01.jpg', caption: '雾色的海面', date: '2026-05-18', category: '自然', w: 800, h: 1200 },
  { src: 'p02.jpg', caption: '山谷里的春天', date: '2026-04-12', category: '自然', w: W, h: H },
  { src: 'p03.jpg', caption: '退潮后的礁石滩', date: '2026-06-07', category: '自然', w: W, h: H },
  { src: 'p05.jpg', caption: '夕阳下的海岸礁石', date: '2026-08-23', category: '自然', w: W, h: H },
  { src: 'p06.jpg', caption: '逆光的草', date: '2025-07-19', category: '自然', w: 800, h: 1200 },
  { src: 'p07.jpg', caption: '延伸的铁轨', date: '2025-09-06', category: '自然', w: 800, h: 800 },
  { src: 'p09.jpg', caption: '风吹草浪', date: '2025-08-30', category: '自然', w: W, h: H },
  { src: 'p10.jpg', caption: '野花开满山坡', date: '2025-10-11', category: '自然', w: 750, h: 1000 },
  { src: 'p16.jpg', caption: '指尖的温度', date: '2026-04-05', category: '自然', w: 800, h: 1200 },
  { src: 'p19.jpg', caption: '河谷森林', date: '2025-06-21', category: '自然', w: W, h: H },
  { src: 'p23.jpg', caption: '秋天的野草地', date: '2025-10-25', category: '自然', w: W, h: H },
  { src: 'p25.jpg', caption: '仙人掌的刺', date: '2026-03-14', category: '自然', w: W, h: H },
  { src: 'p28.jpg', caption: '一朵棉花云', date: '2026-07-02', category: '自然', w: W, h: H },
  { src: 'p31.jpg', caption: '洞穴尽头的海', date: '2026-06-20', category: '自然', w: 800, h: 1200 },
  { src: 'p41.jpg', caption: '黑白海滩', date: '2025-11-08', category: '自然', w: W, h: H },
  { src: 'p43.jpg', caption: '风车公路', date: '2026-09-13', category: '自然', w: 750, h: 1000 },
  { src: 'p45.jpg', caption: '深秋最后一片叶', date: '2025-11-22', category: '自然', w: W, h: H },
  { src: 'p49.jpg', caption: '浪里的人影', date: '2026-10-04', category: '自然', w: 800, h: 1200 },

  // ── 城市 ──
  { src: 'p13.jpg', caption: '星空与雪线', date: '2026-03-28', category: '城市', w: 800, h: 1200 },
  { src: 'p22.jpg', caption: '雪原上的十字架', date: '2026-01-17', category: '城市', w: 750, h: 1000 },
  { src: 'p24.jpg', caption: '旧城的穹顶', date: '2025-12-13', category: '城市', w: 800, h: 1200 },
  { src: 'p33.jpg', caption: '大桥与天际线', date: '2025-05-24', category: '城市', w: W, h: H },
  { src: 'p34.jpg', caption: '车窗外的城市', date: '2026-02-21', category: '城市', w: 750, h: 1000 },
  { src: 'p35.jpg', caption: '街角的老爷车', date: '2025-04-19', category: '城市', w: W, h: H },
  { src: 'p37.jpg', caption: '仰角的直线', date: '2026-01-10', category: '城市', w: 800, h: 1200 },
  { src: 'p42.jpg', caption: '木栈桥上的黄昏', date: '2025-08-16', category: '城市', w: W, h: H },
  { src: 'p46.jpg', caption: '周末的市集摊位', date: '2026-11-14', category: '城市', w: 800, h: 1200 },
  { src: 'p47.jpg', caption: '黑白的波纹', date: '2025-09-27', category: '城市', w: 750, h: 1000 },

  // ── 生活 ──
  { src: 'p11.jpg', caption: '书桌一角', date: '2026-11-28', category: '生活', w: W, h: H },
  { src: 'p12.jpg', caption: '拍岸的浪', date: '2025-12-06', category: '生活', w: 800, h: 800 },
  { src: 'p14.jpg', caption: '餐刀与光影', date: '2026-10-17', category: '生活', w: W, h: H },
  { src: 'p15.jpg', caption: '山脊与海平线', date: '2026-09-05', category: '生活', w: 750, h: 1000 },
  { src: 'p17.jpg', caption: '出门前的装备', date: '2026-08-09', category: '生活', w: W, h: H },
  { src: 'p21.jpg', caption: '夏天的海', date: '2026-07-25', category: '生活', w: 800, h: 800 },
  { src: 'p26.jpg', caption: '数码装备一览', date: '2026-06-13', category: '生活', w: W, h: H },
  { src: 'p29.jpg', caption: '午后斜进的光', date: '2026-05-30', category: '生活', w: 750, h: 1000 },
  { src: 'p30.jpg', caption: '木桌上的杯盏', date: '2026-12-05', category: '生活', w: 800, h: 800 },
  { src: 'p32.jpg', caption: '木桌上的咖啡杯', date: '2026-02-14', category: '生活', w: W, h: H },
  { src: 'p38.jpg', caption: '加班的笔记本电脑', date: '2026-11-07', category: '生活', w: W, h: H },
  { src: 'p50.jpg', caption: '无人机视角的房间', date: '2026-12-12', category: '生活', w: W, h: H },

  // ── 旅行 ──
  { src: 'p04.jpg', caption: '海边步道的下午', date: '2026-07-18', category: '旅行', w: W, h: H },
  { src: 'p08.jpg', caption: '林间小路的尽头', date: '2025-05-02', category: '旅行', w: W, h: H },
  { src: 'p18.jpg', caption: '悬崖边的眺望', date: '2025-10-03', category: '旅行', w: W, h: H },
  { src: 'p20.jpg', caption: '雪山垭口', date: '2026-01-24', category: '旅行', w: W, h: H },
  { src: 'p27.jpg', caption: '海岸悬崖公路', date: '2026-08-29', category: '旅行', w: W, h: H },
  { src: 'p36.jpg', caption: '荒漠公路的尽头', date: '2025-07-11', category: '旅行', w: W, h: H },
  { src: 'p39.jpg', caption: '爱琴海的蓝白小镇', date: '2026-09-19', category: '旅行', w: W, h: H },
  { src: 'p40.jpg', caption: '晚霞里的航班', date: '2026-04-26', category: '旅行', w: W, h: H },
  { src: 'p44.jpg', caption: '云雾缭绕的山峰', date: '2025-06-06', category: '旅行', w: W, h: H },
  { src: 'p48.jpg', caption: '灯塔与海雾', date: '2026-03-07', category: '旅行', w: W, h: H },
];
