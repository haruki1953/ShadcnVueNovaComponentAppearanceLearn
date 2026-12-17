# 02 · Nova 样式变量系统

> 本篇只讲本项目（Tailwind CSS v4 + shadcn-vue `reka-nova`）的样式是怎么从 `src/style.css` 一层层变成组件外观的。读完你应该能回答：`bg-primary` 的颜色到底存在哪、为什么切 `.dark` 就变暗、想加一个自己的颜色 token 要改哪几处。

## 1. 先看全景：三层结构

```
① 原始变量（值）                     ② Tailwind 主题映射（名字）              ③ 组件里的语义类名
:root / .dark                        @theme inline                            *.vue / index.ts
┌─────────────────────┐              ┌──────────────────────────────┐        ┌──────────────────────┐
│ --primary: oklch(...)│  ──────────▶ │ --color-primary: var(--primary)│ ──────▶ │ bg-primary           │
│ --primary-foreground │              │ --color-primary-foreground    │        │ text-primary-foreground│
│ --radius: 0.625rem   │              │ --radius-lg: var(--radius)    │        │ rounded-lg           │
└─────────────────────┘              └──────────────────────────────┘        └──────────────────────┘
       ▲ 切主题时只改这一层                    │ Tailwind 编译期按命名空间生成工具类
       │                                       ▼
   .dark { --primary: ... }              CSS：.bg-primary { background-color: var(--primary) }
```

对应到 `src/style.css`：

| 段 | 行号（约） | 作用 |
| --- | --- | --- |
| `@font-face` | 2–9 | 自托管 Geist Variable，离线也有 Nova 字体 |
| `@import "tailwindcss"` | 11 | Tailwind v4 核心 |
| `@import "tw-animate-css"` | 12 | 提供 `animate-in` / `fade-in-0` / `zoom-in-95` 等进入退出动画工具类（v3 时代是 `tailwindcss-animate` 插件） |
| `@import "shadcn-vue/tailwind.css"` | 13 | 官方附加：`data-open` / `data-checked` 等自定义 variant、`scroll-fade-*`、`shimmer*`、`no-scrollbar`、Accordion 的 `accordion-down/up` 关键帧 |
| `@custom-variant dark` | 15 | 定义 `dark:` 变体在 `.dark` 后代上生效 |
| `@theme inline` | 17–58 | 把原始变量映射为 Tailwind 的 `--color-*` / `--radius-*` / `--font-*` |
| `:root` | 60–93 | 浅色主题的变量值 |
| `.dark` | 95–127 | 深色主题的变量值（只覆盖值，不改名） |
| `@layer base` | 129–151 | 全局默认边框色、`color-scheme`、body 字体与背景、选中文本颜色 |
| 展厅工具类 | 153–192 | `.demo-stage`、`.nice-scroll`、`.hero-grid`、减少动效偏好 |

## 2. 逐段拆 `src/style.css`

### 2.1 `@theme inline`：名字从这里来

```css
@theme inline {
  --font-sans: 'Geist Variable', 'PingFang SC', 'Microsoft YaHei', ui-sans-serif, system-ui, sans-serif;
  --font-heading: var(--font-sans);
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  /* ...其余颜色同理... */
  --radius-sm: calc(var(--radius) * 0.6);
  --radius-md: calc(var(--radius) * 0.8);
  --radius-lg: var(--radius);
  --radius-xl: calc(var(--radius) * 1.4);
  --radius-2xl: calc(var(--radius) * 1.8);
  --radius-3xl: calc(var(--radius) * 2.2);
  --radius-4xl: calc(var(--radius) * 2.6);
}
```

Tailwind v4 用**命名空间**决定生成什么工具类：

| `@theme` 里的前缀 | 生成的工具类 | 本项目例子 |
| --- | --- | --- |
| `--color-*` | `bg-*`、`text-*`、`border-*`、`ring-*`、`fill-*`、`stroke-*`、`from-*` 等 | `bg-card`、`text-muted-foreground`、`ring-foreground/10`、`border-input` |
| `--radius-*` | `rounded-*` | `rounded-lg`、`rounded-xl`、`rounded-4xl` |
| `--font-*` | `font-*` | `font-sans`、`font-heading`（组件里的 `cn-font-heading` 是另一套自定义工具类） |

