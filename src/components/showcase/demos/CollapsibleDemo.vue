<script setup lang="ts">
import { ChevronDownIcon, GitCommitHorizontalIcon } from '@lucide/vue'
import { ref } from 'vue'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import { cn } from '@/lib/utils'

const open = ref(true)

const changes = [
  { id: 'a1f3c9e', text: '新增 Marker 组件的分隔线变体', tag: 'feat' },
  { id: 'b7d2e41', text: '修复深色模式下 Switch 圆点对比度', tag: 'fix' },
  { id: 'c3e8a10', text: '更新 Nova 主题的 --radius 变量', tag: 'style' },
]
</script>

<template>
  <Collapsible v-model:open="open" class="w-full max-w-sm">
    <div class="flex items-center justify-between gap-4">
      <div class="min-w-0">
        <p class="text-sm font-medium">本周组件更新</p>
        <p class="text-muted-foreground mt-0.5 font-mono text-xs">@shadcn-vue/reka-nova</p>
      </div>
      <CollapsibleTrigger as-child>
        <Button variant="outline" size="sm" class="shrink-0 gap-1.5">
          {{ open ? '收起' : '展开' }}
          <ChevronDownIcon :class="cn('transition-transform duration-200', open && 'rotate-180')" />
        </Button>
      </CollapsibleTrigger>
    </div>

    <CollapsibleContent class="overflow-hidden">
      <div class="bg-background/75 ring-foreground/10 mt-3 space-y-2.5 rounded-xl p-3.5 shadow-xs ring-1">
        <div v-for="change in changes" :key="change.id" class="flex items-center gap-2.5 text-sm">
          <GitCommitHorizontalIcon class="text-muted-foreground size-4 shrink-0" />
          <span class="min-w-0 flex-1 truncate">{{ change.text }}</span>
          <Badge variant="outline" class="h-5 px-1.5 font-mono text-[10px]">{{ change.tag }}</Badge>
          <span class="text-muted-foreground hidden font-mono text-[10px] sm:inline">{{ change.id }}</span>
        </div>
      </div>
    </CollapsibleContent>
  </Collapsible>
</template>
