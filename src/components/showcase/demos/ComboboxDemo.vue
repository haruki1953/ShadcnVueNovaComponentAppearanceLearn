<script setup lang="ts">
import { CheckIcon, ChevronsUpDownIcon } from '@lucide/vue'
import { ref } from 'vue'
import { Button } from '@/components/ui/button'
import {
  Combobox,
  ComboboxAnchor,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxItemIndicator,
  ComboboxList,
  ComboboxTrigger,
} from '@/components/ui/combobox'

const frameworks = [
  { value: 'vue', label: 'Vue 3' },
  { value: 'nuxt', label: 'Nuxt' },
  { value: 'vite', label: 'Vite' },
  { value: 'astro', label: 'Astro' },
  { value: 'sveltekit', label: 'SvelteKit' },
  { value: 'remix', label: 'Remix' },
]

const selected = ref<(typeof frameworks)[number] | undefined>()
</script>

<template>
  <div class="flex w-full flex-col items-center gap-3">
    <Combobox v-model="selected" by="label">
      <ComboboxAnchor as-child>
        <ComboboxTrigger as-child>
          <Button variant="outline" class="w-64 justify-between bg-background font-normal">
            <span :class="selected ? '' : 'text-muted-foreground'">
              {{ selected?.label ?? '选择前端框架…' }}
            </span>
            <ChevronsUpDownIcon class="opacity-50" />
          </Button>
        </ComboboxTrigger>
      </ComboboxAnchor>

      <ComboboxList>
        <ComboboxInput placeholder="搜索框架…" />
        <ComboboxEmpty>没有找到匹配的框架</ComboboxEmpty>
        <ComboboxGroup>
          <ComboboxItem
            v-for="framework in frameworks"
            :key="framework.value"
            :value="framework"
          >
            {{ framework.label }}
            <ComboboxItemIndicator>
              <CheckIcon />
            </ComboboxItemIndicator>
          </ComboboxItem>
        </ComboboxGroup>
      </ComboboxList>
    </Combobox>

    <p class="text-muted-foreground text-xs">
      当前选择：<span class="text-foreground font-mono">{{ selected?.label ?? '未选择' }}</span>
      <span class="mx-1.5 opacity-50">·</span>
      支持输入过滤与方向键
    </p>
  </div>
</template>
