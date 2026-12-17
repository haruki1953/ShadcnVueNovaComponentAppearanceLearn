<script setup lang="ts">
import type { ShowcaseMeta } from '@/showcase/types'
import { BoxIcon, Code2Icon, FileCode2Icon, LayersIcon, PackageIcon } from '@lucide/vue'
import { computed, ref, watch } from 'vue'
import { Badge } from '@/components/ui/badge'
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockTitle,
} from '@/components/ui/code-block'
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import { Skeleton } from '@/components/ui/skeleton'
import { loadComponentSources, type SourceFile } from '@/lib/source'
import { cn } from '@/lib/utils'

const props = defineProps<{
  open: boolean
  item: ShowcaseMeta | null
}>()

const emit = defineEmits<{
  'update:open': [value: boolean]
}>()

const sources = ref<SourceFile[]>([])
const activeName = ref('')
const loading = ref(false)
const loadError = ref('')

let requestToken = 0

const activeContent = computed(() => sources.value.find(file => file.name === activeName.value)?.content ?? '')
const registryDeps = computed(() => props.item?.registryDependencies ?? [])

watch(
  () => [props.open, props.item?.name] as const,
  async ([open, name]) => {
    if (!open || !name) return
    const token = ++requestToken
    loading.value = true
    loadError.value = ''
    sources.value = []
    activeName.value = ''
    try {
      const files = await loadComponentSources(name)
      if (token !== requestToken) return
      sources.value = files
      activeName.value = files.find(file => file.name.endsWith('.vue'))?.name ?? files[0]?.name ?? ''
    }
    catch (error) {
      if (token !== requestToken) return
      loadError.value = error instanceof Error ? error.message : '读取源码失败'
    }
    finally {
      if (token === requestToken) loading.value = false
    }
  },
  { immediate: true },
)
</script>

<template>
  <Sheet :open="open" @update:open="emit('update:open', $event)">
    <SheetContent
      side="right"
      class="flex w-full! flex-col gap-0 p-0 sm:max-w-3xl!"
      aria-describedby="source-sheet-description"
    >
      <SheetHeader class="gap-1.5 border-b px-5 py-4 pr-14">
        <SheetTitle class="flex flex-wrap items-center gap-2 text-base">
          <Code2Icon class="text-muted-foreground size-4" />
          <span>{{ item?.title ?? '组件' }} 源码</span>
          <Badge variant="secondary" class="font-mono text-[10px]">reka-nova</Badge>
        </SheetTitle>
        <SheetDescription id="source-sheet-description" class="text-xs sm:text-sm">
          <template v-if="item">
            {{ item.description }} 共 {{ item.fileCount }} 个文件，源码与官网 Nova 注册表一致。
          </template>
        </SheetDescription>
      </SheetHeader>

      <div v-if="item && loading" class="flex min-h-0 flex-1 flex-col gap-3 p-5">
        <div class="flex gap-2">
          <Skeleton v-for="n in 4" :key="n" class="h-7 w-28 rounded-md" />
        </div>
        <Skeleton class="min-h-0 flex-1 rounded-lg" />
      </div>

      <div v-else-if="loadError" class="text-destructive flex flex-1 items-center justify-center p-6 text-sm">
        {{ loadError }}
      </div>

      <div v-else-if="item" class="flex min-h-0 flex-1 flex-col">
        <ScrollArea class="w-full shrink-0 border-b bg-muted/25">
          <div class="flex w-max gap-1 px-3 py-2.5">
            <button
              v-for="file in sources"
              :key="file.name"
              type="button"
              :class="
                cn(
                  'focus-visible:ring-ring/50 rounded-md px-2.5 py-1 font-mono text-xs whitespace-nowrap transition-colors outline-none focus-visible:ring-3',
                  file.name === activeName
                    ? 'bg-background text-foreground ring-foreground/10 font-medium shadow-xs ring-1'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                )
              "
              @click="activeName = file.name"
            >
              {{ file.name }}
            </button>
          </div>
          <ScrollBar orientation="horizontal" />
        </ScrollArea>

        <CodeBlock class="min-h-0 flex-1 rounded-none border-0" size="sm">
          <CodeBlockHeader class="bg-muted/20 shrink-0 border-b">
            <CodeBlockTitle class="flex items-center gap-1.5 font-mono text-xs">
              <FileCode2Icon class="text-muted-foreground size-3.5" />
              {{ activeName }}
            </CodeBlockTitle>
            <CodeBlockActions>
              <CodeBlockCopyButton :value="activeContent" />
            </CodeBlockActions>
          </CodeBlockHeader>
          <CodeBlockContent line-numbers class="min-h-0 flex-1 text-xs leading-relaxed">
            {{ activeContent }}
          </CodeBlockContent>
        </CodeBlock>

        <div class="bg-background flex shrink-0 flex-wrap items-center gap-x-4 gap-y-1.5 border-t px-5 py-3 text-[11px] text-muted-foreground">
          <span class="inline-flex items-center gap-1.5">
            <PackageIcon class="size-3.5" />
            npm 依赖：
            <span class="text-foreground font-mono">{{ item.dependencies.join(' · ') || '无' }}</span>
          </span>
          <span class="inline-flex items-center gap-1.5">
            <LayersIcon class="size-3.5" />
            组合组件：
            <span class="text-foreground font-mono">{{ registryDeps.join(' · ') || '无' }}</span>
          </span>
          <span class="ml-auto inline-flex items-center gap-1.5 font-mono">
            <BoxIcon class="size-3.5" />
            src/components/ui/{{ item.name }}
          </span>
        </div>
      </div>
    </SheetContent>
  </Sheet>
</template>