**`inline` 是什么意思？** 加了 `inline` 后，Tailwind 生成工具类时会把右侧表达式直接内联进去，而不是先解析成固定值。于是 `.bg-primary` 最终近似是 `background-color: var(--primary)`；运行时 `.dark` 把 `--primary` 改成另一个颜色，`bg-primary` 就自动跟着变。这也是为什么**换肤只改 `:root` / `.dark` 的原始变量，不要去改 `@theme inline` 里的映射**。

> 常见困惑：为什么组件写的是 `bg-background`，而变量叫 `--background` 不是 `--color-background`？因为 `@theme inline` 里 `--color-background: var(--background)` 做了桥接：`--background` 是主题数据，`--color-background` 是 Tailwind 用来生成工具类的“主题键”。

### 2.2 `:root` 与 `.dark`：值从这里来

所有颜色都是 **oklch**。oklch 三个数字分别是 `L`（明度 0–1）、`C`（彩度，0 就是纯灰）、`H`（色相角度）；`oklch(1 0 0)` 是纯白，`oklch(0.145 0 0)` 是接近黑的深灰。Nova 是中性风格，所以除了 `destructive`（和深色下的 `sidebar-primary`）之外，`C` 都是 0。

#### 表面、文字、控件

| 变量 | 浅色 `:root` | 深色 `.dark` | 用在哪（对应 Tailwind 类） |
| --- | --- | --- | --- |
| `--background` | `oklch(1 0 0)` 白 | `oklch(0.145 0 0)` 近黑 | 页面底色 `bg-background`；也用于按钮 outline 的底色 |
| `--foreground` | `oklch(0.145 0 0)` | `oklch(0.985 0 0)` | 正文文字 `text-foreground` |
| `--card` / `--card-foreground` | 白 / 近黑 | `0.205` 深灰 / 近白 | 卡片 `bg-card`、`text-card-foreground` |
| `--popover` / `--popover-foreground` | 白 / 近黑 | `0.205` / 近白 | 弹层（Dialog、Popover、Dropdown、Sheet 等）`bg-popover` |
| `--primary` / `--primary-foreground` | `0.205` 深色 / `0.985` 近白 | 反过来：`0.922` 亮色 / `0.205` 深色 | 主按钮 `bg-primary text-primary-foreground`；深色下主按钮变成“浅底深字” |
| `--secondary` / `--secondary-foreground` | `0.97` / `0.205` | `0.269` / `0.985` | 次级按钮、Badge secondary、Tag 背景 |
| `--muted` / `--muted-foreground` | `0.97` / `0.556` | `0.269` / `0.708` | 弱背景 `bg-muted`、说明文字 `text-muted-foreground` |
| `--accent` / `--accent-foreground` | `0.97` / `0.205` | `0.269` / `0.985` | 悬停 / 高亮背景（菜单 hover、Tabs 等） |
| `--destructive` | `oklch(0.577 0.245 27.325)` 红 | `oklch(0.704 0.191 22.216)` 亮一点的柔和红 | 危险语义；Nova 里常配 `/10` 做淡底：`bg-destructive/10 text-destructive` |
| `--border` | `0.922` | `oklch(1 0 0 / 10%)` | 边框、分隔线；注意深色是**带透明度的白**，叠在不同背景上自动融合 |
| `--input` | `0.922` | `oklch(1 0 0 / 15%)` | 输入框边框；深色比 `--border` 稍亮，输入框更清楚 |
| `--ring` | `0.708` | `0.556` | 聚焦环 `focus-visible:ring-ring/50` |

#### 图表与侧边栏

