<script setup lang="ts">
import { ArrowDownIcon, LayoutGridIcon, SearchIcon, SparklesIcon } from '@lucide/vue'
import { RouterLink } from 'vue-router'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Kbd, KbdGroup } from '@/components/ui/kbd'
import { showcaseItems } from '@/showcase/registry'

const totalFiles = showcaseItems.reduce((sum, item) => sum + item.fileCount, 0)

const swatches = [
  { name: 'background', label: '背景' },
  { name: 'primary', label: '主色' },
  { name: 'secondary', label: '次级' },
  { name: 'muted', label: '弱化' },
  { name: 'accent', label: '强调' },
  { name: 'destructive', label: '危险' },
]

const chartColors = ['chart-1', 'chart-2', 'chart-3', 'chart-4', 'chart-5']
const chartHeights = [10, 16, 22, 28, 34]

const radii = [
  { name: 'sm', css: 'var(--radius-sm)', label: '6px' },
  { name: 'md', css: 'var(--radius-md)', label: '8px' },
  { name: 'lg', css: 'var(--radius-lg)', label: '10px' },
  { name: 'xl', css: 'var(--radius-xl)', label: '14px' },
]

function focusSearch() {
  const input = document.getElementById('gallery-search')
  if (input instanceof HTMLInputElement) {
    input.focus()
    input.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }
}

