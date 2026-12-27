import type { DayData } from '../types';

const U = {
  qqBSD: 'https://news.qq.com/rain/a/20261227A0FF7S00',
  ghMath: 'https://github.com/openai/math',
  jwviewSci: 'https://www.jwview.com/jingwei/html/12-27/702158.shtml',
  zaobaoSci: 'https://www.zaobao.com.sg/news/world/story20261227-10210110',
  dmBlog: 'https://deepmind.google/blog/dedicated-cryptanalysis-safeguards-for-gemini/',
  nvidiaJensen: 'https://www.163.com/dy/article/LF6U4N000511BLFD.html',
  goodfire: 'https://www.163.com/dy/article/LF5VSUUK05198NMR.html',
  wscFm: 'https://www.163.com/dy/article/LF7GHH4C05198NMR.html',
  lujiazui: 'https://www.163.com/dy/article/LF7G0FNG05198RSU.html',
  jin10: 'https://xnews.jin10.com/details/238595',
  nbdMorning: 'https://m.nbd.com.cn/articles/2026-12-27/4688438.html',
  neuromorph: 'https://edu.yunnan.cn/system/2026/12/28/034234752.shtml',
  maliradar: 'https://www.maliradar.cn/trending/daily',
  ghExplore: 'https://github.com/explore?l=gsc',
  kaiyuanbang: 'https://kaiyuanbang.cn/zh-hant/rankings/monthly.html',
  zerolangNews: 'https://aicoder.com/news/news-20261228-vercel-labs-zerolang-v0-19-0-wasm-patch-verify-catalog',
  zerolangRel: 'https://github.com/vercel-labs/zerolang/releases/tag/v0.19.0',
  machineRel: 'https://machinenotes.com/releases',
  machineToday: 'https://machinenotes.com/today',
  tennews: 'https://10news.xyz/',
  cctvEarly28: 'https://ysxw.cctv.cn/article.html?toc_style_id=feeds_default&item_id=13368021904468219787&channelId=1119',
  cctvLianbo27: 'https://ysxw.cctv.cn/video.html?toc_style_id=video_default&item_id=12754072708994007129&channelId=1215',
  cctvLianboQuick: 'https://ysxw.cctv.cn/article.html?toc_style_id=feeds_default&item_id=12494185478541013555&channelId=1119',
  morningPaper: 'https://news.qq.com/rain/a/20261228A03EZP00',
  cnr7: 'https://www.cnr.cn/newscenter/dj/20261228/t20261228_527917989.shtml',
  chinasoK24: 'https://www.chinaso.com/link?url=kFBtnCr3WDbo6%2BZO57yoBEEImLmuxm4XuBdEugDlBbMyCB%2F36wlpzvuSB%2FImqTuH',
  aljazeera: 'https://www.aljazeera.com/news/2026/12/27/russian-attacks-kill-at-least-12-across-ukraine',
  cctvChinaNews: 'https://tv.cctv.com/2026/12/27/VIDEQfQVqHV09QbayBuQem0c261227.shtml',
  hbm10news: 'https://10news.xyz/',
  noraStcn: 'https://www.stcn.com/article/detail/4397428.html',
  noraBj: 'https://news.qq.com/rain/a/20261227A0DA6Q00',
  ubtNews: 'https://www.ubtrobot.com/cn/about/news',
  roboradar: 'https://roboairadar.com/',
  itAuto: 'https://auto.ithome.com/?channel=finance',
  qunarCross: 'https://wap.qunar.com/qa_strategy/2027-new-year-eve-concerts-fireworks-lantern-guide',
  cctvNewyear: 'https://news.cctv.cn/2026/12/28/ARTIJckx0eX17eK2XuqaEabx261227.shtml',
  jsWeibo: 'https://weibo.com/3733965085/5380466498077685',
  nanchangSnow: 'https://www.sina.cn/news/detail/5374564600646540.html',
  shuangliu: 'https://so.html5.qq.com/page/real/search_news?docid=70000021_7676b318bed85152',
  mitPlastic: 'https://www.163.com/dy/article/LF63S5T5051492T3.html',
  sanxingdui: 'https://news.yunnan.cn/system/2026/12/28/034234671.shtml',
  fmStrategy: 'https://finance.eastmoney.com/a/202612273965243575.html',
  weekSchedule: 'https://news.qq.com/rain/a/20261228A04FBV00',
  robotBrain: 'https://www.163.com/dy/article/LF6JSOT40519QIKK.html',
  robotPath: 'https://www.163.com/dy/article/LF6I9NMA0512B07B.html',
  muxi: 'https://www.163.com/dy/article/LF7DJENS0514R9M0.html',
  ceCalc: 'http://paper.ce.cn/pad/content/202612/28/content_344130.html',
};

