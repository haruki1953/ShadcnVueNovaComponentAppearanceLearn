<script setup lang="ts">
import { parseDate } from '@internationalized/date'
import { ref } from 'vue'
import { RangeCalendar } from '@/components/ui/range-calendar'

// 同 CalendarDemo：避开两份 @internationalized/date 声明之间的名义类型冲突。
const range = ref<any>({
  start: parseDate('2026-12-08'),
  end: parseDate('2026-12-14'),
})
</script>

<template>
  <div class="flex w-full flex-col items-center gap-3">
    <RangeCalendar
      v-model="range"
      locale="zh-CN"
      :number-of-months="1"
      class="ring-foreground/10 bg-card rounded-xl shadow-sm ring-1"
    />
    <p class="text-muted-foreground text-xs">
      已选区间
      <span class="text-foreground font-mono">{{ String(range.start) }}</span>
      <span class="mx-1 opacity-60">→</span>
      <span class="text-foreground font-mono">{{ String(range.end) }}</span>
      <span class="mx-1.5 opacity-50">·</span>
      再次点击可重新选择
    </p>
  </div>
</template>
