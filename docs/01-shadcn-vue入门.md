# 01 · shadcn-vue 入门：它到底是什么

> 一句话：**shadcn-vue 不是“装进 node_modules 里调用的组件库”，而是“把组件源码复制进你项目、由你拥有和修改”的组件集合**。交互逻辑交给 Reka UI，样式交给 Tailwind + 一组语义 CSS 变量，变体交给 `cva`。

## 1. 先纠正三个常见误解

### 误解一：shadcn-vue 像 Element Plus 一样，是一个 npm UI 库？

不完全是。

- `element-plus`：`import { ElButton } from 'element-plus'`，组件代码在 `node_modules` 里，你通过 props / slots / 全局 CSS 覆盖来定制。
- `shadcn-vue`：用 CLI 把 `Button.vue`、`button/index.ts` 等源码**复制到你的 `src/components/ui/button/`**，之后你的业务代码 `import { Button } from '@/components/ui/button'`。组件就在你的仓库里，改它不需要跟第三方样式打特异性战争。

那为什么 `package.json` 里还有 `shadcn-vue` 这个依赖？在本项目里它主要提供两件事：CLI（`shadcn-vue add ...`）和 `shadcn-vue/tailwind.css`（Tailwind v4 的自定义 variant 与 `scroll-fade-*`、`shimmer` 等工具类）。**真正渲染按钮的代码不在这个包里，而在 `src/components/ui/`。**

### 误解二：Nova 是另一套组件库？

Nova（`reka-nova`）是 shadcn-vue 的一种**风格预设（preset / style）**，决定同一批组件的类名长什么样：更紧凑的尺寸、更柔和的中性色、统一由 `--radius` 推导的圆角。交互结构、组件 API、可访问性都来自同一套基础（Reka UI + shadcn-vue 的封装约定），换风格主要换的是类名和主题变量。

所以本图鉴里的 68 个组件，本质上都是：

```
Reka UI 无头原语（行为 / 无障碍） + Nova 的 Tailwind 类名（外观） + CSS 变量（主题）
```

### 误解三：`data-slot`、`group/card` 这些是装饰性的？

不是。它们参与样式和组合：

- `data-slot="card-footer"` 让父组件可以用 `has-data-[slot=card-footer]:pb-0` 判断“有没有页脚”，有就把底部 padding 让出去。
- `group/card` + `group-data-[size=sm]/card:px-3` 让 `Card size="sm"` 通过 `data-size` 自动把内边距传给子件，不需要一层层传 prop。
- Reka UI 在交互时写 `data-state="open" / "closed" / "checked"`、`data-disabled` 等属性，Nova 用 `data-[state=open]:animate-in`、`data-checked:bg-primary` 这类 Tailwind 变体直接响应状态。

读组件源码时，看到 `data-*` 和 `group/xxx` 不要跳过，它们往往就是“为什么这里不用写 JS 也能变样式”的答案。

## 2. 一个 Button 拆开看：四层结构

以 `src/components/ui/button/` 为例。

### 第一层：`index.ts` —— 用 `cva` 描述变体

`src/components/ui/button/index.ts` 里核心是：

```ts
export const buttonVariants = cva(
  'focus-visible:ring-3 ... rounded-lg border border-transparent text-sm font-medium ... active:not-aria-[haspopup]:translate-y-px ...',
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground [a]:hover:bg-primary/80',
        outline: 'border-border bg-background hover:bg-muted ... dark:bg-input/30 dark:border-input ...',
        destructive: 'bg-destructive/10 hover:bg-destructive/20 ... text-destructive ...',
        // secondary / ghost / link ...
      },
      size: {
        default: 'h-8 gap-1.5 px-2.5 ...',
        xs: 'h-6 ...',
        sm: 'h-7 ...',
        lg: 'h-9 ...',
        // icon / icon-xs / icon-sm / icon-lg ...
      },
    },
    defaultVariants: { variant: 'default', size: 'default' },
  },
)
export type ButtonVariants = VariantProps<typeof buttonVariants>
```

