import type { DayData } from '../types';

const U = {
  lujiazui30: 'https://news.qq.com/rain/a/20261230A04HOU00',
  geminiHack: 'https://finance.eastmoney.com/a/202612303967299157.html',
  geminiResp: 'https://finance.sina.com.cn/jjxw/2026-12-30/doc-inkfwcqu0957449.shtml',
  aiSpeed: 'https://www.sohu.com/a/1121580967_455313',
  itMorning: 'https://www.ithome.com/1/049/448.htm',
  aiMorning: 'https://www.163.com/dy/article/LFA9CEQC0556I485.html',
  ghtrends: 'https://ghtrends.dev/zh/daily',
  maliradar: 'https://www.maliradar.cn/trending/monthly',
  knws: 'http://github.knws.co.uk/',
  aClose: 'https://www.cls.cn/detail/2575589',
  sinaSH: 'https://finance.sina.com.cn/realstock/company/sh000001/nc.shtml',
  usClose: 'https://finance.eastmoney.com/a/202612303967296910.html',
  mktsMorning: 'https://caifuhao.eastmoney.com/news/20261230060902496684440',
  choiceMorning: 'https://caifuhao.eastmoney.com/news/20261230072107970024650',
  openaiIpo: 'https://finance.ifeng.com/c/8zFJt5OpGoz',
  burry: 'https://m.jrj.com.cn/madapter/finance/2026/12/29201059704173.shtml',
  unCuba: 'https://www.cnr.cn/newscenter/sq/20261230/t20261230_527919990.shtml',
  fucong: 'https://world.people.com.cn/n1/2026/1230/c1002-40860203.html',
  huanqiuCuba: 'https://www.huanqiu.com/article/4UdBCLaNY6d',
  xinhuaUn: 'https://www.news.cn/world/20261230/0a1b343b344e48ccbbf3c90ec8251ab6/c.html',
  lianbo29: 'https://ysxw.cctv.cn/video.html?toc_style_id=video_default&item_id=12623411104241483426&channelId=1117',
  lianboQuick29: 'https://ysxw.cctv.cn/article.html?toc_style_id=feeds_default&item_id=3976035442417285116&channelId=1215',
  lianboKuaixun: 'https://big5.cctv.com/gate/big5/tv.cctv.cn/2026/12/29/VIDE6qBFQL9usIyukcNjby0v261229.shtml',
  gongan: 'https://focus.scol.com.cn/zgsz/202612/83383406.html',
  kmDenghui: 'https://www.toutiao.com/a7724632917426586162',
  kmTrip: 'https://m.ly.com/trip/detail/6248494',
  lingshui: 'https://news.qq.com/rain/a/20261229A0GXNP00',
  shanghai: 'https://feng.ifeng.com/c/8z3tQIskJ3G',
  pujiang: 'https://www.thepaper.cn/newsDetail_forward_34801655',
  film: 'https://news.qq.com/rain/a/20261229A0HM9H00',
};

