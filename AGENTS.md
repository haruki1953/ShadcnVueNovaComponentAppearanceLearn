# AGENTS.md

> 全局 `AGENTS.md`（`~/.config/opencode/AGENTS.md`）已经覆盖：双机分工、工具链与代理、Syncthing 规则、git 权限、资源约束、语言要求。
> **本文件只写这个项目专属的内容**：定位、技术栈、页面结构、代码约定、学习笔记、本地的 UI 生成物改动、验收标准。

## 1. 项目定位

- **shadcn-vue × Nova 风格的外观图鉴**，两个页面：
  - `/`：把官方 `reka-nova` 注册表里的全部 **68 个 UI 组件** 一个不落地摆在同一页上，每个组件给一个可真实交互的示例，并可查看源码。
  - `/official`：**官方卡片精选**——把官网首页卡片瀑布（16 张）、`/create` 默认预览（35 张）、`/create` 预览二（33 张）共 **84 张**官方卡片源码搬进来，做成可搜索、可切浅深色的响应式卡片墙。
- 目的：方便自然人开发者**快速浏览各组件与官方成品卡片在 Nova 皮肤下的外观**，同时通过「查看源码」/ 官方原码直接学习 shadcn-vue。
- 在线预览（Cloudflare Pages）：<https://shadcnvuenovacomponentappearancelearn.pages.dev/>；`/` 与 `/official` 已实测均可直接访问（200，SPA fallback 生效）。
- 路由只有 `/` 与 `/official`（vue-router 4，history 模式，两个页面都懒加载）；没有后端、没有登录、不做产品功能。
- 取舍：**外观与交互演示的完整度 > 工程架构的复杂度**。68 个组件必须全部出现、全部可交互、浅色 / 深色都不漏底色；官方卡片优先保留官网原结构，必要适配必须透明记录；不为了“完整”引入重型依赖。
- 底线：`pnpm build` 必须通过；1440px / 1600px 与 390px 宽度下不能出现页面级横向滚动；两个页面构建后都无控制台报错。

## 2. 技术栈

| 层 | 选型 | 版本 | 备注 |
| --- | --- | --- | --- |
| 框架 | Vue 3 + TypeScript | 3.5.47 / ~6.0.3 | 全部 `<script setup lang="ts">` |
| 路由 | vue-router | 4.6.5 | 仅 `/` 与 `/official` 两个路由，页面懒加载 |
| 构建 | Vite + `@vitejs/plugin-vue` | 8.4.3 / 6.1.1 | 别名 `@ -> src` |
| 样式 | Tailwind CSS v4 + `@tailwindcss/vite` | 4.3.5 | CSS-first，无 `tailwind.config.js` |
| 组件 | shadcn-vue（风格 `reka-nova`） | 2.9.0 | 68 个组件源码在 `src/components/ui/` |
| 交互原语 | reka-ui | 2.12.0 | 组件本体依赖它 |
| 样式合并 | `cn` | 0.5.2 | 生成物统一 `import { cn } from 'cn'` |
| 图标 | `@lucide/vue` | 1.91.0 | 所有示例图标都用它 |
| 工具库 | `@vueuse/core` | 15.1.0 | `useDark`、`useToggle` 等 |
| 轮播 | embla-carousel-vue | 8.6.0 | Carousel 必需 |
| 表单校验 | vee-validate | 4.15.1 | Form 必需；不装 zod |
| 验证码 | vue-input-otp | 0.4.0 | InputOTP 必需 |
| Toast | vue-sonner | 2.1.0 | Sonner 与示例反馈共用 |
| 日期 | `@internationalized/date` | 3.12.4 | Calendar / RangeCalendar 示例 |
| 二维码 | qrcode | 1.5.4 | 官方 `preview-02/QrConnect` 卡片生成真实 QR SVG |
| 源码高亮 | shiki | 4.6.1 | 仅 `code-block` 组件自身引用；本项目源码面板用原生 `CodeBlockContent`，未加载 shiki 高亮器 |