| 变量 | 浅色与深色 | 说明 |
| --- | --- | --- |
| `--chart-1` … `--chart-5` | 两套主题相同：`0.87 / 0.556 / 0.439 / 0.371 / 0.269` | 一组从浅到深的灰色阶。**它们不会随主题反转**，所以图表里选色要考虑深浅底对比（本项目的 `ChartDemo` 用 `chart-2` 和 `chart-4`） |
| `--sidebar` | `0.985` / `0.205` | Sidebar 背景 |
| `--sidebar-foreground` | `0.145` / `0.985` | Sidebar 文字 |
| `--sidebar-primary` / `--sidebar-primary-foreground` | 浅色 `0.205` / `0.985`；深色 `oklch(0.488 0.243 264.376)` 蓝紫 / `0.985` | 深色下唯一带明显色相的非危险色，Sidebar 品牌块会带一点蓝紫；想要纯中性可以把它改成 `oklch(0.922 0 0)` |
| `--sidebar-accent` / `--sidebar-accent-foreground` | `0.97` / `0.205`；深色 `0.269` / `0.985` | Sidebar 菜单悬停 / 激活底色 |
| `--sidebar-border` / `--sidebar-ring` | `0.922` / `0.708`；深色 `1 0 0 / 10%` / `0.556` | Sidebar 分隔线与聚焦环 |

#### 圆角：只定义一个基准

```css
:root { --radius: 0.625rem; } /* 10px */
```

`@theme inline` 按比例推导（按 16px 根字号）：

| 工具类 | 公式 | 实际值 | 典型用途 |
| --- | --- | --- | --- |
| `rounded-sm` | `--radius * 0.6` | 6px | 小标签、菜单项图标 |
| `rounded-md` | `--radius * 0.8` | 8px | 菜单项、小按钮、Badge 内部块 |
| `rounded-lg` | `--radius` | 10px | Button、Input、Popover、DropdownMenu |
| `rounded-xl` | `--radius * 1.4` | 14px | Card、Dialog、Sheet、图鉴展品卡 |
| `rounded-2xl` | `--radius * 1.8` | 18px | 展厅卡片、Toast |
| `rounded-3xl` | `--radius * 2.2` | 22px | 大容器（本项目较少用） |
| `rounded-4xl` | `--radius * 2.6` | 26px | Badge 的胶囊形（`rounded-4xl`） |

把 `--radius` 从 `0.625rem` 改成 `1rem`，整页所有 `rounded-lg/xl/2xl/...` 会按比例一起变圆——这就是“一个基准控制全局圆角”的威力。组件里也有少量封顶写法，例如 Button xs：`rounded-[min(var(--radius-md),10px)]`，防止基准变大后小按钮过圆。

### 2.3 `@custom-variant dark` 与 `.dark`：暗色是怎么切的

```css
@custom-variant dark (&:is(.dark *));
```

这一行让 Tailwind 的 `dark:` 变体编译成“祖先里有 `.dark`”的选择器。于是组件里可以写：

```html
class="border-input dark:bg-input/30 dark:border-input dark:hover:bg-input/50"
```

主题切换由 `GalleryPage.vue` 的 `useDark` 完成：

```ts
const isDark = useDark({
  storageKey: 'nova-gallery-theme',
  initialValue: 'light',
})
const toggleDark = useToggle(isDark)
```

`useDark` 默认在 `<html>` 上添加 / 移除 `dark` 类（`valueDark: 'dark'`、`valueLight: ''`），并把偏好写入 localStorage。`<html class="dark">` 同时满足两件事：

1. `.dark { --primary: ... }` 命中，所有原始变量换成深色值；
2. 所有后代元素的 `dark:*` 工具类生效。

> 小细节：VueUse 的 `useDark` 在你选择的模式刚好等于系统偏好时，会把存储值写成 `"auto"`（而不是 `"dark"` / `"light"`），效果一样。本项目没有做“跟随系统”的显式 UI，但存储值仍可能是 `auto`。

`@layer base` 里还有：

```css
html { color-scheme: light; scroll-behavior: smooth; }
html.dark { color-scheme: dark; }
```

`color-scheme` 会告诉浏览器当前是深色环境：原生 `<select>` 下拉、滚动条、表单控件等会跟着用深色样式，不会突然闪出白色原生控件。

### 2.4 `@layer base` 里的全局默认

```css
* { @apply border-border outline-ring/50; }
```

