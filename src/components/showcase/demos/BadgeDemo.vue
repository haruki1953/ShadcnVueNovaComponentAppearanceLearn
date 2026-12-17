<script setup lang="ts">
import { BadgeCheckIcon, CircleDotIcon, SparklesIcon, TriangleAlertIcon } from '@lucide/vue'
import { Badge } from '@/components/ui/badge'
</script>

<template>
  <div class="flex w-full max-w-md flex-col items-center gap-5">
    <div class="flex flex-wrap items-center justify-center gap-2.5">
      <Badge>Default</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="destructive">
        <TriangleAlertIcon />
        Destructive
      </Badge>
      <Badge variant="outline">Outline</Badge>
      <Badge variant="ghost">Ghost</Badge>
      <Badge variant="link">Link</Badge>
    </div>

    <div class="bg-border/70 h-px w-full" />

    <div class="flex flex-wrap items-center justify-center gap-2.5">
      <Badge variant="secondary" class="gap-1.5">
        <span class="size-1.5 rounded-full bg-emerald-500" />
        已上线
      </Badge>
      <Badge class="gap-1">
        <SparklesIcon />
        Nova
      </Badge>
      <Badge variant="outline" class="gap-1">
        <BadgeCheckIcon />
        已验证
      </Badge>
      <Badge variant="outline" class="text-muted-foreground gap-1">
        <CircleDotIcon />
        v2.9.0
      </Badge>
      <Badge variant="destructive">已废弃</Badge>
    </div>

    <p class="text-muted-foreground text-xs">
      高度固定 20px，圆角使用 <code class="text-foreground font-mono">rounded-4xl</code>，图标自动缩放到 12px。
    </p>
  </div>
</template>
