<script setup lang="ts">
import { ref } from 'vue'
import {
  TagsInput,
  TagsInputInput,
  TagsInputItem,
  TagsInputItemDelete,
  TagsInputItemText,
} from '@/components/ui/tags-input'

const tags = ref(['Vue', 'Nova', 'shadcn-vue'])
</script>

<template>
  <div class="w-full max-w-sm space-y-4">
    <div class="space-y-1.5">
      <p class="text-sm font-medium">组件标签</p>
      <TagsInput v-model="tags" class="min-h-10 w-full">
        <TagsInputItem v-for="tag in tags" :key="tag" :value="tag">
          <TagsInputItemText>{{ tag }}</TagsInputItemText>
          <TagsInputItemDelete :aria-label="`删除 ${tag}`" />
        </TagsInputItem>
        <TagsInputInput placeholder="输入标签后按回车…" class="min-w-28" />
      </TagsInput>
      <p class="text-muted-foreground text-xs">
        输入文字后按 <span class="text-foreground font-mono">Enter</span> 添加；点击 × 或聚焦标签后按退格删除。
      </p>
    </div>

    <div class="bg-muted/40 ring-foreground/5 rounded-lg p-3 ring-1">
      <p class="text-muted-foreground mb-2 text-[10px] font-semibold tracking-[0.16em] uppercase">
        当前标签 · {{ tags.length }}
      </p>
      <p class="font-mono text-xs leading-relaxed">
        {{ tags.length ? tags.join('  /  ') : '（空）' }}
      </p>
    </div>
  </div>
</template>
