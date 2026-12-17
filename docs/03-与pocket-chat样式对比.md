# 03 · 与 pocket-chat\vue3 的样式体系对比

> 对照对象：`E:\Project\TempProject\LearnProject261212\pocket-chat\vue3`（下面简称 **pocket-chat**）与本项目 **Nova Gallery**。  
> 两边的源码我都读了；pocket-chat 只作只读参考，本项目没有改它的任何文件。如果它以后升级了，以它最新的源码为准。

## 1. 一句话总结

- **pocket-chat**：成熟的 **UI 库驱动** 方案——Element Plus + Naive UI 负责组件，Sass 在编译期预生成一整套颜色变量（`--color-*`、`--el-color-*`、`--poto-color-*`、透明背景色阶），再用 **Tailwind v3 的 JS 配置**把这些变量映射成工具类；暗色靠 `.dark` 重定义变量 + Element Plus 暗色 css-vars + Naive 主题对象三路配合。
- **Nova Gallery**：**源码驱动** 方案——shadcn-vue 把组件源码复制进仓库，Reka UI 提供无头行为，Tailwind v4 在 CSS 里用 `@theme inline` 把一组 oklch 语义变量映射成工具类，变体用 `cva`、类名合并用 `cn`；暗色只做一件事：切换 `html.dark`，让变量换一套值。

两者不是“谁替代谁”，而是两种不同的设计重心：**pocket-chat 把复杂度放在“整合成熟 UI 库 + 丰富的自定义色板”，Nova Gallery 把复杂度放在“拥有组件源码 + 极简的语义 token 系统”。**

## 2. 并排总表

