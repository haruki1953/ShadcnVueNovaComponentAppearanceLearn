<script setup lang="ts">
import { Button } from '@/components/ui/button'
import { Spinner } from '@/components/ui/spinner'
</script>

<template>
  <div class="flex w-full max-w-sm flex-col items-center gap-7">
    <div class="flex items-end justify-center gap-7">
      <div class="flex flex-col items-center gap-2.5">
        <Spinner class="size-4" />
        <span class="text-muted-foreground font-mono text-[10px]">size-4</span>
      </div>
      <div class="flex flex-col items-center gap-2.5">
        <Spinner class="size-5" />
        <span class="text-muted-foreground font-mono text-[10px]">size-5</span>
      </div>
      <div class="flex flex-col items-center gap-2.5">
        <Spinner class="size-6" />
        <span class="text-muted-foreground font-mono text-[10px]">size-6</span>
      </div>
      <div class="flex flex-col items-center gap-2.5">
        <Spinner class="size-8" />
        <span class="text-muted-foreground font-mono text-[10px]">size-8</span>
      </div>
    </div>

    <div class="text-muted-foreground flex items-center gap-2.5 text-sm">
      <Spinner class="size-4" />
      正在加载组件预览…
    </div>

    <div class="flex flex-wrap items-center justify-center gap-2.5">
      <Button size="sm" disabled>
        <Spinner />
        保存中…
      </Button>
      <Button size="sm" variant="outline">
        <Spinner />
        同步数据
      </Button>
    </div>
  </div>
</template>
