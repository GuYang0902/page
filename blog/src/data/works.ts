// 作品数据：/works 页面唯一数据源
// highlights 是点击卡片后弹窗里展示的详情要点
export interface Work {
  title: string;
  desc: string;
  tags: string[];
  date: string;
  status: string;
  highlights: string[];
}

export const WORKS: Work[] = [
  {
    title: '我的站点与独立博客',
    desc: '主站 + 工具站 + 独立博客的三站结构：Astro 静态构建、nginx 双域名分发、.NET 短链服务，全部自建自维护。',
    tags: ['Astro', '.NET', 'nginx'],
    date: '2026-12',
    status: '已上线',
    highlights: [
      '双站架构：主站管工具与入口，博客管内容，nginx 按 server_name 分发',
      '工具站内置精确时间、短链生成等自研小工具，纯前端为主',
      '.NET 10 Minimal API + SQLite + systemd 常驻，开机自启',
      '全站静态产物 rsync/scp 秒级部署，失败可快速回滚',
    ],
  },
  {
    title: 'aitool 升级编排框架',
    desc: '基于 WS + REST 的机器人升级编排工具，可复用框架写入自定义升级逻辑，前端凭接口文档独立开发。',
    tags: ['C#', 'WebSocket', '工程化'],
    date: '2026',
    status: '持续迭代',
    highlights: [
      'WS 推送升级进度，REST 管理升级任务，双通道互不阻塞',
      '框架化设计：新增机型只需实现升级逻辑接口',
      '接口文档先行，前后端完全并行开发',
      '内置失败重试与断点续升，弱网环境可跑',
    ],
  },
];
