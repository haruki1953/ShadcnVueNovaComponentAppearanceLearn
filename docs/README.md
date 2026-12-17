# 学习笔记

这个文件夹存的是「做完图鉴之后值得留下来」的东西：怎么理解 shadcn-vue、Nova 的样式变量是怎么运转的、它和 `pocket-chat\vue3` 的样式体系有什么不同，以及开发 / 验证过程中踩过的坑。

不是 API 文档的复制品——每条结论都尽量对得上本仓库或 `pocket-chat\vue3` 的真实源码，方便下次直接翻回来对照。

## 篇目

| 文件 | 讲什么 | 适合什么时候看 |
| --- | --- | --- |
| [01-shadcn-vue入门.md](./01-shadcn-vue入门.md) | shadcn-vue 到底是什么、一个组件由哪几层组成、`cva` / `cn` / Reka UI 各管什么、如何读和改源码、如何用本图鉴学组件 | 第一次系统了解 shadcn-vue，或想改组件却不知道从哪下手 |
| [02-Nova样式变量系统.md](./02-Nova样式变量系统.md) | 逐段拆解 `src/style.css`：`@theme inline`、`:root` / `.dark` 的每个变量、oklch、半径推导、暗色原理、如何换肤 / 加 token | 想改主题色、圆角、字体，或调试“为什么深色下这块是白的” |
| [03-与pocket-chat样式对比.md](./03-与pocket-chat样式对比.md) | 和 `E:\Project\TempProject\LearnProject261212\pocket-chat\vue3` 的逐项对比：设计哲学、变量分层、Tailwind v3 vs v4、Element Plus / Naive UI vs shadcn-vue、迁移与借鉴思路 | 已经在用 pocket-chat 那套写法，想知道两边为什么长得不一样 |
| [04-踩坑与验证笔记.md](./04-踩坑与验证笔记.md) | 这次做 68 个组件图鉴时实际踩到的坑（类型检查假通过、Reka 受控类型、Sidebar fixed、Command 自动聚焦……）与无浏览器 / 有 Chrome headless 时的验证方法 | 改示例、加组件、排查构建或交互问题时 |
| [05-官方精选页与适配说明.md](./05-官方精选页与适配说明.md) | 新页面 `/official` 放了什么（84 张官方卡片）、源码来源、Hugeicons→Lucide 与 Unovis→轻量 SVG 等适配、暂未搬的官方内容、后续如何再加一张官方卡片 | 想看官网成品卡片，或准备扩展 `/official` 时 |

## 推荐阅读顺序

1. **先建立地图**：读 `01-shadcn-vue入门.md`，知道“源码在我仓库里”意味着什么。
2. **再拆主题**：对照浏览器 DevTools 的 Computed / Styles 面板读 `02-Nova样式变量系统.md`，在页面上点一下右上角深色切换，看 `html` 的 class 和 `--primary` 的值怎么变。
3. **最后对照旧经验**：读 `03-与pocket-chat样式对比.md`，把 `pocket-chat` 里的 `--color-*`、`--el-color-*` 映射到 Nova 的语义 token 上。
4. `04-踩坑与验证笔记.md` 当工具书，遇到问题再查。
5. 想看官方成品卡片是怎么用这些组件拼出来的，读 `05-官方精选页与适配说明.md`，并打开页面 `/official` 对照源码。

## 怎么配合图鉴页面学

- 打开任意组件卡片右上角的「查看源码」，左边是对应文件、右边是真实源码；可以先看 `index.ts` 里的 `cva` 变体，再看 `.vue` 模板里的 `data-slot` 与 `cn(...)`。
- 在浏览器 DevTools 里选中一个按钮，看它的 class 列表和 `Styles` 面板：`bg-primary` 最终落到 `background-color: var(--primary)`，再到 `:root` / `.dark` 里的 `oklch(...)`。
- 改一个变量（例如把 `--radius` 从 `0.625rem` 改成 `1rem`，或临时把 `--primary` 改成一个彩色 `oklch`），刷新看整页组件如何一起变化——这是理解语义 token 最快的方式。

## 维护约定

- 事实以源码为准：本目录里的路径、变量名、行号范围都按 2026-12 的仓库状态记录；如果改了 `src/style.css`、依赖版本或 `src/components/ui/`，同步更新对应篇目。
- 对比篇里的 `pocket-chat\vue3` 只作为**只读参考**，本项目不修改它的任何文件；如果对方项目后来改了，以对方最新源码为准并回来更新笔记。
- 笔记是给人看的，尽量用“一句话结论 + 代码片段 + 对照表”的写法；不堆砌没验证过的 API。
