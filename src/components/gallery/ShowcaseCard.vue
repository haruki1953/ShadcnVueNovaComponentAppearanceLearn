<script setup lang="ts">
import type { ShowcaseItem } from '@/showcase/types'
import { Code2Icon } from '@lucide/vue'
import { cn } from '@/lib/utils'

const props = withDefaults(defineProps<{
  item: ShowcaseItem
  active?: boolean
}>(), {
  active: false,
})

const emit = defineEmits<{
  'open-source': [item: ShowcaseItem]
}>()
</script>

<template>
  <article
    :id="`component-${item.name}`"
    :data-component-id="item.name"
    :class="
      cn(
        'group bg-card text-card-foreground relative flex min-w-0 scroll-mt-[132px] flex-col overflow-hidden rounded-2xl ring-1 shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-[box-shadow,ring-color] duration-200 hover:shadow-[0_14px_40px_-26px_rgba(0,0,0,0.28)]',
        item.wide ? 'lg:col-span-2' : '',
        props.active ? 'ring-foreground/30 ring-2' : 'ring-foreground/10',
      )
    "
  >
    <header class="flex shrink-0 items-start gap-3 px-4 pt-4 pb-3.5 sm:px-5 sm:pt-5">
      <span
        class="bg-muted/70 text-muted-foreground ring-foreground/5 mt-0.5 inline-flex h-6 min-w-7 shrink-0 items-center justify-center rounded-md px-1.5 font-mono text-[11px] font-medium tabular-nums ring-1"
      >
        {{ String(item.index).padStart(2, '0') }}
      </span>
      <div class="min-w-0 flex-1">
        <h3 class="text-[15px] leading-tight font-semibold tracking-tight">
          {{ item.title }}
        </h3>
        <p class="text-muted-foreground mt-1.5 text-[13px] leading-relaxed text-pretty">
          {{ item.description }}
        </p>
      </div>
    </header>

    <div
      :class="
        cn(
          'demo-stage ring-foreground/5 relative mx-2.5 flex flex-1 items-center justify-center overflow-hidden rounded-xl px-5 py-8 ring-1 sm:mx-3 sm:px-8',
          item.wide ? 'min-h-[300px]' : 'min-h-[264px]',
        )
      "
    >
      <component :is="item.demo" />
    </div>

    <footer class="flex shrink-0 items-center justify-between gap-2 px-4 py-2.5 sm:px-5">
      <span class="text-muted-foreground/80 truncate font-mono text-[11px]">
        {{ item.name }}<span class="mx-1 opacity-50">·</span>{{ item.fileCount }} 个文件
      </span>
      <button
        type="button"
        class="text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:ring-ring/50 inline-flex shrink-0 items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium transition-colors outline-none focus-visible:ring-3"
        :aria-label="`查看 ${item.title} 源码`"
        @click="emit('open-source', item)"
      >
        <Code2Icon class="size-3.5" />
        查看源码
      </button>
    </footer>
  </article>
</template>
