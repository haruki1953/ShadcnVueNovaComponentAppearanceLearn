<script setup lang="ts">
import { AspectRatio } from '@/components/ui/aspect-ratio'
</script>

<template>
  <div class="w-full max-w-sm">
    <AspectRatio
      :ratio="16 / 9"
      class="ring-foreground/10 bg-muted group relative overflow-hidden rounded-xl shadow-sm ring-1"
    >
      <img
        src="/images/cover-1.svg"
        alt="暖色沙丘插画"
        class="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
      >
      <div class="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-black/55 to-transparent p-3.5 text-white">
        <div>
          <p class="text-xs font-medium">沙丘与落日</p>
          <p class="text-[11px] text-white/70">任意内容都会随容器等比缩放</p>
        </div>
        <span class="rounded-md bg-white/15 px-1.5 py-0.5 font-mono text-[10px] backdrop-blur">16:9</span>
      </div>
    </AspectRatio>
    <div class="text-muted-foreground mt-3 flex items-center justify-between text-xs">
      <span>width 100% · 高度自动推导</span>
      <span class="font-mono text-[11px]">ratio = 16 / 9</span>
    </div>
  </div>
</template>
