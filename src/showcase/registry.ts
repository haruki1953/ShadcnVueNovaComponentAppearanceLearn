import type { Component } from 'vue'
import type { CatalogEntry, CategoryId, CategoryMeta, ShowcaseItem, ShowcaseMeta } from './types'
import catalog from './catalog.json'

export const categories: CategoryMeta[] = [
  { id: 'basics', label: '基础元素', en: 'Basics', description: '按钮、输入、徽标、骨架屏等搭建界面的原子组件。' },
  { id: 'forms', label: '表单选择', en: 'Forms', description: '输入、校验、日期选择与各种选择控件。' },
  { id: 'display', label: '展示反馈', en: 'Display', description: '信息展示、状态反馈、导航与数据呈现。' },
  { id: 'overlays', label: '浮层导航', en: 'Overlays', description: '弹窗、菜单、命令面板、侧边栏与可调整布局。' },
  { id: 'conversation', label: '对话智能', en: 'AI & Conversation', description: '消息、气泡、附件、问卷与智能体执行轨迹。' },
]

const categoryByName: Record<string, CategoryId> = {
  // 基础元素 · 15
  'aspect-ratio': 'basics',
  'avatar': 'basics',
  'badge': 'basics',
  'button': 'basics',
  'button-group': 'basics',
  'input': 'basics',
  'input-group': 'basics',
  'kbd': 'basics',
  'label': 'basics',
  'separator': 'basics',
  'skeleton': 'basics',
  'spinner': 'basics',
  'textarea': 'basics',
  'toggle': 'basics',
  'toggle-group': 'basics',

  // 表单选择 · 15
  'calendar': 'forms',
  'checkbox': 'forms',
  'combobox': 'forms',
  'field': 'forms',
  'form': 'forms',
  'input-otp': 'forms',
  'native-select': 'forms',
  'number-field': 'forms',
  'pin-input': 'forms',
  'radio-group': 'forms',
  'range-calendar': 'forms',
  'select': 'forms',
  'slider': 'forms',
  'switch': 'forms',
  'tags-input': 'forms',

  // 展示反馈 · 16
  'accordion': 'display',
  'alert': 'display',
  'breadcrumb': 'display',
  'card': 'display',
  'carousel': 'display',
  'chart': 'display',
  'collapsible': 'display',
  'empty': 'display',
  'item': 'display',
  'marker': 'display',
  'pagination': 'display',
  'progress': 'display',
  'sonner': 'display',
  'stepper': 'display',
  'table': 'display',
  'tabs': 'display',

  // 浮层导航 · 15
  'alert-dialog': 'overlays',
  'command': 'overlays',
  'context-menu': 'overlays',
  'dialog': 'overlays',
  'drawer': 'overlays',
  'dropdown-menu': 'overlays',
  'hover-card': 'overlays',
  'menubar': 'overlays',
  'navigation-menu': 'overlays',
  'popover': 'overlays',
  'resizable': 'overlays',
  'scroll-area': 'overlays',
  'sheet': 'overlays',
  'sidebar': 'overlays',
  'tooltip': 'overlays',

  // 对话智能 · 7
  'attachment': 'conversation',
  'bubble': 'conversation',
  'code-block': 'conversation',
  'message': 'conversation',
  'message-scroller': 'conversation',
  'questionnaire': 'conversation',
  'trace': 'conversation',
}

