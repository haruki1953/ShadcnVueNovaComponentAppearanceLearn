<script setup lang="ts">
import type { CategoryId } from '@/showcase/types'
import {
  LayersIcon,
  LayoutGridIcon,
  MessagesSquareIcon,
  ShapesIcon,
  SlidersHorizontalIcon,
} from '@lucide/vue'
import { computed } from 'vue'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import { categories, showcaseItems } from '@/showcase/registry'

const props = withDefaults(defineProps<{
  activeItemId?: string | null
  activeCategory?: CategoryId | 'all'
  inSheet?: boolean
}>(), {
  activeItemId: null,
  activeCategory: 'all',
  inSheet: false,
})

const emit = defineEmits<{
  'select-item': [name: string]
  'select-category': [category: CategoryId]
}>()

const categoryIcons = {
  basics: ShapesIcon,
  forms: SlidersHorizontalIcon,
  display: LayoutGridIcon,
  overlays: LayersIcon,
  conversation: MessagesSquareIcon,
}

const groups = computed(() =>
  categories.map((category) => ({
    ...category,
    icon: categoryIcons[category.id],
    items: showcaseItems.filter(item => item.category === category.id),
  })),
)
</script>

<template>
  <aside
    :class="
      cn(
        'flex min-h-0 flex-col',
        props.inSheet
          ? 'bg-background h-full w-full'
          : 'bg-muted/20 sticky top-[60px] hidden h-[calc(100svh-60px)] w-[272px] shrink-0 border-r border-border/70 lg:flex',
      )
    "
    aria-label="组件目录"
  >
    <div
      :class="
        cn(
          'flex shrink-0 items-center justify-between pt-4 pb-3 pl-4',
          props.inSheet ? 'pr-12' : 'pr-4',
        )
      "
    >
      <div>
        <p class="text-[13px] font-semibold tracking-tight">组件目录</p>
        <p class="text-muted-foreground mt-0.5 text-[11px]">
          点击名称跳转 · 点分类只看该类
        </p>
      </div>
      <Badge variant="outline" class="bg-background h-6 px-2 font-mono text-[11px]">
        {{ showcaseItems.length }}
      </Badge>
    </div>

    <div class="nice-scroll min-h-0 flex-1 overflow-y-auto px-3 pb-6">
      <section v-for="group in groups" :key="group.id" class="mb-4 last:mb-0">
        <button
          type="button"
          :class="
            cn(
              'group focus-visible:ring-ring/50 sticky top-0 z-10 flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-[11px] font-semibold tracking-wide uppercase transition-colors outline-none focus-visible:ring-3',
              props.activeCategory === group.id
                ? 'bg-background text-foreground ring-foreground/10 shadow-xs ring-1'
                : 'bg-muted/20 text-muted-foreground hover:bg-muted/70 hover:text-foreground backdrop-blur-sm',
            )
          "
          :title="`只看「${group.label}」分类`"
          @click="emit('select-category', group.id)"
        >
          <component :is="group.icon" class="size-3.5 shrink-0" />
          <span>{{ group.label }}</span>
          <span class="text-muted-foreground/70 ml-auto font-mono text-[10px] font-normal tabular-nums">
            {{ group.items.length }}
          </span>
        </button>

        <ul class="mt-1 space-y-0.5">
          <li v-for="item in group.items" :key="item.name">
            <button
              type="button"
              :class="
                cn(
                  'group/item focus-visible:ring-ring/50 flex w-full items-center gap-2 rounded-lg py-[5px] pr-2 pl-2 text-left text-[13px] transition-colors outline-none focus-visible:ring-3',
                  props.activeItemId === item.name
                    ? 'bg-background text-foreground ring-foreground/10 font-medium shadow-xs ring-1'
                    : 'text-muted-foreground hover:bg-muted/70 hover:text-foreground',
                )
              "
              @click="emit('select-item', item.name)"
            >
              <span
                :class="
                  cn(
                    'w-5 shrink-0 font-mono text-[10px] tabular-nums transition-colors',
                    props.activeItemId === item.name
                      ? 'text-foreground'
                      : 'text-muted-foreground/55 group-hover/item:text-muted-foreground',
                  )
                "
              >
                {{ String(item.index).padStart(2, '0') }}
              </span>
              <span class="truncate">{{ item.title }}</span>
              <span
                v-if="props.activeItemId === item.name"
                class="bg-foreground ml-auto size-1.5 shrink-0 rounded-full"
                aria-hidden="true"
              />
            </button>
          </li>
        </ul>
      </section>
    </div>

    <div class="text-muted-foreground/80 shrink-0 border-t border-border/70 px-4 py-3 text-[11px] leading-relaxed">
      共 {{ showcaseItems.length }} 个组件 · {{ showcaseItems.reduce((sum, item) => sum + item.fileCount, 0) }} 个源码文件
      <br>
      <span class="font-mono">shadcn-vue 2.9 · reka-nova</span>
    </div>
  </aside>
</template>
