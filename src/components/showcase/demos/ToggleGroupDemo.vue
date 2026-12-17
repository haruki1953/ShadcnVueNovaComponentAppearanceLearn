<script setup lang="ts">
import {
  AlignCenterIcon,
  AlignLeftIcon,
  AlignRightIcon,
  BoldIcon,
  ItalicIcon,
  UnderlineIcon,
} from '@lucide/vue'
import { ref } from 'vue'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const style = ref('bold')
const align = ref('left')
const formats = ref(['bold'])
</script>

<template>
  <div class="flex w-full max-w-md flex-col items-center gap-6">
    <div class="flex flex-col items-center gap-2">
      <ToggleGroup v-model="style" type="single" variant="outline" :spacing="2">
        <ToggleGroupItem value="bold" aria-label="加粗">
          <BoldIcon />
        </ToggleGroupItem>
        <ToggleGroupItem value="italic" aria-label="斜体">
          <ItalicIcon />
        </ToggleGroupItem>
        <ToggleGroupItem value="underline" aria-label="下划线">
          <UnderlineIcon />
        </ToggleGroupItem>
      </ToggleGroup>
      <span class="text-muted-foreground text-[11px]">
        单选 · 当前为 <span class="text-foreground font-mono">{{ style || '无' }}</span>
      </span>
    </div>

    <ToggleGroup v-model="align" type="single" variant="outline" class="ring-foreground/10 shadow-xs">
      <ToggleGroupItem value="left" aria-label="左对齐">
        <AlignLeftIcon />
        左对齐
      </ToggleGroupItem>
      <ToggleGroupItem value="center" aria-label="居中">
        <AlignCenterIcon />
        居中
      </ToggleGroupItem>
      <ToggleGroupItem value="right" aria-label="右对齐">
        <AlignRightIcon />
        右对齐
      </ToggleGroupItem>
    </ToggleGroup>

    <div class="flex flex-col items-center gap-2">
      <ToggleGroup v-model="formats" type="multiple" size="sm" variant="outline" :spacing="1">
        <ToggleGroupItem value="bold" aria-label="加粗">
          <BoldIcon />
          Bold
        </ToggleGroupItem>
        <ToggleGroupItem value="italic" aria-label="斜体">
          <ItalicIcon />
          Italic
        </ToggleGroupItem>
        <ToggleGroupItem value="underline" aria-label="下划线">
          <UnderlineIcon />
          Underline
        </ToggleGroupItem>
      </ToggleGroup>
      <span class="text-muted-foreground text-[11px]">
        多选 · <span class="text-foreground font-mono">{{ formats.join(', ') || '无' }}</span>
      </span>
    </div>
  </div>
</template>