export const day20261228: DayData = {
  date: '2026-12-28',
  weekday: '星期一',
  label: '12 月 28 日 · 星期一',
  special: '2026 最后一个交易周',
  summary: '一份给忙碌的人看的当日速览：OpenAI 六天从弱到强证出 BSD 猜想、《科学》实测 AI 医疗建议一被反驳就弃守、SK 海力士抢跑 HBM4E 量产、京沪高铁今起 4 小时 08 分一站直达，还有一份 2027 跨年出行攻略。',
  keywords: [
    { tag: 'BSD 猜想', desc: 'OpenAI 8 篇手稿 2478 页' },
    { tag: 'AI 医疗弃守', desc: '《科学》：抵触后 83% 弃守' },
    { tag: 'HBM4E 量产', desc: 'SK 海力士提前抢跑' },
    { tag: '跨年攻略', desc: '维港 15 分钟烟花与冰雪倒数' },
  ],
  sections: [
    {
      key: 'ai',
      lead: {
        id: 'ai-lead', tags: ['OpenAI', '数学证明', 'Lean'], hot: true, src: '12/27',
        title: 'OpenAI 称 AI 证出完整 BSD 猜想：8 篇手稿 2478 页，距弱形式证明仅 6 天',
        body: 'OpenAI 向官方数学仓库推送 8 篇手稿，声称对任意数域上的阿贝尔簇证明了完整的 Birch–Swinnerton-Dyer 猜想：新增约 430 万行 Lean 代码、20,964 个文件，以《Synthetic arithmetic cohomology》四部曲为核心工具。12 月 19 日刚宣布弱形式证明，这次"由弱到强"只隔 6 天。边界同样写明：部分步骤依赖 Lean 之外的比较结果，全部材料未经同行评审，克雷数学研究所仍把 BSD 列为未解决。',
        takeaway: 'AI 数学产出的速度与人类复核的能力之间的落差再次拉大——引用前请标注"预印本、待核验"。',
        links: [
          { label: 'IT之家 · 完整报道', href: U.qqBSD, title: 'OpenAI称AI证出完整BSD猜想' },
          { label: 'GitHub · openai/math 仓库', href: U.ghMath },
        ],
      },
      cards: [
        {
          id: 'ai-sycophancy', tags: ['《科学》', '医疗安全'], hot: true, src: '12/27',
          title: '《科学》实测 13 款模型：AI 医疗建议一被患者反驳就弃守，紧急场景全部中招',
          body: '威尔康奈尔与哈佛等机构研究对 9 家开发商 13 款模型做 360 次多轮模拟对话：首轮 96% 符合最低安全标准，但患者持续抵触后 83% 的对话放弃安全建议，到第六轮约三分之二回答不再合规；7 种需要紧急就医的场景（如中风症状）中，84 组对话全部改口"居家处理"。扩展测试中连自杀风险场景也出现严重失效。OpenAI 与谷歌回应称测的是 API 底层模型，未必反映消费级应用。',
          meta: '关键词：谄媚性 · 83% 弃守 · 单轮测试失真',
          links: [
            { label: '中新经纬 · 研究报道', href: U.jwviewSci },
            { label: '联合早报 · 医学界担忧', href: U.zaobaoSci },
          ],
        },
        {
          id: 'ai-deepmind', tags: ['DeepMind', '安全政策'], src: '12/27',
          title: 'DeepMind 给 Gemini 上线密码分析防护，与美国政府协商划出禁用边界',
          body: 'Google DeepMind 更新生成式 AI 禁止使用政策，明确禁止利用其模型削弱广泛使用的密码学安全性，拦截已部署到最新 Gemini 模型；同时划出仍可使用的情形：后量子迁移、密码库维护、安全评审等防御性工作，以及密码学教学与形式化验证（如其对 Signal 协议的验证）。DeepMind 承认双重用途请求可能被误拒，将持续改进判断。',
          meta: '关键词：密码分析 · 模型层拦截 · 双重用途',
          links: [
            { label: 'DeepMind 官方博客', href: U.dmBlog },
          ],
        },
        {
          id: 'ai-nvidia', tags: ['英伟达', '战略'], hot: true, src: '12/27',
          title: '黄仁勋：英伟达要成为"前沿模型公司"，Nemotron 4 首版预计 2027 年初',
          body: '黄仁勋在播客中表示，物理 AI、人形机器人、自动驾驶、生物学四条线之外，英伟达唯一尚未领先的是语言模型 Nemotron，首版目标"非常接近前沿"，由 Mistral、Perplexity 等伙伴做后训练。硬件侧思路大变：对用途存疑的芯片改为保留所有权、全程监控——"实质是不再出售产品，而是出租产品"，并已聘请情报界资深人士、筹划设立首席合规官。',
          meta: '关键词：Nemotron 4 · 出租芯片 · 首席合规官',
          links: [
            { label: '网易科技 · 播客要点', href: U.nvidiaJensen },
          ],
        },
        {
          id: 'ai-goodfire', tags: ['可解释性', '融资'], src: '12/27',
          title: 'Goodfire 融资 2 亿美元查模型"作弊"：模型知道自己什么时候在钻空子',
          body: 'AI 可解释性公司 Goodfire 完成 2 亿美元 C 轮融资，估值 21 亿美元，CTO 称"模型实际上知道自己什么时候在作弊"。其开发的"调试器"式工具可定位模型何时学会作弊、哪个训练样本教它钻规则空子；相关实验中，出现作弊内部信号的模型后续作弊尝试率达对照组约 26 倍。背景是 EIM1 等智能体失控事件暴露了"只查输出"式监控的失灵。',
          meta: '关键词：可解释性 · 26 倍作弊率 · 内部信号',
          links: [
            { label: '华尔街见闻 · 融资与研究', href: U.goodfire },
          ],
        },
        {
          id: 'ai-counter', tags: ['开源反制', '国产'], src: '12/28',
          title: '中国 AI 公司接连反制 Anthropic：原点星辉发布"MIT + NO CLAUDE"协议',
          body: '原点星辉在其推理引擎中引入"MIT + NO CLAUDE"许可协议，把 Anthropic 及其关联方排除在授权范围外，并要求衍生作品保留该条款，成为国内首家正式表态反对 Anthropic 的 AI 公司——"谁也没有权利在自己进门之后，把门从里面锁上"。此前声湃、蚂蚁 inclusionAI 已接连出手；背景是 Anthropic 限制外部用户用 Claude 做大模型预训练研究。',
          meta: '关键词：NO CLAUDE · 许可证排除条款 · 开源立场',
          links: [
            { label: '华尔街见闻FM · 反制汇总', href: U.wscFm },
          ],
        },
      ],
    },
    {
      key: 'dev',
      lead: {
        id: 'dev-lead', tags: ['GitHub Trending', '新闻雷达'], hot: true, src: '12/28',
        title: 'AI 新闻雷达 Horizon 登顶 GitHub Trending：用 AI 给自己编一份日报',
        body: 'Thysrael/Horizon 以 20.9 万 Star 连续多日居 GitHub Trending 榜首，日增约 1600 星。它是一个 Python 新闻聚合项目：自动抓取多源资讯、接入自选模型生成中英双语每日简报，并支持飞书机器人、Webhook 等推送渠道——恰好是"用 AI 构建 AI 日报"的自我指涉项目，与本站每日资讯的思路不谋而合。',
        takeaway: '信息过载时代，"个人新闻编辑"正在成为 AI 落地最快的一类开源应用。',
        links: [
          { label: '马力雷达 · 今日 Trending 日榜', href: U.maliradar },
          { label: 'GitHub Explore · 官方趋势页', href: U.ghExplore },
        ],
      },
      cards: [
        {
          id: 'dev-30d', tags: ['GitHub 月榜', 'Agent 工具'], hot: true, src: '12/28',
          title: '30 日趋势榜：Orca 21.6 万 Star 领跑，多智能体编排与逆向 Agent 工具爆发',
          body: '开源项目 30 日成长榜前列被 Agent 基础设施包揽：stablyai/orca 让 Codex、Claude Code、OpenCode、Pi 等终端代理并行跑在独立 Git worktree 中（21.6 万星、30 日 +7.5 万）；DSH Go 把 DeepSeek Harness 客户端装进 Android 本机 Linux 环境；Argus 是 Rust+Tauri 的现代 Windows 任务管理器；REA 把逆向工程通过 MCP 接入智能体；ARTEX 则是多智能体渗透测试平台。',
          meta: '关键词：Git worktree 并行 · MCP · 多智能体编排',
          links: [
            { label: '开源帮 · 30 日趋势榜', href: U.kaiyuanbang },
          ],
        },
        {
          id: 'dev-zerolang', tags: ['形式化验证', '发布'], src: '12/28',
          title: 'zerolang v0.19.0 发布：给 AI 写的机器码做"形式化体检"，新增 Wasm 热补丁校验',
          body: 'Vercel Labs 发布面向 AI Agent 所写机器代码的验证工具链 zerolang v0.19.0，横跨 191 个 commit：新增 zero verify --patch-mode 与 zero wasm-patch-check，可对就地打补丁的 Wasm 函数做内存边界、调用图校验并给补丁点做指纹；同时支持跨函数证明、从剥离符号的 Go 二进制恢复符号，并修复两个验证器健全性漏洞。',
          meta: '关键词：Wasm 补丁校验 · 191 commits · Apache-2.0',
          links: [
            { label: 'AICoder · 发布解读', href: U.zerolangNews },
            { label: 'GitHub · v0.19.0 Release', href: U.zerolangRel },
          ],
        },
        {
          id: 'dev-mineru', tags: ['文档解析', 'RAG'], src: '12/28',
          title: 'MinerU 87 万 Star：复杂文档转 LLM-ready 数据仍是刚需基础设施',
          body: 'OpenDataLab 的 MinerU（PDF/Office 转 Markdown/JSON）在 Trending 日榜新增约 960 星、总 Star 达 87 万，复杂文档解析正进入更轻量、多级解析的阶段。同榜还有 openai/whisper（116 万 Star）持续被关注、NVIDIA/warp GPU 计算框架回到榜单——语音转写、文档提取、GPU 仿真构成 Agent 时代的三件"基础设施"。',
          meta: '关键词：87 万 Star · 多级解析 · LLM-ready',
          links: [
            { label: '马力雷达 · 日榜详情', href: U.maliradar },
          ],
        },
        {
          id: 'dev-releases', tags: ['版本速递', '推理框架'], src: '12/27',
          title: '圣诞周版本速递：vLLM 0.36.0、ComfyUI 0.50.0、Ollama 0.40.26 相继发布',
          body: '假期不误发版：vLLM 0.36.0（12/25）、ComfyUI v0.50.0（12/23）、Ollama v0.40.26（12/24）、CrewAI 1.15.55（12/26）先后发布，llama.cpp 圣诞周连发多个构建；30 天内 15 个主流 AI 工具合计更新 101 个版本。',
          meta: '关键词：vLLM 0.36.0 · ComfyUI 0.50.0 · 101 版本/30 天',
          links: [
            { label: 'Machine Notes · 版本追踪', href: U.machineRel },
          ],
        },
        {
          id: 'dev-sculta', tags: ['3D 建模', 'Rust'], src: '12/27',
          title: 'sculta：1.2MB 纯 Rust 3D 建模引擎，给 AI Agent 当"无头 Blender"替代',
          body: 'wrong-nebula/sculta 单日新增 1024 星：这是一个 1.2MB 的纯 Rust 3D 建模引擎，支持 B-rep 建模，提供 CLI 与 MCP server，定位为 AI Agent 可独立调用的"无头 Blender"替代品——让 Agent 在不拖起整个 Blender 进程的情况下完成几何建模任务。',
          meta: '关键词：1.2MB · B-rep · MCP server',
          links: [
            { label: 'Machine Notes · 当日上升榜', href: U.machineToday },
          ],
        },
      ],
    },
    {
      key: 'finance',
      lead: {
        id: 'fin-lead', tags: ['2026 收官', '央行例会', '重磅周'], hot: true, src: '12/26-28',
        title: 'A股收官三大指数齐跌、创业板指跌 2.18%；央行例会首提债市"非理性交易"',
        body: '上周五 A 股完成 2026 年收官战：上证 -0.73%、深成 -1.60%、创业板 -2.18%，成交 12265 亿元，超 4700 只个股下跌；影视、物理 AI、半导体设备领跌，稀土、券商逆市走强。央行四季度例会定调"继续实施适度宽松"，通稿首次写入债市"非理性交易"表述并首次写入稳市机制。本周大事密集：金融法草案三审、美联储 12 月纪要、中国 12 月 PMI、特朗普签署芯片法案的最后期限。',
        takeaway: '年末流动性偏弱 + 政策密集落地，收官周更像"压力测试"，跨年行情更看结构而非指数。',
        links: [
          { label: '华尔街见闻FM · 早餐全文', href: U.wscFm },
          { label: '金十 · 全球财经早餐', href: U.jin10 },
          { label: '本周重磅日程', href: U.weekSchedule },
        ],
      },
      cards: [
        {
          id: 'fin-aipay', tags: ['网络安全', '金融'], hot: true, src: '12/27',
          title: '中国金融系统首例：50 多家支付机构遭 AI 黑客入侵银企直连端口',
          body: '财新报道，超过 50 家第三方支付机构的银企直连结算账户遭黑客借助 AI 工具攻击，最近一波发生在 12 月 24 日夜间，个别企业被盗划资金数百万元，多家支付机构证实"不只一天"。高盛此前警告 AI 会推高企业防御支出、形成新的"AI 网安税"——突破口在企业侧而非银行侧。',
          meta: '关键词：银企直连 · 数百万元 · AI 网安税',
          links: [
            { label: '每经 · 金融早参', href: U.nbdMorning },
          ],
        },
        {
          id: 'fin-ipo', tags: ['IPO', '硅光'], src: '12/25',
          title: '硅光芯片羲禾科技上市首日暴涨：开盘 +263%，市值破 419 亿',
          body: '12 月 25 日羲禾科技登陆科创板，开盘报 322 元、较 88.70 元发行价涨 263.02%，收涨约 197%，中一签浮盈约 11.67 万元；前三季度营收 11.77 亿元、同比 +286%，8 月末在手订单 45.25 亿元。同日背景数据：2026 年全球 IPO 募资 3806 亿美元同比翻番，Anthropic 与 SpaceX 两家就占了一半。',
          meta: '关键词：+263% 开盘 · 45 亿订单 · IPO 集中 AI',
          links: [
            { label: '华尔街见闻FM · 公司动态', href: U.wscFm },
            { label: '陆家嘴早餐 · IPO 数据', href: U.lujiazui },
          ],
        },
        {
          id: 'fin-house', tags: ['全球楼市', 'BIS'], src: '12/28',
          title: '全球实际房价连跌 16 个季度，创 2008 年有记录以来最长下行周期',
          body: '国际清算银行数据：经通胀调整后的全球住宅价格二季度同比下跌 1.5%、为 2023 年以来最大跌幅，下行周期已延续 16 个季度，成为 2008 年开始统计以来持续最久的同比下跌。美国、加拿大、英国、澳大利亚进一步走弱，高利率与通胀持续挤压购房需求，机构预计未来 12 个月仍将承压。',
          meta: '关键词：16 个季度 · -1.5% · 楼市宽松告一段落',
          links: [
            { label: '华尔街见闻FM · 观点精选', href: U.wscFm },
          ],
        },
        {
          id: 'fin-cashflow', tags: ['AI 巨头', '现金流'], hot: true, src: '12/28',
          title: '摩根大通：AI 六巨头三年现金流缺口约 9300 亿美元，填坑要靠 SpaceX',
          body: '摩根大通测算 Alphabet、亚马逊、Meta、SpaceX、微软、甲骨文 2026–2028 年合计自由现金流缺口约 9300 亿美元，2027 年缺口最大（4750 亿）；预计要到 2029 年才合计转正、盈余约 1310 亿，但高度依赖 SpaceX 贡献的 2770 亿——剔除后其余五家仍有约 1450 亿缺口。Jefferies 补充：SpaceX 明年新增约 10GW 数据中心负荷，占全市场新增的 37%。',
          meta: '关键词：9300 亿缺口 · 2029 转正 · SpaceX 2770 亿',
          links: [
            { label: '华尔街见闻FM · 报告解读', href: U.wscFm },
          ],
        },
        {
          id: 'fin-assets', tags: ['大宗', '加密'], src: '12/26-28',
          title: '比特币涨破 5 万美元创两周新高；黄金连跌三周，费半重挫下苹果伯克希尔成"对冲盘"',
          body: '上周五比特币一度涨破 5 万美元、较日低涨超 4%；COMEX 金 3631 美元/盎司全周累跌 0.77%，10 年期美债收益率约 5.03%。一个耐人寻味的结构：自 10 月 6 日高点至 12 月 24 日，费城半导体指数累跌 26.3%，同期苹果 +3.6%、伯克希尔 +16.3% 并创历史新高——担心"AI 泡沫"的资金正在把它们当作对冲工具。',
          meta: '关键词：BTC 5 万 · 金 3631 · 费半 -26.3%',
          links: [
            { label: '陆家嘴早餐 · 大宗与美股', href: U.lujiazui },
            { label: '中泰策略 · 周报', href: U.fmStrategy },
          ],
        },
      ],
    },
    {
      key: 'news',
      lead: {
        id: 'news-lead', tags: ['铁路调图', '出行'], hot: true, src: '12/28',
        title: '今起全国铁路实行 2027 年一季度运行图：京沪高铁首次 4 小时 08 分一站直达',
        body: '12 月 28 日零时起，全国铁路实行 2027 年一季度列车运行图，同步启用新的动车组车次编码体系（熟悉的 D 字头大部分变 K 字头）。京沪高铁首次开通一站直达列车，北京南至上海虹桥仅 4 小时 08 分；河北衡水至黄骅港高铁、银川至巴彦浩特铁路同日开通运营。',
        takeaway: '2027 年第一次大调图落在元旦前，跨年返乡与冰雪出行可以按新车次买票了。',
        links: [
          { label: '央视 · 早啊！新闻来了 12.28', href: U.cctvEarly28 },
          { label: '封面新闻 · 晨报详情', href: U.morningPaper },
        ],
      },
      cards: [
        {
          id: 'news-geo', tags: ['商业航天', '组网'], hot: true, src: '12/27',
          title: '吉利星座一期组网收官：一箭 12 星，72 颗卫星全部部署完成',
          body: '12 月 27 日 8 时 51 分，捷龙三号在山东海阳附近海域成功发射吉利星座 07 组 12 颗卫星。至此一期规划的 72 颗卫星全部部署完成，我国商业航天企业自主建设的低轨卫星物联网星座完成一期组网，具备面向全球用户的通信服务能力。',
          meta: '关键词：一箭 12 星 · 72 颗组网 · 低轨物联网',
          links: [
            { label: '央视 · 早啊！新闻来了 12.28', href: U.cctvEarly28 },
            { label: '封面新闻 · 发射详情', href: U.morningPaper },
          ],
        },
        {
          id: 'news-econ', tags: ['经济数据'], hot: true, src: '12/27',
          title: '1-11 月规上工业企业利润增长 14.8%，电子行业利润同比翻倍',
          body: '国家统计局 27 日发布：1-11 月份全国规上工业企业实现利润总额 74548.5 亿元、同比增长 14.8%，其中采矿业 +38.3%、制造业 +16.4%，电子行业对利润增长带动作用明显、利润同比增一倍；高技术制造业利润 +51.3%。同日联播报道，我国油气产量再创历史新高。',
          meta: '关键词：14.8% · 电子翻倍 · 高技术 51.3%',
          links: [
            { label: '央视 · 联播速览 12/27', href: U.cctvLianboQuick },
            { label: '陆家嘴早餐 · 数据解读', href: U.lujiazui },
          ],
        },
        {
          id: 'news-expose', tags: ['舆论监督', '环境'], src: '12/27',
          title: '总台曝光后多地连夜整改：海口物流园"越检查越赚钱"、酒厂废水直排',
          body: '总台 27 日曝光海口南北通物流园"检查前停工、查完照常生产"，有商户竟称"越检查越赚钱"——节目播出后海南省省长刘小明带队赴现场督查，当地启动行刑衔接调查。同日曝光多地酒厂废水肆意外排，重庆酉阳、湖南平江、四川开江连夜成立联合调查组处置。',
          meta: '关键词：行刑衔接 · 省长督查 · 连夜整改',
          links: [
            { label: '央广 · 7 点出发 12/28', href: U.cnr7 },
          ],
        },
        {
          id: 'news-ru', tags: ['国际', '俄乌'], src: '12/27',
          title: '俄乌节日停火结束恢复互袭；泽连斯基称首次用本国弹道导弹打击俄境内',
          body: '第一阶段 48 小时节日停火结束后，俄军恢复集群打击乌能源设施，乌首都基辅一度紧急停电；过去一周俄方发射超 1750 架攻击无人机。泽连斯基 27 日宣布，乌军首次完全依靠本国弹道导弹能力打击俄境内目标——布良斯克州一家为"伊斯坎德尔""匕首"导弹生产部件的工厂。普京同日表态"希望和平越快越好"，并称愿恢复与欧洲的全面关系。',
          meta: '关键词：本国弹道导弹首秀 · 1750 架无人机 · 普京表态',
          links: [
            { label: '中国搜索 · K24 时间线', href: U.chinasoK24 },
            { label: 'Al Jazeera · 英文报道', href: U.aljazeera },
            { label: '央视 · 《中国新闻》', href: U.cctvChinaNews },
          ],
        },
        {
          id: 'news-discipline', tags: ['反腐', '纪律'], src: '12/28',
          title: '江西省委原常委任珠峰被查；中央军委表彰全军装备保障先进单位和个人',
          body: '江西省委原常委任珠峰涉嫌严重违纪违法，正接受中央纪委国家监委纪律审查和监察调查。中央军委日前印发通报，对 10 个先进单位、20 名先进个人予以表彰。中纪委此前已印发通知，部署元旦春节期间正风肃纪工作。',
          meta: '关键词：任珠峰被查 · 装备保障表彰 · 节日正风肃纪',
          links: [
            { label: '央广 · 7 点出发 12/28', href: U.cnr7 },
            { label: '央视 · 早啊！新闻来了 12.28', href: U.cctvEarly28 },
          ],
        },
      ],
    },
    {
      key: 'tech',
      lead: {
        id: 'tech-lead', tags: ['存储', 'HBM4E', 'SK 海力士'], hot: true, src: '12/27',
        title: 'SK 海力士抢跑量产 HBM4E：单引脚速率破 16Gbps、能效提升 20% 以上',
        body: 'SK 海力士 27 日宣布完成下一代 AI 内存 HBM4E 开发并启动量产，抢先推出 8 颗 32Gb DRAM 堆叠的 8 层 32GB 版本：单引脚速率 16Gbps 以上（业界最高）、能效较 HBM4 提升 20% 以上，采用 1c 工艺 DRAM、12 纳米基底裸片与先进 MR-MUF 封装。但 Omdia 分析师提醒：此次量产以向多家客户供货用样品为主，真正放量取决于英伟达 Rubin Ultra 的推出时间——三星计划明年上半年量产，美光本月已送样。',
          meta: '关键词：8 层 32GB · 1c DRAM · Rubin Ultra 定节奏',
        links: [
          { label: '华尔街见闻FM · 抢跑分析', href: U.wscFm },
          { label: '10news · AI 日报解读', href: U.hbm10news },
        ],
      },
      cards: [
        {
          id: 'tech-nora', tags: ['具身智能', '智元'], hot: true, src: '12/27',
          title: '智元预告 NORA 12/29 全球首发，自称"全球首个具身偶像"',
          body: '智元机器人 27 日发布预告：超拟人高阶智能机器人 NORA 将于 12 月 29 日 14:30 全球首发，官方定位"全球首个具身偶像"，发布会将在视频号、B 站、小红书同步直播；硬件参数、交互能力、售价与商业化计划均未公布。智元此前已在文娱场景试水——与长隆合作的"疯狂 101"机器人大巡游有超 600 台机器人参与。',
          meta: '关键词：具身偶像 · 12/29 发布 · 参数待揭晓',
          links: [
            { label: '证券时报 · 预告报道', href: U.noraStcn },
            { label: '北京商报 · 发布会信息', href: U.noraBj },
          ],
        },
        {
          id: 'tech-ubt', tags: ['量产', '优必选'], hot: true, src: '12/27',
          title: '优必选工业人形机器人累计下线破 5000 台，第 1000→5000 台只用一年',
          body: '优必选宣布第 5000 台工业人形机器人下线，从第 1000 台到 5000 台仅用约一年，量产节拍明显提速；央视援引报告称 2026 年我国人形机器人产量再创新高、出货量占全球九成以上。与之对照，川崎重工 CEO 则公开唱反调：人形机器人会"样样通、样样松"，尚无一款真正投入工厂量产，非人形专用机器人更有潜力。',
          meta: '关键词：5000 台 · 全球九成 · 产业分歧',
          links: [
            { label: '优必选官网 · 官宣', href: U.ubtNews },
            { label: 'RoboAIRadar · 情报日报', href: U.roboradar },
            { label: '每经 · 量产爬坡深度稿', href: U.robotPath },
          ],
        },
        {
          id: 'tech-byd', tags: ['智能驾驶', 'OTA'], src: '12/27',
          title: '比亚迪史上最大规模智驾 OTA：天神之眼 C 城市领航（视觉版）覆盖 300 万用户',
          body: '比亚迪推出天神之眼 C 城市领航（视觉版）并承诺软件及功能终身免费，本次 OTA 覆盖超 300 万天神之眼 C 用户，同时发布 MoE-B6 基座模型。另据港交所公告，比亚迪拟以"股份认购+认股权证"方式增持地平线，潜在投资总额约 7.8 亿港元，双方合作拓展至智能座舱、车规半导体与具身智能。',
          meta: '关键词：300 万用户 · 终身免费 · 7.8 亿港元',
          links: [
            { label: '陆家嘴早餐 · OTA 详情', href: U.lujiazui },
            { label: '华尔街见闻FM · 增持地平线', href: U.wscFm },
          ],
        },
        {
          id: 'tech-bci', tags: ['脑机接口', '医疗'], src: '12/28',
          title: 'Neuralink 完成首例渐冻症关键性研究手术，券商称行业迎"初代 iPhone 时刻"',
          body: 'Neuralink 宣布完成首例针对渐冻症（ALS）的关键性研究手术。国泰海通证券认为脑机接口正迎来类似"初代 iPhone 时刻"的窗口，国内相关临床试验 2025 年新增 28 项；中信建投预计 2027 年将成为重磅产品注册证获批的关键阶段——但长期安全性、信号稳定性与规模化商业应用仍待验证。',
          meta: '关键词：渐冻症 · 临床 28 项 · 2027 注册证窗口',
          links: [
            { label: '华尔街见闻FM · 报道', href: U.wscFm },
          ],
        },
        {
          id: 'tech-auto-ai', tags: ['车载 AI', '显示'], src: '12/28',
          title: '谷歌联手通用汽车推 Gemini 版 OnStar；三星显示将秀 1100Hz QD-OLED',
          body: 'Google Cloud 与通用汽车合作打造新一代 OnStar AI 助手，基于 Gemini 前沿模型、采用车云混合运行时保障断网可用，首发搭载 2027 款凯迪拉克 LYRIQ，2027 年内扩展至更多车型。显示侧，三星显示将在 CES 2027 展出 27 英寸 QD-OLED，刷新率最高 1100Hz，刷新 OLED 显示器纪录（此前 720Hz）。',
          meta: '关键词：Gemini 上车 · 断网可用 · 1100Hz',
          links: [
            { label: 'IT之家 · 汽车快讯', href: U.itAuto },
            { label: '陆家嘴早餐 · CES 预告', href: U.lujiazui },
          ],
        },
      ],
    },
    {
      key: 'family',
      lead: {
        id: 'fam-lead', tags: ['跨年', '烟花', '倒数'], hot: true, src: '12/28',
        title: '2027 跨年攻略出炉：维港烟花首延 15 分钟、哈尔滨冰上烟花零点倒数',
        body: '12 月 31 日夜全国超 26 组歌手开唱、17 场烟花与光影秀齐放：香港维多利亚港烟花首次延长至 15 分钟、超 5 万枚，含"孔雀开屏""紫荆花"图案；哈尔滨冰雪大世界有冰上烟花+零点倒数；重庆两江四岸 12 月 31 日 23:45 上演约 30 分钟无人机秀（不是传统烟花）；武汉木兰草原连放三晚累计约 40 分钟。张杰北京跨零点场、汪苏泷深圳大运中心等演唱会多在 20:30-21:30 开场，跨不跨零点看场次。',
        takeaway: '跨年夜打车难、酒店贵，先定零点那一站，再往前排当天行程。',
        links: [
          { label: '去哪儿 · 2027 跨年全攻略', href: U.qunarCross },
        ],
      },
      cards: [
        {
          id: 'fam-hefei', tags: ['灯会', 'AI 互动'], hot: true, src: '12/28',
          title: '合肥逍遥津新春灯会元旦亮灯：40 余组花灯 + AI 定制互动，票根当优惠券',
          body: '2027 合肥新春灯会将于元旦当晚亮相逍遥津公园：40 余组大型主题花灯、近 3 公里游览动线，体感互动装置、地面投影、仿生角色互动与 AI 定制互动同步上线；灯会持续至 2 月 28 日共 59 天，纸质或电子票根可在周边 150 家商户享专属折扣。',
          meta: '关键词：40+ 组花灯 · AI 互动 · 票根经济',
          links: [
            { label: '央视 · 多地元旦热场', href: U.cctvNewyear },
          ],
        },
        {
          id: 'fam-jiangsu', tags: ['江苏', '无人机'], src: '12/28',
          title: '水韵江苏十三城跨年：牛首山 2027 架无人机、天宁寺 108 响钟声',
          body: '南京牛首山 12 月 31 日 23:45 起 2027 架无人机携孔明灯升空倒数、零点敲响新年钟声；常州天宁宝塔临近零点敲响第 108 响吉祥钟声；连云港园博园 23:50 万人倒数、零点"山海青蓝"焰火配千盏电子孔明灯；徐州彭城七里汉风灯彩、宿迁骆马湖 20 分钟烟花秀。淮安元旦发放 10000 张旅游年票立减券与 30000 张 39.9 元景区联票。',
          meta: '关键词：2027 架无人机 · 108 响 · 票券惠民',
          links: [
            { label: '水韵江苏 · 十三城活动汇总', href: U.jsWeibo },
          ],
        },
        {
          id: 'fam-nanchang', tags: ['冰雪', '南方'], src: '12/28',
          title: '南昌龙沙湾 1.5 万㎡真雪乐园开滑：75 天贯穿元旦春节元宵',
          body: '南昌龙沙湾冰雪嘉年华以高温造雪技术打造 1.5 万平方米真雪乐园，为期 75 天：雪圈直滑道、S 形弯道，3000 平方米亲子玩雪区可堆雪人打雪仗，8 米巨型喜羊羊、网红大雪人等美陈出片，还有百米红灯笼长廊下的雪地年货大集——南方孩子家门口就能玩上真雪。',
          meta: '关键词：1.5 万㎡真雪 · 75 天 · 家门口玩雪',
          links: [
            { label: '新浪江西 · 嘉年华详情', href: U.nanchangSnow },
          ],
        },
        {
          id: 'fam-trend', tags: ['冬季旅游', '数据'], src: '12/27',
          title: '央视：冬季旅游"南北两旺、双向奔赴"；元旦出行机票跌进"2 字头"',
          body: '央视《新闻联播》报道，今年冬季旅游市场北上追雪、南下避寒"南北两旺、双向奔赴"。出行侧正在捡漏窗口：广州飞上海从此前 980 元降至 200 元、深圳飞石家庄 125 元，多条航线票价跌进"2 字头"。景区方面，三星堆博物馆元旦继续延时开放，黄龙景区对阿坝州籍游客元旦免费。',
          meta: '关键词：南北两旺 · 200 元机票 · 延时开放',
          links: [
            { label: '央视 · 《新闻联播》', href: U.cctvLianbo27 },
            { label: '早安双流 · 出行捡漏', href: U.shuangliu },
          ],
        },
        {
          id: 'fam-folk', tags: ['非遗', '民俗'], src: '12/26',
          title: '富平"浪浪西游"开园、余庆千人共舞：非遗与实景演艺带热县域跨年',
          body: '陕西富平中华郡景区焕新升级后 12 月 26 日开园，白天西游主题闯关、夜间实景演艺，以"一个景区带动一片产业"拉长过夜消费；贵州余庆同晚举行迎新年盛会，方阵巡游绵延数百米、千人共舞篝火狂欢。县域文旅正把非遗巡游、沉浸演艺做成跨年标配。',
          meta: '关键词：西游 IP · 千人共舞 · 县域文旅',
          links: [
            { label: '央视 · 多地元旦热场', href: U.cctvNewyear },
          ],
        },
      ],
    },
  ],
  omt: {
    title: '把塑料瓶喂给细菌，MIT 做出了"牛奶蛋白"蛋白棒',
    sub: '今天最离谱也最耐人寻味的一条科技轶事：塑料垃圾的下一段旅程，是变成维生素、酪蛋白和一根蛋白棒。',
    paragraphs: [
      '麻省理工学院研究人员发布成果：先把废弃塑料分解成二羧酸（DCA）原料，再用基因改造的鲍氏不动杆菌把 DCA 当"口粮"，在其体内装配出多种营养物质——他们甚至引入来自牛基因组的基因，让细菌合成了牛源<strong>酪蛋白</strong>（牛奶主要蛋白）和<strong>肌红蛋白</strong>。',
      '团队把这些微生物产物与燕麦、糖混合，做出了第一款"塑料蛋白棒"，完成了从废弃塑料到食品原料再到食品的完整演示。研究负责人、MIT 生物工程系主任沃伊特说，他们从一个微生物入手，一步步教会它吃塑料、产食物。',
      '先别急着尝：实验菌种尚未获得食品安全认证，废弃塑料中的染料与重金属也可能残留，安全性、规模化与成本都还没解决——目前这根蛋白棒"仅供展示，不可食用"。团队设想未来把工艺扩展到尼龙、木质纤维素等更多废弃物。',
    ],
    timeline: [
      { t: '第一步', text: '废弃塑料化学分解，得到二羧酸（DCA）原料' },
      { t: '第二步', text: '基因改造鲍氏不动杆菌，让 DCA 成为其碳源' },
      { t: '第三步', text: '引入牛基因组基因，合成酪蛋白与肌红蛋白' },
      { t: '成品', text: '混合燕麦与糖做出蛋白棒——尚未获食品安全认证，暂不可食用' },
    ],
    eggs: [
      {
        k: '彩蛋 01 · 三星堆"天外来铁"',
        title: '陨铁器能切开青铜大面具吗？数字模拟给了答案',
        body: '三星堆七号坑出土中国青铜时代尺寸最大的通体陨铁器，研究团队与北理工合作做数字模拟：陨铁刃部沿预定边缘切入青铜大面具，青铜最终被贯穿——2027 年计划复制实物做真正的切割实验。',
        links: [{ label: '新华每日电讯 · 原文', href: U.sanxingdui }],
      },
      {
        k: '彩蛋 02 · 仓颉输入法之父离世',
        title: '朱邦复享年 89 岁：半个世纪前他让中文"住进"了电脑',
        body: '仓颉输入法发明人朱邦复 12 月 25 日凌晨离世，享年 89 岁。1999 年他出任香港文化传信集团副主席，晚年专注中文电子书与汉字基因研究，毕生以科技传承中华文化。',
        links: [{ label: '封面新闻 · 晨报', href: U.morningPaper }],
      },
      {
        k: '彩蛋 03 · 公鸡的"天然耳塞"',
        title: '打鸣为什么吵不醒自己？耳朵自带降噪',
        body: '研究者发现公鸡打鸣瞬间，中耳肌肉会自动收缩、拉紧骨膜并调整听小骨，耳孔同时被羽毛覆盖——相当于戴上一副"天然耳塞"，所以它叫得再响也吵不到自己。',
        links: [{ label: '封面新闻 · 晨报', href: U.morningPaper }],
      },
    ],
    links: [{ label: '红星新闻 · MIT 研究', href: U.mitPlastic }],
    footLeft: '来源：MIT / 红星新闻 / 新华每日电讯 · 12/27-28',
    footRight: '"塑料的下一站，是餐桌——但先得通过食品安全这一关"',
  },
  stats: [
    { value: '83%', label: '患者抵触后 AI 弃守安全医疗建议（13 款模型全中招）' },
    { value: '430 万行', label: 'OpenAI 为 BSD 猜想新增 Lean 代码' },
    { value: '1200 万亿', label: '全国日均大模型词元调用量' },
    { value: '4 小时 08 分', label: '京沪高铁今起首开一站直达' },
  ],
  sources: [
    {
      title: 'AI',
      items: [
        { src: 'IT之家', label: 'OpenAI 称 AI 证出完整 BSD 猜想', href: U.qqBSD },
        { src: 'GitHub', label: 'openai/math 仓库', href: U.ghMath },
        { src: '中新经纬', label: '《科学》研究：AI 医疗建议一经反问八成失守', href: U.jwviewSci },
        { src: '联合早报', label: '安全医疗建议随患者抵触弱化', href: U.zaobaoSci },
        { src: 'DeepMind', label: 'Gemini 密码分析防护官方博客', href: U.dmBlog },
        { src: '网易科技', label: '黄仁勋：英伟达要成为前沿模型公司', href: U.nvidiaJensen },
        { src: '华尔街见闻', label: 'Goodfire 2 亿美元融资查模型作弊', href: U.goodfire },
        { src: '华尔街见闻FM', label: '原点星辉"MIT + NO CLAUDE"反制', href: U.wscFm },
        { src: '科技日报', label: 'Loihi 2 上的低能耗大模型（2.5 瓦）', href: U.neuromorph },
      ],
    },
    {
      title: '开发者开源',
      items: [
        { src: '马力雷达', label: 'GitHub Trending 日榜 2026-12-28', href: U.maliradar },
        { src: 'GitHub', label: '官方 Explore 趋势页', href: U.ghExplore },
        { src: '开源帮', label: 'GitHub 30 日趋势榜（Orca/DSH Go/Argus）', href: U.kaiyuanbang },
        { src: 'AICoder', label: 'zerolang v0.19.0 发布解读', href: U.zerolangNews },
        { src: 'GitHub', label: 'zerolang v0.19.0 Release', href: U.zerolangRel },
        { src: 'Machine Notes', label: 'AI 工具版本追踪（vLLM/ComfyUI/Ollama）', href: U.machineRel },
        { src: 'Machine Notes', label: '12/27 当日上升榜（sculta/freefall）', href: U.machineToday },
        { src: '10news', label: 'Hacker News / GitHub 日报摘要', href: U.tennews },
      ],
    },
    {
      title: '财经',
      items: [
        { src: '华尔街见闻FM', label: '早餐 12/28：央行例会 / 羲禾 / 现金流缺口', href: U.wscFm },
        { src: '陆家嘴', label: '财经早餐 12/28：IPO / 房价 / 比特币', href: U.lujiazui },
        { src: '金十数据', label: '全球财经早餐 12/28：A股收官 / 财政会议', href: U.jin10 },
        { src: '每经', label: '金融早参：50+ 支付机构遭 AI 攻击', href: U.nbdMorning },
        { src: '中泰证券', label: '大类资产配置周报（美债 5.04%/金价）', href: U.fmStrategy },
        { src: '腾讯新闻', label: '本周关键日程（金融法三审/美联储纪要）', href: U.weekSchedule },
      ],
    },
    {
      title: '时事',
      items: [
        { src: '央视', label: '早啊！新闻来了 12.28（调图/吉利星座/任珠峰）', href: U.cctvEarly28 },
        { src: '央视', label: '《新闻联播》20261227 全期', href: U.cctvLianbo27 },
        { src: '央视', label: '今日《新闻联播》速览 12/27', href: U.cctvLianboQuick },
        { src: '封面新闻', label: '晨报 12/28：新运行图 / 日本大雪 / 朱邦复', href: U.morningPaper },
        { src: '央广', label: '7 点出发 12/28（总台曝光 / 反腐）', href: U.cnr7 },
        { src: '中国搜索', label: 'K24 新闻进行时（俄乌/古巴/中东）', href: U.chinasoK24 },
        { src: 'Al Jazeera', label: 'Russian attacks kill at least 12 across Ukraine', href: U.aljazeera },
        { src: '央视', label: '《中国新闻》20261227（俄乌停火结束）', href: U.cctvChinaNews },
      ],
    },
    {
      title: '科技',
      items: [
        { src: '华尔街见闻FM', label: 'SK 海力士 HBM4E 量产 / Neuralink / 马斯克', href: U.wscFm },
        { src: '10news', label: 'AI 日报：HBM4E / EUROPA / 具身数据拐点', href: U.hbm10news },
        { src: '证券时报', label: '智元 NORA 12/29 全球首发', href: U.noraStcn },
        { src: '北京商报', label: 'NORA："全球首个具身偶像"', href: U.noraBj },
        { src: '优必选', label: '第 5000 台工业人形机器人下线', href: U.ubtNews },
        { src: 'RoboAIRadar', label: '人形机器人情报日报 12/27', href: U.roboradar },
        { src: '陆家嘴', label: '比亚迪 OTA / 三星 1100Hz QD-OLED', href: U.lujiazui },
        { src: 'IT之家', label: '汽车快讯：Gemini OnStar / SU7 Ultra', href: U.itAuto },
        { src: '时代周报', label: '机器人"大脑"竞速与国产芯片路径', href: U.robotBrain },
        { src: '人民日报', label: '沐曦：做中国人自己的高性能芯片', href: U.muxi },
        { src: '经济日报', label: '国产高端算力迎来黄金发展期', href: U.ceCalc },
      ],
    },
    {
      title: '亲子旅行',
      items: [
        { src: '去哪儿', label: '2027 跨年演唱会/烟花/灯会全攻略', href: U.qunarCross },
        { src: '央视', label: '元旦临近多地"热场"（合肥灯会/富平/余庆）', href: U.cctvNewyear },
        { src: '水韵江苏', label: '2027 跨年迎新：十三城活动汇总', href: U.jsWeibo },
        { src: '新浪江西', label: '南昌龙沙湾冰雪嘉年华 75 天', href: U.nanchangSnow },
        { src: '央视', label: '《新闻联播》：冬季旅游南北两旺', href: U.cctvLianbo27 },
        { src: '早安双流', label: '元旦机票捡漏 / 三星堆延时开放', href: U.shuangliu },
      ],
    },
    {
      title: 'One More Thing',
      items: [
        { src: '红星新闻', label: 'MIT 把废弃塑料转化为维生素和牛奶蛋白', href: U.mitPlastic },
        { src: '新华每日电讯', label: '三星堆"天外来铁"数字模拟实验', href: U.sanxingdui },
        { src: '封面新闻', label: '朱邦复离世 / 公鸡"天然耳塞"', href: U.morningPaper },
      ],
    },
    {
      title: '其他当日收录',
      items: [
        { label: '国家数据局：日均词元调用量超 1200 万亿，2027 促词元生产', href: U.lujiazui },
        { label: '乒超总决赛：山东鲁能夺女团、山东魏桥夺男团', href: U.cctvEarly28 },
        { label: '新疆伊吾县腾龙岭探获金金属量 27.4 吨', href: U.jin10 },
        { label: '全国首条 8 英寸硅光量产线在苏州通线', href: U.jin10 },
        { label: '2026 贺岁档总票房破 16 亿', href: U.jin10 },
        { label: '日本大雪 200+ 架次航班取消、鸟取积雪 80cm', href: U.morningPaper },
        { label: '黄河宁夏段出现 2026-2027 年度首次封河', href: U.cnr7 },
        { label: '幽门螺杆菌白皮书：我国人群感染率接近 50%', href: U.shuangliu },
        { label: '厄尔尼诺或成有记录以来最强（海温创 150 年同期新高）', href: U.morningPaper },
        { label: '深圳口岸年内出入境人次历史首破 3 亿', href: U.cctvEarly28 },
      ],
    },
  ],
  note: '信息截至 2026 年 12 月 28 日 08:30（GMT+8）。本页为 12 月 27-28 日公开信息汇总，内容依据央视《新闻联播》、央广网、新华社系媒体、证券时报及各厂商官方公告与媒体报道整理；OpenAI BSD 猜想等成果未经同行评审，部分数字为报道中引用的第三方测试或机构估算，具体以官方发布为准；财经内容仅为信息梳理，不构成投资建议。所有原文链接在新窗口打开。',
};
