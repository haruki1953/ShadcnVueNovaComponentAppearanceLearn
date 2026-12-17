<script setup lang="ts">
import { Skeleton } from '@/components/ui/skeleton'
</script>

<template>
  <div class="flex w-full max-w-sm flex-col gap-6">
    <div class="flex items-center gap-3.5">
      <Skeleton class="size-11 shrink-0 rounded-full" />
      <div class="flex-1 space-y-2">
        <Skeleton class="h-3.5 w-2/5 rounded-md" />
        <Skeleton class="h-3 w-3/5 rounded-md" />
      </div>
      <Skeleton class="h-7 w-16 rounded-lg" />
    </div>

    <div class="space-y-2.5">
      <Skeleton class="h-3 w-full rounded-md" />
      <Skeleton class="h-3 w-11/12 rounded-md" />
      <Skeleton class="h-3 w-4/5 rounded-md" />
    </div>

    <div class="grid grid-cols-3 gap-3">
      <div v-for="n in 3" :key="n" class="ring-foreground/5 space-y-2 rounded-xl p-2.5 ring-1">
        <Skeleton class="h-16 w-full rounded-lg" />
        <Skeleton class="h-2.5 w-3/4 rounded-md" />
        <Skeleton class="h-2.5 w-1/2 rounded-md" />
      </div>
    </div>

    <p class="text-muted-foreground text-center text-xs">
      bg-muted + animate-pulse，尺寸完全由 class 控制。
    </p>
  </div>
</template>
