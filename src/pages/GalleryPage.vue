<script setup lang="ts">
import type { CategoryId, ShowcaseItem, ShowcaseMeta } from '@/showcase/types'
import { SearchXIcon } from '@lucide/vue'
import { useDark, useToggle } from '@vueuse/core'
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import GalleryHeader from '@/components/gallery/GalleryHeader.vue'
import GalleryHero from '@/components/gallery/GalleryHero.vue'
import GallerySidebar from '@/components/gallery/GallerySidebar.vue'
import GalleryToolbar from '@/components/gallery/GalleryToolbar.vue'
import ShowcaseCard from '@/components/gallery/ShowcaseCard.vue'
import SourceSheet from '@/components/gallery/SourceSheet.vue'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/components/ui/empty'
import { Kbd } from '@/components/ui/kbd'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import { categories, categoryMeta, showcaseItems } from '@/showcase/registry'

const isDark = useDark({
  storageKey: 'nova-gallery-theme',
  initialValue: 'light',
})
const toggleDark = useToggle(isDark)

const activeCategory = ref<CategoryId | 'all'>('all')
const search = ref('')
const activeItemId = ref<string | null>(null)
const mobileNavOpen = ref(false)
const sourceOpen = ref(false)
const sourceItem = ref<ShowcaseMeta | null>(null)

const normalizedSearch = computed(() => search.value.trim().toLowerCase())

const filteredItems = computed(() => {
  const keyword = normalizedSearch.value
  return showcaseItems.filter((item) => {
    const inCategory = activeCategory.value === 'all' || item.category === activeCategory.value
    if (!inCategory) return false
    if (!keyword) return true
    const haystack = [
      item.name,
      item.title,
      item.description,
      categoryMeta(item.category).label,
      categoryMeta(item.category).en,
      ...item.dependencies,
    ]
      .join(' ')
      .toLowerCase()
    return keyword.split(/\s+/).every(part => haystack.includes(part))
  })
})

const visibleGroups = computed(() =>
  categories
    .map((category, order) => ({
      ...category,
      order,
      items: filteredItems.value.filter(item => item.category === category.id),
    }))
    .filter(group => group.items.length > 0),
)

const hasFilters = computed(() => activeCategory.value !== 'all' || normalizedSearch.value.length > 0)

const resultLabel = computed(() => {
  const keyword = normalizedSearch.value
  const parts: string[] = []
  if (activeCategory.value !== 'all') parts.push(`分类「${categoryMeta(activeCategory.value).label}」`)
  if (keyword) parts.push(`搜索「${search.value.trim()}」`)
  return parts.length ? parts.join(' · ') : '全部分类'
})

function resetFilters() {
  activeCategory.value = 'all'
  search.value = ''
  activeItemId.value = null
}

function onCategoryChange(value: CategoryId | 'all') {
  activeCategory.value = value
  activeItemId.value = null
}

function onSearchChange(value: string) {
  search.value = value
  activeItemId.value = null
}

function openSource(item: ShowcaseItem) {
  sourceItem.value = item
  sourceOpen.value = true
}

