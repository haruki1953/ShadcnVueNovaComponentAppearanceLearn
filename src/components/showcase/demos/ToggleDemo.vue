<script setup lang="ts">
import { BoldIcon, BookmarkIcon, HeartIcon, StarIcon } from '@lucide/vue'
import { ref } from 'vue'
import { Toggle } from '@/components/ui/toggle'

const bold = ref(true)
const bookmark = ref(false)
</script>

<template>
  <div class="flex w-full max-w-md flex-col items-center gap-6">
    <div class="flex flex-wrap items-center justify-center gap-2.5">
      <Toggle v-model="bold" aria-label="切换加粗">
        <BoldIcon />
        加粗
      </Toggle>
      <Toggle v-model="bookmark" variant="outline" aria-label="切换收藏">
        <BookmarkIcon :class="bookmark ? 'fill-current' : ''" />
        收藏
      </Toggle>
      <Toggle disabled aria-label="禁用的切换按钮">
        <StarIcon />
        禁用
      </Toggle>
    </div>

    <div class="flex flex-wrap items-center justify-center gap-2.5">
      <Toggle size="sm" aria-label="小号心形">
        <HeartIcon />
      </Toggle>
      <Toggle variant="outline" size="sm">
        <HeartIcon />
        sm
      </Toggle>
      <Toggle variant="outline" size="default">
        <HeartIcon />
        default
      </Toggle>
      <Toggle variant="outline" size="lg">
        <HeartIcon />
        lg
      </Toggle>
    </div>

    <div class="bg-border/70 h-px w-full" />

    <p class="text-muted-foreground text-xs">
      加粗：<span class="text-foreground font-mono">{{ bold ? 'pressed' : 'idle' }}</span>
      <span class="mx-2 opacity-50">·</span>
      收藏：<span class="text-foreground font-mono">{{ bookmark ? 'pressed' : 'idle' }}</span>
      <span class="mx-2 opacity-50">·</span>
      按下后背景切换为 <code class="text-foreground font-mono">bg-muted</code>
    </p>
  </div>
</template>
