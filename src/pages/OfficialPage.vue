<script setup lang="ts">
import type { Component } from 'vue'
import {
  ArrowDownIcon,
  ArrowUpRightIcon,
  InfoIcon,
  LayersIcon,
  MoonIcon,
  SearchIcon,
  SparklesIcon,
  SunIcon,
  XIcon,
} from '@lucide/vue'
import { useDark, useToggle } from '@vueuse/core'
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { RouterLink } from 'vue-router'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'

const isDark = useDark({
  storageKey: 'nova-gallery-theme',
  initialValue: 'light',
})
const toggleDark = useToggle(isDark)

interface WallItem {
  name: string
  component: Component
}

interface Wall {
  id: string
  index: string
  title: string
  en: string
  description: string
  source: string
  sourceUrl: string
  columnsClass: string
  count: number
  items: WallItem[]
}

const homeModules = import.meta.glob<Component>('../components/official/home/*.vue', { eager: true, import: 'default' })
const preview02Modules = import.meta.glob<Component>('../components/official/preview-02/*.vue', { eager: true, import: 'default' })
const previewModules = import.meta.glob<Component>('../components/official/preview/*.vue', { eager: true, import: 'default' })

function toMap(modules: Record<string, Component>) {
  const map: Record<string, Component> = {}
  for (const [path, component] of Object.entries(modules)) {
    const name = path.split('/').pop()!.replace(/\.vue$/, '')
    map[name] = component
  }
  return map
}

const homeMap = toMap(homeModules)
const preview02Map = toMap(preview02Modules)
const previewMap = toMap(previewModules)

/** 顺序尽量贴近官网各 page.vue 的列排布；官网 page.vue 未挂载的卡片补在末尾。 */
const homeOrder = [
  'UiElements', 'SidebarNav', 'SavingsTargets',
  'ContributionHistory', 'ClaimableBalance', 'DividendIncome',
  'NewMilestone', 'PayoutThreshold', 'AccountAccess',
  'QrConnect', 'MessageScrollerDemo', 'Payments',
  'EmptyDistributeTrack', 'AnalyticsCard', 'NotificationSettings', 'PowerUsage',
]

const preview02Order = [
  'ContributionHistory', 'EmptyDistributeTrack', 'QrConnect', 'DividendIncome', 'IndexInvesting', 'SyncingState',
  'PayoutThreshold', 'ClaimableBalance', 'Preferences', 'SavingsProgress', 'KitchenIsland',
  'SavingsTargets', 'RecentTransactions', 'SidebarNav', 'Faq', 'Payments', 'FrontDoor', 'ReleaseCatalog',
  'AccountAccess', 'CardOverview', 'TransferFunds', 'CoverArt', 'LoadingCard',
  'ReceivingMethod', 'PowerUsage', 'EmptyConnectBank', 'UpcomingPayments', 'RollerShades',
  'StockPerformance', 'EmptyExploreCatalog', 'NewMilestone', 'SocialLinks', 'NotificationSettings',
  'AlbumCard', 'CatalogToolbar',
]

const previewOrder = [
  'StyleOverview', 'TypographySpecimen', 'CodespacesCard', 'Invoice',
  'IconPreviewGrid', 'UIElements', 'ObservabilityCard', 'ShippingAddress',
  'EnvironmentVariables', 'BarChartCard', 'InviteTeam', 'ActivateAgentDialog',
  'SkeletonLoading', 'PieChartCard', 'NoTeamMembers', 'ReportBug', 'Contributors',
  'FeedbackForm', 'BookAppointment', 'SleepReport', 'GithubProfile',
  'WeeklyFitnessSummary', 'FileUpload', 'AnalyticsCard', 'UsageCard', 'Shortcuts',
  'AnomalyAlert', 'LiveWaveform', 'Visitors', 'ContributionsActivity', 'NotFound',
  'AssignIssue', 'BarVisualizer',
]

function buildItems(order: string[], map: Record<string, Component>, exclude: string[] = []): WallItem[] {
  const items: WallItem[] = []
  for (const name of order) {
    if (exclude.includes(name)) continue
    const component = map[name]
    if (component) items.push({ name, component })
  }
  return items
}