async function jumpToComponent(name: string) {
  activeItemId.value = name
  mobileNavOpen.value = false
  if (activeCategory.value !== 'all' || normalizedSearch.value) {
    activeCategory.value = 'all'
    search.value = ''
  }
  await nextTick()
  document.getElementById(`component-${name}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

async function filterFromSidebar(category: CategoryId) {
  activeCategory.value = category
  activeItemId.value = null
  search.value = ''
  mobileNavOpen.value = false
  await nextTick()
  document.getElementById('gallery-content')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function onGlobalKeydown(event: KeyboardEvent) {
  if (event.key !== '/' || event.metaKey || event.ctrlKey || event.altKey) return
  const target = event.target as HTMLElement | null
  const tag = target?.tagName
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target?.isContentEditable) return
  event.preventDefault()
  const input = document.getElementById('gallery-search')
  if (input instanceof HTMLInputElement) {
    input.focus()
    input.select()
  }
}

onMounted(() => window.addEventListener('keydown', onGlobalKeydown))
onBeforeUnmount(() => window.removeEventListener('keydown', onGlobalKeydown))
</script>

<template>
  <div id="top" class="bg-background text-foreground min-h-svh">
    <GalleryHeader
      :is-dark="isDark"
      @toggle-theme="toggleDark()"
      @open-nav="mobileNavOpen = true"
    />

    <div class="mx-auto flex w-full max-w-[1680px] items-start">
      <GallerySidebar
        :active-item-id="activeItemId"
        :active-category="activeCategory"
        @select-item="jumpToComponent"
        @select-category="filterFromSidebar"
      />

      <main class="min-w-0 flex-1">
        <GalleryHero />

        <GalleryToolbar
          :active-category="activeCategory"
          :search="search"
          @update:active-category="onCategoryChange"
          @update:search="onSearchChange"
        />

        <div
          id="gallery-content"
          class="mx-auto w-full max-w-[1400px] scroll-mt-[124px] px-4 pt-5 pb-16 sm:px-6 lg:px-10 lg:pt-6"
        >
          <div class="mb-7 flex flex-wrap items-center gap-x-3 gap-y-2">
            <p class="text-sm" aria-live="polite">
              <span class="font-medium tabular-nums">{{ filteredItems.length }}</span>
              <span class="text-muted-foreground"> / {{ showcaseItems.length }} 个组件</span>
              <span class="text-muted-foreground/60 mx-2">·</span>
              <span class="text-muted-foreground">{{ resultLabel }}</span>
            </p>
            <Button
              v-if="hasFilters"
              variant="ghost"
              size="xs"
              class="text-muted-foreground hover:text-foreground"
              @click="resetFilters"
            >
              清空筛选
            </Button>
            <p class="text-muted-foreground/80 ml-auto hidden items-center gap-1.5 text-xs lg:flex">
              按
              <Kbd>/</Kbd>
              快速搜索
            </p>
          </div>

          <div v-if="visibleGroups.length > 0" class="space-y-14 lg:space-y-16">
            <section
              v-for="group in visibleGroups"
              :id="`category-${group.id}`"
              :key="group.id"
              class="scroll-mt-[128px]"
              :aria-labelledby="`heading-${group.id}`"
            >
              <div class="mb-5 flex items-end justify-between gap-4 border-b border-border/60 pb-4">
                <div class="flex min-w-0 items-start gap-3">
                  <span class="text-muted-foreground/60 mt-1.5 font-mono text-[11px] tabular-nums">
                    {{ String(group.order + 1).padStart(2, '0') }}
                  </span>
                  <div class="min-w-0">
                    <div class="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
                      <h2 :id="`heading-${group.id}`" class="text-xl font-semibold tracking-tight">
                        {{ group.label }}
                      </h2>
                      <span class="text-muted-foreground/70 font-mono text-[10px] tracking-[0.16em] uppercase">
                        {{ group.en }}
                      </span>
                      <Badge variant="secondary" class="h-5 px-2 font-mono text-[10px] tabular-nums">
                        {{ group.items.length }}
                      </Badge>
                    </div>
                    <p class="text-muted-foreground mt-1.5 text-sm leading-relaxed">
                      {{ group.description }}
                    </p>
                  </div>
                </div>
                <Button
                  v-if="activeCategory === 'all' && !normalizedSearch"
                  variant="ghost"
                  size="xs"
                  class="text-muted-foreground hidden shrink-0 sm:inline-flex"
                  @click="onCategoryChange(group.id)"
                >
                  只看此类
                </Button>
              </div>

              <div class="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-5">
                <ShowcaseCard
                  v-for="item in group.items"
                  :key="item.name"
                  :item="item"
                  :active="activeItemId === item.name"
                  @open-source="openSource"
                />
              </div>
            </section>
          </div>

          <Empty v-else class="bg-card ring-foreground/10 rounded-2xl py-16 ring-1">
            <EmptyHeader>
              <EmptyMedia variant="icon" class="size-10 rounded-xl">
                <SearchXIcon class="size-5!" />
              </EmptyMedia>
              <EmptyTitle>没有找到匹配的组件</EmptyTitle>
              <EmptyDescription>
                没有与“{{ search.trim() || categoryMeta(activeCategory as CategoryId).label }}”匹配的组件，
                换个关键词，或者清空筛选再看全部 68 个。
              </EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              <Button variant="outline" size="sm" @click="resetFilters">
                清空筛选条件
              </Button>
            </EmptyContent>
          </Empty>
        </div>

        <footer class="border-t border-border/70">
          <div
            class="text-muted-foreground mx-auto flex w-full max-w-[1400px] flex-col gap-2 px-4 py-6 text-xs sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-10"
          >
            <p>
              <span class="text-foreground font-medium">Nova Gallery</span>
              · shadcn-vue 68 个官方组件的单页外观图鉴
            </p>
            <p class="font-mono text-[11px]">
              源码来自 reka-nova 官方注册表 · 仅用于本地学习与外观参考
            </p>
          </div>
        </footer>
      </main>
    </div>

    <!-- 移动端目录抽屉 -->
    <Sheet v-model:open="mobileNavOpen">
      <SheetContent side="left" class="w-[300px]! gap-0 p-0 sm:max-w-[300px]!">
        <SheetHeader class="sr-only">
          <SheetTitle>组件目录</SheetTitle>
          <SheetDescription>选择分类筛选，或点击组件名直接跳转。</SheetDescription>
        </SheetHeader>
        <GallerySidebar
          in-sheet
          :active-item-id="activeItemId"
          :active-category="activeCategory"
          @select-item="jumpToComponent"
          @select-category="filterFromSidebar"
        />
      </SheetContent>
    </Sheet>

    <SourceSheet v-model:open="sourceOpen" :item="sourceItem" />
  </div>
</template>