- `cva`（class-variance-authority）做的事：按 `variant`、`size` 这些“维度”把类名拼起来，并导出 TypeScript 类型，所以 `<Button variant="destructive" size="sm">` 有自动补全和类型检查。
- 类名里没有写死 `bg-black` / `text-white`，全是 `bg-primary`、`text-primary-foreground`、`bg-destructive/10` 这类**语义类名**——颜色真正来自 CSS 变量（见下一篇笔记）。

### 第二层：`Button.vue` —— 只负责把类名和原语接起来

```vue
<script setup lang="ts">
import { Primitive } from 'reka-ui'
import { cn } from 'cn'
import { buttonVariants } from '.'

const props = withDefaults(defineProps<Props>(), { as: 'button' })
</script>

<template>
  <Primitive
    data-slot="button"
    :data-variant="variant"
    :data-size="size"
    :as="as"
    :as-child="asChild"
    :class="cn(buttonVariants({ variant, size }), props.class)"
  >
    <slot />
  </Primitive>
</template>
```

三个要点：

1. `Primitive` 来自 Reka UI：默认渲染 `<button>`，也可以 `as="a"` 或 `as-child` 把样式合并到子元素（比如 `<Button as-child><a href="...">链接</Button>`）。这就是为什么同一个 `buttonVariants` 还能被 `PaginationLink` 之类的地方复用。
2. `cn(...)`：本项目从 `cn` 包导入（`src/lib/utils.ts` 只是 `export { cn } from 'cn'`）。它相当于 `clsx + tailwind-merge`：既能条件拼接类名，也能在外部传 `class="w-full px-4"` 时**覆盖**变体里的冲突类（例如 `px-2.5` 被 `px-4` 覆盖）。`cn` 0.5.2 的包描述明确写了它是 Tailwind 类名合并工具。
3. `data-slot` / `data-variant` / `data-size` 把组件的“身份”和“当前变体”写进 DOM，既方便 CSS 选择（如 `in-data-[slot=button-group]:rounded-lg`），也方便调试和测试。

### 第三层：Reka UI —— 不画皮，只给行为和可访问性

本图鉴 68 个组件里，绝大多数交互行为来自 Reka UI：

- Dialog / AlertDialog / Sheet / Drawer / Popover / Tooltip / HoverCard：焦点陷阱、Esc 关闭、点击外部关闭、`aria-*` 关联、关闭后焦点归还。
- DropdownMenu / ContextMenu / Menubar：方向键导航、typeahead、子菜单、复选 / 单选菜单项状态。
- Accordion / Collapsible / Tabs / Toggle / ToggleGroup / Switch / Checkbox / RadioGroup / Slider / Select / Combobox / Calendar / RangeCalendar / Pagination / Stepper / Resizable / ScrollArea / PinInput / TagsInput 等：键盘交互、受控 / 非受控状态、`data-state` 属性。

Reka 不管颜色、圆角、阴影、间距；Nova 的 `.vue` 文件负责把这些原语“打扮”成统一外观。好处是：行为稳定、可访问性有保障，同时外观完全可改。

### 第四层：CSS 变量 —— 换肤的入口

组件类名引用 `bg-primary`、`text-muted-foreground`、`ring-foreground/10`；这些工具类由 Tailwind 根据 `src/style.css` 里的 `@theme inline` 生成，最终指向 `:root` / `.dark` 中的 `--primary`、`--muted-foreground` 等变量。改一个变量，所有用到它的组件一起变。

## 3. `cn` 与 `cva` 的分工，别混