const walls: Wall[] = [
  {
    id: 'official-home',
    index: '01',
    title: '首页卡片瀑布',
    en: 'Homepage Cards',
    description: '官网首页那片五列卡片瀑布：金融账户、储蓄目标、支付卡片、二维码连接与流式聊天。',
    source: 'apps/v4/components/examples/cards/',
    sourceUrl: 'https://github.com/unovue/shadcn-vue/tree/dev/apps/v4/components/examples/cards',
    columnsClass: 'columns-1 gap-5 md:columns-2 lg:columns-3 xl:columns-4 min-[1800px]:columns-5',
    count: 0,
    items: buildItems(homeOrder, homeMap, ['MessageAnimated']),
  },
  {
    id: 'official-preview-02',
    index: '02',
    title: '/create 默认预览',
    en: 'Preview 02',
    description: '官网 /create 默认展示的 Nova 卡片墙：银行账户、投资组合、交易记录、偏好设置与空状态，共 35 张。',
    source: 'apps/v4/registry/bases/reka/blocks/preview-02/components/',
    sourceUrl: 'https://github.com/unovue/shadcn-vue/tree/dev/apps/v4/registry/bases/reka/blocks/preview-02/components',
    columnsClass: 'columns-1 gap-5 md:columns-2 xl:columns-3 2xl:columns-4',
    count: 0,
    items: buildItems(preview02Order, preview02Map),
  },
  {
    id: 'official-preview',
    index: '03',
    title: '/create 预览二',
    en: 'Preview',
    description: '官网 /create 的另一套预览：开发者平台、可观测性、账单、团队邀请、数据可视化与音频波形，共 33 张。',
    source: 'apps/v4/registry/bases/reka/blocks/preview/components/',
    sourceUrl: 'https://github.com/unovue/shadcn-vue/tree/dev/apps/v4/registry/bases/reka/blocks/preview/components',
    columnsClass: 'columns-1 gap-5 md:columns-2 xl:columns-3 2xl:columns-4',
    count: 0,
    items: buildItems(previewOrder, previewMap),
  },
]

for (const wall of walls) wall.count = wall.items.length

const totalCards = walls.reduce((sum, wall) => sum + wall.count, 0)

const query = ref('')
const normalizedQuery = computed(() => query.value.trim().toLowerCase())

function normalizeName(name: string) {
  return name.replace(/([a-z0-9])([A-Z])/g, '$1 $2').toLowerCase()
}

const filteredWalls = computed(() =>
  walls
    .map(wall => ({
      ...wall,
      items: normalizedQuery.value
        ? wall.items.filter(item => normalizeName(item.name).includes(normalizedQuery.value) || item.name.toLowerCase().includes(normalizedQuery.value))
        : wall.items,
    }))
    .filter(wall => wall.items.length > 0),
)

const activeWallId = ref(walls[0]!.id)
let observer: IntersectionObserver | null = null

function observeSections() {
  observer?.disconnect()
  if (typeof IntersectionObserver === 'undefined') return
  observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting)
        activeWallId.value = entry.target.id
    }
  }, { rootMargin: '-130px 0px -62% 0px', threshold: 0 })
  for (const wall of filteredWalls.value) {
    const el = document.getElementById(wall.id)
    if (el) observer.observe(el)
  }
}

onMounted(() => observeSections())
onBeforeUnmount(() => observer?.disconnect())

watch(filteredWalls, async () => {
  await nextTick()
  if (filteredWalls.value.length > 0 && !filteredWalls.value.some(w => w.id === activeWallId.value))
    activeWallId.value = filteredWalls.value[0]!.id
  observeSections()
})

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function clearSearch() {
  query.value = ''
  document.getElementById('official-search')?.focus()
}

/** preview-02 的 CatalogToolbar 是横向工具栏而不是卡片：单独放在卡片墙上方。 */
function isCatalogToolbar(wall: Wall, name: string) {
  return wall.id === 'official-preview-02' && name === 'CatalogToolbar'
}

function masonryItems(wall: Wall) {
  return wall.items.filter(item => !isCatalogToolbar(wall, item.name))
}

function showCatalogToolbar(wall: Wall) {
  return wall.items.some(item => isCatalogToolbar(wall, item.name))
}
</script>

