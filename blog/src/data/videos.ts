// 视频数据：/videos 页面唯一数据源
// 新增视频：把 mp4 放进 public/videos/，封面 jpg 同名放同目录，在这里加一条即可
export interface Video {
  /** 视频文件名（public/videos/ 下，mp4） */
  src: string;
  /** 封面文件名（public/videos/ 下，jpg，从视频抽帧） */
  poster: string;
  /** 标题（hover 浮层与播放弹窗大字） */
  title: string;
  /** 一句话描述（播放弹窗内显示） */
  desc: string;
  /** 日期 */
  date: string;
  /** 分类：与 V_CATEGORIES 对应 */
  category: VCategory;
}

export type VCategory = '城市' | '自然' | '生活' | '旅行';

export const V_CATEGORIES: VCategory[] = ['城市', '自然', '生活', '旅行'];

export const VIDEOS: Video[] = [
  { src: 'bunny.mp4', poster: 'bunny.jpg', title: '林间的兔子洞', desc: '阳光洒进树林，草丘下藏着谁的洞穴。', date: '2026-10-18', category: '自然' },
  { src: 'jellyfish.mp4', poster: 'jellyfish.jpg', title: '深海的舞者', desc: '暗蓝的水里，水母张开裙摆慢慢游。', date: '2026-08-02', category: '自然' },
  { src: 'sintel.mp4', poster: 'sintel.jpg', title: '雪山下的独行', desc: '风雪里抬头的那一眼，是整段路的答案。', date: '2026-01-24', category: '旅行' },
  { src: 'flower.mp4', poster: 'flower.jpg', title: '花开前的模样', desc: '慢镜头里，花苞一点点松开自己。', date: '2026-04-05', category: '生活' },
  { src: 'friday.mp4', poster: 'friday.jpg', title: '黑白片场的一天', desc: '老电影的质感，一帧一帧都是时光。', date: '2025-12-13', category: '城市' },
];