| 维度 | pocket-chat\vue3 | Nova Gallery（本项目） |
| --- | --- | --- |
| UI 组件来源 | Element Plus `^2.12.0`、Naive UI `^2.41.1`（`node_modules` 里的库） | shadcn-vue `reka-nova` 源码复制到 `src/components/ui/`；`shadcn-vue` 依赖主要提供 CLI 与 `tailwind.css` |
| 行为 / 无障碍 | UI 库内部实现 | Reka UI `2.12.0` 无头原语 |
| 样式引擎 | Tailwind CSS **v3**（`tailwind.config.js` + PostCSS + autoprefixer） | Tailwind CSS **v4**（`@tailwindcss/vite`，CSS-first，无 JS 配置、无 PostCSS 配置） |
| 预处理 / 额外 CSS | Sass `1.87.0`（`main.scss` 等 8 个文件） | 纯 CSS（`src/style.css` 一个文件）+ `tw-animate-css` + `shadcn-vue/tailwind.css` |
| 图标 | `@remixicon/vue`（`Ri*` 组件自动导入） | `@lucide/vue`（显式 import） |
| 组件自动导入 | `unplugin-vue-components` + `unplugin-auto-import`（Element Plus / Naive UI / Remixicon） | 不配置自动导入，统一 `import { Button } from '@/components/ui/button'` |
| 主题变量存在哪 | `color.scss`（语义与 poto 色板）、`element-plus.scss`（EP 色阶）、`tailwind.config.js`（映射） | `src/style.css`（原始值 + `@theme inline` 映射全在一处） |
| 颜色格式 | 十六进制 / `rgb()` / `rgba()`，由 Sass 函数 `color.mix` 生成明暗阶 | `oklch()`；透明度直接写 `oklch(1 0 0 / 10%)` 或在类名里用 `/10` |
| 暗色实现 | `:root.dark` 覆盖 `--color-*`；`:root:root.dark` 反转 EP / poto 色阶；`element-plus/theme-chalk/dark/css-vars.css`；Naive 用 `darkTheme` 对象；个别组件在 JS 里判断 `isDark` | 只做两件事：`<html class="dark">` + `.dark { --token: 新值 }`；`@custom-variant dark` 让 `dark:` 类生效；`color-scheme` 让原生控件跟随 |
| 切换开关 | `useDark()`（VueUse，默认 key `vueuse-color-scheme`），在 `PocketIconGroup.vue`、`LoginDarkI18n.vue` 里 `isDark = !isDark` | `useDark({ storageKey: 'nova-gallery-theme', initialValue: 'light' })` + `useToggle`，在 `GalleryPage.vue` 顶栏按钮触发 |
| 透明色阶 | Sass 循环预生成 `--color-background-a10..a95` 等，配置里映射为 `bg-color-background-a80` | Tailwind v4 原生：`bg-background/80`、`bg-destructive/10`、`ring-foreground/10` |
| 主色体系 | Element Plus 6 类语义色（primary / success / info / warning / danger / error）× 9 级明暗；另有 12 色 `poto-color-*` 情绪色板 | 单主色 `--primary` + `destructive` + 中性灰阶 + 5 级 `chart-*`；没有内置多色调色板 |
| 圆角 | 组件内硬编码为主：`rounded-full`、`rounded-[4px]`、`rounded-[8px]`、`rounded-[20px]`、`rounded-[24px]`，EP 变量 `--el-dialog-border-radius` 等按需覆盖 | 全部由 `--radius: 0.625rem` 推导出 `rounded-sm/md/lg/xl/2xl/3xl/4xl`（6/8/10/14/18/22/26px） |
| 间距 / 字号 | 大量任意值：`h-[44px]`、`mx-[16px]`、`text-[15px]`、`text-[12px]` 等，偏精确像素还原 | 以 Tailwind 默认刻度 + Nova 的紧凑刻度为主（Button 默认 `h-8`、卡片 `p-4`、`text-sm` 等） |
| 边框 / 聚焦 | 大量用 inset `box-shadow: 0 0 0 2px ...` 画输入框线；覆盖 EP 内部类时常用双类名（`.el-button.el-button`）和 `:root:root` 提高特异性 | 边框用 `border` / `ring-1 ring-foreground/10`；聚焦统一 `focus-visible:ring-3 focus-visible:ring-ring/50`；组件是自己的源码，不需要提高特异性覆盖第三方 |
| 动效 | 手写 `transition.scss`（fade / fade-slide / fade-pop 等 Vue `<Transition>` 类）和 `animation.scss`（blink / spin） | `tw-animate-css` 的 `animate-in` / `fade-in-0` / `zoom-in-95` / `slide-in-from-*` + Reka 的 `data-[state=open]`；`shadcn-vue/tailwind.css` 提供 `accordion-down/up`、`shimmer` |
| 字体 | `Inter, -apple-system, ...` 系统栈；标题 / 局部用 `Nunito`（`nunito.css` 里 base64 内嵌） | 自托管 `Geist Variable`（`public/fonts/*.woff2`，29 KB）+ 中文回退 `PingFang SC / Microsoft YaHei` |
| 滚动条 | 全局 `scrollbar-width: thin; scrollbar-color: var(--color-text-soft) transparent` + EP Scrollbar 覆盖 | 默认不全局改；按需 `.nice-scroll`、`scrollbar-thin` 等 |
| 动画 / PWA / 生态 | PWA（`vite-plugin-pwa` + workbox 缓存）、Vue Router、Pinia、TanStack Query、PocketBase 等 | 单页静态图鉴：无路由、无 Pinia、无 PWA、无后端；专注组件外观 |
| 构建 | Vite `^6.2.4`、Vue `^3.5.13`、TypeScript `~5.8`、`vue-tsc --build` + `run-p` 并行 | Vite `8.4.3`、Vue `3.5.47`、TypeScript `~6.0.3`、`vue-tsc -b && vite build` |

## 3. 设计哲学：库驱动 vs 源码驱动

### pocket-chat：把 UI 库“驯化”成自己的品牌

pocket-chat 的 `src/main.ts` 第一行就引入 `./assets/styles/main.scss`，紧接着引入 `element-plus/theme-chalk/dark/css-vars.css`；`App.vue` 里再套一层 `NConfigProvider :theme="isDark ? darkTheme : lightTheme"` 和 `ElConfigProvider`。它的样式工作流大致是：

1. 用 Element Plus 的 Button / Dialog / Input / Dropdown / Message 等快速搭建业务；
2. 通过 `element-plus.scss` 里的 `--el-*` 变量和 `.el-xxx.el-xxx` 覆盖，把默认蓝色 EP 风格改成 PocketChat 的圆润、半透明、暖色风格；
3. 用 `color.scss` 里的 Sass 循环生成语义色、透明度色阶与 12 色 poto 色板；
4. 在 `tailwind.config.js` 里把这些 CSS 变量“注册”成 Tailwind 颜色，业务模板就能写 `bg-color-background-soft`、`text-color-text-soft`、`bg-el-primary`、`bg-poto-color-mist-blue` 等。

