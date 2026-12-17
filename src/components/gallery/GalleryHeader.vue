<script setup lang="ts">
import { LayersIcon, MenuIcon, MoonIcon, SparklesIcon, SunIcon } from '@lucide/vue'
import { RouterLink } from 'vue-router'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'

defineProps<{
  isDark: boolean
}>()

const emit = defineEmits<{
  'toggle-theme': []
  'open-nav': []
}>()

function scrollTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<template>
  <header class="bg-background/80 sticky top-0 z-40 h-[60px] border-b border-border/70 backdrop-blur-xl">
    <div class="mx-auto flex h-full w-full max-w-[1680px] items-center gap-2.5 px-4 sm:gap-3 sm:px-6">
      <Button
        variant="ghost"
        size="icon-sm"
        class="-ml-1.5 lg:hidden"
        aria-label="打开组件目录"
        @click="emit('open-nav')"
      >
        <MenuIcon />
      </Button>

      <a
        href="#top"
        class="group focus-visible:ring-ring/50 flex items-center gap-2.5 rounded-lg outline-none focus-visible:ring-3"
        aria-label="回到页面顶部"
        @click.prevent="scrollTop"
      >
        <span
          class="bg-foreground text-background flex size-8 items-center justify-center rounded-lg shadow-xs transition-transform group-hover:-rotate-6"
        >
          <LayersIcon class="size-4" />
        </span>
        <span class="flex flex-col leading-none">
          <span class="text-sm font-semibold tracking-tight">Nova Gallery</span>
          <span class="text-muted-foreground mt-1 hidden text-[10px] tracking-wide sm:block">
            shadcn-vue 组件外观图鉴
          </span>
        </span>
      </a>

      <div class="ml-auto flex items-center gap-2">
        <Button variant="outline" size="sm" class="bg-background/60 gap-1.5 px-2.5" as-child>
          <RouterLink to="/official" aria-label="官方精选卡片">
            <SparklesIcon />
            <span class="hidden sm:inline">官方精选</span>
          </RouterLink>
        </Button>
        <Badge variant="outline" class="bg-background/60 hidden h-6 gap-1.5 px-2.5 text-[11px] lg:inline-flex">
          <span class="bg-foreground size-1.5 rounded-full" aria-hidden="true" />
          68 个组件 · 全部可交互
        </Badge>
        <Badge variant="secondary" class="hidden h-6 px-2.5 font-mono text-[11px] md:inline-flex">
          reka-nova
        </Badge>

        <Tooltip>
          <TooltipTrigger as-child>
            <Button
              variant="outline"
              size="sm"
              class="bg-background/60 gap-1.5"
              :aria-label="isDark ? '切换到浅色模式' : '切换到深色模式'"
              @click="emit('toggle-theme')"
            >
              <SunIcon v-if="isDark" />
              <MoonIcon v-else />
              <span class="hidden sm:inline">{{ isDark ? '浅色' : '深色' }}</span>
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            {{ isDark ? '切换到浅色模式' : '切换到深色模式' }}
          </TooltipContent>
        </Tooltip>
      </div>
    </div>
  </header>
</template>