版本策略：

- 基础依赖的版本与 `E:\Project\TempProject\LearnProject261212\shadcn-gallery` 保持一致，最大化复用本机 pnpm store（`vue-router@4.6.5` 也在参考项目里出现过）。
- 在参考项目基础上只新增了 `embla-carousel-vue`、`vee-validate`、`vue-input-otp`、`vue-sonner`、`@internationalized/date`、`qrcode`（以及 `vue-router`）。
- 明确不装：`@unovis/vue` / `@unovis/ts`（会连带 three、leaflet、maplibre-gl 等，官方卡片的图表用 `src/components/official/charts.ts` 轻量 SVG 兼容层）、`@hugeicons/core-free-icons`（解包约 80 MB，图标统一换 Lucide）、`@tanstack/vue-table`、`@tabler/icons-vue`、`zod`、Pinia、Element Plus 等。

## 3. 命令

| 命令 | 用途 |
| --- | --- |
| `pnpm dev` | 本地开发预览（自然人用） |
| `pnpm build` | **唯一验收标准**：`vue-tsc -b && vite build` |
| `pnpm typecheck` | `vue-tsc -b`，与构建同一套项目引用检查 |
| `pnpm preview` | 预览 `dist/`（默认 4173 端口） |
| `pnpm dlx shadcn-vue@latest add <name>` | 后续补装 Nova 组件（注意第 7 节的本地改动） |

构建注意：

- **不要**把 `typecheck` 改回 `vue-tsc --noEmit`：本仓库是 solution-style `tsconfig.json`（`files: []` + `references`），`--noEmit` 不会检查被引用的 `tsconfig.app.json`，会给出“假通过”。必须用 `vue-tsc -b`。
- `vite build` 会提示主 chunk 超过 500 kB（约 1.2 MB / gzip 约 330 kB）。这是单页一次性加载 68 个示例 + Reka UI 的正常结果，本机自用不处理；不要为了消警告引入 SSR 或复杂拆包。
- i3 本机存在 Chrome：`C:/Program Files/Google/Chrome/Application/chrome.exe`，可用 `--headless=new --remote-debugging-port=...` 做截图 / 控制台报错 / 交互冒烟（不装 Playwright，不新增 npm 依赖）。做法与注意事项见 `docs/04-踩坑与验证笔记.md` 第 4 节。
- **预览进程由自然人手动开关**：不要常驻 `pnpm preview` / `pnpm dev`；智能体为冒烟临时起的服务，验证完就关掉。若发现 4173 端口没在监听，不要把它当成故障或自动重启（可能正是自然人手动关的）。

## 4. 目录

