# MySite — 三站 + 后端

个人站点集群：主站、独立博客、每日速览、AINews 四个 Astro 5 静态站，配一个 ASP.NET Core 后端（短链服务）。各站共用子域名 + nginx 分发与全站 HTTPS，主站/博客/每日速览共用设计令牌与明暗主题。

> GitHub 仓库：https://github.com/GuYang0902/page （`main` 分支）；项目按目录分站：site / blog / news / backend / deploy。

## 站点与目录

| 目录 | 域名 | 说明 | 构建页面 |
|---|---|---|---|
| `site/` | `guyang.site` | 主站：首页 / 工具 / 关于；15 个纯前端工具 + 1 个后端短链工具；`/api/` 反代后端 | 21 |
| `blog/` | `blog.guyang.site` | 独立博客：长滚动首页、文章、作品、相册、关于；`/posts/` 等路径由主站 301 兼容 | 9 |
| `news/` | `news.guyang.site` | 每日速览：后台式左右分栏，左侧日期时间轴（可收为 0 + 悬浮展开），右侧当日 6 板块资讯 + One More Thing + 跨日期搜索 | 2（随日期增长） |
| `ainews/` | `ainews.guyang.site` | AINews：参考 Machine Notes 的 AI 垂直站，原创解读 / Why it matters / Explainers + 7 个公开数据追踪面板 + 公司 Wire + 全站搜索 | 23（随数据增长） |
| `backend/` | `:5055` | ASP.NET Core 10 Minimal API + SQLite，四层洋葱架构，提供短链服务 | — |
| `deploy/` | — | nginx 四站配置、一键部署脚本、SSH 密钥、运维交付说明 | — |
| `_legacy/` | — | 早期单站版归档，不再维护 | — |

四个 Astro 站均独立 `npm install` / `npm run build`，无共享 node_modules。

## 技术栈

- 前端：Astro 5 静态输出 + TypeScript + 原生 CSS 设计令牌（明暗主题 + 首屏防闪屏脚本）
- 后端：ASP.NET Core 10（Minimal API）+ SQLite（Microsoft.Data.Sqlite）
- 后端分层：Domain / Application / Infrastructure / Web，依赖倒置 + 端口适配器
- 部署：阿里云 ECS `8.153.181.249` + nginx 1.24，`*.guyang.site` 通配符 A 记录，仅监听 80（HTTPS 证书预留）

## 本地开发

```bash
# 主站 / 博客 / 每日速览，各自独立
cd site|blog|news
npm install
npm run dev        # http://localhost:4321
npm run check      # 类型检查
npm run build      # 生成 dist/
npm run preview    # 预览构建产物

# 后端（另开终端，需 .NET 10 SDK）
cd backend
dotnet run --project MySite.Web    # http://127.0.0.1:5055
```

> 主站短链工具需要后端运行，其他 15 个工具纯前端。本地开发时前端 `PUBLIC_API_BASE` 指向 5055，生产留空走同域 `/api/`。

## 各站扩展方式

### 主站 `site/`
- `src/tools/simple/index.ts`：在 `SIMPLE_TOOLS` 数组加条目，通用页 + 列表自动收录
- 复杂工具：建 `src/tools/<id>/logic.ts` 与 `src/pages/tools/<id>.astro`，并在 `src/tools/registry.ts` 的 `featured` 注册
- 新增后端工具：Domain → Application（端口 + 用例）→ Infrastructure（适配器）→ Web 端点 → `src/lib/api.ts`

### 博客 `blog/`
- `content/posts/` 一篇一个 `.md`，写 frontmatter 后列表页、首页与详情页自动更新
- 主题色改 `src/styles/tokens.css`

