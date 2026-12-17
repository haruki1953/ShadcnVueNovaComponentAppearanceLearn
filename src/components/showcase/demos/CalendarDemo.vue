<script setup lang="ts">
import { parseDate } from '@internationalized/date'
import { computed, ref } from 'vue'
import { Calendar } from '@/components/ui/calendar'

// reka-ui 内部与顶层安装的 @internationalized/date 是两份同名声明，运行时结构一致但名义类型不互通；
// 这里用 any 让 v-model 推导通过，值为 parseDate 返回的 CalendarDate。
const value = ref<any>(parseDate('2026-12-17'))
const label = computed(() => (value.value ? String(value.value) : '未选择'))
</script>

<template>
  <div class="flex w-full flex-col items-center gap-3">
    <Calendar
      v-model="value"
      locale="zh-CN"
      :number-of-months="1"
      class="ring-foreground/10 bg-card rounded-xl shadow-sm ring-1"
    />
    <p class="text-muted-foreground text-xs">
      已选择 <span class="text-foreground font-mono">{{ label }}</span>
      <span class="mx-1.5 opacity-50">·</span>
      点击箭头切换月份
    </p>
  </div>
</template>