```
ShadcnVueNovaComponentAppearanceLearn/
├── AGENTS.md
├── README.md
├── docs/                        # 学习笔记（详见第 4.1 节）
│   ├── README.md                # 笔记索引与阅读顺序
│   ├── 01-shadcn-vue入门.md
│   ├── 02-Nova样式变量系统.md
│   ├── 03-与pocket-chat样式对比.md
│   ├── 04-踩坑与验证笔记.md
│   └── 05-官方精选页与适配说明.md
├── components.json              # shadcn-vue CLI 配置（style: reka-nova）
├── public/
│   ├── favicon.svg
│   ├── fonts/geist-latin-wght-normal.woff2   # 自托管 Geist 可变字体
│   └── images/                  # 本地 SVG 插画：avatar-1..4 / cover-1..4
├── src/
│   ├── components/
│   │   ├── ui/                  # 68 个 Nova 组件（477 个文件），CLI 生成物 + 少量本地改动
│   │   ├── gallery/             # 组件图鉴外壳
│   │   │   ├── GalleryHeader.vue     # 顶栏：Logo、主题切换、移动端目录按钮、官方精选入口
│   │   │   ├── GallerySidebar.vue    # 桌面侧栏 / 移动端抽屉共用的目录
│   │   │   ├── GalleryHero.vue       # 标题区 + Nova 主题变量速览卡 + 官方精选入口
│   │   │   ├── GalleryToolbar.vue    # 吸顶的分类 Tabs + 搜索框
│   │   │   ├── ShowcaseCard.vue      # 单个组件展品卡（序号、说明、演示舞台、源码入口）
│   │   │   └── SourceSheet.vue       # 右侧源码面板（懒加载 raw 源码、文件切换、复制、依赖信息）
│   │   ├── showcase/demos/      # 68 个示例组件：<PascalName>Demo.vue
│   │   ├── official/            # 官方精选页的 84 张官方卡片源码 + 兼容层（详见第 4.2 节）
│   │   │   ├── charts.ts             # Unovis 的轻量 SVG 兼容层（VisXYContainer / VisDonut 等）
│   │   │   ├── home/                 # 15 张首页卡片 + MessageScrollerDemo + MessageAnimated
│   │   │   ├── preview-02/           # /create 默认预览 35 个组件
│   │   │   └── preview/              # /create 预览二 33 个组件
│   │   └── IconPlaceholder.vue  # 官方卡片用的 Lucide 图标名 → 组件显式映射
│   ├── composables/
│   │   └── useDesignSystemSearchParams.ts   # 官方卡片的固定 nova/lucide/geist 参数兼容层
│   ├── lib/
│   │   ├── source.ts            # import.meta.glob('?raw') 懒加载 src/components/ui 源码
│   │   ├── message-scroller-demo.ts  # 官方聊天流式演示脚本（useDemoChat）
│   │   ├── fonts.ts             # StyleOverview 用的极简字体列表（Geist）
│   │   └── utils.ts             # export { cn } from 'cn'
│   ├── registry/styles.ts       # StyleOverview 用的极简风格列表（Nova）
│   ├── router/index.ts          # 两个路由：/（组件图鉴）与 /official（官方精选）
│   ├── pages/
│   │   ├── GalleryPage.vue      # 68 组件图鉴：状态、筛选、跳转、布局
│   │   └── OfficialPage.vue     # 官方精选：三套陈列、搜索、吸顶导航、瀑布布局
│   ├── showcase/
│   │   ├── catalog.json         # 组件轻量元数据（68 条：name/title/deps/registryDeps/fileCount）
│   │   ├── registry.ts          # 分类、中文说明、wide 标记、demo 映射
│   │   └── types.ts
│   ├── types/qrcode.d.ts        # qrcode 模块声明
│   ├── App.vue                  # TooltipProvider + RouterView + Toaster
│   ├── main.ts                  # createApp(App).use(router)
│   └── style.css                # Nova 主题变量 + 自托管字体 + 展厅工具类 + ms-slide-up
├── index.html
└── vite.config.ts
```

### 页面状态与数据流

- `src/showcase/catalog.json` 源自官方 `reka-nova` 注册表快照（2026-12-14，与 shadcn-gallery 的 `src/data/items/ui/*.json` 一致），按 `name` 字典序排列（`button` 在 `button-group` 之前）。**不要手改条目数量或依赖字段**。
- `registry.ts` 提供：
  - 5 个分类：`basics` 基础元素 15、`forms` 表单选择 15、`display` 展示反馈 16、`overlays` 浮层导航 15、`conversation` 对话智能 7，共 68。
  - 每个组件的中文一句话说明、是否 `wide`（在双列网格中占满整行，目前 9 个：carousel、chart、code-block、message-scroller、navigation-menu、questionnaire、resizable、sidebar、table）。
  - 通过 `import.meta.glob('../components/showcase/demos/*Demo.vue', { eager: true })` 自动把 `PascalNameDemo.vue` 映射到组件；缺少文件时回退为渲染 `null` 的占位组件。