### 每日速览 `news/`（每日更新主阵地）
- **板块配置**：`src/data/sections.ts` 集中管理 7 个板块的编号、标题、英文、描述和明暗配色；CSS 由 `sectionStyles()` 动态生成，板块导航、搜索筛选胶囊自动跟随
- **新增一天**：只加一个 `src/data/days/YYYY-MM-DD.ts`（含当日 sections、links、omt、stats、sources、note），`import.meta.glob` 自动汇总时间轴、日期页与 `/search-index.json`，不用改布局代码
- **日期路由**：`/` 渲染最新一天，`/YYYY/MM/DD/` 为独立静态页，可分享收藏
- **跨日期搜索**：`Ctrl+K` 或 `/` 唤起，按关键词 + 板块筛选，结果直达对应日期的具体卡片
- 6 个板块：AI / 开发者开源 / 财经 / 时事 / 科技 / 亲子旅行 + One More Thing 彩蛋

### AINews `ainews/`（AI 垂直深度站）
- **编辑内容**：`src/data/editorial.ts` 维护 Lead + Why it matters + 侧栏 + Latest news + Explainers，每篇附原始来源链接，静态生成 `/news/<slug>/` 与 `/explainers/<slug>/`
- **公开数据**：`npm run fetch-data`（`scripts/fetch-data.mjs`）采集 HF 热门模型与 Daily Papers、GitHub Releases、新增高星 AI 仓库、Claude/OpenAI/GitHub 状态页、Federal Register、OpenAI/AWS/NVIDIA 官方 RSS → `src/data/trackers.json`；单源失败自动沿用上次数据
- **页面路由**：`/` 首页、`[tracker].astro` 生成 7 个追踪列表页（models / research / releases / repos / status / policy / wire）、`/search-index.json` 全站搜索索引
- **视觉**：浅色报纸编辑风，支持明暗主题切换，CSS 内联避免首屏闪烁

### 后端 `backend/`
```text
MySite.Domain/         ③ 领域层：ShortLink 实体，零外部依赖
MySite.Application/    ② 应用层：用例编排 + 端口接口（IShortLinkRepository）
MySite.Infrastructure/ ④ 基础设施：SQLite 实现端口
MySite.Web/            ① 接口层：Program.cs 组合根 + /api 端点
```
API：`GET /api/health`、`POST /api/shorten`、`GET /api/{code}`（302），统一响应体 `{ status, message, data }`。换数据库只改 `Program.cs` 里 `IShortLinkRepository` 的注册行。

## 部署

```bash
# 一键部署（本地工作区执行，构建 → 清理远程 _astro 旧产物 → 上传）
./deploy/deploy.sh news      # 每日速览（默认）
./deploy/deploy.sh site      # 主站
./deploy/deploy.sh blog      # 博客
./deploy/deploy.sh ainews    # AI 垂直站
./deploy/deploy.sh all       # 四站全部

# 改 nginx 时同步配置并重载
scp -i deploy/ssh/deploy_ed25519 deploy/nginx.conf root@8.153.181.249:/etc/nginx/sites-available/mysite
ssh -i deploy/ssh/deploy_ed25519 root@8.153.181.249 "nginx -t && systemctl reload nginx"
```

远程目录映射：`site/` → `/var/www/mysite/site`、`blog/` → `/var/www/mysite/blog`、`news/` → `/var/www/mysite/news`、`ainews/` → `/var/www/mysite/ainews`。`search-index.json` 设 `no-cache`，静态资源 30 天长缓存，HTML 不缓存。四站均启用 Let's Encrypt HTTPS，80 端口 301 跳转 443。详见 `deploy/部署交付说明.md`。

## 验证状态（2026-12-22）

- 主站：`astro check` 0 错 0 警，build 21 页，线上 200
- 博客：`astro check` 0 错 0 警，build 9 页，线上 200
- 每日速览：`astro check` 0 错 0 警，build 2 页 + 101 条搜索索引，36 条当日卡片、189 处原文外链；线上明暗主题、7 板块、搜索、侧栏折叠均正常，0 控制台错误
- 后端：`dotnet build` 4 项目 0 警告 0 错误；短链创建 → 302 → 404 → CORS 预检通过

## 相关文档

- `deploy/部署交付说明.md`：服务器上线记录与运维命令
- `../网站与Agent架构设计.md`：架构演进规划（P2~P5）
