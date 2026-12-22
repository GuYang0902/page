# news 站每日资讯自动发布手册

每天 07:00 由 WorkBuddy 定时任务触发（本机不关机，任务在本机执行）。本文档是唯一执行依据，未来运行时按步骤照做，无需人工确认，直接发布。

## 目标产物

一个新文件：`src/data/days/YYYY-MM-DD.ts`（YYYY-MM-DD 为当天日期），构建部署后 news.guyang.site 首页自动切换为当天内容，侧栏时间轴自动多出一天。

## 板块与 key（与 src/data/sections.ts 保持一致）

| key | 板块 | 内容要求 |
|---|---|---|
| `ai` | AI | 大模型发布/行业动态/治理，头条 + 4~5 卡片 |
| `dev` | 开发者开源 | GitHub 趋势、开源项目、工具链版本，头条 + 4~5 卡片 |
| `finance` | 财经 | 宏观（LPR/央行/美股）、A股、大宗，头条 + 4~5 卡片 |
| `news` | 时事 | 国内时政要闻优先（新闻联播、新华社），头条 + 4~5 卡片 |
| `tech` | 科技 | 数码/芯片/汽车/航天，头条 + 4~5 卡片 |
| `ent` | 娱乐 | 影视、音乐、综艺、行业动态，头条 + 4~5 卡片 |
| `family` | 亲子旅行 | 冬季/节假日文旅、亲子研学、遛娃攻略，头条 + 4~5 卡片 |
| `omt` | One More Thing | 1 条有趣/离谱/耐人寻味的科技轶事，含 3 个彩蛋 |

## 执行步骤

### 1. 广采集（WebSearch，目标候选池 ≥ 80 条原始条目）

**这是"编辑型"流程，不是接口式拼凑。** 先广撒网、后精选，禁止每板块只搜一轮就填格子。

- 每个板块至少 2 组不同角度的检索词（例：AI 板块既搜"大模型发布"，也搜"AI 治理/融资/翻车"），另加 1~2 组跨板块检索（国际要闻、汽车、科学趣闻、社会热点）。
- 每组检索记下全部可用条目（标题 + 链接 + 一句话要点），汇成当日候选池；候选池总量目标 ≥ 80 条，凑不够就换词再搜。
- **候选池先落盘**：写入 `news/.cache/YYYY-MM-DD.md`（原始素材清单，含链接），构建完成后可留档回溯。

### 2. 分析筛选（先判断"有意思"，再决定上什么）

从候选池里逐条过筛，按以下标准打分，选出各板块最值得讲的 5~6 条 + 1 条 Omt：

- **反差/意外**：结果与直觉相反（如"金价跌破 3600""只输出文本的模型拼回了千年彩陶"）；
- **第一次/纪录**：人类首次、历史新高、破纪录；
- **切身相关**：读者生活能碰到的事（医保缴费、寒潮、个税确认、遛娃去处）；
- **有数字**：可验证的具体数字比形容词有力；
- **故事性**：有过程、有转折、有"然后呢"。

淘汰标准：通稿改写无增量信息、纯软文/带货、与昨天页面重复的旧闻、只有标题没有可靠原文的。**宁缺毋滥**——某板块当天确实平淡，就少放一条，不要硬凑。

### 3. 精编成数据文件

参照 `src/data/types.ts` 的 `DayData` 接口和 `src/data/days/2026-12-22.ts` 的结构文风：- 文件顶部 `import type { DayData } from '../types';`，先定义 `const U = { ... }` 链接映射对象（每条链接一个 key），再 `export const dayYYYYMMDD: DayData = { ... }`。
- 必填字段：`date`（YYYY-MM-DD）、`weekday`（星期X）、`label`、`summary`（一段话速览）、`keywords`（4 个关键词 tag）、`sections`（7 个板块）、`omt`（含 title/sub/paragraphs/timeline/eggs×3/links/footLeft/footRight）、`stats`（4 个数字亮点）、`sources`（按板块分组的来源索引，含 One More Thing 与「其他当日收录」）、`note`（信息截止时间 + 免责声明，仿照 2026-12-22 的写法）。
- `src` 字段统一为 `MM/DD` 格式；`hot: true` 标记当板块最重磅条目；卡片 `id` 用 `板块缩写-主题` 命名。

### 4. 构建并部署

```bash
cd mysite && bash deploy/deploy.sh news
```

- 脚本内部：astro build → 清远程 `_astro` → scp 上传到阿里云（web root `/var/www/mysite/news`，域名 news.guyang.site）。
- **构建失败不得上线**：昨天页面保持在服务器上不受影响，直接进入第 5 步告警。

### 5. Git 提交推送

```bash
cd mysite
git add news/src/data/days/YYYY-MM-DD.ts news/DAILY_TASK.md
git commit -m "news: add YYYY-MM-DD daily"
git push origin main
```

远程为 https://github.com/GuYang0902/page.git。网络异常（代理 408/TLS 中断）时重试 `git push`，必要时加 `-c http.lowSpeedLimit=0 -c http.lowSpeedTime=999999`，不要用 force push。

### 6. 失败告警

任一环节失败且无法自行恢复时，用 Agent Mail（`mcp__agent-mail__SendMessage`）发邮件：标题「每日资讯发布失败 YYYY-MM-DD」，正文写明失败环节、错误摘要、是否已上线。当天页面保留昨天内容，不回滚不重试超过 3 次。

## 已知约束

- 本机 Windows，代理端口曾用 58770/10808，git 已配 `http.sslBackend=openssl`。
- 服务器 2G 内存，不要在服务器上构建；始终本机构建后 scp。
- 每天只生成一个数据文件；文件已存在说明当天已跑过，先与用户确认是否覆盖。