function startBrowsing() {
  const firstSection = document.getElementById('category-basics')
  firstSection?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
</script>

<template>
  <section class="relative overflow-hidden border-b border-border/70">
    <div class="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
    <div
      class="bg-foreground/[0.035] pointer-events-none absolute -top-28 right-[-6rem] size-[26rem] rounded-full blur-3xl"
      aria-hidden="true"
    />

    <div
      class="relative mx-auto grid w-full max-w-[1400px] items-center gap-10 px-4 py-12 sm:px-6 sm:py-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-14 lg:px-10 lg:py-16"
    >
      <div class="min-w-0">
        <div class="mb-5 flex flex-wrap items-center gap-2">
          <Badge variant="outline" class="bg-background/75 h-6 gap-1.5 px-2.5 backdrop-blur">
            <SparklesIcon class="size-3" />
            Nova 风格 · Reka UI 基座
          </Badge>
          <Badge variant="secondary" class="bg-background/75 h-6 px-2.5 backdrop-blur">
            shadcn-vue 2.9
          </Badge>
        </div>

        <h1
          class="text-[2.35rem] leading-[1.06] font-semibold tracking-[-0.04em] text-balance sm:text-5xl xl:text-[3.5rem]"
        >
          一页看全 shadcn-vue
          <span class="text-muted-foreground block">Nova 组件外观</span>
        </h1>

        <p class="text-muted-foreground mt-5 max-w-xl text-[15px] leading-7 text-pretty">
          把 Nova 风格的全部 68 个 UI 组件一个不落地摆出来。每个示例都能真实交互，
          点「查看源码」还能读到组件实现——先看外观，再看它是怎么写出来的。
        </p>

        <div class="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3">
          <div class="flex items-baseline gap-1.5">
            <span class="text-2xl font-semibold tracking-tight tabular-nums">68</span>
            <span class="text-muted-foreground text-sm">个组件</span>
          </div>
          <div class="bg-border hidden h-5 w-px sm:block" />
          <div class="flex items-baseline gap-1.5">
            <span class="text-2xl font-semibold tracking-tight tabular-nums">5</span>
            <span class="text-muted-foreground text-sm">个分类</span>
          </div>
          <div class="bg-border hidden h-5 w-px sm:block" />
          <div class="flex items-baseline gap-1.5">
            <span class="text-2xl font-semibold tracking-tight tabular-nums">{{ totalFiles }}</span>
            <span class="text-muted-foreground text-sm">个源码文件</span>
          </div>
          <div class="bg-border hidden h-5 w-px sm:block" />
          <div class="flex items-baseline gap-1.5">
            <span class="text-2xl font-semibold tracking-tight">浅 / 深</span>
            <span class="text-muted-foreground text-sm">双主题</span>
          </div>
        </div>

        <div class="mt-8 flex flex-wrap gap-2.5">
          <Button size="lg" class="gap-1.5" @click="startBrowsing">
            <LayoutGridIcon />
            开始浏览组件
            <ArrowDownIcon class="opacity-60" />
          </Button>
          <Button variant="outline" size="lg" class="bg-background/70 gap-1.5" @click="focusSearch">
            <SearchIcon />
            搜索组件
            <KbdGroup class="ml-1.5">
              <Kbd>/</Kbd>
            </KbdGroup>
          </Button>
          <Button variant="outline" size="lg" class="bg-background/70 gap-1.5" as-child>
            <RouterLink to="/official">
              <SparklesIcon />
              官方精选卡片
            </RouterLink>
          </Button>
        </div>
      </div>

      <!-- Nova 主题变量速览：让观众先认识这套皮肤的色调、圆角与字体 -->
      <div
        class="bg-card/90 ring-foreground/10 relative rounded-2xl p-5 shadow-[0_28px_70px_-38px_rgba(0,0,0,0.35)] ring-1 backdrop-blur-sm sm:p-6"
      >
        <div class="flex items-start justify-between gap-4">
          <div>
            <p class="text-muted-foreground text-[10px] font-semibold tracking-[0.18em] uppercase">
              Nova Preset
            </p>
            <p class="mt-1 text-[15px] font-semibold tracking-tight">Nova 主题变量</p>
          </div>
          <div class="flex items-center gap-1.5 pt-1" aria-hidden="true">
            <span class="bg-foreground size-2.5 rounded-full" />
            <span class="bg-muted-foreground/50 size-2.5 rounded-full" />
            <span class="bg-border size-2.5 rounded-full" />
            <span class="bg-border size-2.5 rounded-full" />
          </div>
        </div>

        <div class="mt-5 grid grid-cols-3 gap-2.5 sm:grid-cols-6">
          <div v-for="swatch in swatches" :key="swatch.name" class="min-w-0">
            <div
              class="ring-foreground/10 h-11 rounded-lg shadow-inner ring-1"
              :style="{ backgroundColor: `var(--${swatch.name})` }"
            />
            <p class="text-muted-foreground mt-1.5 truncate font-mono text-[10px]" :title="`--${swatch.name}`">
              {{ swatch.name }}
            </p>
          </div>
        </div>

        <div class="bg-border/70 my-5 h-px" />

        <div class="grid gap-5 sm:grid-cols-[1.15fr_1fr]">
          <div>
            <p class="text-muted-foreground text-[11px] font-medium">图表色阶 · chart-1 → 5</p>
            <div class="mt-2.5 flex h-9 items-end gap-1.5">
              <div
                v-for="(color, i) in chartColors"
                :key="color"
                class="ring-foreground/10 flex-1 rounded-md ring-1"
                :style="{ height: `${chartHeights[i]}px`, backgroundColor: `var(--${color})` }"
                :title="`--${color}`"
              />
            </div>
          </div>

          <div>
            <p class="text-muted-foreground text-[11px] font-medium">圆角 · 由 0.625rem 推导</p>
            <div class="mt-2.5 flex items-end gap-2">
              <div v-for="radius in radii" :key="radius.name" class="flex flex-col items-center gap-1">
                <div
                  class="bg-muted ring-foreground/15 size-6 ring-1"
                  :style="{ borderRadius: radius.css }"
                />
                <span class="text-muted-foreground/80 font-mono text-[9px]">{{ radius.name }}</span>
              </div>
            </div>
          </div>
        </div>

        <div class="bg-border/70 my-5 h-px" />

        <div class="flex flex-wrap items-center gap-x-5 gap-y-2">
          <div class="flex items-center gap-2.5">
            <span class="text-xl leading-none font-semibold tracking-tight">Ag</span>
            <div class="leading-tight">
              <p class="text-xs font-medium">Geist Variable</p>
              <p class="text-muted-foreground text-[10px]">自托管字体 · 400 – 700</p>
            </div>
          </div>
          <div class="bg-border hidden h-7 w-px sm:block" />
          <div class="flex items-center gap-2">
            <Badge class="h-5 px-2 text-[10px]">default</Badge>
            <Badge variant="destructive" class="h-5 px-2 text-[10px]">destructive</Badge>
            <Badge variant="outline" class="h-5 px-2 text-[10px]">outline</Badge>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
