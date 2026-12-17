<script setup lang="ts">
import { CheckIcon, FileTextIcon, SparklesIcon } from '@lucide/vue'
import { Marker, MarkerContent, MarkerIcon } from '@/components/ui/marker'
import { Spinner } from '@/components/ui/spinner'
</script>

<template>
  <div class="flex w-full max-w-sm flex-col gap-5">
    <Marker>
      <MarkerIcon>
        <CheckIcon />
      </MarkerIcon>
      <MarkerContent>已探索 4 个文件，读取 1,280 行代码</MarkerContent>
    </Marker>

    <Marker variant="border">
      <MarkerIcon>
        <FileTextIcon />
      </MarkerIcon>
      <MarkerContent>打开实现说明</MarkerContent>
    </Marker>

    <Marker variant="separator">
      <MarkerContent>今天</MarkerContent>
    </Marker>

    <Marker role="status">
      <MarkerIcon>
        <Spinner class="size-4" />
      </MarkerIcon>
      <MarkerContent class="shimmer">正在压缩对话上下文…</MarkerContent>
    </Marker>

    <Marker as-child>
      <a href="#category-display" class="focus-visible:ring-ring/50 rounded-md outline-none focus-visible:ring-3">
        <MarkerIcon>
          <SparklesIcon />
        </MarkerIcon>
        <MarkerContent>探索 Nova 组件的 3 个变体</MarkerContent>
      </a>
    </Marker>

    <p class="text-muted-foreground text-xs leading-relaxed">
      支持默认行、带底边（border）与居中分隔线（separator）；加上
      <code class="text-foreground font-mono">as-child</code> 即可变成链接或按钮。
    </p>
  </div>
</template>