- 单页状态都在 `GalleryPage.vue`：`activeCategory`（`'all' | CategoryId`）、`search`、`activeItemId`、`mobileNavOpen`、`sourceOpen/sourceItem`。不写路由、不写 URL query。
- 搜索匹配 `name / title / description / 分类中英文 / npm 依赖`，多个词按空格拆开后 AND 匹配。
- 快捷键：`/` 聚焦搜索框（输入框内不触发）；搜索框内 `Esc` 清空；侧栏点分类 = 只看该类并回到内容区顶部；点组件名 = 清空筛选并滚到对应卡片（卡片自带 `scroll-mt-[132px]` 避开吸顶栏）。
- 主题：`useDark({ storageKey: 'nova-gallery-theme', initialValue: 'light' })`，持久化在 localStorage；`App.vue` 只放一个全局 `TooltipProvider` 和一个 `Toaster`，示例里不要再嵌套 Provider / Toaster。
- 源码面板：`src/lib/source.ts` 用 `import.meta.glob('/src/components/ui/*/*.{vue,ts}', { query: '?raw', import: 'default' })` 按组件名懒加载并在内存里缓存；`SourceSheet` 用 `CodeBlock` + `CodeBlockContent` 展示，复制由 `CodeBlockCopyButton` 负责。

### 4.1 学习笔记（`docs/`）

`docs/` 放「做完图鉴之后值得留下来」的笔记，定位是**教人理解 shadcn-vue 与 Nova 变量系统**，不是 API 文档的复制品：

| 文件 | 内容 |
| --- | --- |
| `docs/README.md` | 索引、推荐阅读顺序、怎么配合图鉴页面学、维护约定 |
| `docs/01-shadcn-vue入门.md` | shadcn-vue 是源码分发而非普通 npm 组件库；`cva` / `cn` / Reka UI / Tailwind 各自分工；以 Button、Card 为例怎么读源码；用图鉴学组件的 5 条路线；改组件该改哪里 |
| `docs/02-Nova样式变量系统.md` | 逐段拆 `src/style.css`：`@theme inline`、`:root` / `.dark` 每个 token、oklch、半径推导、暗色机制、Tailwind v4 与 v3 差异、4 个换肤练习、调试排查 |
| `docs/03-与pocket-chat样式对比.md` | 与 `E:\Project\TempProject\LearnProject261212\pocket-chat\vue3` 的逐项对比：库驱动 vs 源码驱动、四套变量 vs 两层、透明度 / 暗色 / 圆角 / 动效 / 工程差异、类名映射表、互相借鉴与迁移建议 |
| `docs/04-踩坑与验证笔记.md` | 构建类型、Reka / Nova API、布局交互的踩坑记录，以及 Chrome headless 验证方法 |

维护规则：

- 事实以源码为准：改了 `src/style.css` 的 token、依赖版本、`src/components/ui/` 的本地改动或 `pocket-chat\vue3` 的对应实现后，同步更新相关篇目与 `AGENTS.md` 第 7 节。
- `pocket-chat\vue3` 只作为**只读参考**，本项目任何任务都不修改它；引用它的结论时写清文件路径（必要时带行号）。
- 不写没验证过的 API；示例代码片段尽量能直接对应到本仓库文件。
- 笔记更新与代码改动一起提交，提交信息用 `docs(notes): ...` 或对应 `type(scope)`。

### 4.2 官方精选页（`/official`）

完整说明与适配清单见 `docs/05-官方精选页与适配说明.md`，这里只记规则：

