<script setup lang="ts">
import { RotateCcwIcon } from '@lucide/vue'
import { ref } from 'vue'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'

const progress = ref(68)

function change(delta: number) {
  progress.value = Math.min(100, Math.max(0, progress.value + delta))
}
</script>

<template>
  <div class="flex w-full max-w-sm flex-col gap-6">
    <div class="space-y-3">
      <div class="flex items-end justify-between">
        <div>
          <p class="text-sm font-medium">正在同步组件库</p>
          <p class="text-muted-foreground mt-0.5 text-xs">42 / 62 个文件已处理</p>
        </div>
        <span class="text-2xl font-semibold tracking-tight tabular-nums">{{ progress }}%</span>
      </div>
      <Progress :model-value="progress" class="h-1.5" :aria-label="`同步进度 ${progress}%`" />
    </div>

    <div class="space-y-2.5">
      <div class="flex items-center justify-between text-xs">
        <span class="text-muted-foreground">默认高度（h-1）</span>
        <span class="text-muted-foreground font-mono">{{ progress }}%</span>
      </div>
      <Progress :model-value="progress" :aria-label="`默认高度进度 ${progress}%`" />
      <div class="flex items-center justify-between text-xs">
        <span class="text-muted-foreground">细高度（h-3）</span>
        <span class="text-muted-foreground font-mono">{{ progress }}%</span>
      </div>
      <Progress :model-value="progress" class="h-3" :aria-label="`细高度进度 ${progress}%`" />
    </div>

    <div class="flex flex-wrap items-center justify-center gap-2">
      <Button variant="outline" size="xs" :disabled="progress <= 0" @click="change(-10)">-10%</Button>
      <Button variant="outline" size="xs" :disabled="progress >= 100" @click="change(10)">+10%</Button>
      <Button variant="ghost" size="xs" @click="progress = 68">
        <RotateCcwIcon />
        重置
      </Button>
    </div>
  </div>
</template>