- Tailwind v4 默认的 `border` 颜色是 `currentColor`；这里统一改成 `var(--border)`，所以只写 `border` 不写颜色也是主题色。
- 默认 `outline` 颜色设为 `ring` 的 50% 透明度，配合组件的 `outline-none` / `focus-visible:ring-*`。
- `body` 用 `bg-background text-foreground font-sans antialiased`，并开了一组 Geist 的 OpenType 特性（`cv02`、`cv03`、`cv04`、`cv11`，让数字和字母形态更接近 Geist 的默认效果）。
- `::selection` 用 `color-mix(in oklab, var(--foreground) 16%, transparent)`，深色下自动变成浅色半透明，不用写两套。

### 2.5 展厅自己的工具类

`src/style.css` 末尾的几段不是 shadcn-vue 的东西，是本项目为了展厅加的，但同样只依赖主题变量：

- `.demo-stage`：`color-mix(in oklab, var(--muted) 42%, var(--background))` 做底 + `radial-gradient(var(--border) 1px, transparent 1px)` 做 18px 点阵，浅深色自动切换。
- `.nice-scroll`：细滚动条，`scrollbar-color` 用 `color-mix` 从 `--foreground` 取 16%–18% 透明度。
- `.hero-grid`：Hero 区域的网格背景 + 径向 `mask-image` 渐隐。
- `@media (prefers-reduced-motion: reduce)` 关闭平滑滚动。

## 3. Tailwind v4 和常见 v3 写法差在哪

本项目没有 `tailwind.config.js`，也没有 `postcss.config.js`——全靠 `@tailwindcss/vite` 插件 + `src/style.css` 的 CSS-first 配置。

| 事情 | Tailwind v3（例如 pocket-chat） | 本项目 Tailwind v4 |
| --- | --- | --- |
| 入口 | `@tailwind base; @tailwind components; @tailwind utilities;` | `@import "tailwindcss";` |
| 扫描文件 | `tailwind.config.js` 的 `content` 数组 | 自动检测项目源码，无需配置 |
| 扩展颜色 | JS 里 `theme.extend.colors` 映射 `var(--x)` | CSS 里 `@theme inline { --color-x: var(--x); }` |
| 暗色变体 | `darkMode: 'class'` | `@custom-variant dark (&:is(.dark *));` |
| 自定义工具类 | `@layer utilities { .x { ... } }` 或插件 | `@utility x { ... }`（`shadcn-vue/tailwind.css` 里大量使用） |
| 动画 | `tailwindcss-animate` 插件 | `tw-animate-css`（纯 CSS，`@import` 即可） |
| 透明度变体 | 颜色是 `var(...)` 时 `bg-x/50` 不生效，常需预生成 `a10..a95` 变量 | 原生支持 `bg-primary/10`、`ring-foreground/10`，用 `color-mix` 计算 |
| 配置查看 | 打开 `tailwind.config.js` | 打开 `src/style.css`（主题全在这一个文件） |

`shadcn-vue/tailwind.css` 里具体提供了（可打开 `node_modules/shadcn-vue/dist/tailwind.css` 对照）：

- `@custom-variant`：`data-open`、`data-closed`、`data-checked`、`data-unchecked`、`data-selected`、`data-disabled`、`data-active`、`data-horizontal`、`data-vertical`——组件里大量使用 `data-checked:bg-primary`、`data-active:bg-background` 这样的简写，比 `data-[state=checked]:` 更短。
- `@utility`：`no-scrollbar`、`scrollbar-thumb-transparent`、`scrollbar-track-transparent`、`scroll-fade` 系列、`shimmer` 系列。
- 关键帧：`accordion-down` / `accordion-up`（Accordion 内容展开收起）。

## 4. 动手改主题：四个常用练习

> 改完 `src/style.css` 后 `pnpm dev` 热更新即可看到效果；改完记得检查浅色和深色两套。

### 练习 A：换主色（例如蓝色）

```css
:root {
  --primary: oklch(0.55 0.2 260);
  --primary-foreground: oklch(0.985 0 0);
  --ring: oklch(0.62 0.16 260);
}

.dark {
  --primary: oklch(0.72 0.15 260);
  --primary-foreground: oklch(0.16 0.02 260);
  --ring: oklch(0.58 0.12 260);
}
```

