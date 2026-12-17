<script setup lang="ts">
import { FileCode2Icon, FilesIcon, SlidersHorizontalIcon } from '@lucide/vue'
import { ref } from 'vue'
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from '@/components/ui/resizable'

const files = ['Accordion.vue', 'Alert.vue', 'Avatar.vue', 'Badge.vue', 'Button.vue', 'Card.vue']
const activeFile = ref('Accordion.vue')
</script>

<template>
  <div class="flex w-full max-w-3xl flex-col items-center gap-3">
    <ResizablePanelGroup
      direction="horizontal"
      class="bg-background/80 ring-foreground/10 h-[250px] w-full overflow-hidden rounded-xl shadow-xs ring-1"
    >
      <ResizablePanel :default-size="27" :min-size="18" class="bg-muted/25 flex min-w-0 flex-col">
        <div class="flex h-9 shrink-0 items-center gap-2 border-b border-border/70 px-3 text-xs font-medium">
          <FilesIcon class="size-3.5" />
          组件文件
        </div>
        <div class="nice-scroll min-h-0 flex-1 overflow-y-auto p-1.5">
          <button
            v-for="file in files"
            :key="file"
            type="button"
            :class="[
              'flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left font-mono text-[11px] transition-colors',
              activeFile === file ? 'bg-background text-foreground shadow-xs ring-1 ring-foreground/10' : 'text-muted-foreground hover:bg-muted/70 hover:text-foreground',
            ]"
            @click="activeFile = file"
          >
            <FileCode2Icon class="size-3.5 shrink-0 opacity-70" />
            <span class="truncate">{{ file }}</span>
          </button>
        </div>
      </ResizablePanel>

      <ResizableHandle with-handle />

      <ResizablePanel :default-size="45" :min-size="28" class="flex min-w-0 flex-col">
        <div class="flex h-9 shrink-0 items-center justify-between gap-2 border-b border-border/70 px-3 text-xs font-medium">
          <span class="truncate font-mono">{{ activeFile }}</span>
          <span class="text-muted-foreground font-mono text-[10px]">nova</span>
        </div>
        <div class="nice-scroll min-h-0 flex-1 overflow-auto p-3 font-mono text-[11px] leading-relaxed">
          <p class="text-muted-foreground">&lt;script setup lang="ts"&gt;</p>
          <p><span class="text-muted-foreground">import</span> { cn } <span class="text-muted-foreground">from</span> <span class="text-muted-foreground">'cn'</span></p>
          <p><span class="text-muted-foreground">import</span> { {{ activeFile.replace('.vue', '') }} } <span class="text-muted-foreground">from</span> <span class="text-muted-foreground">'reka-ui'</span></p>
          <p class="text-muted-foreground">&lt;/script&gt;</p>
          <p class="mt-2">&lt;template&gt;</p>
          <p class="pl-4">&lt;div :class="cn('rounded-xl ring-1', props.class)"&gt;</p>
          <p class="pl-8 text-muted-foreground">&lt;slot /&gt;</p>
          <p class="pl-4">&lt;/div&gt;</p>
          <p>&lt;/template&gt;</p>
        </div>
      </ResizablePanel>

      <ResizableHandle with-handle />

      <ResizablePanel :default-size="28" :min-size="18" class="bg-muted/25 flex min-w-0 flex-col">
        <div class="flex h-9 shrink-0 items-center gap-2 border-b border-border/70 px-3 text-xs font-medium">
          <SlidersHorizontalIcon class="size-3.5" />
          属性面板
        </div>
        <div class="nice-scroll min-h-0 flex-1 space-y-3 overflow-y-auto p-3 text-xs">
          <div>
            <p class="text-muted-foreground text-[10px] tracking-wider uppercase">当前文件</p>
            <p class="mt-1 truncate font-mono text-[11px] font-medium">{{ activeFile }}</p>
          </div>
          <div class="bg-border/70 h-px" />
          <div class="space-y-2">
            <div class="flex items-center justify-between gap-2">
              <span class="text-muted-foreground">尺寸</span>
              <span class="font-mono text-[11px]">default</span>
            </div>
            <div class="flex items-center justify-between gap-2">
              <span class="text-muted-foreground">圆角</span>
              <span class="font-mono text-[11px]">xl</span>
            </div>
            <div class="flex items-center justify-between gap-2">
              <span class="text-muted-foreground">描边</span>
              <span class="font-mono text-[11px]">ring-1</span>
            </div>
          </div>
        </div>
      </ResizablePanel>
    </ResizablePanelGroup>

    <p class="text-muted-foreground text-center text-xs">
      拖动两条竖线调整面板宽度 · 聚焦手柄后可用 ← → 键微调
    </p>
  </div>
</template>
