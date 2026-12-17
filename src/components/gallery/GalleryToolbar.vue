<script setup lang="ts">
import type { CategoryId } from '@/showcase/types'
import { SearchIcon, XIcon } from '@lucide/vue'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Kbd } from '@/components/ui/kbd'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { categories, countByCategory } from '@/showcase/registry'

const props = defineProps<{
  activeCategory: CategoryId | 'all'
  search: string
}>()

const emit = defineEmits<{
  'update:activeCategory': [value: CategoryId | 'all']
  'update:search': [value: string]
}>()

function onCategory(value: string | number) {
  emit('update:activeCategory', String(value) as CategoryId | 'all')
}

function onSearch(value: string | number) {
  emit('update:search', String(value))
}

function clearSearch() {
  emit('update:search', '')
  document.getElementById('gallery-search')?.focus()
}
</script>

<template>
  <div class="bg-background/85 sticky top-[60px] z-30 border-b border-border/70 backdrop-blur-xl">
    <div
      class="mx-auto flex w-full max-w-[1400px] flex-col gap-2.5 px-4 py-3 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:gap-4 lg:px-10"
    >
      <Tabs :model-value="props.activeCategory" class="min-w-0" @update:model-value="onCategory">
        <TabsList class="nice-scroll h-9 max-w-full justify-start overflow-x-auto p-1">
          <TabsTrigger value="all" class="flex-none gap-1.5 px-3">
            全部
            <span class="text-muted-foreground font-mono text-[10px] tabular-nums">
              {{ countByCategory('all') }}
            </span>
          </TabsTrigger>
          <TabsTrigger
            v-for="category in categories"
            :key="category.id"
            :value="category.id"
            class="flex-none gap-1.5 px-3"
          >
            {{ category.label }}
            <span class="text-muted-foreground font-mono text-[10px] tabular-nums">
              {{ countByCategory(category.id) }}
            </span>
          </TabsTrigger>
        </TabsList>
      </Tabs>

      <div class="relative w-full lg:w-[272px] lg:shrink-0">
        <SearchIcon
          class="text-muted-foreground pointer-events-none absolute start-2.5 top-1/2 size-4 -translate-y-1/2"
          aria-hidden="true"
        />
        <Input
          id="gallery-search"
          :model-value="props.search"
          type="text"
          inputmode="search"
          autocomplete="off"
          spellcheck="false"
          placeholder="搜索组件名或中文关键词…"
          aria-label="搜索组件"
          class="bg-background/80 h-9 ps-8.5 text-sm pe-12"
          @update:model-value="onSearch"
          @keydown.esc="clearSearch"
        />
        <div class="absolute end-1.5 top-1/2 flex -translate-y-1/2 items-center">
          <Button
            v-if="props.search"
            variant="ghost"
            size="icon-xs"
            aria-label="清空搜索"
            @click="clearSearch"
          >
            <XIcon />
          </Button>
          <Kbd v-else class="pointer-events-none hidden sm:inline-flex">/</Kbd>
        </div>
      </div>
    </div>
  </div>
</template>
