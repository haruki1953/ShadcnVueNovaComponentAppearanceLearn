<script setup lang="ts">
import type { ChartConfig } from '@/components/ui/chart'
import { computed, ref } from 'vue'
import { ChartContainer } from '@/components/ui/chart'

const chartConfig: ChartConfig = {
  desktop: { label: '组件安装量', color: 'var(--chart-2)' },
  mobile: { label: '主题切换次数', color: 'var(--chart-4)' },
}

const months = ['7 月', '8 月', '9 月', '10 月', '11 月', '12 月']
const series = {
  desktop: [38, 52, 45, 68, 74, 92],
  mobile: [20, 26, 24, 36, 40, 48],
}

const active = ref(5)
const current = computed(() => ({
  month: months[active.value]!,
  desktop: series.desktop[active.value]!,
  mobile: series.mobile[active.value]!,
}))
</script>

<template>
  <ChartContainer :config="chartConfig" class="aspect-auto! h-[292px] w-full">
    <div class="flex h-full w-full flex-col">
      <div class="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p class="text-sm font-medium">组件活跃度</p>
          <p class="text-muted-foreground mt-0.5 text-xs">最近 6 个月 · 示例数据</p>
        </div>
        <div class="flex items-center gap-5">
          <div class="text-right">
            <p class="text-muted-foreground flex items-center justify-end gap-1.5 text-[10px]">
              <span class="size-2 rounded-xs" style="background-color: var(--color-desktop)" />
              安装量
            </p>
            <p class="mt-0.5 font-mono text-sm font-semibold tabular-nums">{{ current.desktop }}k</p>
          </div>
          <div class="text-right">
            <p class="text-muted-foreground flex items-center justify-end gap-1.5 text-[10px]">
              <span class="size-2 rounded-xs" style="background-color: var(--color-mobile)" />
              主题切换
            </p>
            <p class="mt-0.5 font-mono text-sm font-semibold tabular-nums">{{ current.mobile }}k</p>
          </div>
        </div>
      </div>

      <div class="relative mt-4 min-h-0 flex-1">
        <svg
          viewBox="0 0 600 180"
          preserveAspectRatio="none"
          class="absolute inset-0 size-full overflow-visible"
          role="img"
          aria-label="最近六个月组件安装量与主题切换次数折线图"
        >
          <defs>
            <linearGradient id="nova-chart-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" style="stop-color: var(--color-desktop); stop-opacity: 0.3" />
              <stop offset="100%" style="stop-color: var(--color-desktop); stop-opacity: 0" />
            </linearGradient>
          </defs>

          <g style="stroke: var(--border)" stroke-width="1">
            <line x1="0" y1="20" x2="600" y2="20" />
            <line x1="0" y1="70" x2="600" y2="70" />
            <line x1="0" y1="120" x2="600" y2="120" />
            <line x1="0" y1="170" x2="600" y2="170" />
          </g>

          <path
            d="M10 113 C 48 113, 88 92, 126 92 S 204 103, 242 103 S 320 68, 358 68 S 436 59, 474 59 S 552 32, 590 32 L590 180 L10 180 Z"
            fill="url(#nova-chart-fill)"
          />
          <path
            d="M10 113 C 48 113, 88 92, 126 92 S 204 103, 242 103 S 320 68, 358 68 S 436 59, 474 59 S 552 32, 590 32"
            fill="none"
            style="stroke: var(--color-desktop)"
            stroke-width="2.5"
            stroke-linecap="round"
            vector-effect="non-scaling-stroke"
          />
          <path
            d="M10 140 C 48 140, 88 131, 126 131 S 204 134, 242 134 S 320 116, 358 116 S 436 110, 474 110 S 552 98, 590 98"
            fill="none"
            style="stroke: var(--color-mobile)"
            stroke-width="2"
            stroke-linecap="round"
            stroke-dasharray="5 6"
            vector-effect="non-scaling-stroke"
          />
        </svg>
      </div>

      <div class="mt-2 flex items-center justify-between gap-1">
        <button
          v-for="(month, index) in months"
          :key="month"
          type="button"
          :aria-pressed="active === index"
          :class="[
            'focus-visible:ring-ring/50 flex-1 rounded-md px-1.5 py-1 font-mono text-[10px] transition-colors outline-none focus-visible:ring-3',
            active === index
              ? 'bg-muted text-foreground font-medium'
              : 'text-muted-foreground hover:text-foreground',
          ]"
          @click="active = index"
        >
          {{ month }}
        </button>
      </div>
    </div>
  </ChartContainer>
</template>