优点：组件功能齐全、开发速度快、生态成熟；统一的 12 色 poto 色板让聊天/文件/搜索等页面有很强的品牌辨识度。  
代价：主题逻辑分散在 `color.scss`、`element-plus.scss`、`tailwind.config.js`、`main.ts`、`App.vue` 五处；覆盖第三方内部 DOM 需要小心版本升级与特异性；Sass 生成大量预定义透明度/明暗变量。

### Nova Gallery：组件源码就是业务代码的一部分

shadcn-vue 把 `Button.vue`、`Card.vue`、`Dialog` 等直接放进 `src/components/ui/`。要改外观，优先改 `src/style.css` 的变量；要改某个变体，直接改 `index.ts` 里的 `cva`；要改结构，直接改 `.vue`——不存在“第三方库内部 DOM 不能碰”的限制。

代价：组件维护责任在你（升级要自己拉新源码 / 处理本地改动）；Nova 默认只有单主色 + 中性色 + 图表灰阶，没有 pocket-chat 那么丰富的情绪色板，需要自己按需扩展 token。

## 4. 变量分层对比：四套 vs 两层

### 4.1 pocket-chat 实际存在的变量家族

从 `color.scss`、`element-plus.scss`、`tailwind.config.js` 可以数出至少四套：

| 家族 | 例子 | 谁在用 |
| --- | --- | --- |
| Vue 模板原始色 | `--vt-c-white: rgb(255, 255, 255)`、`--vt-c-black-soft` 等 | `--color-*` 的取值来源（来自 Vue 官方脚手架主题） |
| 项目语义色 | `--color-background`、`--color-background-soft`、`--color-background-mute`、`--color-text`、`--color-text-soft`、`--color-border`、`--color-heading`；以及 `--color-background-a10..a95` 等透明阶 | 业务模板：`bg-color-background-soft`、`text-color-text-soft`；`element-plus.scss` 里也引用（如 `.el-overlay` 用 `--color-background-a80/a90`） |
| Element Plus 色阶 | `--el-color-primary`、`--el-color-primary-light-1..9`、`--el-color-primary-dark-1..9`，以及 success / info / warning / danger / error | Element Plus 组件自身；业务模板也会用 `bg-el-primary`、`hover:border-el-primary` |
| poto 情绪色板 | `--poto-color-harvest-wheat` 等 12 个基色 + 每个基色的 `light-3/5/7/8/9`、`dark-2`；暗色下把 light 与 dark 的生成方向对调 | 业务里做头像底色、标签、状态色等：`bg-poto-color-*` |

注意 pocket-chat 的“语义色”和“UI 库色”是**并行两套**：`--color-background` 给 Tailwind 和自定义样式用，`--el-color-primary` 给 Element Plus 用；二者之间靠约定和手写覆盖对齐，并没有强绑定。

### 4.2 Nova Gallery 的两层

| 层 | 例子 | 说明 |
| --- | --- | --- |
| 原始语义 token（`:root` / `.dark`） | `--background`、`--foreground`、`--card`、`--primary`、`--primary-foreground`、`--muted`、`--muted-foreground`、`--destructive`、`--border`、`--input`、`--ring`、`--chart-1..5`、`--sidebar-*`、`--radius` | 只有“角色”，没有“这个角色是什么颜色”的硬编码；浅深两套值 |
| Tailwind 主题映射（`@theme inline`） | `--color-background: var(--background)`、`--radius-xl: calc(var(--radius) * 1.4)` | 只负责把原始 token 变成 `bg-*` / `rounded-*` 等工具类 |

组件只认第二层的类名，不直接写 `var(--primary)`（少数 SVG 图表、自定义工具类除外），更不写具体颜色。**一个角色一个变量、一个变量同时服务所有组件**——这是 Nova 能用 60 多个变量撑起 68 个组件的原因。

## 5. 代码对照：同一件事两边怎么写

### 5.1 背景、文字、边框

