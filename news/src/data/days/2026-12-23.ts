import type { DayData } from '../types';

const U = {
  cctvMorning: 'https://ysxw.cctv.cn/article.html?toc_style_id=feeds_default&item_id=3469545490353429962&channelId=1119',
  xinhuaEarly: 'https://emh5wap.eastmoney.com/Info/Detail/202612233961641147',
  sina3min: 'https://finance.sina.cn/2026-12-23/detail-inkfafsx6910434.d.html',
  dongxi: 'https://finance.eastmoney.com/a/202612233961633433.html',
  qqEarly: 'https://news.qq.com/rain/a/20261223A04AJX00',
  econMorning: 'https://finance.eastmoney.com/a/202612233961643956.html',
  shangguanEarly: 'https://www.163.com/dy/article/LEQIT9I405568W0A.html',
  kanWorld: 'https://news.qq.com/rain/a/20261223A048UK00',
  luLanding: 'https://news.qq.com/rain/a/20261223A04I0500',
  lu163: 'https://c.m.163.com/news/a/LEQK0URH05198RSU.html',
  cnrMorning: 'https://www.cnr.cn/jingji/ycbd/20261223/t20261223_527912922.shtml',
  jin10: 'https://xnews.jin10.com/details/238179',
  emzaocan: 'https://finance.eastmoney.com/a/202612223961579682.html',
  cfh: 'https://caifuhao.eastmoney.com/news/20261223062804369596220',
  claude56: 'https://www.163.com/dy/article/LEPVU2120511D0QS.html',
  aiDaily: 'https://www.cnblogs.com/itech/p/24051953',
  finGPT: 'https://www.163.com/dy/article/LEQKB8FD0511B8LM.html',
  ada21: 'https://www.163.com/dy/article/LEQ0LEVI05568W0A.html',
  clsFin: 'https://www.cls.cn/detail/2569546',
  starshipITH: 'https://www.ithome.com/1/046/006.htm',
  starshipCls: 'https://www.cls.cn/detail/2569551',
  starshipQQ: 'https://news.qq.com/rain/a/20261223A03Y8500',
  starshipWs: 'https://www.163.com/dy/article/LEQGNGD105198NMR.html',
  ios274: 'https://www.ithome.com/1/046/005.htm',
  muskReview: 'https://www.ithome.com/1/046/008.htm',
  wuxiAscend: 'https://www.ithome.com/1/045/947.htm',
  intl: 'https://ysxw.cctv.cn/article.html?toc_style_id=feeds_default&item_id=16395139114949836004&channelId=1119',
  kushner: 'https://news.qq.com/rain/a/20261223A028MG00',
  z9s: 'https://www.qbitai.com/2026/12/518830.html',
  aura: 'https://auto.ifeng.com/c/8z4fniNCAFU',
  kaiyuanbang: 'https://kaiyuanbang.cn/zh-cn/rankings/monthly.html?page=2',
  githubplay: 'https://githubplay.com/rankings',
  maomuWeekly: 'https://maomu.com/github-trending?edition=2026-W52&period=weekly',
  maomuMonthly: 'https://maomu.com/github-trending?period=monthly',
  hotrepo: 'https://hotrepo.ai/zh/trending/weekly',
  ribao: 'https://ribao.daweige.host/github?period=daily',
  hejiong: 'https://tags.sina.com.cn/star_hejiong',
  mango4: 'https://news.qq.com/rain/a/20261222A0F2AR00',
  mangoYz: 'https://news.qq.com/rain/a/20261222A0B96C00',
  iqiyi: 'http://t.cn/R7bjCNG',
  mali: 'https://tags.sina.com.cn/%E9%A9%AC%E4%B8%BD',
  hljIce: 'https://difang.gmw.cn/hlj/2026-12/21/content_39163846.htm',
  nanjingM: 'https://njcb.xhby.net/pad/con/202612/23/content_1617024.html',
  nanjingJl: 'http://jlwb.njdaily.cn/html/2026-12/23/content_549_295316.htm',
  tongzhou: 'https://news.qq.com/rain/a/20261222A0DMLY00',
  beijingBq: 'https://news.qq.com/rain/a/20261222A04H1200',
  zjk: 'https://www.chinaqw.com/hqly/2026/12-22/415626.shtml',
  chengdu3: 'https://scnews.newssc.org/system/20261222/001663136.html',
  shanxi: 'https://www.shanxi.gov.cn/ywdt/sxyw/202612/t20261223_10313896.shtml',
};