| 工具 | 解决什么问题 | 典型位置 |
| --- | --- | --- |
| `cva` | 定义“有哪几种变体、每种长什么样”，并导出变体类型 | `button/index.ts`、`badge/index.ts`、`alert/index.ts`、`tabs/index.ts` 等 |
| `cn` | 合并运行时类名：条件类 + 解决 Tailwind 冲突 + 允许外部 `class` 覆盖 | 几乎每个组件的 `<template>` 根节点：`:class="cn(base, props.class)"` |
| Reka UI | 提供行为、状态、ARIA、焦点管理 | 组件里的 `*Root` / `*Trigger` / `*Content` 等原语 |
| Tailwind CSS v4 | 把类名编译成 CSS；从 `@theme inline` 生成 `bg-*` / `text-*` / `rounded-*` 等工具类 | `src/style.css` + 组件模板 |

## 4. 怎么用 CLI 加一个组件（以及本项目为什么没直接依赖 CLI 生成全部）

官方方式（在已配置好 Tailwind、路径别名 `@ -> src` 的 Vite 项目里）：

```bash
pnpm dlx shadcn-vue@latest init --preset nova --base reka --template vite --base-color neutral --src-dir
pnpm dlx shadcn-vue@latest add button
```

- `components.json` 记录风格（`style: "reka-nova"`）、Tailwind CSS 入口（`src/style.css`）、别名等；CLI 靠它决定往哪里写文件。
- 本项目的 68 个组件源码来自官方 `reka-nova` 注册表快照（与 `shadcn-gallery` 一致），按目录原样放进 `src/components/ui/`，所以不需要逐个再跑 CLI。`components.json` 保留着，后续要 `add` 新组件时仍然可用。
- 本项目的 `src/lib/utils.ts` 是 `export { cn } from 'cn'`，所以生成物里的 `import { cn } from 'cn'` 可以直接工作；如果你的项目是传统 shadcn-vue 配置，可能会看到 `import { cn } from '@/lib/utils'`，那是另一种写法，本质一样。

> 注意：`add --overwrite` 会覆盖本地改动。本仓库 `src/components/ui/` 有 4 处为构建 / 体验做的本地改动，已记录在根目录 `AGENTS.md` 第 7 节，重装前先看一眼。

## 5. 如何读一个组件的源码（以 Card 为例）

打开页面上的 Card 卡片 → 查看源码，按这个顺序看：

1. **`index.ts`**：看导出了哪些子件（`Card` / `CardHeader` / `CardTitle` / `CardDescription` / `CardAction` / `CardContent` / `CardFooter`）。
2. **`Card.vue`**：

   ```vue
   <div
     data-slot="card"
     :data-size="size"
     :class="cn(
       'ring-foreground/10 bg-card text-card-foreground gap-4 overflow-hidden rounded-xl py-4 text-sm ring-1',
       'has-data-[slot=card-footer]:pb-0 has-[>img:first-child]:pt-0',
       'data-[size=sm]:gap-3 data-[size=sm]:py-3',
       'group/card flex flex-col', props.class)" />
   ```

   重点看：用 `ring-1 ring-foreground/10` 代替 `border`（不占布局宽度）；`py-4` 由卡片统一控制，内容件只给横向 padding；`has-data-[slot=card-footer]:pb-0` 自动把底部 padding 让给 Footer；`group/card` + `data-[size=sm]` 让子件响应尺寸。
3. **`CardHeader.vue`**：`@container/card-header`、`has-data-[slot=card-action]:grid-cols-[1fr_auto]`、`has-data-[slot=card-description]:grid-rows-[auto_auto]`——有没有 Action / Description 会自动改变网格布局。
4. **`CardFooter.vue`**：自带 `bg-muted/50 border-t p-4`，并且 `rounded-b-xl`。

读完后可以试一个练习：给 `<Card class="w-80">` 传 `size="sm"`，看 DOM 上 `data-size="sm"` 出现、Header / Content / Footer 的 padding 一起变小——全程没有额外 JS。

## 6. 用本图鉴学组件的 5 条路线

图鉴把 68 个组件按 5 类摆开，建议按“先骨架、再交互、后组合”的顺序看：