```vue
<!-- pocket-chat：UserListItem.vue（约 75–90 行） -->
<div class="h-[44px] w-[44px] shrink-0 rounded-full border-[2px] border-color-background bg-color-background">
  <div class="truncate text-[15px] font-bold text-color-text">{{ authorName }}</div>
  <div class="truncate text-[12px] text-color-text-soft">@{{ authorUsername }}</div>
</div>
```

```vue
<!-- Nova Gallery：ItemDemo.vue / AvatarDemo.vue 这一类写法 -->
<Item variant="outline" class="bg-background/70">
  <ItemMedia variant="image"><img src="/images/cover-4.svg" alt="植物插画" /></ItemMedia>
  <ItemContent>
    <ItemTitle>Nova 设计系统</ItemTitle>
    <ItemDescription>12 个组件 · 刚刚更新</ItemDescription>
  </ItemContent>
</Item>
```

| pocket-chat 类名 | Nova 对应类名 | 备注 |
| --- | --- | --- |
| `bg-color-background` | `bg-background` | 页面 / 最深底色 |
| `bg-color-background-soft` | `bg-card` 或 `bg-muted/40`、`bg-secondary` | pocket-chat 的 “soft” 是第二层表面；Nova 把“卡片”“弱背景”“次级表面”拆成了不同角色 |
| `bg-color-background-mute` | `bg-muted` | 第三层表面 / 禁用背景 |
| `text-color-text` | `text-foreground` | 主文字 |
| `text-color-text-soft` | `text-muted-foreground` | 次要文字 |
| `border-color-background` | `border-background` / `ring-background` | 在 Nova 里给头像描边更常用 `ring-2 ring-background` |
| `border-color-border` | `border-border` | 默认边框色已被 `@layer base` 设成 `--border` |
| `bg-color-background-a80` | `bg-background/80` | 不再需要预生成 `a80` 变量 |
| `bg-el-primary` | `bg-primary` | 语义名对齐后，不依赖 Element Plus |
| `text-el-danger` / `border-el-primary` | `text-destructive` / `border-primary` | EP 的 danger/error 在 Nova 里对应 `destructive`；注意 Tailwind 类名是 `el-danger`，变量名才是 `--el-color-danger` |

### 5.2 透明度：为什么 pocket-chat 要 `a10..a95`，Nova 直接 `/80`

pocket-chat 是 Tailwind v3，颜色在配置里写成 `var(--color-background)`，没有 alpha 占位符。Tailwind v3 对 `bg-color-background/80` 这种写法无法把透明度注入到 `var(...)` 里，所以只能：

```scss
// pocket-chat color.scss：用 Sass 循环提前算好 rgba
@each $i in $opacity-steps {
  $opacity: $i * 0.01;
  --color-background-a#{$i}: rgba(#{$vt-c-white}, #{$opacity});
}
```

然后在 `tailwind.config.js` 里生成 `color-background-a80` → `var(--color-background-a80)`。

Nova 用 Tailwind v4，直接写 `bg-background/80`、`bg-destructive/10`、`ring-foreground/10`，Tailwind 会用 `color-mix(...)` 在运行时计算透明度。好处是**任意百分比都行**（`/15`、`/35` 都合法），也不用为每个颜色维护 10 个变量。

### 5.3 输入框的“线”和聚焦

pocket-chat 的 `main.scss` 里 `.poto-el-input-line` 用 inset `box-shadow` 画 2px 线，并通过 `.el-input__wrapper` 覆盖 Element Plus 内部结构：

```scss
.el-input__wrapper {
  border-radius: 9999px;
  background-color: var(--color-background-soft);
  box-shadow: 0 0 0 2px var(--color-text-soft) inset;
  &:hover { box-shadow: 0 0 0 2px var(--color-text) inset; }
  &.is-focus { box-shadow: 0 0 0 2px var(--el-color-primary) inset; }
}
```

Nova 的 Input（`src/components/ui/input/Input.vue`）直接是真实 `<input>` + Tailwind 类：

```html
class="border-input dark:bg-input/30 focus-visible:border-ring focus-visible:ring-ring/50
       aria-invalid:ring-destructive/20 aria-invalid:border-destructive
       h-8 rounded-lg border ... focus-visible:ring-3 ..."
```