- 三套陈列共 84 张：首页瀑布 16（15 张卡片 + `MessageScrollerDemo`，`CardsDemo` 的固定列布局改成响应式 CSS columns）、preview-02 35（官网 `page.vue` 用 33 + 未挂载的 `AlbumCard`、`CatalogToolbar`）、preview 33（官网用 31 + 未挂载的 `AssignIssue`、`BarVisualizer`）。
- 源码位置：`src/components/official/{home,preview-02,preview}/`；顺序与搜索索引在 `OfficialPage.vue` 的 `homeOrder` / `preview02Order` / `previewOrder`；通过 `import.meta.glob(..., { eager: true })` 自动映射。新增 / 删除官方卡片时三处要同步：文件、顺序数组、文档与验收数量。
- 页面交互：顶栏双向切换 `/` ↔ `/official`；区块按钮滚动联动（IntersectionObserver）；搜索按卡片名过滤（camelCase 拆词）；`CatalogToolbar` 不是卡片，单独渲染在 preview-02 卡片墙上方。
- 适配规则（不要引入重型依赖）：
  - 图标统一用 `@lucide/vue`；`IconPlaceholder.vue` 只维护显式映射表，禁止 `import * as icons`。官方卡片里出现新 `lucide` 名称时补进映射表。
  - 图表统一走 `src/components/official/charts.ts`（原生 SVG 兼容层）；不装 Unovis。兼容层只覆盖卡片用到的柱状 / 堆叠 / 面积 / 折线 / 环形 / X 轴标签，不提供 hover tooltip。
  - 官方仓库的自动导入在本项目不存在：搬新卡片时显式补 `import { ref, computed, onMounted } from "vue"`；官方内部模块（`useDesignSystemSearchParams`、`@/lib/fonts`、`@/registry/styles`、`IconPlaceholder`）用本项目的兼容文件。
  - 官方卡片的远程图片（GitHub 头像、Unsplash 图）保持原样，离线时仅这些图片缺失；其他卡片不依赖网络。
- 验证：`pnpm build` 通过；Chrome headless 确认 84 张卡片、三套数量 16/35/33、1600px 与 390px 无横向溢出、图表 SVG / QR 正常、0 控制台报错、`/` ↔ `/official` 切换正常。`docs/05` 第 8 节有本次记录。

## 5. 示例（demos）编写约定

本节针对 `/` 的 68 组件图鉴。官方精选页 `/official` 的卡片是官网源码副本，放 `src/components/official/`，规则见第 4.2 节，不要混进 `showcase/demos/`。

每个示例是一个独立 SFC，文件名必须严格等于 `toPascal(组件名) + 'Demo.vue'`（例如 `alert-dialog` → `AlertDialogDemo.vue`）。

- 只包一层内容，根元素宽度自适应，居中排布；常见写法：`w-full max-w-sm` / `max-w-md`。卡片舞台本身已有 `min-h` 与内边距，示例不要再加外层大卡片背景；需要承托内容时用 `bg-background/75 ring-1 ring-foreground/10 rounded-xl`。
- **必须真的可交互**：受控状态用 Vue `ref`；浮层用组件自身的 Trigger/Close；不要只摆静态截图。每个示例下方用一句短说明写清「它是什么 / 有什么变体 / 点击哪里」。
- 文案全部中文（组件标题保留官网英文名，如 `Alert Dialog`、`Dropdown Menu`）。
- 图标只用 `@lucide/vue`；图片只用 `public/images/` 下的本地 SVG，不引用网络图片。
- 只用语义色（`bg-background`、`text-muted-foreground`、`ring-foreground/10` 等），不写 `bg-gray-*` / `text-slate-*`；不写 `<style scoped>`。
- 不引入新的 npm 依赖；不发起网络请求。
- 新加 / 替换 demo 后，运行 `pnpm build`；确认 `src/components/showcase/demos/` 数量与 `catalog.json` 条数一致（68）。

### 踩坑速查（都已在源码里验证过）