不需要改任何组件：主按钮、默认 Badge、开关打开态、滑块已选段、Tabs 指示条、侧栏选中项都会一起变。**注意成对改 `*-foreground`**，否则文字对比度会出问题。

### 练习 B：换圆角风格

```css
:root { --radius: 1rem; } /* 10px → 16px，lg/xl/2xl 按比例放大 */
```

### 练习 C：加一个属于你自己的语义 token

比如加一个“成功”色，并在组件里用 `bg-success/15 text-success`：

```css
@theme inline {
  /* 已有映射下面追加 */
  --color-success: var(--success);
  --color-success-foreground: var(--success-foreground);
}

:root {
  --success: oklch(0.6 0.15 150);
  --success-foreground: oklch(0.985 0 0);
}

.dark {
  --success: oklch(0.72 0.14 150);
  --success-foreground: oklch(0.16 0.02 150);
}
```

三步缺一不可：**定义原始变量（两套主题）→ 在 `@theme inline` 里映射 → 用语义类名**。之后 `bg-success`、`text-success`、`border-success/30` 都能直接用。

### 练习 D：把字体换成别的

改 `@theme inline` 里的 `--font-sans`，并把新字体的 `@font-face` 或 `@import` 放进来。注意保留中文回退字体（`PingFang SC`、`Microsoft YaHei` 等），否则 Windows 中文会掉到难看的默认字体。

## 5. 调试与排查

- **想知道某个类名最终是什么颜色**：DevTools 选中元素 → Computed → 找 `background-color`；或看 Styles 里 `.bg-primary` 的规则 `background-color: var(--primary)`，再点 `--primary` 跳到 `:root` / `.dark`。
- **深色下出现白底**：先查这个元素用的是不是具体色（`bg-white`、`bg-gray-50`、`text-black`）或内联 `style="background: #fff"`。本项目组件里少数固定白/黑是有意的（例如 Slider 滑块圆点 `bg-white`），业务层一律用语义 token。
- **改了变量没生效**：
  1. 改错层了——改了 `@theme inline` 的 `--color-primary` 而不是 `:root` 的 `--primary`；
  2. 只改了 `:root` 没改 `.dark`；
  3. 用了 `@theme`（非 `inline`）导致值被提前解析；
  4. 类名不是 Tailwind 生成的（比如拼错 `bg-muted-foreground` 应为 `text-muted-foreground`）。
- **Tailwind 找不到新类名**：v4 会自动扫描源码，但动态拼接的类名（`` `bg-${color}` ``）仍然不会被识别，要写完整类名或走 `cva` 的变体表。
- **想确认 `shadcn-vue/tailwind.css` 提供了什么**：直接打开 `node_modules/shadcn-vue/dist/tailwind.css` 搜 `@utility` / `@custom-variant`。

## 6. 和 pocket-chat 的对照（先看结论）

| 你熟悉的 pocket-chat 写法 | 本项目的对应物 |
| --- | --- |
| `tailwind.config.js` 的 `theme.extend.colors` | `src/style.css` 的 `@theme inline` |
| `:root` / `:root.dark` 里 Sass 循环生成的 `--color-background-a10..a95` | Tailwind v4 原生透明度：`bg-background/10` |
| `--color-background` / `--color-text` | `--background` / `--foreground`（映射成 `bg-background` / `text-foreground`） |
| `--el-color-primary` + `light-1..9` / `dark-1..9` | `--primary` + `bg-primary/10..90`（不再预生成九级） |
| `--poto-color-*` 12 色盘 | Nova 默认没有；需要时按“练习 C”加 `--color-*` token |
| `rounded-[24px]`、`rounded-full` 等硬编码 | `rounded-xl` / `rounded-2xl` / `rounded-4xl`，全部由 `--radius` 推导 |

更完整的逐项对比、代码对照和迁移思路见 [03-与pocket-chat样式对比.md](./03-与pocket-chat样式对比.md)。