没有 `box-shadow: inset` 模拟边框，也不需要知道任何第三方内部类名；错误态用 `aria-invalid="true"`，聚焦用 `focus-visible:ring-3`。

### 5.4 暗色：pocket-chat 的“多路协同” vs Nova 的“只切变量”

pocket-chat：

```ts
// App.vue
const isDark = useDark()
<NConfigProvider :theme="isDark ? darkTheme : lightTheme">
  <ElConfigProvider>
    <ElScrollbar> ... </ElScrollbar>
  </ElConfigProvider>
</NConfigProvider>
```

- Element Plus 读 `element-plus/theme-chalk/dark/css-vars.css` 的 `.dark` 规则 + `element-plus.scss` 里 `:root:root.dark` 反转的 `--el-color-*`；
- Naive UI 读 JS 对象 `darkTheme`；
- 自定义样式读 `:root.dark` 里的 `--color-*`；
- 个别组件（`ContainerDialog.vue`、`ContainerDialog251102.vue`、`ContainerImageScreenViewer.vue`）还要在 JS 里判断 `isDark`，手动切 `bg-color-background-a80` / `a90`。

Nova Gallery：

```ts
// GalleryPage.vue
const isDark = useDark({ storageKey: 'nova-gallery-theme', initialValue: 'light' })
```

- `<html>` 加 / 去 `dark` 类；
- `.dark` 覆盖所有原始变量；
- 组件里需要特殊处理的少数地方用 `dark:` 类（如 `dark:bg-input/30`、`dark:hover:bg-muted/50`）；
- 弹层、Toast、Sidebar 全部读同一套变量，没有 JS 分支。

不是说 pocket-chat 的方式错——它同时用了两个 UI 库，各自有各自的暗色机制，只能分别对接；Nova 只有一个样式来源，所以能极简。

### 5.5 圆角与间距

pocket-chat 的模板里能看到大量精确值：`rounded-[24px]`（列表容器）、`rounded-[20px]`（气泡 / 对话框内容）、`rounded-[8px]`、`rounded-[4px]`、`h-[44px]`、`mx-[16px]`、`text-[15px]`、`text-[12px]`。这适合“像素级还原设计稿”，但改整体风格时要逐个搜索替换。

Nova 的策略是：圆角全部由 `--radius` 推导；间距和字号优先用 Tailwind 默认刻度，并在组件变体里定义好尺寸梯度（Button 的 `xs/sm/default/lg/icon-*`、Card 的 `default/sm`、Badge 固定 `h-5` 等）。改 `--radius` 一处，整页圆角同步变化。

### 5.6 组件变体：CSS 覆盖 vs `cva`

pocket-chat 改按钮样式，大多是在全局 SCSS 里写 `.poto-setting-button-box .el-button { ... }` 或直接给 EP 组件传 `type="primary"` / `size="small"`。

Nova 的 Button 变体在 `button/index.ts` 里由 `cva` 定义，组件只负责 `cn(buttonVariants({ variant, size }), props.class)`。想加一个 `variant: 'brand'`，就在 `cva` 里加一行 `brand: 'bg-brand text-brand-foreground hover:bg-brand/80'`，类型和类名合并都会自动工作。

## 6. 工程与开发体验对比

| 事情 | pocket-chat | Nova Gallery |
| --- | --- | --- |
| 新增一个业务按钮样式 | 改 EP 覆盖 SCSS 或传 EP props | 改 `cva` 变体，或使用处传 `class`（`cn` 合并） |
| 新增全局颜色 | 改 `color.scss` + `tailwind.config.js`（+ EP 时改 `element-plus.scss`） | 改 `src/style.css` 的 `:root`、`.dark`、`@theme inline` 三处（见 02 篇练习 C） |
| 主题色数量 | 6 类 EP 色 + 12 个 poto 色 + 自定义语义色 | 1 个主色 + destructive + 5 级 chart + sidebar；可自行加 token |
| 样式文件分布 | 8 个样式文件（base / tailwind / color / transition / animation / element-plus / nunito / main）+ tailwind 配置 | `src/style.css` 一个 + 组件内类名 |
| 构建时样式处理 | Sass 编译 + PostCSS + Tailwind v3 + EP 主题 CSS | Tailwind v4 Vite 插件，一个 `@import "tailwindcss"` |
| 自动导入 | `unplugin-auto-import`（`ref`、`computed`、`useHead`、Naive hooks）+ `unplugin-vue-components`（`El*`、`N*`、`Ri*`） | 无自动导入，所有 API / 组件显式 import；`components.d.ts` 这类文件不存在 |
| 依赖体量 / 内存 | 较重：Element Plus + Naive UI + Sass + Pinia + Query + PWA 等，适合完整聊天应用 | 很轻：只装展示 68 个组件所需的最小依赖；i3 6G 内存友好 |
| 升级风险 | UI 库升级可能改变内部 DOM，需要回归 SCSS 覆盖 | 组件源码在自己仓库，升级是“有意识地拉新版本并合并本地改动” |

