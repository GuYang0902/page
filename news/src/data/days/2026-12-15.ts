import type { DayData } from '../types';

const U = {
  lb15: 'https://ysxw.cctv.cn/article.html?toc_style_id=feeds_default&item_id=8351695064072103882&channelId=1215',
  lbVid15: 'https://ysxw.cctv.cn/video.html?toc_style_id=video_default&t=1797335402785&item_id=13248269446396873174&channelId=1215',
  dom15: 'https://tv.cctv.com/2026/12/15/VIDEljFcsks9Lc1jIjUOonvX261215.shtml',
  lula15: 'https://ysxw.cctv.cn/video.html?toc_style_id=video_default&t=1797420375723&item_id=4670774820567025856&channelId=1117',
  trump15: 'https://ysxw.cctv.cn/video.html?toc_style_id=video_default&t=1797419692420&item_id=17191142570541754414&channelId=1117',
  sinaPre15: 'https://cj.sina.com.cn/articles/view/5835524730/15bd30a7a02002dnw6',
  sinaCpbd15: 'https://finance.sina.com.cn/stock/cpbd/2026-12-15/doc-inkeeevx2153323.shtml?cref=cj',
  sinaFut15: 'https://finance.sina.com.cn/money/future/fmnews/2026-12-15/doc-inkeemcr2665388.shtml',
  sinaYin15: 'https://finance.sina.com.cn/stock/marketresearch/2026-12-15/doc-inkehukv9267955.shtml',
  glh15: 'https://cj.sina.com.cn/articles/view/5115326071/130e5ae77020035mou',
  ithome15: 'https://www.ithome.com/1/041/832.htm',
  ithomeList15: 'https://www.ithome.com/list/2026-12-15.html',
  korea15: 'https://www.ithome.com/1/041/841.htm',
  astra15: 'https://www.ithome.com/1/042/380.htm',
  lenovo15: 'https://www.ithome.com/1/041/973.htm',
  horizon15: 'https://www.ithome.com/1/042/390.htm',
};