| 主题 | 正确写法 |
| --- | --- |
| Checkbox / Checkbox 半选 | `Checkbox` 的 `v-model` 类型是 `boolean \| 'indeterminate'`；半选时默认插槽仍画对勾，需要 `#default="{ state }"`，`state === 'indeterminate'` 时换 `MinusIcon`（见 `CheckboxDemo.vue`） |
| Switch | `v-model` 只接受 `boolean`，ref 不要标成 `boolean \| 'indeterminate'` |
| Toggle | 新版 Reka Toggle 直接 `v-model="pressed"`（boolean），不是 `v-model:pressed` |
| ToggleGroup | `spacing` 是 **number**（`:spacing="2"`），不是字符串 |
| Tabs | Trigger 的实际激活依赖 pointer 事件；测试时要用真实鼠标点击（`element.click()` 不触发） |
| Pagination | 新 API：`PaginationContent` 的默认插槽给 `{ items }`，数字项用 `<PaginationItem :value="item.value" :is-active="item.value === page">`（`value` 必填，按钮自身处理翻页）；省略号用 `<PaginationEllipsis />`；`PaginationPrevious/Next` 直接放，不再包 `PaginationItem`；根组件需 `:items-per-page` 和 `:total` |
| PinInput | `v-model` 是字符数组（`ref<string[]>([])`），不是字符串 |
| TagInput / InputOTP | 同样注意其在 Reka / vue-input-otp 中的 model 类型；InputOTP `:maxlength="6"` |
| Calendar / RangeCalendar | 顶层 `@internationalized/date` 与 reka-ui 内部那份是两份同名声明，名义类型不互通；demo 里用 `ref<any>(parseDate(...))` 并注明原因，运行时完全正常 |
| Combobox | 用 `ComboboxAnchor as-child` → `ComboboxTrigger as-child` → `Button`，`ComboboxList` 里放 `ComboboxInput`、`ComboboxEmpty`、`ComboboxGroup`、`ComboboxItem` + `ComboboxItemIndicator`；`by="label"` |
| DropdownMenu / ContextMenu / Menubar | Trigger 依赖 pointerdown，自动化测试要派发真实鼠标事件；菜单项 `@select` 触发 |
| Sidebar | `Sidebar` 桌面端是 `fixed inset-y-0`，直接放进卡片会铺满全屏。`SidebarDemo.vue` 在外层容器里用 `[transform:translateZ(0)]` 建立包含块把它限制在 432px 高的圆角框内，并把 `SidebarProvider`/`SidebarInset` 覆写为 `h-full min-h-0!` / `min-h-0!`；`SidebarProvider` 会监听全局 `Ctrl/⌘ + B` |
| CommandInput | 已做本地改动去掉硬编码 `auto-focus`（见第 7 节），否则图鉴加载时页面会自动滚到 Command 卡片 |
| CodeBlock demo | 示例代码字符串里如果出现 `</script>`，SFC 解析器会提前结束 `<script setup>`；写成 `<\/script>` |
| 日期选择器 / 源码面板里的长文本 | 用 `nice-scroll` 细滚动条；源码面板的 `CodeBlockContent` 本身可横向滚动 |
| Calendar / Questionnaire 文案 | 组件内置英文（如 “Question 1 of 3”）可在默认插槽里覆盖成中文（见 `QuestionnaireDemo.vue` 的 `v-slot="{ current, total }"`） |

## 6. Nova 风格要点（改样式前先看）

