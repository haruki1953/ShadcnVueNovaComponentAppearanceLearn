<script setup lang="ts">
import { ChevronLeftIcon, ChevronRightIcon } from '@lucide/vue'
import { ref } from 'vue'
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination'

const page = ref(5)
const pageCount = ref(9)
</script>

<template>
  <div class="flex w-full max-w-lg flex-col items-center gap-4">
    <Pagination
      v-model:page="page"
      :items-per-page="10"
      :total="90"
      :sibling-count="1"
      show-edges
      class="w-full"
    >
      <PaginationContent v-slot="{ items }" class="gap-1">
        <PaginationPrevious aria-label="上一页">
          <ChevronLeftIcon class="size-4" />
          <span class="hidden sm:inline">上一页</span>
        </PaginationPrevious>

        <template v-for="(item, index) in items" :key="index">
          <PaginationEllipsis v-if="item.type === 'ellipsis'" />
          <PaginationItem
            v-else
            :value="item.value"
            :is-active="item.value === page"
            class="font-mono text-xs tabular-nums"
          >
            {{ item.value }}
          </PaginationItem>
        </template>

        <PaginationNext aria-label="下一页">
          <span class="hidden sm:inline">下一页</span>
          <ChevronRightIcon class="size-4" />
        </PaginationNext>
      </PaginationContent>
    </Pagination>

    <p class="text-muted-foreground text-xs">
      第 <span class="text-foreground font-mono">{{ page }}</span> / {{ pageCount }} 页
      <span class="mx-1.5 opacity-50">·</span>
      每页 10 条，共 90 条示例数据
      <span class="mx-1.5 opacity-50">·</span>
      省略号由 Pagination 自动计算
    </p>
  </div>
</template>
