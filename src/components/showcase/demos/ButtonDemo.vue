<script setup lang="ts">
import {
  ArrowRightIcon,
  HeartIcon,
  LoaderCircleIcon,
  PlusIcon,
  SettingsIcon,
  Trash2Icon,
} from '@lucide/vue'
import { Button } from '@/components/ui/button'
</script>

<template>
  <div class="flex w-full max-w-xl flex-col gap-5">
    <div class="flex flex-col gap-2.5">
      <p class="text-muted-foreground text-[10px] font-semibold tracking-[0.16em] uppercase">
        Variants · 6 种变体
      </p>
      <div class="flex flex-wrap items-center gap-2">
        <Button>默认按钮</Button>
        <Button variant="secondary">次级</Button>
        <Button variant="outline">描边</Button>
        <Button variant="ghost">幽灵</Button>
        <Button variant="destructive">
          <Trash2Icon />
          删除
        </Button>
        <Button variant="link">
          链接
          <ArrowRightIcon />
        </Button>
      </div>
    </div>

    <div class="bg-border/70 h-px w-full" />

    <div class="flex flex-col gap-2.5">
      <p class="text-muted-foreground text-[10px] font-semibold tracking-[0.16em] uppercase">
        Sizes · 8 种尺寸
      </p>
      <div class="flex flex-wrap items-center gap-2">
        <Button size="xs">xs · 24</Button>
        <Button size="sm">sm · 28</Button>
        <Button>default · 32</Button>
        <Button size="lg">lg · 36</Button>
        <Button variant="outline" size="icon-xs" aria-label="新增（icon-xs）">
          <PlusIcon />
        </Button>
        <Button variant="outline" size="icon-sm" aria-label="设置（icon-sm）">
          <SettingsIcon />
        </Button>
        <Button variant="outline" size="icon" aria-label="设置（icon）">
          <SettingsIcon />
        </Button>
        <Button variant="outline" size="icon-lg" aria-label="新增（icon-lg）">
          <PlusIcon />
        </Button>
      </div>
    </div>

    <div class="bg-border/70 h-px w-full" />

    <div class="flex flex-wrap items-center gap-2.5">
      <Button size="sm" disabled>已禁用</Button>
      <Button size="sm" variant="outline" disabled>不可点击</Button>
      <Button size="sm" variant="secondary">
        <LoaderCircleIcon class="animate-spin" />
        加载中…
      </Button>
      <Button size="sm" variant="outline">
        <HeartIcon class="fill-current" />
        已收藏
      </Button>
      <span class="text-muted-foreground ml-auto hidden text-[11px] sm:inline">
        按下时有 1px 下沉手感
      </span>
    </div>
  </div>
</template>