- Nova 是紧凑型：Button 默认 `h-8`（32px），sm 28、xs 24、lg 36；卡片用 `ring-1 ring-foreground/10`，不是 `border`；圆角由 `--radius: 0.625rem` 推导（sm 6 / md 8 / lg 10 / xl 14px）。
- `destructive` 是淡色底 + 彩字（`bg-destructive/10 text-destructive`），不是实心红；`outline` 依赖 `border-input dark:bg-input/30`。
- 聚焦环统一 `focus-visible:ring-3 focus-visible:ring-ring/50`；按钮按下有 `active:translate-y-px`。
- 所有颜色都走 `:root` / `.dark` 里的语义变量。暗色下不要出现白底：新增业务样式时优先用 `bg-card`、`bg-background`、`bg-muted/xx`、`text-foreground`、`ring-foreground/10`。
- 字体：`src/style.css` 用 `@font-face` 加载 `public/fonts/geist-latin-wght-normal.woff2`（Fontsource CDN 下载的 Geist Variable，约 29 KB），中文回退 `PingFang SC / Microsoft YaHei`；不要改回 Google Fonts 外链。
- `src/style.css` 末尾的展厅工具类：`.demo-stage`（点阵舞台背景）、`.nice-scroll`（细滚动条）、`.hero-grid`（Hero 网格，带 `mask-image`）、`@media (prefers-reduced-motion)` 关闭平滑滚动。除此之外不写全局样式。
- 官方组件说明与设计细节可参考 `E:\Project\TempProject\LearnProject261212\shadcn-gallery\docs\nova-风格笔记.md`。
- 想弄明白变量每一层怎么来的、怎么加 token / 换主色，看本项目 `docs/02-Nova样式变量系统.md`；和 `pocket-chat\vue3` 的对照看 `docs/03-与pocket-chat样式对比.md`；官方精选页的来源与适配看 `docs/05-官方精选页与适配说明.md`。

## 7. `src/components/ui/` 的本地改动（重要）

`src/components/ui/` 是从官方 `reka-nova` 注册表快照原样提取的组件源码，**除下面 4 处为构建 / 页面体验做的本地改动外，其余文件与官方一致**：

| 文件 | 本地改动 | 原因 |
| --- | --- | --- |
| `command/CommandInput.vue` | 去掉写死的 `auto-focus`，改由传入的 `autoFocus` 属性决定 | Command 内嵌在长页面中，挂载即聚焦会让页面自动滚到下方；Dialog 里的 Command 由 FocusScope 负责聚焦。以后做 `CommandDialog` 时可显式传 `auto-focus` |
| `chart/index.ts` | 注释掉 `export { VisCrosshair as ChartCrosshair, VisTooltip as ChartTooltip } from '@unovis/vue'` | 本项目不装 `@unovis/vue`；`ChartContainer`、`ChartStyle`、`ChartTooltipContent` 等纯 Vue 能力保留，`ChartDemo.vue` 用原生 SVG 消费 CSS 变量 |
| `carousel/CarouselContent.vue` | 加 `void carouselRef` | 模板里的字符串 `ref="carouselRef"` 不被 `noUnusedLocals` 识别为读取，`vue-tsc -b` 会报未使用 |
| `chart/ChartLegendContent.vue` | `map(([key, value]) =>` → `map(([key]) =>` | 去掉未使用的 `value` 参数，满足 `noUnusedParameters` |

- 升级 / 重装组件（`pnpm dlx shadcn-vue@latest add <name> --overwrite`）前先确认这 4 个文件是否会被覆盖；若被覆盖，按上表恢复并保留 `// 本地改动` 注释。
- 除上述改动外，业务层需要不同行为时一律在 `components/showcase/demos/` 或 `components/gallery/` 里包一层，不改生成物。

## 8. Git 约定

- 仓库在 i3 本机，分支 `main`；`user.name = koharu`、`user.email = kiniun-koharu@outlook.com`、`core.autocrlf = false`。
- 提交信息中文：`type(scope): 描述`，type 取 `feat / fix / refactor / style / docs / chore`；每个能跑通的节点提交一次。
- 只做 `status / log / diff / add / commit / branch / tag`；**禁止** `reset --hard`、`checkout -- .`、`clean -fd`、`stash`、`rebase`、`merge`（工作区由两台机器通过 Syncthing 共享）。
- **已授权推送**：本项目已获自然人开发者授权，可将 `main` 普通推送到 GitHub 公开仓库 <https://github.com/haruki1953/ShadcnVueNovaComponentAppearanceLearn>（remote `origin`）；仍然**禁止** `push --force`、禁止改写已推送的历史，其他分支推送前先确认。
- 提交前必须 `pnpm build` 通过；`.gitignore` 已忽略 `node_modules/`、`dist/` 等。