## 7. 互相借鉴什么

### 如果继续留在 pocket-chat（保留 Element Plus + Tailwind v3）

不必为了 shadcn-vue 重写整个项目，但可以借鉴 Nova 的这几点：

1. **把“透明度”交给 `color-mix`**：即使暂时不升 Tailwind v4，也可以逐步用 `color-mix(in oklab, var(--color-background) 80%, transparent)` 替代一部分 Sass 生成的 `a10..a95` 变量，减少变量数量。
2. **圆角收敛到一个 `--radius` 基准**：至少新增 `--radius-card` / `--radius-dialog` 两个语义变量，避免 20px / 24px / 16px 散落在模板里。
3. **用 `cn`（或 clsx + tailwind-merge）**：条件类名和外部 `class` 覆盖会更干净，减少 `:class="{ 'bg-...': cond }"` 的重复。
4. **减少 JS 里的 `isDark` 分支**：像 `ContainerDialog` 里 `isDark ? 'bg-color-background-a90' : 'bg-color-background-a80'` 可以直接变成 `bg-color-background/80 dark:bg-color-background/90`（升级 Tailwind v4 后；v3 用已有 a80/a90 也可以写 `dark:bg-color-background-a90`）。
5. **动效尽量用 CSS 状态驱动**：pocket-chat 的 `transition.scss` 已经很完整；如果以后引入 Reka 风格的无头组件，可以学 Nova 用 `data-[state=open]:animate-in` 这类写法，而不是为每个浮层手写 `<Transition>` 类。

### 如果想把某个 pocket-chat 页面迁到 shadcn-vue

不建议在同一个 Tailwind v3 工程里混入 shadcn-vue 的 Tailwind v4 组件，那会同时存在两套 Tailwind 运行时。更稳的路线是：

1. 新建一个 Vite + Tailwind v4 工程，用 `shadcn-vue init --preset nova --base reka --template vite --base-color neutral --src-dir` 初始化，复制本项目的 `src/style.css` 作为主题起点；
2. 把页面拆成 Nova 组件（Button、Dialog、Input、DropdownMenu 等），先用语义类名还原布局；
3. 把 pocket-chat 里真正有品牌价值的颜色（例如 poto 色板中常用的 3–5 个）按 02 篇“练习 C”加成 `--color-poto-*` token，而不是把 12 色 × 多级明暗全部搬过来；
4. 复杂业务组件（图片裁剪、音频播放、虚拟列表）先保留原库或独立迁移，不必一步到位。

### 如果只想把 Nova 的变量思想搬进 pocket-chat

最小改动版：

1. 在 `color.scss` 里补齐“角色”而不是“颜色”：已经有 `--color-background-soft`，可以再拆出 `--color-card`、`--color-muted-foreground` 这类 Nova 同款语义；
2. 把组件里直接写死的颜色（`#fff`、`bg-black/50`、`var(--el-color-primary)`）换成角色变量；
3. 统一由 `--radius` 推导圆角；
4. 用 DevTools 检查暗色模式：所有硬编码 `rgba(255,255,255,...)` 的地方都换成 `color-mix` 或语义变量。

## 8. 一页速查：类名 / 变量映射

