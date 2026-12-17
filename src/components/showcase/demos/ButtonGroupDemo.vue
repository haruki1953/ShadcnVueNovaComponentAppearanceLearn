<script setup lang="ts">
import {
  ArrowUpIcon,
  ChevronDownIcon,
  CopyIcon,
  GlobeIcon,
  RotateCcwIcon,
  Share2Icon,
  Trash2Icon,
} from '@lucide/vue'
import { Button } from '@/components/ui/button'
import { ButtonGroup, ButtonGroupSeparator, ButtonGroupText } from '@/components/ui/button-group'
import { Input } from '@/components/ui/input'
</script>

<template>
  <div class="flex w-full max-w-md flex-col items-center gap-5">
    <div class="flex flex-col items-center gap-2">
      <ButtonGroup>
        <Button variant="outline" size="sm">
          <RotateCcwIcon />
          撤销
        </Button>
        <Button variant="outline" size="sm">
          <Share2Icon />
          分享
        </Button>
        <ButtonGroupSeparator />
        <Button variant="outline" size="sm" aria-label="更多操作">
          <ChevronDownIcon />
        </Button>
      </ButtonGroup>
      <span class="text-muted-foreground text-[11px]">相邻按钮自动合并圆角与边框</span>
    </div>

    <ButtonGroup class="w-full max-w-sm">
      <ButtonGroupText class="text-muted-foreground text-xs">
        <GlobeIcon />
        https://
      </ButtonGroupText>
      <Input placeholder="nova-gallery.dev" aria-label="站点地址" class="h-8" />
      <Button variant="default" size="sm" class="px-3">访问</Button>
    </ButtonGroup>

    <div class="flex flex-wrap items-start justify-center gap-5">
      <div class="flex flex-col items-center gap-2">
        <ButtonGroup orientation="vertical" class="w-28">
          <Button variant="outline" size="sm" class="justify-start">
            <ArrowUpIcon />
            置顶
          </Button>
          <Button variant="outline" size="sm" class="justify-start">
            <CopyIcon />
            复制
          </Button>
          <Button variant="outline" size="sm" class="text-destructive justify-start">
            <Trash2Icon />
            删除
          </Button>
        </ButtonGroup>
        <span class="text-muted-foreground text-[11px]">vertical 方向</span>
      </div>

      <div class="flex flex-col items-center gap-2">
        <ButtonGroup>
          <ButtonGroupText class="text-xs font-normal">
            <span class="size-2 rounded-full bg-emerald-500" />
            自动保存
          </ButtonGroupText>
          <Button variant="secondary" size="sm">已开启</Button>
        </ButtonGroup>
        <span class="text-muted-foreground text-[11px]">文字 + 按钮</span>
      </div>
    </div>
  </div>
</template>
