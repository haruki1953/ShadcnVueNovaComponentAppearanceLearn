<script setup lang="ts">
import { InboxIcon, PlusIcon } from '@lucide/vue'
import { Button } from '@/components/ui/button'
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/components/ui/empty'
</script>

<template>
  <Empty class="bg-background/70 ring-foreground/5 w-full max-w-sm rounded-xl border border-dashed p-7 ring-1">
    <EmptyHeader>
      <EmptyMedia variant="icon" class="size-10 rounded-xl">
        <InboxIcon class="size-5!" />
      </EmptyMedia>
      <EmptyTitle>暂无收藏的组件</EmptyTitle>
      <EmptyDescription>
        在学习过程中遇到想反复查看的组件，把它加入收藏清单。
      </EmptyDescription>
    </EmptyHeader>
    <EmptyContent class="flex-row flex-wrap justify-center gap-2">
      <Button size="sm">
        <PlusIcon />
        新建收藏夹
      </Button>
      <Button size="sm" variant="outline">浏览全部组件</Button>
    </EmptyContent>
  </Empty>
</template>
