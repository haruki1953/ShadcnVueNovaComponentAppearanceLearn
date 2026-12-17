<script setup lang="ts">
import { ref } from 'vue'
import { Label } from '@/components/ui/label'
import {
  NumberField,
  NumberFieldContent,
  NumberFieldDecrement,
  NumberFieldIncrement,
  NumberFieldInput,
} from '@/components/ui/number-field'

const quantity = ref(3)
</script>

<template>
  <div class="flex w-full flex-col items-center gap-5">
    <NumberField
      v-model="quantity"
      :min="0"
      :max="12"
      :step="1"
      class="w-48 gap-2"
    >
      <Label for="number-demo-input">组件数量</Label>
      <NumberFieldContent>
        <NumberFieldDecrement />
        <NumberFieldInput id="number-demo-input" />
        <NumberFieldIncrement />
      </NumberFieldContent>
    </NumberField>

    <div class="text-muted-foreground flex items-center gap-2 text-xs">
      <span>当前值</span>
      <span class="bg-muted text-foreground inline-flex h-6 min-w-8 items-center justify-center rounded-md px-2 font-mono font-medium">
        {{ quantity }}
      </span>
      <span>范围 0 – 12</span>
    </div>

    <p class="text-muted-foreground max-w-xs text-center text-xs leading-relaxed">
      点击左右按钮增减，或聚焦输入框后使用 ↑ ↓ 方向键；超出范围时按钮会自动禁用。
    </p>
  </div>
</template>