export const day20261230: DayData = {
  date: '2026-12-30',
  weekday: '星期三',
  label: '12 月 30 日 · 星期三',
  special: '2026 年 A 股最后一个交易日 · 元旦前夕',
  summary: '一份给忙碌的人看的当日速览：五大 AI 掌门人明年 2 月 9 日首次同台受询、谷歌两款 Gemini 模型代码圣诞失窃、摩尔线程一日发四款新显卡、A 股今天跑完 2026 年最后一程（沪指全年跌约 10%）、安理会上美方拿不出打击古巴的证据，还有奥特曼花 3820 万美元给自己"加固"末日庄园。',
  keywords: [
    { tag: '五大 CEO 听证会', desc: '2 月 9 日首次同台受询' },
    { tag: '摩尔线程四连发', desc: 'S6000 / S180 96GB 显存' },
    { tag: 'A 股收官', desc: '沪指全年 -10.24%' },
    { tag: '元旦灯会', desc: '昆明免费 53 天 / 春晚分会场' },
  ],
  sections: [
    {
      key: 'ai',
      lead: {
        id: 'ai-lead', tags: ['AI 监管', '国会听证'], hot: true, src: '12/30',
        title: '五大 AI 掌门人首次同台：马斯克、奥特曼、阿莫代伊、皮查伊、扎克伯格 2 月 9 日赴国会作证',
        body: '美国众议院能源和商业委员会宣布，五位科技巨头 CEO 已同意于明年 2 月 9 日自愿出席 AI 听证会——这是五大前沿 AI 掌门人第一次同台接受国会质询，也是民主党重掌两院后强化 AI 监管的首个重大动作。与昨日四州检察长诉讼披露的"安全标准全靠发卡和胶带维系"相呼应，联邦层面的合规压力正在显著升级：参议员桑德斯同期警告，先进 AI 可能摧毁数千万就业岗位并危及退休福利，批评科技巨头自身却在"为世界末日做准备"。',
        takeaway: '州检察长要禁令、国会要质询、前员工要作证——AI 安全议题在 2026 年最后一周完成了从倡议到法律程序的转身。',
        links: [
          { label: '陆家嘴财经早餐 · 听证会定档', href: U.lujiazui30, title: '美国五大AI巨头CEO首次同台' },
          { label: '每经 · 消息面与美股反应', href: U.geminiHack, title: '美国众议院将就AI安全举行听证会' },
          { label: '财联社 · 四州诉讼背景', href: U.aiMorning, title: 'AI早班车：前员工曝光安全问题' },
        ],
      },
      cards: [
        {
          id: 'ai-gemini', tags: ['谷歌', '安全事件'], hot: true, src: '12/30',
          title: '谷歌确认圣诞遭入侵：两款 Gemini 模型代码被盗，FBI 已介入',
          body: '谷歌发布安全公告确认，12 月 24 日至 25 日遭网络入侵，攻击者闯入 Gemini 测试环境，窃取尚处测试阶段的 Gemini 4 Hydrogen 与 Gemini 4 Carbon 两款模型代码副本——这是硅谷科技巨头最早公开披露的 AI 技术失窃事件之一。谷歌称无迹象表明模型遭篡改或客户与训练数据被未授权访问，产品仍正常运行；FBI 正在调查。同期美股科技与存储股集体下挫，费半指数收跌 1.94%。',
          meta: '关键词：AI 技术失窃第一案 · FBI 调查 · 测试环境失守',
          links: [
            { label: '每经 · 入侵与 FBI 调查', href: U.geminiHack },
            { label: '新浪财经 · 谷歌回应', href: U.geminiResp },
          ],
        },
        {
          id: 'ai-mitnc', tags: ['开发者', 'MITNC'], hot: true, src: '12/30',
          title: '1.7 万个仓库对 Anthropic 说"不"：MITNC 许可证抵制潮仍在扩大',
          body: '第三方统计显示，截至 12 月 28 日，全球已有超过 1.7 万个 GitHub 公开代码仓库换用 MITNC 许可协议，明确排除 Anthropic 及其关联方使用——从"个人所得税式加价"争议到许可证层面的集体抵制，开发者社区用开源规则本身完成了这场抗议。同日仍有安全事件加码：Claude 桌面端被曝内置设备检测程序，Anthropic 承认测试并已删除。',
          meta: '关键词：1.7 万仓库 · 许可证抵制 · 信任修复难题',
          links: [
            { label: '陆家嘴财经早餐 · 抵制潮数据', href: U.lujiazui30 },
          ],
        },
        {
          id: 'ai-codex', tags: ['OpenAI', '编程工具'], src: '12/30',
          title: 'Codex Cloud 上线 iPhone 实时预览：手机对话就能"做 App"，但装进真机还得靠 Mac',
          body: 'OpenAI 宣布 Codex Cloud 支持 iPhone 和 iPad 应用实时预览：用自然语言描述需求，聊天界面旁出现可交互预览窗口，无需配置 Xcode。实测发现预览是在浏览器里模拟运行，想把应用真正装进 iPhone 仍需 Mac 和 Xcode 完成构建、签名与安装；谷歌也已允许把 AI 生成的安卓应用装进个人 Google Play——"只为自己做软件"正成为新方向。',
          meta: '关键词：移动端闭环 · 浏览器模拟 · 真机仍需 Mac',
          links: [
            { label: '腾讯研究院 · 实测与局限', href: U.aiSpeed },
            { label: '凤凰网科技 · 发布详情', href: U.aiMorning },
          ],
        },
        {
          id: 'ai-umberfinch', tags: ['Anthropic', '隐私'], src: '12/30',
          title: 'Claude 桌面端暗藏"Umber Finch"设备检测模块，Anthropic 承认测试已移除',
          body: '开发者拆解 Claude 桌面端，发现一个加密程序可在用户不知情时检查杀毒软件、硬盘加密、虚拟机和代理软件，甚至统计 5 秒内的键鼠操作次数。Anthropic 回应称这是为打击批量养号与倒卖账号做的测试，不读取聊天内容，现已停止并删除；工程师也承认收集范围"有点过头"。CrowdStrike CEO 公开表示此事严重损害信任，部分开发者已卸载 Claude。',
          meta: '关键词：键鼠统计 · 反滥用测试 · 信任成本',
          links: [
            { label: '腾讯研究院 · 事件还原', href: U.aiSpeed },
          ],
        },
        {
          id: 'ai-huawei', tags: ['国产算力', '昇腾'], src: '12/30',
          title: '日经：中国 AI 向华为半导体集结——昇腾代工厂开工率 97%，明年出货目标超 200 万颗',
          body: '《日经中文网》报道称，DeepSeek 等中国 AI 企业正围绕华为半导体深化合作，通过技术共享等方式抱团应对美国管制；昇腾代工厂开工率达 97%，明年出货目标超过 200 万颗。同期 Kimi K3.2 Flash API 上线（输入每百万词元 2 元），DeepSeek 12 月性能故障已累计第十次——国产算力与国产模型的协同在加速，稳定性短板也在暴露。',
          meta: '关键词：开工率 97% · 200 万颗 · 抱团突围',
          links: [
            { label: 'IT早报 · 日经报道', href: U.itMorning },
            { label: '凤凰网科技 · Kimi 定价 / 故障', href: U.aiMorning },
          ],
        },
      ],
    },
    {
      key: 'dev',
      lead: {
        id: 'dev-lead', tags: ['开源', '编程语言', 'blood'], hot: true, src: '12/30',
        title: '新系统语言 blood 登顶日榜：360 万行代码库里改一行，重查只要 0.2 秒',
        body: 'GitHub 星增速日榜第一的 anomalyco/blood（日增 3291 星）是一门可编译到原生代码和 WebAssembly 的系统编程语言：检查器增量复用已有结果，在它自己 360 万行的代码库里改一行代码，全量重查只要约 0.2 秒；内存靠编译期所有权检查管理、没有垃圾回收；函数声明依赖的服务，测试里可以直接换成假实现。项目仍处 pre-alpha，接口随时会变——但"给大型代码库的编译器提速"这个切入点，正切中所有巨型仓库的痛点。',
        takeaway: 'Rust 用所有权解决了内存问题，blood 想用增量检查解决"大项目改不动"的问题——pre-alpha，围观可以，上生产再等等。',
        links: [
          { label: 'ghtrends · 12/30 增速榜与解读', href: U.ghtrends, title: '改一行代码,三百多万行的工程重查只要 0.2 秒' },
        ],
      },
      cards: [
        {
          id: 'dev-growth', tags: ['GitHub 日榜', 'Agent 工具'], hot: true, src: '12/30',
          title: 'GitHub 增速榜：orca 让多助手并排"交作业"，tinyasr 把 75 种语言塞进 35MB',
          body: '日榜第二 stablyai/orca（+2989）让多个命令行编程助手在独立 Git 工作区各做一版同一任务，并排比较结果与差异，月增 7.7 万星冲至 22.27 万；红队 Agent Decepticon（+2330）在隔离 Kali 沙箱里由 16 个专项 Agent 驱动 msfconsole、Sliver 等真实工具；dkaraush/tinyasr（+2189）把语音识别量化到 30-38MB 覆盖 75 种语言，Rust + WebAssembly 手机浏览器可离线转写；agent-sprite-forge（+1966）一句话让编程 Agent 生成整套 2D 游戏美术和可玩小游戏。',
          meta: '关键词：多助手并行 · 35MB 离线 ASR · 隔离沙箱',
          links: [
            { label: 'ghtrends · 增速榜', href: U.ghtrends },
            { label: '马力雷达 · 月榜', href: U.maliradar },
          ],
        },
        {
          id: 'dev-monthly', tags: ['GitHub 月榜', '渗透平台'], src: '12/30',
          title: '开源月榜：ARTEX 月增 3.21 万星破 57.9k，dsh-Go 手机遥控电脑月增 5.14 万',
          body: '12 月月榜上，自托管多角色渗透测试平台 ARTEX（Go）以月增 3.21 万星冲到 57.9k，把发现与请求响应证据自动关联；面向 NVIDIA Blackwell 的本地推理引擎 basalt 月增 8.4k；手机本机使用、远程控制电脑的社区客户端 dsh-Go 以月增 5.14 万星冲至 84.6k；把命令行大段输出留在本地索引、按需检索的 context-mode 月增 1.07 万至 45.2k。',
          meta: '关键词：ARTEX 57.9k · dsh-Go +5.14 万 · context-mode',
          links: [
            { label: '马力雷达 · 中文月榜', href: U.maliradar },
          ],
        },
        {
          id: 'dev-sculta', tags: ['Rust', '3D 建模'], src: '12/30',
          title: 'sculta：1.2MB 纯 Rust 3D 建模引擎，给 AI Agent 当"无头 Blender 替代"',
          body: '登上趋势榜的 wrong-nebula/sculta 是一个 1.2MB 的纯 Rust 3D 建模引擎：支持 B-rep 建模、CLI 操作，并内置 MCP server，定位是 headless Blender 的独立替代——让 AI Agent 无需拖起整套 Blender 就能做参数化建模。同期在榜的还有 137.7k 星的 VoiceStudio：开源全本地 ElevenLabs 替代，声音克隆、配音、转写、有声书一体，覆盖 646 种语言。',
          meta: '关键词：1.2MB · B-rep + MCP · 646 语言语音克隆',
          links: [
            { label: 'GitHub Trending · 今日榜', href: U.knws },
          ],
        },
        {
          id: 'dev-voicestudio', tags: ['开源精选', '语音'], src: '12/30',
          title: 'VoiceStudio 破 13.7 万星：本地跑的"开源 ElevenLabs"，646 种语言',
          body: '全本地语音工作台 VoiceStudio 位居趋势榜前列：声音克隆、声音设计、视频配音、听写转写与有声书制作覆盖 646 种语言，无需云端 API、数据不出本机。与本月另一款黑马 tinyasr（30-38MB 离线识别）一起，"语音能力全面本地化"成为开源社区年末最集中的方向——云端按字符计费的语音服务，正被一台普通电脑替代。',
          meta: '关键词：137.7k 星 · 数据不出本机 · 本地化语音',
          links: [
            { label: 'GitHub Trending · 今日榜', href: U.knws },
            { label: 'ghtrends · tinyasr 解读', href: U.ghtrends },
          ],
        },
      ],
    },
    {
      key: 'finance',
      lead: {
        id: 'fin-lead', tags: ['A股收官', '2026 年度'], hot: true, src: '12/30',
        title: '今天跑完 2026 年最后一程：沪指全年跌约 10%，昨日放量反弹、网络安全概念掀涨停潮',
        body: '12 月 29 日 A 股收官前最后一个完整交易日，沪指涨 0.25% 报 3562.50 点，成交 1.16 万亿元放量 299 亿，超 3400 只个股上涨；网络安全概念爆发（天融信 10 天 6 板、启明星辰 3 天 2 板），旅游酒店走强，电池产业链走弱。以 2025 年末收盘 3968.84 点计，2026 年沪指区间跌幅约 10.24%：5 月曾冲至 4258.86 点，11 月最低回踩 3455.04 点——从"AI 资产泡沫争议"到"网络安全的确定性"，资金在年末完成了一次风格切换。今日为 2026 年最后一个交易日。',
        takeaway: '全年跌约 10% 的年份，结构比指数重要：AI 与算力链的高波动和网络安全、文旅的政策确定性，构成跨年配置的两端。',
        links: [
          { label: '财联社 · 12/29 收评', href: U.aClose, title: '收评:创业板指冲高回落涨0.23%' },
          { label: '新浪财经 · 上证指数年线', href: U.sinaSH, title: '上证指数 3562.50' },
          { label: '陆家嘴财经早餐 · 年末政策面', href: U.lujiazui30 },
        ],
      },
      cards: [
        {
          id: 'fin-us', tags: ['美股', 'AI 泡沫'], hot: true, src: '12/29',
          title: '美股年末连跌、纳指失守 25000；"大空头"伯里断言：AI 泡沫已经破裂',
          body: '12 月 29 日美股三大指数集体收跌：道指 50455.94（-0.05%）、标普 7393.40（-0.34%）、纳指 24936.33（-0.61%）；费半跌 1.94%，美光跌超 4%、Arm 与 SK 海力士跌超 3%，传存储双巨头三星、海力士拟暂停扩产。《大空头》原型迈克尔·伯里接受采访时称 AI 泡沫已破裂，AI 资本开支或在未来一年见顶、此后数年下滑；高盛把 2027 年美国衰退概率从 15% 上调至 20%。CME 定价美联储 1 月加息 25bp 概率约 85%。',
          meta: '关键词：纳指 24936 · 资本开支见顶 · 1 月加息 85%',
          links: [
            { label: '中新经纬 · 美股收盘', href: U.usClose },
            { label: '金融界 · 伯里与高盛展望', href: U.burry },
            { label: '财辅号 · 全球市场综述', href: U.mktsMorning },
          ],
        },
        {
          id: 'fin-gold', tags: ['黄金', '年度盘点'], src: '12/29',
          title: '黄金 2026 年累跌逾 17%，或创 2013 年以来最差年度表现',
          body: '现货黄金 12 月 29 日再跌超 1.4% 报 3543 美元/盎司附近，COMEX 金 3556.2 美元；2026 年以来金价累计下跌逾 17%，有望录得 2013 年以来最差年度表现——美元逼近两周高位（106.807）、10 年期美债收益率上行持续压制无息资产，央行购金与地缘风险只提供有限支撑。WTI 原油收于 78.93 美元/桶（-1.2%）；在岸人民币收 6.6722，较上一交易日涨 120 点。',
          meta: '关键词：年跌 17% · 美元 106.8 · WTI 78.93',
          links: [
            { label: '每经 · 金价油价收盘', href: U.geminiHack },
            { label: '财辅号 · 贵金属年度盘点', href: U.mktsMorning },
          ],
        },
        {
          id: 'fin-policy', tags: ['制度建设', '央企稳市'], hot: true, src: '12/30',
          title: '央企常态化稳市机制落地：回购增持可加分、依规损失可容错；创业板做市商制度同日落地',
          body: '国务院国资委就健全中央企业常态化稳市机制答记者问：央企回购增持可在考核中加分，依规决策造成的损失可容错——把"稳市"从号召变成考核制度。同日深交所发布创业板股票做市交易业务规则及配套指南，创业板做市商制度正式落地；上交所修订科创板做市指南（2027/3/21 实施）；证监会研究推出第二批主动 ETF 及联接基金。四类贷款贴息政策统一延长至 2027 年底，"财政金融协同促内需"组合拳延续。',
          meta: '关键词：可加分可容错 · 做市商落地 · 贴息延一年',
          links: [
            { label: '陆家嘴财经早餐 · 央企稳市', href: U.lujiazui30 },
            { label: '财辅号 · 制度建设盘点', href: U.mktsMorning },
            { label: 'Choice 早班车 · 六部门贴息', href: U.choiceMorning },
          ],
        },
        {
          id: 'fin-openai', tags: ['OpenAI', 'IPO'], src: '12/29',
          title: 'OpenAI 收入增长放缓：年化营收停滞 500 亿美元，万亿估值 IPO 推迟至 2027 上半年',
          body: '英国《金融时报》报道，截至 11 月底 OpenAI 年化营收停滞在约 500 亿美元，较四季度内部预期低近 20%，企业级业务落后目标达 42%、广告业务不及预期；最近一个季度现金消耗达 135 亿美元。公司已把 IPO 从 2026 年推迟至 2027 年上半年，融资目标从 300 亿美元下调至最高 200 亿美元、拟议估值降至 1.25 万亿美元；自救路径包括卖自研芯片 Jalapeño、扩大广告与定制模型——总裁布罗克曼明确"营收优先于用户数量"。',
          meta: '关键词：500 亿停滞 · 现金消耗 135 亿 · IPO 推迟',
          links: [
            { label: '凤凰财经 · OpenAI 突生变数', href: U.openaiIpo },
          ],
        },
        {
          id: 'fin-tin', tags: ['大宗', '商品'], src: '12/29',
          title: '沪锡单日跌超 5%、LME 期锡重挫 7.29%；2 元以下个股增至 160 只创年内新高',
          body: '12 月 29 日国内商品期货主力合约跌多涨少：沪锡跌超 5%（LME 期锡 -7.29% 报 38886 美元/吨）、欧线集运跌近 4%，多晶硅、红枣、苹果跌超 3%；铂涨超 2%。A股个股层面，截至 12/29 收盘沪深两市 2 元以下个股达 160 只创年内新高，1 元以下 28 只——退市风险个股的年末挤泡沫仍在继续。',
          meta: '关键词：沪锡 -7.29% · 2 元股 160 只 · 年末挤泡沫',
          links: [
            { label: 'Choice 早班车 · 期货收盘', href: U.choiceMorning },
            { label: '陆家嘴财经早餐 · 低价股', href: U.lujiazui30 },
          ],
        },
      ],
    },
    {
      key: 'news',
      lead: {
        id: 'news-lead', tags: ['国际', '安理会'], hot: true, src: '12/30',
        title: '安理会紧急会议开完：美方拿不出"古巴威胁"的证据，连英法都不支持',
        body: '应中俄要求，联合国安理会 12 月 29 日就古巴局势举行紧急会议。美方代表辩护称打击目标是"对美构成直接威胁的古巴导弹和无人机项目"，但未提供任何证据；古巴常驻代表痛斥美方理由"完全是诽谤和虚假"，强调古巴从未研发任何进攻性武器。中国常驻代表傅聪强烈谴责美方军事打击，敦促立即停止行动、将古巴从"支持恐怖主义国家"名单删除；英国代表明确表示"未见到符合国际法的证据，因此不能支持"，法国援引马克龙表态称此举违反国际法，古特雷斯谴责并敦促美古保持直接接触。多国首都爆发"别碰古巴"示威，CNN 反问：若威胁属实，特朗普为何在与古巴隔海相望的海湖庄园指挥行动。',
        takeaway: '军事行动本身已结束，真正的战场转移到证据与合法性——分析认为美方或"以武逼和"，美古博弈将长期化。',
        links: [
          { label: '央广网 · 美方未出示证据', href: U.unCuba, title: '美方未在安理会紧急会议上出示证据' },
          { label: '人民日报 · 傅聪发言全文', href: U.fucong, title: '中方在安理会强烈谴责美国军事打击古巴' },
          { label: '环球时报 · 会议与多国反应', href: U.huanqiuCuba, title: '安理会紧急会议，古特雷斯批美违反国际法' },
          { label: '新华社 · 联合国电', href: U.xinhuaUn, title: '安理会讨论古巴局势' },
        ],
      },
      cards: [
        {
          id: 'news-lianbo', tags: ['国内', '政策'], hot: true, src: '12/29',
          title: '联播：明年延续"财政金融协同促内需"组合拳，四类贷款贴息统一延至 2027 年底',
          body: '财政部明确，明年将延续并优化实施财政金融协同促内需政策：中小微企业、设备更新、服务业经营主体和个人消费四类贷款贴息政策统一延长至明年 12 月 31 日，到期后可视情况再研究。同日十四届全国人大常委会第二十六次会议举行第二次全体会议（人工智能法草案等继续审议），中央军委表彰全军军事训练先进单位和先进个人，党的二十届五中全会主要文件 10 种外文版、7 种民族文版发行。',
          meta: '关键词：四类贴息延长 · 人大续审 AI 法 · 中央军委表彰',
          links: [
            { label: '央视《新闻联播》20261229 全期', href: U.lianbo29 },
            { label: '央视 · 联播速览', href: U.lianboQuick29 },
          ],
        },
        {
          id: 'news-gongan', tags: ['安全提示', '切身相关'], hot: true, src: '12/30',
          title: '公安部刑侦局紧急提示：银企直联遭 AI 攻击，请企事业单位立即排查',
          body: '公安部刑侦局通报：黑客借助 AI 工具批量扫描企业 OA、ERP 系统漏洞，获取控制权限后伪造付款指令盗窃资金，多家机构银企直联端口被入侵、已有企业账户资金被盗；犯罪分子多在周末、节假日、夜间作案，发现与报案不及时导致追缴困难。官方给出七项防范措施：修复漏洞、U盾不常插、密钥物理隔离、付款指令"系统+人工"双重确认、转账白名单、夜间周末关闭付款功能、设置限额与动账提醒。一旦发现异常：立即断网、拔认证工具、联系银行止付、拨打 110，切勿关机重启并保留操作日志。',
          meta: '关键词：伪造付款指令 · 周末作案 · 七项防范',
          links: [
            { label: '川观新闻 · 公安部提示全文', href: U.gongan },
            { label: 'Choice 早班车 · 通报要点', href: U.choiceMorning },
          ],
        },
        {
          id: 'news-wind', tags: ['能源', '西藏'], src: '12/29',
          title: '西藏装机规模最大风电基地全容量并网：平均海拔超 5100 米，年发电 3.94 亿度',
          body: '12 月 29 日，华电琼结风电基地一期 150 兆瓦项目实现全容量并网发电——西藏装机规模最大的风电基地，平均海拔超过 5100 米，配套构网型储能系统，年发电量 3.94 亿千瓦时，可满足约 17.5 万户家庭一年用电需求。同日联播快讯：元旦食品安全专项抽检覆盖 31 省 1004 个批次，饮料、糕点、乳制品等 9 类未检出不合格。',
          meta: '关键词：海拔 5100 米 · 150MW · 17.5 万户',
          links: [
            { label: '央视 · 国内联播快讯', href: U.lianboKuaixun },
          ],
        },
        {
          id: 'news-intl', tags: ['国际', '能源安全'], src: '12/29',
          title: '伊朗称两艘油轮在霍尔木兹海峡触雷爆炸；普京与古巴主席通话力挺',
          body: '伊朗方面称两艘油轮在霍尔木兹海峡触雷爆炸——在美军空袭古巴、地缘冲突多点蔓延的年末，能源咽喉水道的风险再度升温（12/22 曾有霍尔木兹油轮遇袭推升油价）。另据联播，普京 29 日与古巴国家主席迪亚斯-卡内尔通话，表示美国对古动武违反国际法基本准则、俄方坚定支持古巴；特朗普则称"目标已达成"但"随时可以行动"。',
          meta: '关键词：霍尔木兹触雷 · 普京通话 · 以武逼和',
          links: [
            { label: '央视《新闻联播》国际快讯', href: U.lianbo29 },
            { label: '央广网 · 局势分析', href: U.unCuba },
          ],
        },
      ],
    },
    {
      key: 'tech',
      lead: {
        id: 'tech-lead', tags: ['国产 GPU', '摩尔线程'], hot: true, src: '12/30',
        title: '摩尔线程一日四款新品：旗舰 AI 芯片 S6000 算力翻三倍，游戏卡塞进 96GB 显存',
        body: '摩尔线程 MUSA 开发者大会 2026 上一次发布四款产品：旗舰 AI 芯片 MTT S6000 算力达上一代 3 倍、16 卡服务器大模型训练性能达 5 倍；推理专用卡 T1000 配 192GB 显存，主打大模型推理与视频生成降本；时隔四年更新的旗舰游戏卡 MTT S180 显存达 96GB——既能畅玩 3A 大作，也能本地跑大模型；专业卡 MTT X500 同样 192GB 显存、全球首创超级多屏互联。公司前三季度营收 32.89 亿元，约为去年同期 4 倍。',
        takeaway: '"游戏卡显存比专业卡还大"的荒诞配置背后，是国产 GPU 把"消费级算力池"当成第二增长曲线的明确打法。',
        links: [
          { label: '腾讯研究院 · 四款新品详解', href: U.aiSpeed, title: '摩尔线程发布AI芯片S6000' },
          { label: 'IT早报 · MDC 2026 新品', href: U.itMorning, title: '96GB超大显存!摩尔线程MTT S180' },
        ],
      },
      cards: [
        {
          id: 'tech-launch99', tags: ['航天', '纪录'], hot: true, src: '12/29',
          title: '2026 年我国航天发射 99 次，创历史新高',
          body: '国家航天局 12 月 29 日介绍，2026 年我国航天发射次数达到 99 次，创历史新高；明年将继续推动商业航天健康有序发展。从长四乙、快舟到捷龙三号的 12 月密集发射窗口收官，全年"海陆回收双双成功"与商业火箭常态化发射共同把这个数字推到历史最高——距离"百次/年"只差一发。',
          meta: '关键词：99 次新高 · 商业航天 · 距百次一步之遥',
          links: [
            { label: '央视 · 联播速览', href: U.lianboQuick29 },
            { label: '财辅号 · 商业航天年度盘点', href: U.mktsMorning },
          ],
        },
        {
          id: 'tech-lunarlink', tags: ['SpaceX', '月球'], hot: true, src: '12/30',
          title: '马斯克要给月球建"星链"：Lunarlink 申请 605 颗卫星，288 颗环月运行',
          body: 'SpaceX 向美国联邦通信委员会提交申请，计划建设月球通信网络 Lunarlink，最多部署 605 颗卫星：其中 288 颗环绕月球运行，为月面提供通信服务；其余 317 颗保障星舰及其他地月往返航天器上人员的通信。继 Starlink 把地球低轨"格子化"之后，地月空间的通信基础设施竞争正式鸣枪。',
          meta: '关键词：605 颗 · 288 环月 · 地月通信',
          links: [
            { label: '陆家嘴财经早餐 · Lunarlink', href: U.lujiazui30 },
          ],
        },
        {
          id: 'tech-liangxin', tags: ['国补', '切身相关'], hot: true, src: '12/30',
          title: '2027 年"两新"政策上新：手机、家电退出国补，新能源车单独纳入、清洁机器人首次进名单',
          body: '国家发改委、财政部 12 月 28 日印发 2027 年"两新"政策通知：消费品以旧换新支持方向明显调整——冰箱、电视、手机等品类不再进入补贴范围；新能源汽车单独纳入补贴，家庭清洁机器人首次成为全国性补贴品类。想换手机、换家电的窗口在 2026 年最后两天，2027 年的补贴红利则转向新能源车与家庭机器人。',
          meta: '关键词：手机退出国补 · 清洁机器人首纳 · 年末窗口',
          links: [
            { label: 'IT早报 · 两新政策详解', href: U.itMorning },
          ],
        },
        {
          id: 'tech-droidmony', tags: ['鸿蒙', '开源'], src: '12/30',
          title: '安卓手机也能跑鸿蒙 7 了：开源项目 Droidmony 在小米手机上成功运行',
          body: '开发者开源的 Droidmony 项目成功把华为 HarmonyOS 7 搬上安卓手机——并非简单模拟，而是为鸿蒙系统搭建独立运行环境，以应用形式直接运行，目前支持骁龙平台设备，还可在 Pura 70 Pro+ 与 MateBook Pro 上运行鸿蒙系统镜像。项目仍处开发阶段，但"跨生态互操作"从论坛构想变成了可复现的开源现实。',
          meta: '关键词：Droidmony · 骁龙平台 · 独立运行环境',
          links: [
            { label: 'IT早报 · Droidmony', href: U.itMorning },
          ],
        },
        {
          id: 'tech-dunhuang', tags: ['摩尔线程', '文创'], src: '12/30',
          title: '每张卡 200 克白银：摩尔线程 S180 敦煌限定典藏版把掐丝珐琅搬上了显卡',
          body: '在 MDC 2026 亮相的 MTT S180 敦煌限定典藏版，装饰采用掐丝珐琅工艺，由工艺美术大师熊松涛打造：每张卡耗费约 200 克白银，经 1300 次雕刻、50 种宝石色彩调色再高温多次烧制。显卡卷性能之外开始卷工艺——"科技+非遗"的限量叙事，也是国产 GPU 品牌化的一次试水。',
          meta: '关键词：200 克白银 · 掐丝珐琅 · 1300 次雕刻',
          links: [
            { label: 'IT早报 · 敦煌限定版', href: U.itMorning },
          ],
        },
      ],
    },
    {
      key: 'family',
      lead: {
        id: 'fam-lead', tags: ['灯会', '跨年'], hot: true, src: '12/30',
        title: '昆明巫家坝灯会今晚亮灯：5000㎡ 孔雀主灯、30 余组灯展，免费开放 53 天',
        body: '2027 巫家坝新春灯会 12 月 31 日 19:30 全线亮灯：省图书馆地块山坡上矗立着占地 5000㎡、高 15 米的孔雀主灯，30 余组展陈灯展沿 800 米带状空间与 300 亩中央公园铺开，横跨跨年、元旦、春节、元宵整整 53 天，全程免费。跨年夜还有乌镇赛博朋克戏剧《银河探索号》发光高跷巡游、全息投影与廊桥国家级非遗打铁花（22:00 首场、零点场迎 2027 第一束光）；98 个年货市集点位同步开张。白天还能去海埂大坝、翠湖喂红嘴鸥——观鸥季持续到 3 月。',
        takeaway: '"免费 + 53 天"意味着完全不必挤跨年当晚：错峰在元旦任何一个晚上去，打铁花和孔雀主灯都不会少。',
        links: [
          { label: '昆明文旅 · 跨年全攻略', href: U.kmDenghui, title: '在昆明跨年去哪嗨?主城县区全攻略' },
          { label: '同程 · 西南三城跨年对比', href: U.kmTrip, title: '2027元旦出游清单' },
        ],
      },
      cards: [
        {
          id: 'fam-chunwan', tags: ['春晚', '分会场'], hot: true, src: '12/29',
          title: '2027 春晚分会场官宣：太原、南昌、广州、敦煌四地携手北京',
          body: '中央广播电视总台《2027 年春节联欢晚会》分会场 12 月 29 日发布：山西太原、江西南昌、广东广州、甘肃敦煌四地分会场将携手北京主会场，延续"思想+艺术+技术"融合传播。敦煌分会场落子西北是近年少见的选择——春节档期的出行种草，从官宣这一刻就开始了。',
          meta: '关键词：四地分会场 · 敦煌首次 · 融合传播',
          links: [
            { label: '央视 · 联播快讯', href: U.lianboKuaixun },
          ],
        },
        {
          id: 'fam-lingshui', tags: ['海岛跨年', '烟花'], src: '12/30',
          title: '陵水海岛跨年：百万级烟花两场、千架无人机天幕、200 米海上瀑布焰火',
          body: '海南海洋欢乐世界"海岛焰火跨年季"12/31 迎来重头戏：两场百万级烟花秀、千架无人机天幕秀、200 米海上瀑布焰火，配水上打铁花、水下人鱼大秀与零点倒计时，1/1-1/2 还有延续场。海南首个山海沉浸式主题灯会"山海游灯会"已在南湾花镇开园，灯组融入黎锦经纬、牛岭密林与南海渔火，逛完顺路新村夜市吃海鲜——想避开北方严寒跨年的家庭可看这条线。',
          meta: '关键词：百万烟花 · 千架无人机 · 山海灯会',
          links: [
            { label: '陵水融媒 · 跨年攻略', href: U.lingshui },
          ],
        },
        {
          id: 'fam-shanghai', tags: ['上海', '迎新'], src: '12/30',
          title: '上海元旦三件事：滴水湖光影烟花无人机、546 米高空迎晨曦、迪士尼十周年冬日季',
          body: '1 月 1 日临港滴水湖"时光之戒"光影烟花秀及无人机表演以湖面为镜上演；同日清晨上海中心 546 米"上海之巅"观光厅照例迎接新年第一缕晨曦。迪士尼乐园"奇幻冬日季"持续至 2/20：十周年庆典、角色主题冰雕、米奇大街飘雪与跨年特别演出"点亮新一年"；1 月 15 日豫园灯会接档开灯，凭灯会票根可一票双享 BFC 外滩游园。',
          meta: '关键词：滴水湖烟花 · 546 米晨曦 · 豫园灯会 1/15',
          links: [
            { label: '凤凰网上海 · 跨年迎新全指南', href: U.shanghai },
          ],
        },
        {
          id: 'fam-pujiang', tags: ['非遗', '亲子体验'], src: '12/30',
          title: '浦江元旦动线：孩子提鱼灯巡游、大人擎板凳龙，峡谷里还有一条"流动灯河"',
          body: '浙江浦江元旦四站点一条线串完：东街历史文化街区 12/31-1/2 每晚 19:00 板凳龙巡游（18 岁以上可报名上场），1/1 18:30 有 8 岁以上儿童的鱼灯巡游专场（家长全程陪同）；仙华山 1/1 新年登高（第七届）；江南第一家"义门潮市"年集五大板块一站配齐年货与非遗手作；神丽峡"鱼灯映峡"新春灯会把省级非遗鱼灯搬进峡谷，夜间成流动灯河，适合夜游与亲子祈福。',
          meta: '关键词：板凳龙 · 儿童鱼灯专场 · 峡谷灯河',
          links: [
            { label: '澎湃 · 浦江元旦攻略', href: U.pujiang },
          ],
        },
      ],
    },
  ],
  omt: {
    title: '一边卖 AGI，一边买庄园：奥特曼花 3820 万美元"加固"末日退路',
    sub: '今天最耐人寻味的一条科技轶事：把"改变世界"挂在嘴边的 AI 掌门人，正在为自己修一堵更高的墙。',
    paragraphs: [
      '据凤凰网科技报道，OpenAI CEO 山姆·奥特曼被曝光在"末日预备"上出手相当阔绰：先以 <strong>1570 万美元</strong>购入一处庄园，随后又追加 <strong>2250 万美元</strong>进行加固——合计约 3820 万美元，用于打造一处应对极端情形的私人庇护所。',
      '讽刺的是，这条新闻出现的同一周：四州检察长的诉讼披露 AI 巨头安全标准"靠发卡和胶带维系"；众议院定档 2 月 9 日五大 CEO 听证会；参议员桑德斯公开批评科技巨头"一边押注先进 AI、一边为世界末日做准备"——一边是试图改变所有人未来的技术，一边是掌门人为自己保留的退路。',
      '这不是科幻：硅谷的"末日预备主义"（prepping）早已是半公开的风潮——买地、囤物资、修掩体。真正值得琢磨的是时间点：恰好在 IPO 冲刺、监管围剿与"AI 泡沫已破裂"论调齐发的年末，防御性开支先于一切到账。',
    ],
    timeline: [
      { t: '1570 万美元', text: '奥特曼购入庄园，媒体曝光其"末日预备"布局' },
      { t: '+2250 万美元', text: '追加加固投入，合计约 3820 万美元' },
      { t: '12 月末', text: '四州诉讼披露安全内幕、桑德斯批"为世界末日做准备"' },
      { t: '2/9（明年）', text: '五大 AI 掌门人将首次同台出席国会 AI 听证会' },
    ],
    eggs: [
      {
        k: '彩蛋 01 · 科学家也"退订"',
        title: 'AlphaFold2 共同作者宣布实验室停用 Claude',
        body: '蛋白质结构预测先驱、AlphaFold2 共同作者公开宣布其实验室停用 Claude，质疑 Anthropic 双重标准——科学家用脚投票，比社交媒体骂战更有分量。',
        links: [{ label: '腾讯研究院 · 原文', href: U.aiSpeed }],
      },
      {
        k: '彩蛋 02 · 4223 米的跨年',
        title: '昆明轿子山跨年夜爬雪山迎日出，限额 600 人',
        body: '元旦前夜夜爬滇中第一山，在 4223 米山顶等 2027 年第一缕阳光——名额需实名预约、12/30 18:00 截止；1/1 轿子山滑雪场同步开园，雪山为幕、冰雪为台。',
        links: [{ label: '昆明文旅 · 报名详情', href: U.kmDenghui }],
      },
      {
        k: '彩蛋 03 · 十次故障的十二月',
        title: 'DeepSeek 12 月性能故障已达第十次',
        body: '12/29 网页与 API 性能下降约 34 分钟，这已是其本月第十次较严重故障——热门到崩，也算是国产模型流量的一种"凡尔赛"。',
        links: [{ label: 'IT早报 · 故障记录', href: U.itMorning }],
      },
    ],
    links: [{ label: '凤凰网科技 · AI 早班车（末日庄园）', href: U.aiMorning }],
    footLeft: '来源：凤凰网科技 / 财辅号市场综述 · 12/29-12/30',
    footRight: '"改变世界的人，也在为世界末日做准备"',
  },
  stats: [
    { value: '99 次', label: '2026 年我国航天发射创历史新高' },
    { value: '-10.24%', label: '2026 年沪指全年区间跌幅（今日收官）' },
    { value: '1.7 万个', label: 'GitHub 仓库加入 MITNC 抵制 Anthropic' },
    { value: '53 天', label: '昆明巫家坝灯会免费开放跨度' },
  ],
  sources: [
    {
      title: 'AI',
      items: [
        { src: '腾讯新闻', label: '陆家嘴财经早餐 12/30：五大 CEO 听证会 / MITNC / Lunarlink', href: U.lujiazui30 },
        { src: '每日经济新闻', label: '美股消息面：AI 听证会与 FBI 调查谷歌', href: U.geminiHack },
        { src: '新浪财经', label: '美股收跌与谷歌回应', href: U.geminiResp },
        { src: '腾讯研究院', label: 'AI 速递 12/30：Codex iOS 预览 / Umber Finch / 摩尔线程', href: U.aiSpeed },
        { src: 'IT之家', label: 'IT 早报 1230：日经华为报道 / DeepSeek 故障', href: U.itMorning },
        { src: '凤凰网科技', label: 'AI 早班车 12/29：Kimi 定价 / 主权 AI / 末日庄园', href: U.aiMorning },
      ],
    },
    {
      title: '开发者开源',
      items: [
        { src: 'ghtrends', label: 'GitHub 增速日报 12/30：blood / orca / Decepticon / tinyasr', href: U.ghtrends },
        { src: '马力雷达', label: 'GitHub 中文月榜 12/30：ARTEX / dsh-Go / context-mode', href: U.maliradar },
        { src: 'GitHub Trending', label: '今日趋势榜：sculta / VoiceStudio', href: U.knws },
      ],
    },
    {
      title: '财经',
      items: [
        { src: '财联社', label: '12/29 收评：网络安全概念爆发 / 成交 1.16 万亿', href: U.aClose },
        { src: '新浪财经', label: '上证指数 2026 年度行情', href: U.sinaSH },
        { src: '中新经纬', label: '美股收盘：纳指失守 25000 / 费半 -1.94%', href: U.usClose },
        { src: '金融界', label: '美股前瞻：伯里 AI 泡沫论 / 高盛衰退概率', href: U.burry },
        { src: '东方财富', label: '美股三大指数收跌与商业航天盘点', href: U.mktsMorning },
        { src: '东方财富', label: 'Choice 财经早班车 12/30：央企稳市 / 贴息 / 沪锡', href: U.choiceMorning },
        { src: '凤凰财经', label: 'OpenAI 突生变数：营收停滞与 IPO 推迟', href: U.openaiIpo },
      ],
    },
    {
      title: '时事',
      items: [
        { src: '央广网', label: '安理会紧急会议：美方未出示证据', href: U.unCuba },
        { src: '人民日报', label: '傅聪在安理会古巴局势紧急公开会上的发言', href: U.fucong },
        { src: '环球时报', label: '安理会紧急会议与多国反应', href: U.huanqiuCuba },
        { src: '新华社', label: '安理会讨论古巴局势', href: U.xinhuaUn },
        { src: '央视', label: '《新闻联播》20261229 全期', href: U.lianbo29 },
        { src: '央视', label: '今日《新闻联播》速览 2026.12.29', href: U.lianboQuick29 },
        { src: '央视', label: '国内联播快讯：风电并网 / 食品抽检 / 春晚分会场', href: U.lianboKuaixun },
        { src: '川观新闻', label: '公安部刑侦局：银企直联遭 AI 攻击提示', href: U.gongan },
      ],
    },
    {
      title: '科技',
      items: [
        { src: '腾讯研究院', label: 'AI 速递：摩尔线程 S6000 / T1000 / S180', href: U.aiSpeed },
        { src: 'IT之家', label: 'IT 早报 1230：MDC 2026 / 两新政策 / Droidmony / 敦煌限定版', href: U.itMorning },
        { src: '央视', label: '联播速览：2026 航天发射 99 次创新高', href: U.lianboQuick29 },
        { src: '腾讯新闻', label: '陆家嘴财经早餐：SpaceX Lunarlink 申请', href: U.lujiazui30 },
        { src: '东方财富', label: '盘前综述：商业航天年度发射创新高', href: U.mktsMorning },
      ],
    },
    {
      title: '亲子旅行',
      items: [
        { src: '昆明文旅', label: '昆明跨年全攻略：巫家坝灯会 / 观鸥 / 轿子山', href: U.kmDenghui },
        { src: '同程旅行', label: '西南三城 2027 元旦出游清单', href: U.kmTrip },
        { src: '陵水融媒', label: '陵水跨年攻略：烟花秀与山海灯会', href: U.lingshui },
        { src: '凤凰网上海', label: '上海跨年迎新季全指南', href: U.shanghai },
        { src: '澎湃新闻', label: '浦江元旦游玩攻略：板凳龙与鱼灯', href: U.pujiang },
        { src: '中国吉林网', label: '2027 元旦档片单与影院跨年场', href: U.film },
      ],
    },
    {
      title: 'One More Thing',
      items: [
        { src: '凤凰网科技', label: 'AI 早班车：奥特曼 1570 万买庄园 + 2250 万加固', href: U.aiMorning },
        { src: '东方财富', label: '桑德斯批评科技巨头"为世界末日做准备"', href: U.mktsMorning },
        { src: '腾讯研究院', label: 'AlphaFold2 共同作者停用 Claude', href: U.aiSpeed },
        { src: 'IT之家', label: 'DeepSeek 12 月第十次故障', href: U.itMorning },
      ],
    },
    {
      title: '其他当日收录',
      items: [
        { label: '周鸿祎发布 2027 十大 AI 预测："主权 AI 之年"', href: U.aiMorning },
        { label: '昆仑万维把 AI 歌声延迟压到 290 毫秒', href: U.aiMorning },
        { label: '字节跳动 Seed 发布世界模型 SeedWorld', href: U.aiSpeed },
        { label: '蚂蚁开源全双工语音模型 LLaDA3.0-Live', href: U.aiSpeed },
        { label: '谷歌预计 2027 年 TPU 产量与英伟达大致持平', href: U.lujiazui30 },
        { label: '证监会研究推出第二批主动 ETF 及联接基金', href: U.lujiazui30 },
        { label: '宽基 ETF 7 月以来净流入 1.3 万亿元', href: U.lujiazui30 },
        { label: '零跑接洽宁德时代评估巧克力换电，2027 目标 140 万辆', href: U.itMorning },
        { label: '锤子 SmartisanOS 云相册宣布 2027/3/29 停服', href: U.itMorning },
        { label: '元旦档合家欢动画《奇妙萌可之鲸鱼宝石传说》1/1 上映', href: U.film },
        { label: '《无名之辈：意义非凡》预售 487 元垫底（成本 2 亿）', href: U.film },
      ],
    },
  ],
  note: '信息截至 2026 年 12 月 30 日 07:30（GMT+8）。本页为当日公开信息汇总，内容依据央视《新闻联播》、新华社、人民日报、公安部刑侦局及各公司官方公告与媒体报道整理；美股与大宗商品行情为 12/29 收盘数据，A 股年度跌幅按上年末收盘价与 12/29 收盘价计算，今日为 2026 年最后一个交易日，具体以官方发布为准；财经内容仅为信息梳理，不构成投资建议。所有原文链接在新窗口打开。',
};