| 路线 | 看哪些 | 学什么 |
| --- | --- | --- |
| ① 原子与变体 | Button、Button Group、Badge、Input、Textarea、Label、Kbd、Toggle、Toggle Group | 先建立 Nova 的尺寸感（Button 默认 32px）和变体命名习惯；对比 `cva` 里 variant / size 两维如何组合 |
| ② 表单与状态 | Checkbox、Radio Group、Switch、Slider、Select、Native Select、Number Field、Input OTP、Pin Input、Tags Input、Combobox、Calendar、Range Calendar、Field、Form | 看受控 / 非受控、`aria-invalid`、`data-checked`、`field` 的布局原语；`Form` 里 vee-validate 如何通过 `FormField` / `FormControl` 注入 id 与错误 |
| ③ 展示与反馈 | Accordion、Collapsible、Tabs、Card、Alert、Avatar、Progress、Empty、Item、Table、Pagination、Breadcrumb、Stepper、Sonner、Chart、Code Block | 看“组合件”如何用 `data-slot` / `group` 让父件控制子件；Chart 如何用 `ChartContainer` 注入 `--color-*` 变量 |
| ④ 浮层与导航 | Dialog、Alert Dialog、Sheet、Drawer、Popover、Hover Card、Tooltip、Dropdown Menu、Context Menu、Menubar、Navigation Menu、Command、Sidebar、Resizable、Scroll Area | 看 Reka 的 Trigger / Content / Portal 结构、`as-child` 如何把 Button 变成触发器；Dialog 与 AlertDialog 的差异（后者不能点遮罩 / Esc 关闭） |
| ⑤ 对话智能 | Message、Bubble、Attachment、Marker、Message Scroller、Trace、Questionnaire | 最新一批组件，展示如何把 Reka 原语 + 语义变量组合成业务感很强的复合组件；Questionnaire 甚至把表单校验、键盘快捷键、进度都收进了一套组件 |

每看一个组件，可以顺手回答三个问题：

1. 它有没有 `cva` 变体？分别是哪几个维度？
2. 它用到了哪些 `data-slot` / `data-*` 状态属性？父件和子件怎么配合？
3. 把它的颜色类名换成对应的 CSS 变量（如 `bg-primary` → `var(--primary)`），你能在 `src/style.css` 里找到出处吗？

## 7. 想改组件时，改哪里？

| 想改的东西 | 改哪里 | 说明 |
| --- | --- | --- |
| 全局主色、背景、圆角、字体 | `src/style.css` 的 `:root` / `.dark` / `@theme inline` | 影响所有组件；见 `02-Nova样式变量系统.md` |
| 某个组件的所有变体 | `src/components/ui/<name>/index.ts` 里的 `cva` | 例如把 Button 的 `rounded-lg` 改成 `rounded-md` |
| 某个组件的结构或插槽 | `src/components/ui/<name>/*.vue` | 这是你自己的源码；建议加 `// 本地改动：原因` 注释，并同步 `AGENTS.md` 第 7 节 |
| 某个展示示例的文案 / 布局 | `src/components/showcase/demos/<Name>Demo.vue` | 不影响组件本体 |
| 只想让某一次使用变样 | 在使用处传 `class`（`cn` 会合并冲突） | 例如 `<Button class="w-full">` |

一个常见误区：直接去改 `@theme inline` 里的 `--color-primary` 值。**不要**。`@theme inline` 只是把 Tailwind 的 `--color-primary` 指向 `var(--primary)`；真正要覆盖的是 `:root` / `.dark` 里的 `--primary`（以及它对应的 `--primary-foreground`）。

## 8. 下一步

- 打开 `02-Nova样式变量系统.md`，把 `src/style.css` 每一段弄明白。
- 如果脑子里还是 pocket-chat 那套 `--color-*` / `--el-color-*` / Tailwind v3 配置的写法，直接看 `03-与pocket-chat样式对比.md` 的映射表。
- 想动手改主题：在浏览器 DevTools 里临时改 `--primary` 为 `oklch(0.55 0.2 260)`、`--radius` 为 `1rem`，观察整页变化，再决定要不要写进文件。