export const day20261215: DayData = {
  date: '2026-12-15',
  weekday: '星期二',
  label: '12 月 15 日 · 星期二',
  summary: '一份给忙碌的人看的当日速览：G20 迈阿密峰会多场会晤与中美共识、苹果 Apple 智能中国首秀、法拉第未来 12 年后退出整车制造、央行单日 9000 亿逆回购，以及微信上线方言语音转文字。',
  keywords: [
    { tag: 'G20 迈阿密', desc: '多场会晤 · 芯片合作共识' },
    { tag: 'Apple 智能', desc: 'iOS 27.3 中国首秀' },
    { tag: 'FF 退车', desc: '12 年交付约 20 辆' },
    { tag: '9000 亿逆回购', desc: '央行稳流动性 · 11 月数据出炉' },
  ],
  sections: [
    {
      key: 'ai',
      lead: {
        id: 'ai-lead', tags: ['DeepSeek', '华为昇腾', '联合训练'], hot: true, src: '12/15',
        title: 'DeepSeek V4.1 Flash-1214 发布：英伟达与昇腾联合训练，API 价格不变',
        body: '深度求索迭代 DeepSeek-V4.1-Flash-1214，官方网页端、App 与 API 模型同步切换，API 调用方式与价格保持不变。公告首次明确该模型通过英伟达和华为加速卡联合训练，主打 Agent 能力全面提升与长程复杂任务执行能力，成为国产算力与前沿模型协同的标志性案例。',
        takeaway: '次日（12/16）披露的评测显示，DeepSeek 与华为联合开发评测集后，昇腾算子效率提升至 3.57 倍。',
        links: [
          { label: 'IT之家 · IT早报 1215', href: U.ithome15 },
          { label: '新浪财经 · 操盘必读 12-15', href: U.sinaCpbd15 },
        ],
      },
      cards: [
        {
          id: 'ai-korea', tags: ['韩国', '全民 AI'], src: '12/15',
          title: '韩国总统李在明官宣「全民 AI」上线：自研模型免费向国民开放',
          body: '韩国总统李在明 12 月 15 日上午宣布，韩国自主研发的「全民 AI」正式迈出第一步。该项目由 SK 电讯、KT、Kakao 三大财团承建，韩国副总理裴庆勋此前称其性能已达海外付费 AI 的 90%，目标是让国民以低成本使用本土模型服务。',
          meta: '关键词：自研模型 · 三大财团 · 性能达付费版 90%',
          links: [{ label: 'IT之家 · 韩国「全民 AI」上线', href: U.korea15 }],
        },
        {
          id: 'ai-gpt', tags: ['GPT-6.3', '能力边界'], src: '12/15',
          title: 'GPT-6.3 Astra 看写字动作就能猜字，网友直呼「恐怖如斯」',
          body: '在 12 月 12 日发布后，OpenAI 最强模型 GPT-6.3 Astra 的更多玩法被开发者挖出：不拍纸上内容，仅凭分析声音或动作轨迹就能判断用户写了什么字，博主提醒「取款时记得遮挡严实」。同日 Epic Games 高层表示，该模型擅长大型项目，几个月就能做出开放世界规模媲美《GTA 6》地图的作品。',
          meta: '关键词：声学与动作推断 · 隐私新议题',
          links: [{ label: 'IT之家 · GPT-6.3 Astra 实测', href: U.astra15 }],
        },
        {
          id: 'ai-video', tags: ['视频模型', '价格战'], src: '12/15',
          title: '阿里发布 HappyWan：1080P 视频 1.2 元/秒，不到同类刊例价三分之一',
          body: '新浪财经盘前播报披露，阿里巴巴发布 HappyWan，1080P 视频定价 1.2 元/秒，即梦、剪映、CapCut 同步上线；一周内 Sand.ai 的 MAGI-2 以 0.5 元/秒持续放量，GPT-6.3 Astra 则以写代码驱动 Blender 渲染切入视频生产，AI 视频进入多路线混战。',
          meta: '关键词：1.2 元/秒 · 多模型同步上线',
          links: [{ label: '新浪财经 · 操盘必读 12-15', href: U.sinaCpbd15 }],
        },
      ],
    },
    {
      key: 'dev',
      lead: {
        id: 'dev-lead', tags: ['WorkBuddy Code', '腾讯', '版本升级'], hot: true, src: '12/15',
        title: '腾讯 CodeBuddy 正式更名 WorkBuddy Code，5.0 版本 12/15 同步推出',
        body: '腾讯公司公关总监张军 12 月 14 日宣布，CodeBuddy 正式更名为 WorkBuddy Code，并于 15 日同步推出 5.0 全新版本，带来更稳定的长任务执行、更灵活的人机协作、更完善的自动化验证能力，以及全新升级的 AI 研发工作台。',
        takeaway: '同日海光信息发布新一代 DCU 产品「深算四号」及配套超节点系统设计方案，国产算力栈继续补齐。',
        links: [
          { label: 'IT之家 · IT早报 1215', href: U.ithome15 },
          { label: '新浪财经 · 格隆汇盘前要点', href: U.glh15 },
        ],
      },
      cards: [
        {
          id: 'dev-lenovo', tags: ['本地大模型', '开源生态'], src: '12/15',
          title: '联想 AI 主机 P7 定档 12/16 首发：100B 模型可本地跑',
          body: '联想宣布 AI 主机 P7 于 12 月 16 日首发上市，采用此芯 P1 SoC（12 核 CPU、45TOPS NPU）与后摩漫界 M50 dNPU（160 TOPS INT8、独立内存）异构设计，两者结合支持 100B 参数模型本地运行。',
          meta: '关键词：45+160 TOPS · 100B 本地运行',
          links: [{ label: 'IT之家 · 联想 AI 主机 P7', href: U.lenovo15 }],
        },
        {
          id: 'dev-chip', tags: ['智驾芯片', '合规'], src: '12/15',
          title: '地平线余凯确认星空 S6P 不受美国 BIS 新规影响，可正常量产发货',
          body: '地平线创始人兼 CEO 余凯发文称，经与上游供应链及合规方验证，星空芯片 S6P 在美国 BIS 新规下不受影响，可正常生产发货；该芯片 650T AI 算力可流畅运行本地大语言模型，已适配主流开源模型，支持车载智能体不依赖云端运行。',
          meta: '关键词：650T 算力 · 本地开源大模型 · CCATS 认证',
          links: [{ label: 'IT之家 · 地平线余凯全文', href: U.horizon15 }],
        },
        {
          id: 'dev-privacy', tags: ['行业自律', '标识符'], src: '12/15',
          title: '华为、小米、腾讯等十家企业签署匿名标识符自律公约，用户可关闭个性化推荐',
          body: '《智能终端匿名标识符数据安全管理自律公约》发布，华为、小米、OPPO、vivo、荣耀、字节、腾讯、百度、淘天、快手等签署，明确用户可关闭个性化推荐，加强匿名标识符全链路安全管理。',
          meta: '关键词：十家签署 · 可关闭推荐',
          links: [{ label: 'IT之家 · IT早报 1215', href: U.ithome15 }],
        },
      ],
    },
    {
      key: 'finance',
      lead: {
        id: 'finance-lead', tags: ['央行', '9000 亿逆回购'], hot: true, src: '12/15',
        title: '央行单日 9000 亿逆回购托底流动性，11 月 M2 同比增 7.1%',
        body: '央行公告 12 月 15 日开展 5000 亿元 6 个月期买断式逆回购和 4000 亿元 14 天期逆回购，合计 9000 亿元，当日有 6000 亿元到期。同日公布数据显示，11 月末 M2 余额 361.04 万亿元、同比增长 7.1%，前 11 个月人民币贷款增加 11.64 万亿元，社融增量 30.21 万亿元。',
        takeaway: 'A 股当日低开后回升，沪指跌 0.14% 报 3627.56 点，创业板指涨 0.28%，两市成交 1.35 万亿元。',
        links: [
          { label: '新浪财经 · A 股盘前播报', href: U.sinaPre15 },
          { label: '央视网 · 国内联播快讯', href: U.dom15 },
        ],
      },
      cards: [
        {
          id: 'fin-us', tags: ['美股', '美联储'], src: '12/15',
          title: '美股三大指数跌超 1%，英伟达创年内收盘新低，1 月加息概率 82.7%',
          body: '12 月 14 日美股道指跌 1.01%、标普 500 跌 1.15%、纳指跌 1.18%，费城半导体指数跌超 3%，Meta 跌超 4%、英伟达跌逾 3% 创年内收盘新低。美联储穆萨莱姆称降至 2% 通胀仍需「几次」加息，CME 数据显示明年 1 月加息 25 个基点概率达 82.7%。',
          meta: '关键词：费半跌超 3% · 1 月加息定价 82.7%',
          links: [{ label: '新浪财经 · 盘前播报', href: U.sinaPre15 }],
        },
        {
          id: 'fin-stable', tags: ['稳市机制', '证监会'], src: '12/15',
          title: '中央财办与证监会齐发声：发挥中央汇金类「平准基金」功能',
          body: '证监会党委（扩大）会议部署落实中央经济工作会议精神，强调进一步健全稳市机制、支持中央汇金发挥类「平准基金」功能，加强 IPO、再融资、融资融券逆周期调节，鼓励上市公司加大分红回购增持，支持中长期资金入市。',
          meta: '关键词：类平准基金 · 逆周期调节 · 公募改革',
          links: [
            { label: '新浪财经 · 操盘必读 12-15', href: U.sinaCpbd15 },
            { label: '新浪财经 · 银华投顾每日观点', href: U.sinaYin15 },
          ],
        },
        {
          id: 'fin-tax', tags: ['消费税', '2027 新规'], src: '12/15',
          title: '2027 年起调整部分消费税：小汽车、摩托车征收环节后移至零售',
          body: '自 2027 年 1 月 1 日起，我国对部分消费税应税消费品的征收环节、税目和税率作出调整，涉及小汽车、摩托车、珠宝等品类，征税环节从生产、进口后移至零售；中信证券认为重在优化税制和税源分布，而非短期增收。',
          meta: '关键词：征收后移 · 2027/1/1 生效',
          links: [
            { label: 'IT之家 · IT早报 1215', href: U.ithome15 },
            { label: '新浪财经 · 操盘必读', href: U.sinaCpbd15 },
          ],
        },
      ],
    },
    {
      key: 'news',
      lead: {
        id: 'news-lead', tags: ['G20', '迈阿密峰会'], hot: true, src: '12/15',
        title: 'G20 迈阿密峰会密集会晤：中美达成重要共识，美方称愿向中国出口更多芯片',
        body: '当地时间 12 月 14—15 日，二十国集团领导人第二十一次峰会在迈阿密举行。国家主席习近平在峰会第一阶段围绕「增长和去监管」发表重要讲话，并会见法国总统马克龙、英国首相伯纳姆、巴西总统卢拉；15 日晚应邀出席美国总统特朗普举行的晚宴，双方就中美关系深入交换意见、达成重要共识，特朗普表示美国愿向中国出口更多芯片，双方同意在芯片领域开展合作。',
        takeaway: '国务院总理李强签署国务院令，公布《生产安全事故隐患排查治理条例》，自 2027 年 1 月 1 日起施行。',
        links: [
          { label: '央视网 · 新闻联播速览 12.15', href: U.lb15 },
          { label: '央视新闻 · 多拉尔庄园晚宴', href: U.trump15 },
          { label: '央视新闻 · 会见巴西总统卢拉', href: U.lula15 },
        ],
      },
      cards: [
        {
          id: 'news-economy', tags: ['11 月经济数据', '向新向优'], src: '12/15',
          title: '国新办发布会：11 月国民经济运行总体平稳，向新向优态势明显',
          body: '国家统计局 12 月 15 日发布数据：11 月规模以上工业增加值同比增 4.6%、社零增 0.5%，高技术制造业增加值增 18.3%；1—11 月固投降 8.9%、房地产开发投资降 22.1%，新旧动能分化延续。',
          meta: '关键词：高技术制造 +18.3% · 新旧动能分化',
          links: [
            { label: '央视网 · 新闻联播', href: U.lbVid15 },
            { label: '新浪财经 · 期货日报', href: U.sinaFut15 },
          ],
        },
        {
          id: 'news-quake', tags: ['会宁地震', '抗震救灾'], src: '12/15',
          title: '会宁 5.8 级地震抗震救灾有序推进，伤员救治与基础设施修复加紧展开',
          body: '甘肃会宁 5.8 级地震后，伤员救治、群众安置、基础设施修复等各项工作加紧推进。同期我国中东部大范围雨雪冰冻天气持续，中央气象台发布暴雪、冰冻黄色预警和低温蓝色预警。',
          meta: '关键词：伤员救治 · 暴雪冰冻黄色预警',
          links: [{ label: '央视网 · 新闻联播速览 12.15', href: U.lb15 }],
        },
        {
          id: 'news-world', tags: ['国际', '俄乌停火'], src: '12/15',
          title: '国际联播快讯：俄乌宣布岁末年初停火三次，加沙医院燃料告急',
          body: '12 月 15 日《新闻联播》国际快讯：俄乌双方宣布将在岁末年初停火三次；加沙地带卫生部门警告医院燃料即将耗尽；欧洲央行任命埃尔南德斯·德科斯为下一任行长，拉加德将于 2027 年 2 月 7 日离任。',
          meta: '关键词：三次停火 · 加沙医疗 · 欧洲央行换届',
          links: [{ label: '央视网 · 新闻联播 12/15', href: U.lbVid15 }],
        },
      ],
    },
    {
      key: 'tech',
      lead: {
        id: 'tech-lead', tags: ['iOS 27.3', 'Apple 智能'], hot: true, src: '12/15',
        title: '苹果 iOS 27.3 推送：Apple 智能在中国首秀，iPhone 新增中国公共预警',
        body: '苹果 12 月 15 日向 iPhone 和 iPad 用户推送 iOS / iPadOS 27.3（内部版本号 24C69），距上版正式版间隔 35 天，Apple 智能正式面向中国用户推出；更新说明还显示支持中国公共预警系统警报推送，涵盖地震、台风等灾害。苹果 CEO 特努斯在柏林受访时称自己每天多次使用 Siri AI，否认苹果在 AI 领域被动。',
        takeaway: '同日苹果推出 Apple Watch 新年挑战赛；次日曝光 iOS 27.3 的地震预警细节引发广泛讨论。',
        links: [
          { label: 'IT之家 · IT早报 1215', href: U.ithome15 },
          { label: 'IT之家 · 12/15 新闻列表', href: U.ithomeList15 },
        ],
      },
      cards: [
        {
          id: 'tech-ff', tags: ['法拉第未来', '造车落幕'], hot: true, src: '12/15',
          title: '造车 12 年仅交付约 20 辆，法拉第未来官宣退出整车制造',
          body: '法拉第未来（FF）12 月 14 日宣布计划整体出售整车业务及相关资产，正式退出 AI 整车制造，聚焦机器人产业链 AI 技术与 Physical AI 投资控股；12 年投入近 40 亿美元、公开交付约 20 辆（FF 91 约 17 辆、FX Super One 约 4 辆）。贾跃亭在微博承认辜负投资人信任，承诺公司回归正轨前只拿加州最低工资。',
          meta: '关键词：12 年 40 亿美元 · 约 20 辆交付 · 整体出售',
          links: [{ label: 'IT之家 · IT早报 1215', href: U.ithome15 }],
        },
        {
          id: 'tech-wechat', tags: ['微信', '方言识别'], src: '12/15',
          title: '微信上线「方言语音转文字」，覆盖全国 171 个城市或地区',
          body: '微信官方 12 月 14 日宣布推出「可方言转文字」能力，长辈用熟悉的方言发语音，接收方可直接看文字，无需反复听，识别覆盖全国 171 个城市或地区，直击家庭跨代沟通痛点。',
          meta: '关键词：171 个城市 · 长辈友好',
          links: [{ label: 'IT之家 · IT早报 1215', href: U.ithome15 }],
        },
        {
          id: 'tech-evergrande', tags: ['恒大汽车', '退市'], src: '12/15',
          title: '恒大汽车正式从港股退市：市值蒸发超 99%，负债约为资产 180 倍',
          body: '恒大汽车自 2025 年 4 月停牌，因未能在期限内满足复牌指引被港交所取消上市地位；市值从峰值 6000 亿港元跌至不足 20 亿港元，负债约为资产的 180 倍，目前仅余 7 名员工。',
          meta: '关键词：6000 亿→不足 20 亿港元 · 仅余 7 人',
          links: [{ label: 'IT之家 · IT早报 1215', href: U.ithome15 }],
        },
      ],
    },
    {
      key: 'family',
      lead: {
        id: 'family-lead', tags: ['充电宝', '乘机新规'], hot: true, src: '12/15',
        title: '民航局拟升级充电宝登机门槛：须新国标 + CCC 认证，头部厂商已切产线',
        body: '民航局就充电宝乘机新规公开征求意见，要求境内购买的充电宝须符合新国标并具备 CCC 认证；倍思、绿联、安克创新等头部厂商已启动产线切换，多款新国标认证产品上市。这条新规直接关系到全家出行时随身充电宝能不能过安检。',
        takeaway: '同期我国中东部大范围雨雪冰冻持续，17 日起新一轮低温雨雪来袭，湖北、安徽等地需注意出行安全。',
        links: [
          { label: 'IT之家 · IT早报 1215', href: U.ithome15 },
          { label: '央视网 · 国内联播快讯', href: U.dom15 },
        ],
      },
      cards: [
        {
          id: 'fam-vivo', tags: ['家庭用车', '长续航'], src: '12/15',
          title: 'vivo S70 系列发布：8000mAh 电池 + IP68/IP69，国补价 2899 元起',
          body: 'vivo S70 系列 12 月 14 日晚发布，标准版搭天玑 8450 满血版跑分 230 万+，旗舰版升级第四代骁龙 8s 跑分超 260 万，全系配 8000mAh 蓝海电池与 IP68+IP69 防尘抗水，适合重度续航与户外场景。',
          meta: '关键词：8000mAh · IP68+IP69 · 2899 元起',
          links: [{ label: 'IT之家 · IT早报 1215', href: U.ithome15 }],
        },
        {
          id: 'fam-byd', tags: ['新车', '家用纯电'], src: '12/15',
          title: '比亚迪第三代秦 PLUS EV 规格公布：全系 505km 续航，12/16 上市',
          body: '基于 e 平台 3.0 Evo 打造，配备后五连杆独立悬架，全系 505km 纯电续航，定位家用高性价比纯电轿车；次日以限时 9.69 万—10.69 万元正式上市。',
          meta: '关键词：505km · 后五连杆 · 12/16 上市',
          links: [{ label: 'IT之家 · IT早报 1215', href: U.ithome15 }],
        },
        {
          id: 'fam-media', tags: ['杭州', '中国新媒体大会'], src: '12/15',
          title: '2026 中国新媒体大会在杭州开幕，发布主流媒体优质 IP 培养十项举措',
          body: '12 月 15 日在浙江杭州开幕，通过平行论坛与新媒体技术展聚焦内容创新、技术应用和延伸新闻服务，并发布主流媒体优质 IP 培养十项举措。同期我国矿业权出让登记等制度全面落地。',
          meta: '关键词：杭州 · 十项举措 · 矿业权统一登记',
          links: [{ label: '央视网 · 国内联播快讯', href: U.dom15 }],
        },
      ],
    },
  ],
  omt: {
    title: '12 年、40 亿美元、约 20 辆车：一个造车梦的句号',
    sub: '当法拉第未来宣布整体出售整车业务，最值得回看的不是嘲讽，而是一组极其冷静的数字。',
    paragraphs: [
      '12 月 14 日，法拉第未来发出公开竞争性出售邀请函，正式退出 AI 整车制造。IT之家按公开记录统计：自 2014 年立项至今 <strong>12 年、近 40 亿美元投入，累计交付约 20 辆整车</strong>——FF 91 约 17 辆、FX Super One 约 4 辆。',
      '贾跃亭在投资者周报里承认「辜负投资人信任」，承诺公司回归正轨前只拿加州最低工资，并把转向解释为「AI 递归时代重新出发」，未来聚焦机器人产业链 AI 技术与 AI 视舱平台。同一天，恒大汽车正式从港股退市，市值从 6000 亿港元蒸发至不足 20 亿港元。',
      '两条同一周落地的新闻摆在一起，像给狂热的造车年代做了一次结算：技术叙事可以融资，但最终交付量、现金流和工厂节拍，才是不会说谎的裁判。',
    ],
    timeline: [
      { t: '2014', text: '法拉第未来启动造车计划' },
      { t: '12 年', text: '累计投入近 40 亿美元，公开交付约 20 辆' },
      { t: '12/14', text: '发出整车业务公开竞争性出售邀请函' },
      { t: '12/15', text: '恒大汽车正式从港交所退市' },
    ],
    eggs: [
      {
        k: '彩蛋 01 · 打码失效',
        title: 'GPT-6.3 Astra 靠声音和动作轨迹猜出你写的字',
        body: '不拍纸面、只分析笔迹动作与声音即可还原文字，博主提醒「以后取款记得遮挡严实」；物理世界的侧信道，正在成为 AI 的新战场。',
        links: [{ label: 'IT之家 · 12/15 报道', href: U.astra15 }],
      },
      {
        k: '彩蛋 02 · 反诈新套路',
        title: '「虚假车辆召回」诈骗专挑 iPhone 用户，有人被骗超 100 万元',
        body: '公安部刑侦局披露，骗子利用 iMessage 走流量、境外号码也能批量注册苹果 ID 全国撒网；收到「召回」短信务必回官方渠道核实。',
        links: [{ label: 'IT之家 · IT早报 1215', href: U.ithome15 }],
      },
    ],
    links: [{ label: 'IT之家 · IT早报 1215', href: U.ithome15 }],
    footLeft: '来源：IT之家 / 央视新闻 · 12/15',
    footRight: '"故事可以讲十二年，交付量只认一辆一辆"',
  },
  stats: [
    { value: '9000 亿', label: '央行单日逆回购操作' },
    { value: '约 20 辆', label: '法拉第未来 12 年交付量' },
    { value: '171 个', label: '微信方言识别覆盖城市' },
    { value: '82.7%', label: '美联储 1 月加息概率定价' },
  ],
  sources: [
    {
      title: '时事',
      items: [
        { src: '央视网', label: '新闻联播速览 2026.12.15', href: U.lb15 },
        { src: '央视网', label: '《新闻联播》 20261215 完整版', href: U.lbVid15 },
        { src: '央视网', label: '国内联播快讯 12/15', href: U.dom15 },
        { src: '央视新闻', label: '习近平会见巴西总统卢拉', href: U.lula15 },
        { src: '央视新闻', label: '习近平出席美国总统举行的晚宴', href: U.trump15 },
      ],
    },
    {
      title: '财经',
      items: [
        { src: '新浪财经', label: 'A 股盘前播报 12-15', href: U.sinaPre15 },
        { src: '新浪财经', label: '操盘必读 2026-12-15', href: U.sinaCpbd15 },
        { src: '新浪财经', label: '光大期货 12 月 15 日金融日报', href: U.sinaFut15 },
        { src: '新浪财经', label: '银华投顾每日观点 12.15', href: U.sinaYin15 },
        { src: '新浪财经', label: '格隆汇 12.15 盘前要点', href: U.glh15 },
      ],
    },
    {
      title: '科技与 AI',
      items: [
        { src: 'IT之家', label: 'IT早报 1215', href: U.ithome15 },
        { src: 'IT之家', label: '2026 年 12 月 15 日新闻列表', href: U.ithomeList15 },
        { src: 'IT之家', label: '韩国「全民 AI」上线', href: U.korea15 },
        { src: 'IT之家', label: 'GPT-6.3 Astra 看动作猜字', href: U.astra15 },
        { src: 'IT之家', label: '联想 AI 主机 P7', href: U.lenovo15 },
        { src: 'IT之家', label: '地平线星空 S6P 合规确认', href: U.horizon15 },
      ],
    },
  ],
  note: '信息截至 2026 年 12 月 15 日公开报道，依据央视《新闻联播》、新华社、新浪财经、IT之家等公开来源整理；部分数据为报道中援引的机构统计或厂商自述，以官方发布为准。财经内容仅为信息梳理，不构成投资建议。所有原文链接在新窗口打开。',
};