<template>
  <div class="bg-background text-foreground min-h-svh">
    <header class="bg-background/80 sticky top-0 z-40 h-[60px] border-b border-border/70 backdrop-blur-xl">
      <div class="mx-auto flex h-full w-full max-w-[1720px] items-center gap-2.5 px-4 sm:gap-3 sm:px-6 lg:px-10">
        <RouterLink
          to="/"
          class="group focus-visible:ring-ring/50 flex shrink-0 items-center gap-2.5 rounded-lg outline-none focus-visible:ring-3"
          aria-label="回到组件图鉴"
        >
          <span class="bg-foreground text-background flex size-8 items-center justify-center rounded-lg shadow-xs transition-transform group-hover:-rotate-6">
            <LayersIcon class="size-4" />
          </span>
          <span class="hidden flex-col leading-none sm:flex">
            <span class="text-sm font-semibold tracking-tight">Nova Gallery</span>
            <span class="text-muted-foreground mt-1 text-[10px] tracking-wide">官方卡片精选</span>
          </span>
        </RouterLink>

        <nav class="ml-1 flex items-center gap-1 sm:ml-4" aria-label="页面切换">
          <Button variant="ghost" size="sm" class="text-muted-foreground gap-1.5 px-2.5" as-child>
            <RouterLink to="/">
              <span class="sm:hidden">图鉴</span>
              <span class="hidden sm:inline">组件图鉴</span>
            </RouterLink>
          </Button>
          <Button variant="secondary" size="sm" class="gap-1.5 px-2.5" as-child>
            <RouterLink to="/official">
              <SparklesIcon />
              官方精选
            </RouterLink>
          </Button>
        </nav>

        <div class="ml-auto flex items-center gap-2">
          <Button variant="ghost" size="sm" class="text-muted-foreground hidden gap-1.5 lg:inline-flex" as-child>
            <a href="https://shadcn-vue.com/create" target="_blank" rel="noreferrer">
              官网 /create
              <ArrowUpRightIcon />
            </a>
          </Button>
          <Button
            variant="outline"
            size="sm"
            class="bg-background/60 gap-1.5"
            :aria-label="isDark ? '切换到浅色模式' : '切换到深色模式'"
            @click="toggleDark()"
          >
            <SunIcon v-if="isDark" />
            <MoonIcon v-else />
            <span class="hidden sm:inline">{{ isDark ? '浅色' : '深色' }}</span>
          </Button>
        </div>
      </div>
    </header>

    <section class="relative overflow-hidden border-b border-border/70">
      <div class="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div class="bg-foreground/[0.035] pointer-events-none absolute -top-28 right-[-6rem] size-[26rem] rounded-full blur-3xl" aria-hidden="true" />

      <div class="relative mx-auto grid w-full max-w-[1720px] grid-cols-1 items-center gap-8 px-4 py-10 sm:px-6 sm:py-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-14 lg:px-10">
        <div class="min-w-0">
          <div class="mb-4 flex flex-wrap items-center gap-2">
            <Badge variant="outline" class="bg-background/75 h-6 gap-1.5 px-2.5 backdrop-blur">
              <SparklesIcon class="size-3" />
              Official Showcase · unovue/shadcn-vue
            </Badge>
            <Badge variant="secondary" class="bg-background/75 h-6 px-2.5 font-mono backdrop-blur">
              dev 分支
            </Badge>
          </div>

          <h1 class="text-[2.1rem] leading-[1.08] font-semibold tracking-[-0.035em] text-balance sm:text-4xl xl:text-5xl">
            官方卡片精选
            <span class="text-muted-foreground mt-1 block">首页瀑布与 /create 两套预览</span>
          </h1>

          <p class="text-muted-foreground mt-4 max-w-2xl text-[15px] leading-7 text-pretty">
            把官网首页卡片瀑布、/create 默认预览与预览二这三套官方卡片源码原样搬进来，共 {{ totalCards }} 张。
            图标统一替换为 Lucide，图表改用轻量 SVG 兼容层，其余结构、文案与交互保持官网原样。
          </p>

          <div class="mt-6 flex flex-wrap items-center gap-x-7 gap-y-3">
            <div class="flex items-baseline gap-1.5">
              <span class="text-2xl font-semibold tracking-tight tabular-nums">{{ totalCards }}</span>
              <span class="text-muted-foreground text-sm">张官方卡片</span>
            </div>
            <div class="bg-border hidden h-5 w-px sm:block" />
            <div class="flex items-baseline gap-1.5">
              <span class="text-2xl font-semibold tracking-tight tabular-nums">3</span>
              <span class="text-muted-foreground text-sm">套官方陈列</span>
            </div>
            <div class="bg-border hidden h-5 w-px sm:block" />
            <div class="flex items-baseline gap-1.5">
              <span class="text-2xl font-semibold tracking-tight">0</span>
              <span class="text-muted-foreground text-sm">个重型图表库</span>
            </div>
          </div>

          <div class="mt-7 flex flex-wrap gap-2.5">
            <Button size="lg" class="gap-1.5" @click="scrollToSection('official-home')">
              开始浏览
              <ArrowDownIcon class="opacity-60" />
            </Button>
            <Button variant="outline" size="lg" class="bg-background/70 gap-1.5" as-child>
              <RouterLink to="/">
                返回 68 组件图鉴
              </RouterLink>
            </Button>
          </div>
        </div>

        <div class="bg-card/90 ring-foreground/10 relative min-w-0 rounded-2xl p-4 shadow-[0_28px_70px_-38px_rgba(0,0,0,0.35)] ring-1 backdrop-blur-sm sm:p-5">
          <div class="flex items-center justify-between gap-3">
            <div>
              <p class="text-muted-foreground text-[10px] font-semibold tracking-[0.18em] uppercase">
                Official Sources
              </p>
              <p class="mt-1 text-[15px] font-semibold tracking-tight">三套官方陈列</p>
            </div>
            <Badge variant="outline" class="h-5 px-2 font-mono text-[10px]">点击跳转</Badge>
          </div>

          <div class="mt-4 space-y-2">
            <button
              v-for="wall in walls"
              :key="wall.id"
              type="button"
              class="group bg-background/60 hover:bg-muted/55 focus-visible:ring-ring/50 flex w-full items-center gap-3 rounded-xl border border-border/70 p-2.5 text-left transition-colors outline-none focus-visible:ring-3"
              @click="scrollToSection(wall.id)"
            >
              <span class="bg-muted flex size-8 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-medium">
                {{ wall.index }}
              </span>
              <span class="min-w-0 flex-1">
                <span class="block truncate text-sm font-medium">{{ wall.title }}</span>
                <span class="text-muted-foreground block truncate font-mono text-[10px]">{{ wall.source }}</span>
              </span>
              <Badge variant="secondary" class="h-5 shrink-0 px-1.5 font-mono text-[10px]">{{ wall.count }} 张</Badge>
              <ArrowDownIcon class="text-muted-foreground size-3.5 shrink-0 transition-transform group-hover:translate-y-0.5" />
            </button>
          </div>

          <div class="bg-muted/50 text-muted-foreground mt-3 flex items-start gap-2 rounded-lg px-3 py-2 text-[11px] leading-relaxed">
            <InfoIcon class="mt-0.5 size-3.5 shrink-0" />
            <span>
              源码来自官方仓库 <code class="text-foreground font-mono">apps/v4</code>；
              仅做两处适配：Hugeicons → Lucide、Unovis 图表 → 轻量 SVG 兼容层。
            </span>
          </div>
        </div>
      </div>
    </section>

    <div class="bg-background/85 sticky top-[60px] z-30 border-b border-border/70 backdrop-blur-xl">
      <div class="mx-auto flex w-full max-w-[1720px] flex-col gap-2.5 px-4 py-3 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:gap-4 lg:px-10">
        <div class="nice-scroll flex items-center gap-1.5 overflow-x-auto">
          <button
            v-for="wall in walls"
            :key="wall.id"
            type="button"
            :class="
              cn(
                'focus-visible:ring-ring/50 inline-flex h-8 shrink-0 items-center gap-2 rounded-lg px-3 text-sm font-medium transition-colors outline-none focus-visible:ring-3',
                activeWallId === wall.id && !normalizedQuery
                  ? 'bg-muted text-foreground'
                  : 'text-muted-foreground hover:bg-muted/60 hover:text-foreground',
              )
            "
            @click="scrollToSection(wall.id)"
          >
            <span class="font-mono text-[10px] opacity-60">{{ wall.index }}</span>
            {{ wall.title }}
            <span class="text-muted-foreground font-mono text-[10px] tabular-nums">{{ wall.count }}</span>
          </button>
        </div>

        <div class="relative w-full lg:w-[300px] lg:shrink-0">
          <SearchIcon class="text-muted-foreground pointer-events-none absolute start-2.5 top-1/2 size-4 -translate-y-1/2" aria-hidden="true" />
          <Input
            id="official-search"
            v-model="query"
            type="text"
            inputmode="search"
            autocomplete="off"
            spellcheck="false"
            placeholder="搜索卡片名，如 chart / savings…"
            aria-label="搜索官方卡片"
            class="bg-background/80 h-9 ps-8.5 pe-9 text-sm"
            @keydown.esc="clearSearch"
          />
          <Button
            v-if="query"
            variant="ghost"
            size="icon-xs"
            class="absolute end-1.5 top-1/2 -translate-y-1/2"
            aria-label="清空搜索"
            @click="clearSearch"
          >
            <XIcon />
          </Button>
        </div>
      </div>
    </div>

    <main class="mx-auto w-full max-w-[1720px] px-4 pt-6 pb-16 sm:px-6 lg:px-10 lg:pt-8">
      <div v-if="filteredWalls.length > 0" class="space-y-12 lg:space-y-14">
        <section
          v-for="wall in filteredWalls"
          :id="wall.id"
          :key="wall.id"
          :data-official-wall="wall.id"
          class="scroll-mt-[128px]"
        >
          <div class="mb-4 flex flex-wrap items-end justify-between gap-4 border-b border-border/60 pb-4">
            <div class="flex min-w-0 items-start gap-3">
              <span class="text-muted-foreground/60 mt-1 font-mono text-[11px] tabular-nums">{{ wall.index }}</span>
              <div class="min-w-0">
                <div class="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
                  <h2 class="text-xl font-semibold tracking-tight">{{ wall.title }}</h2>
                  <span class="text-muted-foreground/70 font-mono text-[10px] tracking-[0.16em] uppercase">{{ wall.en }}</span>
                  <Badge variant="secondary" class="h-5 px-2 font-mono text-[10px] tabular-nums">{{ wall.items.length }}</Badge>
                </div>
                <p class="text-muted-foreground mt-1.5 max-w-3xl text-sm leading-relaxed">{{ wall.description }}</p>
                <p class="text-muted-foreground/70 mt-1.5 truncate font-mono text-[11px]">{{ wall.source }}</p>
              </div>
            </div>
            <Button variant="ghost" size="xs" class="text-muted-foreground shrink-0 gap-1" as-child>
              <a :href="wall.sourceUrl" target="_blank" rel="noreferrer">
                GitHub 源码
                <ArrowUpRightIcon />
              </a>
            </Button>
          </div>

          <div class="rounded-2xl bg-muted/35 p-4 ring-1 ring-foreground/5 sm:p-5 lg:p-6">
            <div
              v-if="showCatalogToolbar(wall)"
              data-official-card="CatalogToolbar"
              class="bg-background/75 ring-foreground/10 mb-5 rounded-xl p-3 ring-1"
            >
              <component :is="preview02Map.CatalogToolbar" />
            </div>
            <div :class="cn('gap-5', wall.columnsClass)">
              <div
                v-for="item in masonryItems(wall)"
                :key="item.name"
                :data-official-card="item.name"
                class="mb-5 break-inside-avoid [&_[data-slot=card]]:w-full"
              >
                <component :is="item.component" />
              </div>
            </div>
          </div>
        </section>
      </div>

      <div
        v-else
        class="bg-card ring-foreground/10 flex flex-col items-center justify-center gap-3 rounded-2xl px-6 py-16 text-center ring-1"
      >
        <span class="bg-muted flex size-10 items-center justify-center rounded-xl">
          <SearchIcon class="text-muted-foreground size-5" />
        </span>
        <p class="font-medium">没有找到匹配的官方卡片</p>
        <p class="text-muted-foreground max-w-md text-sm">
          没有与“{{ query.trim() }}”匹配的卡片名，换个关键词试试，比如 chart、savings、sidebar 或 card。
        </p>
        <Button variant="outline" size="sm" class="mt-1" @click="clearSearch">清空搜索</Button>
      </div>
    </main>

    <footer class="border-t border-border/70">
      <div class="text-muted-foreground mx-auto flex w-full max-w-[1720px] flex-col gap-2 px-4 py-6 text-xs sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-10">
        <p>
          <span class="text-foreground font-medium">Nova Gallery · 官方精选</span>
          · 首页瀑布 16 张 · /create 默认预览 35 张 · /create 预览二 33 张
        </p>
        <p class="font-mono text-[11px]">
          卡片源码来自 unovue/shadcn-vue dev 分支 · 图标与图表已做轻量适配
        </p>
      </div>
    </footer>
  </div>
</template>
