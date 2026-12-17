<script setup lang="ts">
import { ref } from 'vue'
import { Label } from '@/components/ui/label'
import { Slider } from '@/components/ui/slider'

const volume = ref([64])
const price = ref([20, 80])
</script>

<template>
  <div class="w-full max-w-sm space-y-8">
    <div class="space-y-3.5">
      <div class="flex items-center justify-between">
        <Label for="slider-demo-volume">音量</Label>
        <span class="text-muted-foreground font-mono text-xs tabular-nums">{{ volume[0] }}%</span>
      </div>
      <Slider id="slider-demo-volume" v-model="volume" :min="0" :max="100" :step="1" />
    </div>

    <div class="space-y-3.5">
      <div class="flex items-center justify-between">
        <Label for="slider-demo-price">价格区间</Label>
        <span class="text-muted-foreground font-mono text-xs tabular-nums">
          ¥{{ price[0] }} – ¥{{ price[1] }}
        </span>
      </div>
      <Slider id="slider-demo-price" v-model="price" :min="0" :max="100" :step="5" />
    </div>

    <div class="space-y-3.5 opacity-60">
      <div class="flex items-center justify-between">
        <Label>禁用状态</Label>
        <span class="text-muted-foreground font-mono text-xs">35%</span>
      </div>
      <Slider :model-value="[35]" disabled aria-label="禁用滑块" />
    </div>

    <p class="text-muted-foreground text-center text-xs">
      拖动圆形滑块试试 · 支持键盘 ← → 步进
    </p>
  </div>
</template>
