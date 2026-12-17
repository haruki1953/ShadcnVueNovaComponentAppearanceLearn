<script setup lang="ts">
import { Separator } from '@/components/ui/separator'
</script>

<template>
  <div class="flex w-full max-w-sm flex-col gap-6">
    <div class="space-y-3">
      <div class="flex items-center justify-between text-sm">
        <span class="font-medium">组件外观</span>
        <span class="text-muted-foreground text-xs">horizontal</span>
      </div>
      <Separator />
      <p class="text-muted-foreground text-xs leading-relaxed">
        默认水平分隔线：高度 1px、宽度撑满，使用语义色 <code class="text-foreground font-mono">bg-border</code>。
      </p>
    </div>

    <div class="flex h-5 items-center gap-3 text-sm">
      <a href="#category-basics" class="hover:text-foreground text-muted-foreground transition-colors">基础</a>
      <Separator orientation="vertical" />
      <a href="#category-forms" class="hover:text-foreground text-muted-foreground transition-colors">表单</a>
      <Separator orientation="vertical" />
      <a href="#category-display" class="hover:text-foreground text-muted-foreground transition-colors">展示</a>
      <Separator orientation="vertical" />
      <a href="#category-overlays" class="hover:text-foreground text-muted-foreground transition-colors">浮层</a>
      <span class="text-muted-foreground ml-auto font-mono text-[11px]">vertical</span>
    </div>

    <div class="flex items-center gap-3">
      <Separator class="flex-1" />
      <span class="text-muted-foreground text-xs">或</span>
      <Separator class="flex-1" />
    </div>
  </div>
</template>