## 9. 验收清单

- [x] `pnpm build` 通过（`vue-tsc -b` 无错误 + Vite 构建成功）。
- [x] 单页内 68 个组件全部渲染，5 个分类分组正确：15 / 15 / 16 / 15 / 7。
- [x] 1440px 与 390px 宽度下 `document.scrollWidth <= innerWidth`，无页面级横向溢出。
- [x] 搜索、空状态、分类 Tabs、侧栏跳转（含吸顶偏移与高亮）、`/` 快捷键、清空筛选可用。
- [x] 浅色 / 深色切换正常并持久化；语义色生效，无白底漏出。
- [x] 68 个示例在 Chrome headless 下无 `Runtime.exceptionThrown`、无 console error / warning；关键交互（Dialog、AlertDialog、Sheet、Drawer、Popover、DropdownMenu、ContextMenu、Select、Combobox、Command、Pagination、Questionnaire、MessageScroller、Stepper、Progress、Accordion、Tabs、Sidebar、Tooltip、HoverCard、NavigationMenu）实测通过。
- [x] 源码面板可按组件懒加载全部源码文件、切换文件、复制按钮可用，依赖 / 组合组件信息正确。
- [x] 移动端（390px）：目录 Sheet 打开、点分类筛选并自动关闭。
- [x] 官方精选页 `/official`：三套陈列 16 / 35 / 33 = 84 张；1600px 与 390px 无页面级横向溢出；11 张图表卡片渲染 SVG；`QrConnect` 生成二维码 SVG；搜索 `saving` 命中 3 张、清空恢复 84 张；`/` ↔ `/official` 双向切换正常；Chrome headless 0 控制台报错。
- [x] 自然人浏览器里的组件图鉴整体效果验收（2026-12-17 已确认“效果很好”）；官方精选页与之后每次改样式 / 加示例仍建议由自然人截图复核。
- [x] `docs/` 学习笔记 5 篇 + 索引完成，且与 `pocket-chat\vue3`、`src/style.css`、官方卡片源码当前状态核对一致。

## 10. 明确不做

- 68 组件图鉴保持单页，不为单个组件做独立详情路由；全站只保留 `/` 与 `/official` 两个路由，不为 34 套 block / 23 个图表 / 393 个 demo 逐个建页。
- 不做 8 套风格切换（只展示 Nova）；不做官网 391 个 demo 的逐一复刻；`/official` 暂不搬 `new-york-v4` blocks / charts、`cards.vue` 单文件墙、整站克隆与旧版 v1 卡片。
- 不做在线代码编辑 / 沙箱运行 / 一键下载整页。
- 不引入 Unovis、Hugeicons、TanStack Table 等重型依赖；不为了「看起来完整」加更多 npm 依赖。
- 不做单元测试；`pnpm build` + Chrome headless 冒烟即为验证手段。

## 11. 后续可以加（按需，不提前做）

- 给每个 demo 配「官网文档链接」或「这个组件依赖哪些组件」的徽标。
- 用 `shiki` 给源码面板加语法高亮（目前刻意不加载以控制体积）。
- 导出组件外观截图 / 整页 PDF 作为速查表。
- 在页面里加一个「学习笔记」入口（例如 Hero 或页脚链接），把 `docs/` 的内容做成可浏览的页面；目前笔记只以 Markdown 文件存在 `docs/`。
- 增加「跟随系统主题」选项（当前 `useDark` 默认浅色，只有浅 / 深切换；VueUse 已支持 `auto` 存储值）。
- 官方精选页后续可加：每张卡片「查看源码」弹层（复用 `SourceSheet` 的 raw glob 思路读取 `src/components/official/`）；再开一个独立页放 8 套皮肤对比或 34 套整页 block；给官方图表兼容层补 hover tooltip。
