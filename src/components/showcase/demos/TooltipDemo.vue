<script setup lang="ts">
import { CopyIcon, DownloadIcon, HeartIcon, Share2Icon } from '@lucide/vue'
import { Button } from '@/components/ui/button'
import { Kbd } from '@/components/ui/kbd'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'

const actions = [
  { label: '复制源码', hint: '⌘ C', icon: CopyIcon },
  { label: '分享给同事', hint: '⌘ S', icon: Share2Icon },
  { label: '下载组件', hint: '', icon: DownloadIcon },
  { label: '加入收藏', hint: '', icon: HeartIcon },
]
</script>

<template>
  <div class="flex w-full max-w-md flex-col items-center gap-5">
    <div class="bg-background/70 ring-foreground/10 flex items-center gap-2 rounded-xl p-2 ring-1">
      <Tooltip v-for="action in actions" :key="action.label">
        <TooltipTrigger as-child>
          <Button variant="ghost" size="icon" :aria-label="action.label">
            <component :is="action.icon" />
          </Button>
        </TooltipTrigger>
        <TooltipContent side="top" :side-offset="6">
          <span>{{ action.label }}</span>
          <span v-if="action.hint" class="ml-1.5 font-mono opacity-70">{{ action.hint }}</span>
        </TooltipContent>
      </Tooltip>
    </div>

    <div class="text-muted-foreground flex flex-wrap items-center justify-center gap-1.5 text-xs">
      <span>把鼠标悬停在图标上，或按</span>
      <Kbd>Tab</Kbd>
      <span>聚焦后查看提示</span>
    </div>

    <p class="text-muted-foreground max-w-xs text-center text-xs leading-relaxed">
      Tooltip 由全局 <code class="text-foreground font-mono">TooltipProvider</code> 统一控制延迟，
      只放简短文字，不放可交互的复杂内容。
    </p>
  </div>
</template>
