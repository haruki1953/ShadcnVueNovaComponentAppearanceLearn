<script setup lang="ts">
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'

const components = [
  { name: 'Accordion', category: '展示' },
  { name: 'Alert', category: '展示' },
  { name: 'Avatar', category: '基础' },
  { name: 'Badge', category: '基础' },
  { name: 'Button', category: '基础' },
  { name: 'Calendar', category: '表单' },
  { name: 'Card', category: '展示' },
  { name: 'Carousel', category: '展示' },
  { name: 'Checkbox', category: '表单' },
  { name: 'Combobox', category: '表单' },
  { name: 'Command', category: '浮层' },
  { name: 'Dialog', category: '浮层' },
  { name: 'Drawer', category: '浮层' },
  { name: 'Dropdown Menu', category: '浮层' },
  { name: 'Empty', category: '展示' },
  { name: 'Input', category: '基础' },
]
</script>

<template>
  <div class="flex w-full max-w-xs flex-col items-center gap-3">
    <ScrollArea
      type="always"
      class="bg-background/80 ring-foreground/10 h-[252px] w-full rounded-xl shadow-xs ring-1"
    >
      <div class="space-y-0.5 p-2">
        <div
          v-for="(item, index) in components"
          :key="item.name"
          class="hover:bg-muted/60 flex items-center gap-2.5 rounded-lg px-2.5 py-2 transition-colors"
        >
          <span class="text-muted-foreground/60 w-5 font-mono text-[10px] tabular-nums">
            {{ String(index + 1).padStart(2, '0') }}
          </span>
          <span class="flex-1 truncate text-[13px] font-medium">{{ item.name }}</span>
          <Badge variant="outline" class="h-5 px-1.5 text-[10px]">{{ item.category }}</Badge>
        </div>
      </div>
    </ScrollArea>
    <p class="text-muted-foreground text-center text-xs leading-relaxed">
      自定义滚动条区域 · 共 16 项，内容超出 252px 高度时可滚动
      <br>
      <code class="text-foreground font-mono">type="always"</code> 让滚动条常显，方便观察外观
    </p>
  </div>
</template>
