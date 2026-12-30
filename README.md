# Nova Gallery · shadcn-vue 组件外观图鉴

把 **shadcn-vue `reka-nova` 风格的全部 68 个 UI 组件** 放在一个页面里，方便逐个看外观、点交互、读源码；另有一个 **官方精选页 `/official`**，把官网首页瀑布与 `/create` 两套预览里的 **84 张官方成品卡片** 也原样搬进来。只用来看和学，不是产品模板。

在线预览：<https://shadcnvuenovacomponentappearancelearn.pages.dev/>（Cloudflare Pages，支持直接访问 `/official`）。

## 快速开始

环境要求：Node 22+、pnpm 10+。

```bash
git clone https://github.com/haruki1953/ShadcnVueNovaComponentAppearanceLearn.git
cd ShadcnVueNovaComponentAppearanceLearn
pnpm install        # 依赖版本锁定在 pnpm-lock.yaml
pnpm dev            # 本地预览（默认 http://localhost:5173）
pnpm build          # 类型检查 + 生产构建（唯一验收标准）
pnpm preview        # 预览 dist/（默认 http://localhost:4173）
```

需要局域网内其他设备访问时，用 `pnpm preview --host 0.0.0.0` 启动。

页面入口：

- `/`：68 个 Nova 组件图鉴（单页）
- `/official`：官方卡片精选（84 张：首页瀑布 16 + `/create` 默认预览 35 + `/create` 预览二 33）

## 页面里有什么

### `/` 组件图鉴

- **单页 68 个组件**，按 5 类分组：
  - 基础元素 15 · 表单选择 15 · 展示反馈 16 · 浮层导航 15 · 对话智能 7
- **56 个常规卡片 + 9 个跨两列宽卡片**（Carousel、Chart、Code Block、Message Scroller、Navigation Menu、Questionnaire、Resizable、Sidebar、Table 等需要横向空间的组件）。
- **每个示例都可真实交互**：弹窗、抽屉、菜单、命令面板、日期选择、问卷、轮播、可拖拽分栏、可折叠侧边栏、Toast 等。
- **查看源码**：每张卡片右下角点「查看源码」，右侧面板按需加载该组件的全部 `.vue` / `.ts` 文件，可切换文件、复制源码，并显示 npm 依赖与组合组件。
- **浅色 / 深色主题**：右上角切换，记忆在 `localStorage`；只使用 Nova 语义色变量。
- **找组件**：
  - 吸顶分类 Tabs 只看某一类；
  - 搜索框支持组件名、中文说明、分类、npm 依赖；按 `/` 快速聚焦，输入框内 `Esc` 清空；
  - 左侧目录（移动端在左上角菜单里）点分类筛选，点组件名直接跳到卡片；
  - Hero 区右侧是 Nova 主题变量速览：色板、图表色阶、圆角推导与字体。

### `/official` 官方卡片精选

- **三套官方陈列，共 84 张**：
  - 首页卡片瀑布 16 张（UiElements、SidebarNav、SavingsTargets、QrConnect、MessageScrollerDemo、Payments…）
  - `/create` 默认预览（preview-02）35 张（银行账户、投资组合、交易记录、偏好设置…）
  - `/create` 预览二（preview）33 张（开发者平台、可观测性、账单、团队邀请、数据可视化…）
- **吸顶分段导航 + 搜索**：按卡片名过滤，如 `saving`、`chart`、`sidebar`；滚动时自动高亮当前区块。
- **响应式瀑布**：手机单列，宽屏 3~5 列，与组件图鉴共用浅色 / 深色主题。
- **尽量保留官网原码**：仅做两处必要适配——Hugeicons 图标换成 Lucide、Unovis 图表改用轻量 SVG 兼容层（不引入 three / leaflet / maplibre 等重型依赖）；另有自动导入、官方内部模块的小兼容，全部记录在 [docs/05-官方精选页与适配说明.md](./docs/05-官方精选页与适配说明.md)。

## 适合怎么看

1. 先扫一遍 Hero 右侧的主题变量卡，对 Nova 的中性灰阶、`0.625rem` 基准圆角和图表色阶有个印象。
2. 从「基础元素」往下滚，对比 Button 的 6 种变体 × 8 种尺寸、Badge、Input、Toggle 等高频件的默认尺寸与状态。
3. 遇到感兴趣的组件，直接点开弹层、菜单、表单试用；再点「查看源码」对照实现。
4. 切到深色模式，检查同一组组件在暗色下的描边与层次。