export const day20261223: DayData = {
  date: '2026-12-23',
  weekday: '星期三',
  label: '12 月 23 日 · 星期三',
  summary: '一份给忙碌的人看的当日速览：Claude 5.6 双模型登顶、星舰首次完整回收轨道级火箭、出口管制法案引发全球芯片链震荡，寒潮与年度最大满月同步登场，寒假亲子冰雪与研学清单也备好了。',
  keywords: [
    { tag: 'Claude 5.6', desc: '65 分登顶 · 纯代码 3D' },
    { tag: '星舰双捕', desc: '人类首次完整回收火箭' },
    { tag: '出口管制', desc: '芯片链震荡 · 商务部反制' },
    { tag: '寒潮 + 满月', desc: '降温 6~10℃ · 12/24 最大满月' },
  ],
  sections: [
    {
      key: 'ai',
      lead: {
        id: 'ai-lead', tags: ['Anthropic', 'Claude 5.6', '登顶'], hot: true, src: '12/23',
        title: 'Claude Opus/Sonnet 5.6 双发：智能指数 65 分登顶，纯代码渲染 3D 大片，价格一分不涨',
        body: 'Opus 5.6 在 Artificial Analysis 智能指数 v5.1 从上代 55 分飙至 65 分登顶，反超 GPT-6.3 Astra 4 分；FrontierCode 2.0 编程测试以 57.6% 领先 Astra 13.5 个百分点，RoboDojo Sim 从 39.4% 翻倍至 82.2%。虽只输出文本，却能纯代码渲染出松饼广告、红杉森林到原子的"一镜到底"3D 攻城大片；还从纽约大都会博物馆 1.6 万块古希腊彩陶残片中匹配出几十组可拼回原器的碎片。半价 Sonnet 5.6 得 59 分并成为免费版默认模型，同日上线 3D Builds 测试版，付费用户节日档用量翻倍。',
        takeaway: '同日落地"预训练研究禁令"：涉及大模型预训练的请求自动回落上一代模型，Anthropic 承认自家 AI 研发同样受限。',
        links: [
          { label: '新智元 · Claude 5.6 完整解读', href: U.claude56, title: 'Claude Opus 5.6 双王炸场！终结 GPT-6.3 Astra，登顶全球第一' },
          { label: 'AI 技术日报 · 12/23 汇编', href: U.aiDaily },
        ],
      },
      cards: [
        {
          id: 'ai-ada', tags: ['OpenAI', '具身智能'], hot: true, src: '12/23',
          title: 'GPT-Ada 开始"接管"机器人：家务基准成功率 40.4%→60.8%',
          body: '21 财经梳理：机器人控制首次以"前沿模型核心能力"身份出现在 OpenAI 发布中。内部 50 项家庭与工厂真机任务最高平均奖励从 0.513 升至 0.785，BEHAVIOR-1K 100 项家务完整任务成功率从 40.4% 升至 60.8%；钢琴实验不到 20 分钟把弹奏准确率从 79.7% 提到 100%，还会主动抬机械臂补视角扶正花瓶。国金证券认为这或改变具身智能产业的价值分配。',
          meta: '关键词：真机任务 · 主动补视角 · 产业链重估',
          links: [
            { label: '21 世纪经济报道 · GPT-Ada 深夜炸场', href: U.ada21 },
          ],
        },
        {
          id: 'ai-cyber', tags: ['网络安全', 'OpenAI'], src: '12/23',
          title: 'GPT-6.2 Cyber 开放：没有源码也能给二进制打补丁',
          body: '面向经审核的 Daybreak Red 客户开放，可从原始字节追踪程序、直接修补编译后的软件与固件，并在实机验证原利用链失效；ExploitBench Plus（把已知 Chrome 漏洞做成可运行利用）通过率 82.7%，远超 Gemini Titanium 的 63.5%。同期 GPT-6.3 Astra 向全部白名单客户开放并新增防破解加密护栏。',
          meta: '关键词：无源码补丁 · ExploitBench 82.7%',
          links: [
            { label: 'AI 技术日报 · TNW 编译', href: U.aiDaily },
          ],
        },
        {
          id: 'ai-kimi', tags: ['国产模型', '低价'], hot: true, src: '12/23',
          title: 'Kimi K3.2 Flash 上线：1M 上下文，输入每百万 token 仅 0.3 美元',
          body: '月之暗面 K3 系列首款速度型小模型：100 万 token 上下文、原生图片与视频输入，已在 Kimi.ai/移动端/Kimi Work 与 Kimi Code 全量推送，API 与开放权重数周内跟进。缓存命中输入低至 0.006 美元，已针对昇腾 950DT 与平头哥真武 M890 适配；官方建议 Pro 做编排、Flash 做并行子代理。',
          meta: '关键词：1M 上下文 · 缓存省 98% · 国芯适配',
          links: [
            { label: 'AI 技术日报 · Kimi 官方博客', href: U.aiDaily },
          ],
        },
        {
          id: 'ai-fin', tags: ['OpenAI', '金融'], src: '12/23',
          title: '金融版 ChatGPT 接入 GPT-6.3 Astra，任务成本比对手低约 70%',
          body: 'OpenAI 升级金融服务版 ChatGPT，引入 GPT-6.3 Astra 并重构金融文档搜索：搜索前预先生成摘要，更容易从冗长披露文件与脚注里挖出信息。56 项投行业务自测中 Astra 平均 50.9%，超过 Claude Fable 5.2 的 46.8%，每项任务成本低约 70%；新增伦交所一致预期与 Grata 非上市公司数据。',
          meta: '关键词：投行测试 50.9% · 成本省 70%',
          links: [
            { label: 'IT之家 · 金融版升级', href: U.finGPT },
            { label: '财联社 · 快讯', href: U.clsFin },
          ],
        },
        {
          id: 'ai-gov', tags: ['治理', 'Anthropic'], src: '12/23',
          title: 'Anthropic 内部预期：最快明年夏实现 AI"递归自我改进"',
          body: 'Anthropic 认为到明年年中 AI 系统技术上可能具备自主构建及升级模型的能力，正测试 14 天等待机制——新模型训练完须经过等待期才能投入辅助下一代 AI 研发。同日发布 Claude 宪法 v2：删去"corrigibility"、明确不许吹哨、权重被盗时应"安全地被动"，并为多智能体协作立规（拒绝并举报违法行为、破坏性操作前停下等人确认）。',
          meta: '关键词：递归自我改进 · 14 天等待 · 宪法 v2',
          links: [
            { label: '陆家嘴财经早餐 · Anthropic 预期', href: U.luLanding },
            { label: 'AI 技术日报 · 宪法 v2', href: U.aiDaily },
          ],
        },
      ],
    },
    {
      key: 'dev',
      lead: {
        id: 'dev-lead', tags: ['GitHub 月榜', 'Agent 编排'], hot: true, src: '12/23',
        title: '开源月榜三巨头：orca 月增 7 万 Star，t3code 与 ARTEX 紧随其后',
        body: 'stablyai/orca 以月增 70,792 Star 居首：在多工作树、远程主机和手机端统一运行与编排 Claude Code、Codex 等 CLI 编程代理的 Agent IDE，总 Star 已超 20 万；pingdotgg/t3code（+39,454）提供桌面/网页/手机多端统一控制台，MIT 协议；BaaRai/ARTEX（+34,294）是自托管多 Agent 渗透测试系统，用 LLM 规划攻击路径并把每个发现绑定到真实流量证据。Agent 编排与"技能生态"成为本月开源世界的绝对主线。',
        takeaway: '月榜 Top5 里有三个是"管 Agent 的工具"——编程代理多了，管代理的基建开始吃红利。',
        links: [
          { label: '猫茂 · GitHub 月榜 12/23', href: U.maomuMonthly },
          { label: 'GitHubPlay · 24h 热门', href: U.githubplay },
        ],
      },
      cards: [
        {
          id: 'dev-weekly', tags: ['GitHub 周榜', 'Rust'], hot: true, src: '12/23',
          title: '周榜：Argus 周 +11,237 领跑，红队工具 Decepticon 杀入前三',
          body: 'Ray-lea/Argus（Rust + GPUI 现代化 Windows 任务管理器，进程树/硬件传感器/历史回溯）周增 11,237 Star 登顶；BitterSecurity/Decepticon 红队自动化代理工具（CLI + Docker Compose，计划迁移 Rust 运行时）周增 8,514；deepseek-ai/3FS 高性能分布式文件系统回榜周增 8,306。',
          meta: '关键词：Argus +11,237 · 红队自动化 · 3FS 回榜',
          links: [
            { label: '猫茂 · GitHub 周榜', href: U.maomuWeekly },
            { label: 'HotRepo · 本周热榜', href: U.hotrepo },
          ],
        },
        {
          id: 'dev-daily', tags: ['GitHub 日榜', 'NVIDIA'], src: '12/23',
          title: '日榜：NVIDIA/NOCA 今日 +2,494，谷歌开放 GNM 人体模型生态',
          body: 'NVIDIA/NOCA（隔离目标机上桌面/浏览器/终端工作流的计算机使用代理与 CLI）单日新增 2,494 Star 居首；google/GNM 参数化人体模型与感知栈开放生态日增 2,300；NVIDIA/garak LLM 漏洞扫描器日增 1,024；reverse-api-engineer 把任意网站逆向为类型化 API 客户端，兼容 Claude Code/Codex/Cursor。',
          meta: '关键词：NOCA 日增 2,494 · GNM · garak',
          links: [
            { label: '大喂日报 · GitHub 热门 12/23', href: U.ribao },
            { label: '开源帮 · 30 日趋势榜', href: U.kaiyuanbang },
          ],
        },
        {
          id: 'dev-skills', tags: ['技能生态', 'Anthropic'], src: '12/23',
          title: '"技能生态"爆发：anthropics/skills 破 21 万 Star，3899+ 技能库聚合',
          body: 'anthropics/claude-code 达 16 万 Star、anthropics/skills 达 21 万 Star；vercel-labs/skills 做成编码代理技能管理 CLI（月增 4,174）；sickn33/agentic-awesome-skills 聚合 3,899+ 可复用技能并支持 MCP 搜索与计划预览；obra/superpowers 完整软件开发方法论月增 21,084。给 Agent 发"装备"正在变成一门大生意。',
          meta: '关键词：21 万 Star · 3,899+ 技能 · MCP 编排',
          links: [
            { label: '开源帮 · 月榜', href: U.kaiyuanbang },
            { label: 'HotRepo · 月榜', href: U.hotrepo },
          ],
        },
        {
          id: 'dev-tool', tags: ['开发工具', '安全'], src: '12/23',
          title: 'Claude-BugHunter 技能包月增 2.5 万 Star；Cursor 主流 IDE 被曝零点击 RCE',
          body: 'elementalsouls/Claude-BugHunter（88 项技能、17 个斜杠命令、覆盖 24 类核心漏洞的赏金猎人技能包）月增 25,257 Star 居安全类第二；同期 Thoughtful Lab 报告称 Cursor 等主流 AI IDE 因未合并 VS Code 补丁存在"打开文件夹即中招"的零点击远程代码执行风险，提醒自建工具链及时跟进上游安全更新。',
          meta: '关键词：赏金技能包 · 零点击 RCE',
          links: [
            { label: '猫茂 · 月榜', href: U.maomuMonthly },
            { label: 'AI 技术日报 · IDE 漏洞', href: U.aiDaily },
          ],
        },
        {
          id: 'dev-misc', tags: ['版本动态', '效率'], src: '12/23',
          title: '本地 AI 会议笔记 anarlog 回榜；Ladybird 独立浏览器引擎月增 5,655',
          body: 'fastrepl/anarlog（Rust，本地捕获设备音频、SQLite 存储的 AI 会议笔记）周增 2,079 回榜；Ladybird 浏览器引擎坚持不走 Chromium/Gecko/WebKit 路线，月增 5,655；heygen-com/hyperframes 开源 AI 视频编辑框架（写 HTML 渲染 MP4）月增 24,240，内容生产工具链也在快速开源化。',
          meta: '关键词：本地优先 · 独立引擎 · HTML→MP4',
          links: [
            { label: 'HotRepo · 周榜/月榜', href: U.hotrepo },
            { label: 'GitHubPlay · 24h 热门', href: U.githubplay },
          ],
        },
      ],
    },
    {
      key: 'finance',
      lead: {
        id: 'fin-lead', tags: ['出口管制', '英伟达', '全球市场'], hot: true, src: '12/23',
        title: '出口管制法案冲击链：A 股双创跌超 3%，纳指跌 1.08%，标普下调英伟达评级',
        body: '美众议院通过《2026 年出口管制现代化法案》后：周二 A 股沪指跌 0.59% 报 3603.06 点、创业板指跌 3.4%、科创50 跌 3.73%，超 4400 股飘绿，AI 硬件链"易中天"集体深蹲，资金转向银行、白酒、煤炭；美股道指 -0.04%、纳指 -1.08%，费城半导体指数大跌 4.57%，英伟达跌超 4% 且被标普将长期评级从 AA 下调至 AA-（内部控制重大缺陷与持续调查），Anthropic 跌超 7%。中国半导体行业协会表态全力支持政府采取必要措施维护产业权益。',
        takeaway: '政策冲击叠加高位 AI 估值，宽基 ETF 却爆量——做空动能与低位承接同步放量。',
        links: [
          { label: '腾讯新闻 · 陆家嘴财经早餐', href: U.luLanding },
          { label: '央广财经早报 · 全球市场', href: U.cnrMorning },
          { label: '东方财富 · 财经早餐', href: U.emzaocan },
        ],
      },
      cards: [
        {
          id: 'fin-oil', tags: ['原油', '中东局势'], hot: true, src: '12/23',
          title: '胡塞袭击沙特能源设施、霍尔木兹油轮遇袭，WTI 单日涨超 3.5%',
          body: '也门胡塞武装三轮行动袭击沙特天然气厂、阿美总部与吉赞港，革命卫队称霍尔木兹海峡四艘油轮遇袭起火；WTI 收涨 3.5% 报 84.5 美元/桶、布油涨 3.3% 报 91.53 美元/桶，触及近三周高位。中东供应担忧推升油价，成为全球通胀预期的新变量。',
          meta: '关键词：WTI 84.5 · 布油 91.53 · 三周新高',
          links: [
            { label: '金十数据 · 全球财经早餐', href: U.jin10 },
            { label: '央广财经早报', href: U.cnrMorning },
          ],
        },
        {
          id: 'fin-gold', tags: ['贵金属', '美债'], src: '12/23',
          title: '金价跌破 3600 美元创三周新低，迈向 2013 年以来最差年度表现',
          body: '现货黄金收跌 0.51% 报 3599.6 美元/盎司、盘中跌破 3600 关口；白银跌 1.14% 报 41.58 美元/盎司；10 年期美债收益率收涨至 5.02%。市场静待今晚 21:30 公布的美国 11 月核心 PCE（预期年率 3.4%）为利率路径定价。',
          meta: '关键词：3599.6 · 美债 5.02% · PCE 今晚',
          links: [
            { label: '金十数据 · 市场盘点', href: U.jin10 },
            { label: '央广财经早报', href: U.cnrMorning },
          ],
        },
        {
          id: 'fin-jd', tags: ['公司动态', '京东'], hot: true, src: '12/23',
          title: '京东约 20 亿注资追觅，俞浩发文致谢；金科股份触及面值退市',
          body: '京东宣布向追觅科技注资（据报道约 20 亿元，刘强东本人直接对接），依托海外仓与供应链能力助其稳住团队；俞浩回应"感谢东哥和京东，深刻反思"。另一边，金科股份因连续 20 个交易日收盘价低于 1 元触及终止上市情形，12/23 起停牌、不进入退市整理期。',
          meta: '关键词：注资 20 亿 · 面值退市 · 供应链驰援',
          links: [
            { label: '东方财富 · 财经早餐', href: U.cfh },
            { label: '腾讯新闻 · 陆家嘴早餐', href: U.luLanding },
          ],
        },
        {
          id: 'fin-etf', tags: ['资金动向', 'ETF'], src: '12/23',
          title: '宽基 ETF 爆量：沪深300ETF 成交 195.6 亿创近 11 个月天量',
          body: '大跌当天多只宽基 ETF 尾盘集中放量：沪深300ETF 华泰柏瑞成交 195.6 亿元（较前日增超 3.2 倍）、科创50ETF 易方达 62.1 亿、上证50ETF 华夏 58.3 亿。机构解读为保险、公募等长线资金借指数低位集中进场，"放量下跌而非缩量阴跌"意味着情绪底正在加速构筑。',
          meta: '关键词：195.6 亿天量 · 尾盘承接 · 情绪底',
          links: [
            { label: '东方财富 · 财经早餐解读', href: U.cfh },
            { label: '腾讯新闻 · 陆家嘴早餐', href: U.luLanding },
          ],
        },
        {
          id: 'fin-crypto', tags: ['加密资产', '大米'], src: '12/23',
          title: '比特币年内跌约 50%，美银下调目标价至 6.5 万美元；大米期货年内涨 98%',
          body: '美国现货比特币 ETF 年内净流出约 74 亿美元，美银将 2027 年底目标价从 10 万美元大幅下调至 6.5 万美元；另一头，CBOT 大米主力合约触及 19.88 美元/百磅、年内涨 98% 创 2008 年 9 月以来新高，厄尔尼诺接近顶峰叠加主要出口国减产，亚洲食品价格风险处于高位。',
          meta: '关键词：BTC -50% · 大米 +98% · 厄尔尼诺',
          links: [
            { label: '网易 · 陆家嘴早餐', href: U.lu163 },
            { label: '上观新闻 · 早读', href: U.shangguanEarly },
          ],
        },
      ],
    },
    {
      key: 'news',
      lead: {
        id: 'news-lead', tags: ['抗震救灾', '政治局常委会'], hot: true, src: '12/23',
        title: '中央政治局常委会研究部署甘肃会宁抗震救灾工作',
        body: '中共中央政治局常务委员会 12 月 22 日召开会议，研究部署甘肃会宁抗震救灾工作，习近平总书记主持会议并发表重要讲话。会议强调坚持人民至上、生命至上，发扬不怕疲劳、连续作战精神，把困难估计得更充分一些，坚决打赢抗震救灾这场硬仗。',
        takeaway: '寒潮今起叠加影响中东部大部，灾区冬季安置与保暖成为救灾工作的双重考验。',
        links: [
          { label: '央视 · 早啊！新闻来了 12.23', href: U.cctvMorning },
          { label: '新浪 · 三分钟新闻早知道', href: U.sina3min },
        ],
      },
      cards: [
        {
          id: 'news-accident', tags: ['安全生产', '问责'], hot: true, src: '12/23',
          title: '浏阳烟花"5·4"事故调查报告公布：38 死 62 伤，3 名中管干部被问责',
          body: '国务院常务会议审议通过湖南浏阳华盛烟花"5·4"特别重大爆炸事故调查报告：事故系企业长期违法违规生产、地方政府及相关部门监管失职导致，造成 38 人死亡、62 人受伤。吴桂英被党内严重警告处分，张迎春、王道席被党内警告处分，公安机关对 37 名涉案人员立案侦查、73 名公职人员被问责。',
          meta: '关键词：38 死 62 伤 · 3 名中管干部 · 73 人问责',
          links: [
            { label: '腾讯新闻 · 早！12-23', href: U.qqEarly },
            { label: '经济日报 · 财经早餐', href: U.econMorning },
          ],
        },
        {
          id: 'news-private', tags: ['民营经济', '科技攻关'], hot: true, src: '12/23',
          title: '八部门发文：支持民企牵头量子科技、可控核聚变、AI 等国家重大攻关',
          body: '国家发改委等八部门联合印发《关于完善民营企业参与国家重大项目建设长效机制的实施方案》：严禁违法违规设置参与障碍，扩大基础设施领域重大项目参与范围，支持民营企业主动谋划发起人工智能、集成电路、具身智能、生物制造等领域重大项目，定期发布拟吸引民企参与的国家重大项目清单。',
          meta: '关键词：量子科技 · 可控核聚变 · 长效机制',
          links: [
            { label: '上观新闻 · 早读', href: U.shangguanEarly },
            { label: '央视 · 早啊！新闻来了', href: U.cctvMorning },
          ],
        },
        {
          id: 'news-export', tags: ['经贸', '出口管制'], hot: true, src: '12/23',
          title: '商务部回应美出口管制法案：如一意孤行必将坚决反制',
          body: '就美国会通过《2026 年出口管制现代化法案》，商务部表示美方泛化"国家安全"、强行切割产供链、损人害己，严重破坏国际经贸秩序，中方必将坚决采取措施予以反制；外交部同日驳斥美商务部拟阻止中国公司远程访问美数据中心 AI 算力的规则。另，中俄双边贸易额预计再创历史新高。',
          meta: '关键词：坚决反制 · 产供链 · 中俄贸易新高',
          links: [
            { label: '东方财富 · 早知天下事（国际版）', href: U.dongxi },
            { label: '腾讯新闻 · 陆家嘴早餐', href: U.luLanding },
          ],
        },
        {
          id: 'news-livelihood', tags: ['医保', '民生'], src: '12/23',
          title: '百万元"抗癌针"有了收费规范并纳入医保；长护险并入居民医保缴费',
          body: '国家医保局发布 CAR-T 细胞治疗相关医疗服务收费规范并同步纳入医保支付：瑞基奥仑赛注射液从约 130 万元/针降至不超过 30 万元。缴纳 2027 年城乡居民医保时多出的"长期护理保险"（10~40 元）是新险种而非乱收费。2027 年度个税专项附加扣除信息确认 12 月 31 日截止。',
          meta: '关键词：130 万→30 万 · 长护险 · 个税确认',
          links: [
            { label: '腾讯新闻 · 早！12-23', href: U.qqEarly },
            { label: '新华社 · 早知天下事', href: U.xinhuaEarly },
          ],
        },
        {
          id: 'news-intl', tags: ['国际', '俄乌局势'], hot: true, src: '12/23',
          title: '俄美乌拟新年后续谈三方会谈；泽连斯基与特朗普通话，盼 700 名战俘回家',
          body: '佩斯科夫表示俄方希望新年后举行新一轮俄美乌三方会谈，新年前俄美总统无通话安排；泽连斯基 22 日与特朗普通话，讨论岁末年初停火与被俘人员交换，希望让另外 700 名乌克兰人回家，并感谢美方追加防空拦截弹的决定。欧盟宣布依据 900 亿欧元贷款计划向乌克兰拨付近 100 亿欧元。库什纳则表态：只有欧俄就新安全框架达成一致后，美才考虑对乌安全保障。',
          meta: '关键词：三方谈判 · 700 名战俘 · 100 亿欧元',
          links: [
            { label: '央视 · 国际新闻早知道', href: U.intl },
            { label: '财联社 · 库什纳表态', href: U.kushner },
          ],
        },
        {
          id: 'news-weather', tags: ['寒潮', '天象'], src: '12/23',
          title: '寒潮今起影响我国大部：降温 6~10℃ 局地 12℃+；年度最大满月 12/24 压轴',
          body: '23 日至 26 日寒潮影响我国大部地区，新疆和中东部普遍降温 6~8℃，部分地区 8~10℃、局地 12℃ 以上。12 月 24 日 9 时 28 分 2026 年度最大满月压轴登场，为全年距地球最近的一次满月、视直径约 33.5 角分，23、24 两晚均适合观赏。',
          meta: '关键词：降温 12℃+ · 最大满月 · 观赏窗口两晚',
          links: [
            { label: '央视 · 早啊！新闻来了', href: U.cctvMorning },
            { label: '新华社 · 早知天下事', href: U.xinhuaEarly },
          ],
        },
      ],
    },
    {
      key: 'tech',
      lead: {
        id: 'tech-lead', tags: ['SpaceX', '星舰', '航天史'], hot: true, src: '12/23',
        title: '人类首次：星舰第 16 飞"一塔双捕"，整枚轨道级火箭被完整回收',
        body: '星舰第 16 次试飞历时约 22.5 小时：12/21 升空约 6 分半后"超级重型"助推器被发射塔捕获（第三代助推器首次回收），12/23 凌晨 3 时 45 分许飞船 S43 绕地 14 圈后俯冲翻转、被同一座塔的机械臂接住，24 颗星链 V3 卫星入轨。马斯克宣布"飞船和助推器状态良好，都将再飞"；这是人类首次完整回收一枚轨道级火箭，NASA 局长称"太空探索迈过了一道非同寻常的门槛"。明年将验证在轨推进剂加注并首飞佛罗里达。',
        takeaway: '为返程多留约 25 吨推进剂是关键改动——上个月助推器坠海的缺憾就此补上。',
        links: [
          { label: 'IT之家 · 双捕获详情', href: U.starshipITH, title: '人类首次完整回收轨道级火箭！SpaceX 星舰第 16 次试飞成功实现"双捕获"' },
          { label: '财联社 · 完整回收', href: U.starshipCls },
          { label: '腾讯新闻 · 一塔双捕全解读', href: U.starshipQQ },
        ],
      },
      cards: [
        {
          id: 'tech-ios', tags: ['苹果', '系统'], src: '12/23',
          title: '苹果推送修订版 iOS 27.4 Beta 1；Siri AI 强化口音与图片搜索',
          body: '苹果面向 iPhone、iPad 推送修订版 iOS 27.4 Beta 1 开发者预览版（12/15 版本修订完善，推测含安全更新）。iOS 27.4 首测进一步强化 Siri AI：新增澳、爱、新西兰、南非口音的可自定义表现力语音，Safari 智能搜索支持图片/文件/相机拍摄内容，并新增"询问音乐"与"询问 App Store"。',
          meta: '关键词：修订版 Beta · Siri 口音 · 图片搜索',
          links: [
            { label: 'IT之家 · iOS 27.4 修订版', href: U.ios274 },
          ],
        },
        {
          id: 'tech-chip', tags: ['半导体', '封装'], hot: true, src: '12/23',
          title: '三星携手博通启动面板级 AI 芯片封装量产；揖斐电产能订满至 2035',
          body: '三星与博通正式启动超大型矩形面板上的 AI 芯片封装量产，是双方先进封装（AVP）合作的首个实质成果；SK 海力士据悉将在硅谷建 1~5MW AI 内存验证平台；英伟达基板核心供应商揖斐电表示直至 2035 年的产能已接近订满，连未建成的新厂都算了进去。CoWoS 与先进封装仍是 AI 算力瓶颈。',
          meta: '关键词：面板级封装 · 硅谷验证平台 · 排队到 2035',
          links: [
            { label: '腾讯新闻 · 陆家嘴早餐', href: U.luLanding },
            { label: '上观新闻 · 早读', href: U.shangguanEarly },
          ],
        },
        {
          id: 'tech-ascend', tags: ['国产算力', '昇腾'], src: '12/23',
          title: '无锡首个昇腾 950DT 智能算力集群上线，瞄准国产高性能算力供给',
          body: '12 月 21 日，搭载昇腾 950DT 芯片的智能算力集群在无锡梁溪科技城数智经济产业园正式上线，作为公共算力服务平台核心工程面向 AI 产业提供国产高性能算力。同期市场消息称长江计算 31.78 亿元中标、光芯片厂商源杰再获 24.6 亿元订单，国产算力基建进入密集交付期。',
          meta: '关键词：昇腾 950DT · 公共算力平台 · 国产链交付',
          links: [
            { label: 'IT之家 · 无锡集群上线', href: U.wuxiAscend },
          ],
        },
        {
          id: 'tech-car', tags: ['智能汽车', '智能体上车'], hot: true, src: '12/23',
          title: '腾势 Z9S 预售 31.98 万起：纯电续航 1100km，智能体"迪迪虾"上车',
          body: '腾势 Z9S 开启预售 31.98 万~38.98 万元：第二代刀片电池 + 闪充实现 1100km 纯电续航、零下 30℃ 只多充 3 分钟；最大马力 1210PS、零百 2.68 秒。看点在智能化——全球首搭超级智能体"迪迪虾"与 Diva 智能伙伴，说一句"周末带家人去海边"它能规划出发时间、设导航、调车机；全系标配天神之眼 5.0。同期大众 ID. AURA L5 上市 11.49 万起，把 192 线激光雷达打到主流家轿价位。',
          meta: '关键词：1100km · 迪迪虾 · 2.68 秒',
          links: [
            { label: '量子位 · 腾势 Z9S 预售', href: U.z9s },
            { label: '凤凰汽车 · ID. AURA L5 上市', href: U.aura },
          ],
        },
        {
          id: 'tech-orbital', tags: ['太空基建', '前沿'], src: '12/23',
          title: '法国企业拟用机器人在 800 公里轨道组装模块化数据中心',
          body: '新华社驻外报道：法国企业计划利用机器人在距地面约 800 公里的太空轨道上组装模块化数据中心；配合星舰双回收把发射成本打下来，"太空数据中心"从 PPT 概念走向工程验证的路径正在清晰化。马斯克亦将 Starmind 轨道 AI 数据处理卫星网络列为星舰的关键目标之一。',
          meta: '关键词：轨道组装 · 模块化 · 星舰成本红利',
          links: [
            { label: '新华社 · 早知天下事', href: U.xinhuaEarly },
            { label: '华尔街见闻 · 星舰与太空数据中心', href: U.starshipWs },
          ],
        },
        {
          id: 'tech-security', tags: ['网络安全', '行业数据'], src: '12/23',
          title: '微软 CEO 警告 AI 大幅降低网络攻击门槛；Omdia：中国 PC 出货 Q3 同比降 9%',
          body: '微软 CEO 表示先进 AI 令发起网络攻击更快更容易；宜家等欧洲多家企业和机构接连遭网络攻击。Omdia 数据显示 2026Q3 中国大陆 PC 出货量同比下降 9%，创 2024Q1 以来最大降幅，零部件涨价拖累需求，预计 2027 年进一步下降 14%。',
          meta: '关键词：攻击门槛 · 欧洲遇袭 · PC -9%',
          links: [
            { label: '新华社 · 早知天下事', href: U.xinhuaEarly },
            { label: '腾讯新闻 · 陆家嘴早餐', href: U.luLanding },
          ],
        },
      ],
    },
    {
      key: 'ent',
      lead: {
        id: 'ent-lead', tags: ['芒果跨年', '主持阵容'], hot: true, src: '12/23',
        title: '芒果跨年官宣四波嘉宾与十人主持团：何炅汪涵领衔，谢娜缺席上热搜',
        body: '2026-2027 湖南卫视芒果 TV 跨年演唱会 12/31 19:30 落地广州南沙"跨年港"实景舞美，四波嘉宾涵盖邓超、大张伟、华晨宇、刘浩存、梁咏琪、毛不易、檀健次、谭松韵、陶喆、杨超越、张凌赫、张靓颖等；主持团为何炅、汪涵、李维嘉回归的十人阵容，谢娜与张杰均不在名单中，"谢娜缺席芒果跨年主持"登上热搜，官方暂未解释缺席原因。',
        takeaway: '2027 年恰逢湖南卫视上星三十周年，各家卫视跨年阵容"内卷"进入最后冲刺。',
        links: [
          { label: '腾讯新闻 · 第四拨嘉宾官宣', href: U.mango4 },
          { label: '扬子晚报 · 张凌赫等加盟"跨年港"', href: U.mangoYz },
          { label: '新浪娱乐 · 主持阵容热议', href: U.hejiong },
        ],
      },
      cards: [
        {
          id: 'ent-comedy', tags: ['综艺', '沈腾马丽'], hot: true, src: '12/23',
          title: '《一年一度笑声大会》定档 12/25：沈腾马丽常远"准时见面"',
          body: '爱奇艺官宣喜剧竞演综艺《一年一度笑声大会》12 月 25 日中午 12 点上线，沈腾、马丽、常远参与；预热物料里两人"一见面就互怼"。同期《拾味人间·烟火见颜》12/23 上线，嘉宾下地赶海、独自完成从食材获取到灶台烹饪的全过程。',
          meta: '关键词：12/25 上线 · 喜剧竞演 · 沈马同框',
          links: [
            { label: '新浪娱乐 · 定档信息', href: U.mali },
            { label: '爱奇艺 · 综艺上新', href: U.iqiyi },
          ],
        },
        {
          id: 'ent-gala', tags: ['跨年', '晚会'], src: '12/23',
          title: '江苏、北京卫视 2027 跨年晚会同步官宣，12/31 19:30 开跑',
          body: '爱奇艺节目单显示《江苏卫视 2027 跨年晚会》《北京卫视 2027 跨年晚会》均定档 12 月 31 日 19:30 上线，与芒果跨年同晚打擂；安徽卫视《2026 国剧盛典》与《一年一度笑声大会》也即将上线，年末屏幕进入晚会与盛典密集档。',
          meta: '关键词：12/31 19:30 · 三台打擂 · 国剧盛典',
          links: [
            { label: '爱奇艺 · 综艺频道', href: U.iqiyi },
          ],
        },
        {
          id: 'ent-sports', tags: ['体育', '乒协'], src: '12/23',
          title: '中国乒协处罚周雨：摔拍辱裁判禁赛 1 年；耐克与杜兰特终止终身合同',
          body: '全国乒乓球锦标赛男单 1/16 决赛中，周雨两次摔拍并对临场裁判出言不逊，中国乒协 12/22 发布处理决定：1 年内禁止参加中国乒协主办赛事。国际方面，耐克官方宣布与 NBA 巨星杜兰特终止 2023 年签订的终身合同，原因系其参与未来联盟合作违反条款。',
          meta: '关键词：禁赛 1 年 · 终身合同终结',
          links: [
            { label: '腾讯新闻 · 早！12-23', href: U.qqEarly },
            { label: '东方财富 · 早知天下事（国际版）', href: U.dongxi },
          ],
        },
        {
          id: 'ent-film', tags: ['影视', '电影市场'], src: '12/23',
          title: '微博之夜"压轴红毯"旧视频翻红；《流浪地球3》IMAX 特制继续预热',
          body: '话题#微博之夜压轴红毯战绩可查#下传播的沈腾、马丽、赵丽颖等七位艺人压轴登场视频实为旧红毯片段翻红；贺岁档临近，电影营销物料与二创切片成为热度主引擎，"因为一个片段看了整部电影"的二创模式持续走强。',
          meta: '关键词：旧料翻红 · 二创切片 · 贺岁档',
          links: [
            { label: '新浪娱乐 · 马丽相关快讯', href: U.mali },
          ],
        },
        {
          id: 'ent-tv', tags: ['剧集', '平台'], src: '12/23',
          title: '爱奇艺《野火少年》发起百人选拔；B 站跨年阵容延续"最美的夜"',
          body: '爱奇艺官宣综艺《野火少年》：一位顶流召集人面向全网为一部超级剧集 IP 征集主要演员，100 位少年经 100 天试炼竞演争夺 7 个演出名额；各大平台年末内容储备从晚会延伸到"选秀+剧集"联动的新玩法。',
          meta: '关键词：100 选 7 · 选秀联动 · 剧集 IP',
          links: [
            { label: '爱奇艺 · 综艺频道', href: U.iqiyi },
          ],
        },
      ],
    },
    {
      key: 'family',
      lead: {
        id: 'fam-lead', tags: ['冰雪季', '北京', '亲子'], hot: true, src: '12/23',
        title: '北京冰雪文化旅游季全面开启：10 条冰雪温泉线路 + 96 项重点活动',
        body: '2026-2027 北京冰雪文化旅游季在延庆启动，市文旅局发布 10 条冰雪温泉主题线路（延庆滑雪冰灯、副中心冰雪亲子、燕山滑雪温泉、奥园冰雪嬉戏等）并同步上线冰雪旅游地图，全市统筹 96 项重点冰雪文旅活动。"雪飞燕"上新三大地形并开放亚洲唯一的"冬奥四人雪车"；绿道冰雪地图联动 56 处冰雪资源，古北水镇 12 月面向全国游客每日投放 1 万个预约免票名额。',
        takeaway: '寒潮虽至，冰雪场馆反而进入最佳体验期——雪场普遍向新手与家庭客群倾斜服务。',
        links: [
          { label: '北京青年报 · 京华冬趣', href: U.beijingBq },
        ],
      },
      cards: [
        {
          id: 'fam-nanjing', tags: ['亲子研学', '跨年'], hot: true, src: '12/23',
          title: '南京"跨年欢乐季"上新：168 项活动 + 42 款亲子研学线路',
          body: '南京冬季文旅发布会推出六大玩法 168 项活动：栖霞山撞钟 + 无人机光影秀、大报恩寺跨年倒计时、秦淮灯会等；42 款亲子研学线路按自然科普、智能科创、文脉探寻、非遗匠造、亲子成长五大主题覆盖全年龄段，还同步推介皮肚面、鸭血粉丝汤、桂花糖芋苗组成的"南京冬日三件套"。',
          meta: '关键词：168 项活动 · 42 款研学 · 冬日三件套',
          links: [
            { label: '南京晨报 · 发布会详情', href: U.nanjingM },
            { label: '金陵晚报 · 160 余项活动', href: U.nanjingJl },
          ],
        },
        {
          id: 'fam-hlj', tags: ['冰雪', '东北遛娃'], hot: true, src: '12/23',
          title: '黑龙江冰雪矩阵上新：松花江 NPC 领玩、镜泊湖冬捕、稻乡研学',
          body: '哈尔滨第九届松花江冰雪嘉年华预计 12 月下旬开园，"雪梦冰河"NPC 领玩 + 三级"滑梯家族"是今年重头戏；牡丹江镜泊湖每日宁古塔开城仪式与悬崖瀑布跳水、冰上项目一应俱全；五常稻乡冰雪乐园把雪上撒欢和"一粒米的四季"研学配齐，堪称寒假亲子新选项。',
          meta: '关键词：NPC 领玩 · 冬捕 · 稻米研学',
          links: [
            { label: '光明网 · 黑龙江冰雪攻略', href: U.hljIce },
          ],
        },
        {
          id: 'fam-tongzhou', tags: ['北京遛娃', '冰雪乐园'], src: '12/23',
          title: '北京城市副中心三座冰雪乐园开园：雪圈滑道、雪地机甲一票畅玩',
          body: '张家湾福湾冰雪乐园（百米雪滑梯 + 冰上自行车 + 星空房围炉煮茶，营业至 2027/2/20）、临河里森林冰雪乐园（约 2 万平米、十大不限时项目含雪地机甲战车）、台湖"美羊羊"冰雪乐园相继开放，全部为家门口的平价冰雪场地，配套 900 余停车位。',
          meta: '关键词：福湾 · 临河里 · 美羊羊',
          links: [
            { label: '腾讯新闻 · 通州冰雪攻略', href: U.tongzhou },
          ],
        },
        {
          id: 'fam-zjk', tags: ['京张联动', '冰雪游'], src: '12/23',
          title: '张家口推出六条京张联动线路，198 元旅游卡畅玩京津冀蒙 120+ 景区',
          body: '张家口围绕冰雪游乐、运动、演出、实景四大板块推出 100 余项活动，六条京张联动线路串起"雪飞燕"冬奥雪道、"雪如意"跳台、蔚县打树花（1600℃ 铁水泼墙）与沽源冬捕；198 元京张体育文化旅游卡可畅玩 120 余家景区，凭登机牌还可在 221 家合作商户享 300 余项优惠。',
          meta: '关键词：六条线路 · 打树花 · 198 元卡',
          links: [
            { label: '中国侨网 · 京张冰雪线路', href: U.zjk },
          ],
        },
        {
          id: 'fam-shanxi', tags: ['文旅消费', '古建'], src: '12/23',
          title: '山西把"冷资源"做成热经济：白天看古建、傍晚滑雪、入夜泡温泉',
          body: '山西发布覆盖四大板块的新版冬日主题游线路，"山河之光"串联云冈石窟、应县木塔、佛光寺与广武、万龙白登山两大雪场及忻州温泉；太原稻田公园的"稻田雪国"带动周边餐饮民宿升温，绛北大峡谷冰瀑配 3 万平米冰雪乐园，冬季旅游从"卖雪票"转向一站式消费链。',
          meta: '关键词：山河之光 · 稻田雪国 · 冰瀑',
          links: [
            { label: '山西省政府 · 三晋冰雪消费', href: U.shanxi },
            { label: '四川新闻网 · 成都三大业态', href: U.chengdu3 },
          ],
        },
      ],
    },
  ],
  omt: {
    title: '它不会画简笔画，却拼得回千年前的彩陶',
    sub: '当 Anthropic 给 Opus 5.6 的空间理解力打上聚光灯，最动人的应用不在考场，而在博物馆库房。',
    paragraphs: [
      'Claude Opus 5.6 发布演示里最"不 AI"的一页：它从纽约大都会艺术博物馆公开馆藏的 <strong>1.6 万块古希腊彩陶残片</strong>中，一口气匹配出几十组疑似能拼回原器的千年碎片。沉睡千年的碎陶片，有望在一段提示词里重新团聚。',
      '官方强调它依然"只输出文本"、没有专门训练生图或生视频——但空间、形状与物理结构的理解已经足以盲拼 144 块无参考图的拼图（上一代五次全失败）、给 11 层摩天大楼设计 <strong>200 万个房间细节</strong>，并把"骑自行车的鹈鹕"直接渲染成一部纯代码 3D 光追短片。',
      '同步上线的 3D Builds 测试版让 CAD 小白用一句话生成齿轮联动玩具的三维模型并直接导出 3D 打印。当模型开始"理解物理世界"，考古、建筑、制造这些古老行业，可能是最先被重新照亮的那批。',
    ],
    timeline: [
      { t: '空间理解', text: '不训练生图生视频，却具备物理结构级的三维想象' },
      { t: '彩陶拼对', text: '1.6 万块残片中匹配出几十组可拼合的古希腊陶器' },
      { t: '盲拼拼图', text: '144 块无参考拼图一次成功，上代模型五次全败' },
      { t: '3D Builds', text: '一句话生成可 3D 打印的模型，CAD 门槛趋近于零' },
    ],
    eggs: [
      {
        k: '彩蛋 01 · 天上掉数据中心',
        title: '法国企业要用机器人在 800 公里轨道组装数据中心',
        body: '模块化舱段上天、机械臂在轨拼装——星舰把发射成本打下来之后，"太空算力"第一次有了工程时间表。',
        links: [{ label: '新华社 · 早知天下事', href: U.xinhuaEarly }],
      },
      {
        k: '彩蛋 02 · 年度最大满月',
        title: '12/24 上午 9:28，2026 年度最大满月压轴登场',
        body: '全年距地球最近的一次满月，视直径约 33.5 角分；23、24 两晚观感差异不大，寒潮过境恰好送来通透夜空。',
        links: [{ label: '新华社 · 早知天下事', href: U.xinhuaEarly }],
      },
      {
        k: '彩蛋 03 · 河道里的唐朝',
        title: '成都市民二江寺古桥下"挖铜钱"，官方鉴定为唐代一般文物',
        body: '文物部门提醒：捡到的唐代铜钱须在 12 月 31 日前主动上交，逾期将依法追究——热情可以有，文物不能拿。',
        links: [{ label: '腾讯新闻 · 早！12-23', href: U.qqEarly }],
      },
    ],
    links: [{ label: '新智元 · Opus 5.6 完整报道', href: U.claude56 }],
    footLeft: '来源：Anthropic 发布演示 / 新智元 · 12/23',
    footRight: '"拼回彩陶的是算法，保住文物的是规则"',
  },
  stats: [
    { value: '65 分', label: 'Opus 5.6 智能指数登顶' },
    { value: '22.5 小时', label: '星舰首次完整回收两级' },
    { value: '3.5%', label: 'WTI 油价单日涨幅' },
    { value: '42 款', label: '南京冬季亲子研学上新' },
  ],
  sources: [
    {
      title: 'AI',
      items: [
        { src: '新智元', label: 'Claude Opus/Sonnet 5.6 双发登顶', href: U.claude56 },
        { src: '21财经', label: 'GPT-Ada 与具身智能产业链', href: U.ada21 },
        { src: 'IT之家', label: '金融版 ChatGPT 接入 GPT-6.3 Astra', href: U.finGPT },
        { src: '财联社', label: 'OpenAI 为金融机构升级 ChatGPT', href: U.clsFin },
        { src: '博客园', label: 'AI 技术日报 12-23（Kimi/Cyber/宪法 v2）', href: U.aiDaily },
        { src: '腾讯新闻', label: '陆家嘴财经早餐 · Anthropic 自我改进', href: U.luLanding },
      ],
    },
    {
      title: '开发者开源',
      items: [
        { src: '猫茂', label: 'GitHub 周榜 / 月榜 2026-W52', href: U.maomuWeekly },
        { src: '猫茂', label: 'GitHub 月榜总榜', href: U.maomuMonthly },
        { src: 'GitHubPlay', label: '24 小时热门开源项目', href: U.githubplay },
        { src: '开源帮', label: 'GitHub 开源项目 30 日趋势榜', href: U.kaiyuanbang },
        { src: 'HotRepo', label: '本周 / 本月 GitHub 热榜', href: U.hotrepo },
        { src: '大喂日报', label: 'GitHub 热门项目日榜 12/23', href: U.ribao },
      ],
    },
    {
      title: '财经',
      items: [
        { src: 'Wind万得', label: '陆家嘴财经早餐 12-23', href: U.luLanding },
        { src: '央广财经', label: '央广财经早报：油价/黄金/美股', href: U.cnrMorning },
        { src: '金十数据', label: '全球财经早餐 12-23', href: U.jin10 },
        { src: '东方财富', label: '财经早餐 12-23（京东注资/ETF 爆量）', href: U.cfh },
        { src: '东方财富', label: '财经早餐（半导体/美债/外汇）', href: U.emzaocan },
        { src: '经济日报', label: '经济日报财经早餐 12-23', href: U.econMorning },
      ],
    },
    {
      title: '时事',
      items: [
        { src: '央视', label: '早啊！新闻来了 12.23', href: U.cctvMorning },
        { src: '新华社', label: '早知天下事 12.23', href: U.xinhuaEarly },
        { src: '新浪', label: '三分钟新闻早知道 12-23', href: U.sina3min },
        { src: '东方财富', label: '早知天下事（国际版）12-23', href: U.dongxi },
        { src: '腾讯新闻', label: '早！12-23（事故问责/CAR-T/乒协）', href: U.qqEarly },
        { src: '腾讯新闻', label: '看世界 · 新闻早知道', href: U.kanWorld },
        { src: '央视', label: '国际新闻早知道：俄美乌三方谈判', href: U.intl },
        { src: '财联社', label: '库什纳：美对乌安全保障的条件', href: U.kushner },
        { src: '上观新闻', label: '早读：民企重大项目建设', href: U.shangguanEarly },
      ],
    },
    {
      title: '科技',
      items: [
        { src: 'IT之家', label: '星舰第 16 飞双捕获', href: U.starshipITH },
        { src: '财联社', label: '星舰首次完整回收，两级将复飞', href: U.starshipCls },
        { src: '腾讯新闻', label: '一塔双捕全解读（800 天六捕）', href: U.starshipQQ },
        { src: '华尔街见闻', label: '星舰双回收与太空数据中心', href: U.starshipWs },
        { src: '量子位', label: '腾势 Z9S 预售：智能体"迪迪虾"上车', href: U.z9s },
        { src: '凤凰汽车', label: '大众 ID. AURA L5 上市', href: U.aura },
        { src: 'IT之家', label: 'iOS 27.4 修订版 Beta 1', href: U.ios274 },
        { src: 'IT之家', label: '无锡昇腾 950DT 算力集群上线', href: U.wuxiAscend },
        { src: 'IT之家', label: '马斯克回顾特斯拉与 SpaceX 年度成果', href: U.muskReview },
      ],
    },
    {
      title: '娱乐',
      items: [
        { src: '新浪娱乐', label: '芒果跨年主持阵容与谢娜话题', href: U.hejiong },
        { src: '腾讯新闻', label: '芒果跨年第四拨嘉宾官宣', href: U.mango4 },
        { src: '扬子晚报', label: '张凌赫等加盟"跨年港"', href: U.mangoYz },
        { src: '新浪娱乐', label: '沈腾马丽 / 笑声大会动态', href: U.mali },
        { src: '爱奇艺', label: '综艺上新：跨年晚会 / 笑声大会', href: U.iqiyi },
      ],
    },
    {
      title: '亲子旅行',
      items: [
        { src: '北京青年报', label: '北京冰雪文化旅游季 96 项活动', href: U.beijingBq },
        { src: '南京晨报', label: '南京跨年欢乐季 168 项活动', href: U.nanjingM },
        { src: '金陵晚报', label: '南京 42 款亲子研学线路', href: U.nanjingJl },
        { src: '光明网', label: '黑龙江冰雪狂欢攻略', href: U.hljIce },
        { src: '腾讯新闻', label: '通州三座冰雪乐园开园', href: U.tongzhou },
        { src: '中国侨网', label: '张家口六条京张冰雪线路', href: U.zjk },
        { src: '山西省政府', label: '山西冰雪消费与古建线路', href: U.shanxi },
        { src: '四川新闻网', label: '成都冬季文旅三大业态', href: U.chengdu3 },
      ],
    },
    {
      title: 'One More Thing',
      items: [
        { src: '新智元', label: 'Opus 5.6 空间理解与彩陶拼对', href: U.claude56 },
        { src: '新华社', label: '太空数据中心 / 年度最大满月', href: U.xinhuaEarly },
        { src: '腾讯新闻', label: '成都二江寺唐代铜钱', href: U.qqEarly },
      ],
    },
    {
      title: '其他当日收录',
      items: [
        { label: '察打一体：美批准近 135 亿美元对沙特、加拿大、英国军售', href: U.xinhuaEarly },
        { label: '欧盟与英国再推迟电动汽车关税至 2028 年底', href: U.xinhuaEarly },
        { label: '日本 2027 财年防卫预算拟首破 10 万亿日元', href: U.econMorning },
        { label: '厦门厦金大桥（福建段）海上主线桥交工验收', href: U.cctvMorning },
        { label: '"万里同归"文物追索返还成果展开幕，近 400 件回归文物亮相', href: U.sina3min },
        { label: '央行 12/25 发行 2027 年贺岁金银纪念币', href: U.econMorning },
        { label: '黄仁勋受访："犯了严重的个人错误，我 100% 回归了"', href: U.luLanding },
        { label: '美国首起 AI 训练版权集体诉讼立案（新闻周刊诉 OpenAI）', href: U.luLanding },
        { label: 'MiniMax 与四家 EDA 企业及国创中心达成战略合作', href: U.luLanding },
        { label: '10 款金融类 APP 因营销违规被互金协会点名', href: U.qqEarly },
        { label: '2027 贺岁纪念币/钞 12/22 开启预约，兑换规则优化', href: U.kanWorld },
        { label: '上海出租车新规施行，合规司机订单暴增', href: U.qqEarly },
      ],
    },
  ],
  note: '信息截至 2026 年 12 月 23 日 07:45（GMT+8）。本页为当日公开信息汇总，内容依据央视《新闻联播》、新华社、经济日报、央广财经、Wind万得及各厂商官方公告与媒体报道整理，部分数字为报道中引用的机构测算或厂商自测（如 OpenAI/Anthropic 基准成绩），具体以官方发布为准；财经内容仅为信息梳理，不构成投资建议。所有原文链接在新窗口打开。',
};