const descriptions: Record<string, string> = {
  'accordion': '可折叠的手风琴面板，一次展开一项或多项。',
  'alert': '页面内提示条，区分默认与危险两种语气。',
  'alert-dialog': '强确认弹窗，用于删除等不可逆操作。',
  'aspect-ratio': '锁定宽高比的响应式容器。',
  'attachment': '附件卡片，展示文件图标、元信息与上传状态。',
  'avatar': '用户头像，支持图片回退、状态点与头像组。',
  'badge': '紧凑的状态徽标，提供 6 种视觉变体。',
  'breadcrumb': '面包屑导航，清晰表达页面层级路径。',
  'bubble': '对话气泡，提供 7 种语气变体与表情回应。',
  'button': '基础按钮，6 种变体 × 8 种尺寸，按下有 1px 下沉手感。',
  'button-group': '把多个按钮、选择器组合成一组工具栏。',
  'calendar': '基于 Reka UI 的单日期选择日历。',
  'card': '用 ring 描边的内容卡片，可带标题、操作区与页脚。',
  'carousel': '可滑动的轮播组件，支持按钮与键盘切换。',
  'chart': '图表容器与主题变量，让图表跟随 Nova 配色。',
  'checkbox': '支持半选状态与禁用状态的复选框。',
  'code-block': '带标题栏、行号与复制按钮的代码块。',
  'collapsible': '最简折叠容器，点击触发器展开或收起内容。',
  'combobox': '可搜索的下拉选择框，支持键盘导航。',
  'command': '命令面板，支持搜索过滤与分组快捷键。',
  'context-menu': '在指定区域内右键唤出的上下文菜单。',
  'dialog': '标准模态对话框，带遮罩、标题与底部操作。',
  'drawer': '从底部滑出的抽屉面板。',
  'dropdown-menu': '点击触发的下拉菜单，支持分组、复选与子菜单。',
  'empty': '空状态占位，由图标、标题、描述与操作组成。',
  'field': '表单字段布局原语，统一标签、描述、错误与间距。',
  'form': '结合 vee-validate 的表单校验封装。',
  'hover-card': '鼠标悬停时浮出的富信息预览卡片。',
  'input': '单行文本输入框，支持禁用与无效状态。',
  'input-group': '在输入框前后嵌入图标、文字或按钮。',
  'input-otp': '分段式一次性验证码输入框。',
  'item': '通用列表项，媒体、内容与操作三段式布局。',
  'kbd': '键盘按键样式，适合展示快捷键。',
  'label': '与表单控件关联的无障碍标签。',
  'marker': '对话中的状态注记、分隔线或带底边的提示行。',
  'menubar': '桌面应用风格的水平菜单栏。',
  'message': '对话消息行，组合头像、气泡、头部与底部信息。',
  'message-scroller': '可滚动的消息列表，自动跟随到底部并可回看历史。',
  'native-select': '原生 select 外观封装，简单可靠。',
  'navigation-menu': '带悬浮面板的站点导航菜单。',
  'number-field': '带增减按钮和键盘步进的数字输入框。',
  'pagination': '分页导航，含页码、省略号与前后翻页。',
  'pin-input': '分组显示的 PIN 码输入框。',
  'popover': '点击触发的浮层，可放置任意丰富内容。',
  'progress': '水平进度条，展示任务完成比例。',
  'questionnaire': '多步骤问卷，支持单选、多选、填空与快捷键。',
  'radio-group': '互斥的单选按钮组。',
  'range-calendar': '日期范围选择日历，高亮起止区间。',
  'resizable': '可拖拽调整大小的分栏面板。',
  'scroll-area': '自定义滚动条区域，适合长列表。',
  'select': '基于 Reka UI 的下拉选择器。',
  'separator': '水平或垂直分隔线。',
  'sheet': '从屏幕边缘滑出的侧边面板。',
  'sidebar': '完整的应用侧边栏，可折叠为图标栏。',
  'skeleton': '加载骨架占位块。',
  'slider': '拖动滑块选择数值或区间。',
  'sonner': '全局 Toast 通知，由 vue-sonner 驱动。',
  'spinner': '旋转的加载指示器。',
  'stepper': '多步骤进度指示器，可点击切换步骤。',
  'switch': '开关切换控件，适合即时生效的布尔设置。',
  'table': '语义化数据表格，含表头、表体与页脚。',
  'tabs': '选项卡切换，提供分段与下划线两种样式。',
  'tags-input': '可输入多个标签并按回车添加。',
  'textarea': '多行文本输入框。',
  'toggle': '可切换按下状态的双态按钮。',
  'toggle-group': '一组互斥或可多选的切换按钮。',
  'tooltip': '悬停或聚焦时出现的轻量文字提示。',
  'trace': '智能体执行轨迹列表，展示工具调用、状态与可展开详情。',
}

const wideComponents = new Set([
  'carousel',
  'chart',
  'code-block',
  'message-scroller',
  'navigation-menu',
  'questionnaire',
  'resizable',
  'sidebar',
  'table',
])

/** 文件名 → 组件：AccordionDemo.vue、AlertDialogDemo.vue、ButtonGroupDemo.vue… */
function toPascal(name: string) {
  return name.split('-').map(part => part.charAt(0).toUpperCase() + part.slice(1)).join('')
}

const demoModules = import.meta.glob<Component>('../components/showcase/demos/*Demo.vue', {
  eager: true,
  import: 'default',
})

const demos: Record<string, Component> = {}
for (const [path, component] of Object.entries(demoModules)) {
  const fileName = path.split('/').pop() ?? ''
  demos[fileName.replace(/Demo\.vue$/, '')] = component
}

const entries = catalog as CatalogEntry[]

export const showcaseMetas: ShowcaseMeta[] = entries.map((entry, i) => {
  const category = categoryByName[entry.name]
  const description = descriptions[entry.name]
  if (!category) throw new Error(`组件 ${entry.name} 缺少分类`)
  if (!description) throw new Error(`组件 ${entry.name} 缺少说明`)
  return {
    index: i + 1,
    name: entry.name,
    title: entry.title,
    description,
    category,
    dependencies: entry.dependencies,
    registryDependencies: entry.registryDependencies,
    fileCount: entry.fileCount,
    wide: wideComponents.has(entry.name),
  }
})

/** 占位组件：有组件源码尚未编写示例时，开发期不至于整页白屏 */
const MissingDemo: Component = {
  name: 'MissingDemo',
  render: () => null,
}

export const showcaseItems: ShowcaseItem[] = showcaseMetas.map(meta => ({
  ...meta,
  demo: demos[toPascal(meta.name)] ?? MissingDemo,
}))

export const showcaseByName = new Map(showcaseItems.map(item => [item.name, item]))

export function countByCategory(category: CategoryId | 'all') {
  if (category === 'all') return showcaseItems.length
  return showcaseItems.filter(item => item.category === category).length
}

export function categoryMeta(id: CategoryId) {
  return categories.find(category => category.id === id)!
}

export { toPascal }