## 项目结构（简版）

```
src/
├── components/ui/          # 68 个 Nova 组件源码（477 个文件，官方注册表快照）
├── components/gallery/     # 组件图鉴：顶栏、侧栏、Hero、工具栏、展品卡、源码面板
├── components/showcase/demos/  # 68 个 <Name>Demo.vue 示例
├── components/official/    # 官方精选：home / preview-02 / preview 卡片源码 + charts.ts 兼容层
├── components/IconPlaceholder.vue  # 官方卡片的 Lucide 图标显式映射
├── pages/                  # GalleryPage.vue（/）、OfficialPage.vue（/official）
├── router/index.ts         # vue-router：两个路由，页面懒加载
├── showcase/               # catalog.json、registry.ts、types.ts
├── composables/、lib/      # useDesignSystemSearchParams、源码懒加载、聊天演示脚本等
└── style.css               # Nova 主题变量 + 自托管 Geist 字体 + 展厅工具类
```

更详细的定位、技术栈、代码约定、踩坑速查、本地 UI 生成物改动与验收记录见 [AGENTS.md](./AGENTS.md)。

## 学习笔记（`docs/`）

除了看组件，这个项目还留了一套可以慢慢读的笔记，全部在 [`docs/`](./docs/README.md)：

- [01 · shadcn-vue 入门](./docs/01-shadcn-vue入门.md)：它为什么不是普通 npm 组件库；`cva` / `cn` / Reka UI / Tailwind 各自管什么；怎么读一个组件的源码；用图鉴学组件的 5 条路线。
- [02 · Nova 样式变量系统](./docs/02-Nova样式变量系统.md)：逐段拆 `src/style.css`，讲清 `@theme inline`、`:root` / `.dark`、oklch、圆角推导、暗色机制、Tailwind v4 与 v3 的差异，附 4 个换肤练习。
- [03 · 与 pocket-chat\vue3 的样式对比](./docs/03-与pocket-chat样式对比.md)：库驱动（Element Plus + Naive UI + Sass + Tailwind v3）vs 源码驱动（shadcn-vue + Reka UI + Tailwind v4），含变量分层、透明度、暗色、圆角、动效、类名映射和互相借鉴的思路。
- [04 · 踩坑与验证笔记](./docs/04-踩坑与验证笔记.md)：类型检查、Reka / Nova API、布局交互的坑，以及 Chrome headless 验证方法。
- [05 · 官方精选页与适配说明](./docs/05-官方精选页与适配说明.md)：`/official` 的来源、84 张卡片清单、图标 / 图表 / 自动导入等适配、暂未搬的官方内容与验证记录。

## 关于数据与素材

- 组件源码与元数据来自官方 `reka-nova` 注册表快照（2026-12-14），与参考项目 `shadcn-gallery` 的快照一致；`src/components/ui/` 只有 4 处为构建 / 页面体验做的本地改动，全部记录在 `AGENTS.md` 第 7 节。
- 字体 Geist Variable 自托管在 `public/fonts/`（约 29 KB），插画 / 头像为 `public/images/` 下的本地 SVG；组件图鉴本身不发任何网络请求。
- 图表示例用原生 SVG 消费 `ChartContainer` 注入的 `--color-*` 变量，因此没有安装 `@unovis/vue`。
- `/official` 的官方卡片源码来自 `unovue/shadcn-vue` 的 `dev` 分支（首页卡片、preview-02、preview 快照与 `MessageScrollerDemo` 等），只做了轻量适配；其中 `AssignIssue`、`Contributors`、`NoTeamMembers`、`ObservabilityCard`、`AlbumCard` 保留了官网原有的 GitHub / Unsplash 远程图片，离线时这些图片不显示，其余卡片不受影响。

## 说明与许可

- GitHub 公开仓库：<https://github.com/haruki1953/ShadcnVueNovaComponentAppearanceLearn>
- 本项目代码以 [MIT License](./LICENSE) 开源；`src/components/ui/` 与 `src/components/official/` 中的 shadcn-vue 官方源码（MIT）、自托管的 Geist 字体（SIL OFL 1.1）等第三方作品的版权与许可见 [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md)。
- 本项目仅用于学习与外观参考；shadcn-vue、Reka UI、Lucide 等版权归各自项目所有。