| pocket-chat | Nova Gallery | 说明 |
| --- | --- | --- |
| `--color-background` / `bg-color-background` | `--background` / `bg-background` | 页面底色 |
| `--color-background-soft` / `bg-color-background-soft` | `--card` / `--secondary` / `--muted`；`bg-card` / `bg-secondary` / `bg-muted/40` | 按语义拆成卡片 / 次级表面 / 弱表面 |
| `--color-background-mute` / `bg-color-background-mute` | `--muted` / `bg-muted` | 弱表面 / 禁用底 |
| `--color-text` / `text-color-text` | `--foreground` / `text-foreground` | 主文字 |
| `--color-text-soft` / `text-color-text-soft` | `--muted-foreground` / `text-muted-foreground` | 次要文字 |
| `--color-border` / `border-color-border` | `--border` / `border-border` | 边框 |
| `--color-heading` | `--foreground`（或 `font-heading` 控制字体） | 标题色 |
| `--color-background-a80` / `bg-color-background-a80` | `bg-background/80` | 半透明背景 |
| `--el-color-primary` / `bg-el-primary` | `--primary` / `bg-primary` | 主色（成对使用 `--primary-foreground`） |
| `--el-color-danger` / `--el-color-error` | `--destructive` / `bg-destructive/10 text-destructive` | 危险色（Nova 常用淡底 + 彩字） |
| `--el-color-success` / `--el-color-warning` / `--el-color-info` | 默认没有；按需加 `--success` / `--warning` / `--info` + `@theme inline` 映射 | Nova 默认不预设这三个语义色 |
| `--poto-color-*`（12 色） | 默认没有；按需加 `--color-poto-*` token 或直接用 `oklch()` 定义 | Nova 是中性单主色体系 |
| `rounded-[24px]` / `rounded-[20px]` | `rounded-xl`（14px）/ `rounded-2xl`（18px）/ `rounded-3xl`（22px） | 由 `--radius` 推导 |
| `rounded-[8px]` / `rounded-[4px]` | `rounded-md`（8px）/ `rounded-sm`（6px） | 同上 |
| `shadow-[inset_0_0_0_2px_...]` | `ring-2 ring-*` / `focus-visible:ring-3` | 用 ring 代替 inset shadow 画线 |
| `Inter` / `Nunito` | `Geist Variable` + 中文回退 | 都在本地自托管，不依赖 Google Fonts 运行时 |

## 9. 常见问题

**Q：pocket-chat 已经有一套 `--color-*` 了，为什么不直接把 shadcn-vue 组件拿过去用？**  
A：可以直接借“变量命名”的思路，但 shadcn-vue 的组件类名（`bg-background`、`ring-foreground/10`、`data-checked:` 等）依赖 Tailwind v4 的主题映射与 `shadcn-vue/tailwind.css`；pocket-chat 是 Tailwind v3 + JS 配置，类名对不上。要么把组件类名批量改成 pocket-chat 的类名，要么升级到 Tailwind v4 并配置 `@theme inline`，都不如新开工程或单独分支干净。

**Q：Nova 的变量比 pocket-chat 少很多，会不会不够用？**  
A：Nova 是“角色”模型：一个角色（如 `--primary`）服务全部组件，够用且一致；pocket-chat 是“颜色 + 色阶”模型，适合需要多套品牌色 / 情绪色的场景。Nova 需要更多颜色时按 `@theme inline` 加 token 即可，不需要推翻整套体系。

**Q：为什么 pocket-chat 的暗色还要在 JS 里判断 `isDark`，Nova 不用？**  
A：pocket-chat 同时接了 Element Plus（CSS 变量 + `.dark`）、Naive UI（JS 主题对象）和自研样式，三套机制无法只靠 CSS 统一；Nova 所有组件只依赖同一组 CSS 变量，所以 `<html class="dark">` 一改全变。个别需要按主题切换不同透明度的地方，用 `dark:` 类就够了。

**Q：哪个性能更好 / 更省内存？**  
A：运行时两者都是 CSS 变量切换，主题切换成本都很低。差异主要在工程侧：Nova Gallery 没有 Sass 编译、没有两个大型 UI 库、没有 PWA / 自动导入插件，依赖和内存明显更轻；pocket-chat 功能更完整，体积和构建复杂度也更高。对本机 6G 内存的 i3 来说，Nova Gallery 这种轻量单页更适合做“组件外观参考”。
