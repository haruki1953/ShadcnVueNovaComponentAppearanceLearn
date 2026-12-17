<script setup lang="ts">
import { SlidersHorizontalIcon } from '@lucide/vue'
import { ref } from 'vue'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from '@/components/ui/popover'
import { Slider } from '@/components/ui/slider'

const open = ref(false)
const onlyNew = ref<boolean | 'indeterminate'>(true)
const stableOnly = ref<boolean | 'indeterminate'>(false)
const radius = ref([10])

function reset() {
  onlyNew.value = true
  stableOnly.value = false
  radius.value = [10]
}
</script>

<template>
  <div class="flex w-full max-w-md flex-col items-center gap-3">
    <Popover v-model:open="open">
      <PopoverTrigger as-child>
        <Button variant="outline" class="gap-1.5">
          <SlidersHorizontalIcon />
          筛选组件
        </Button>
      </PopoverTrigger>
      <PopoverContent align="center" class="w-80 p-4" :side-offset="8">
        <PopoverHeader>
          <PopoverTitle>筛选组件</PopoverTitle>
          <PopoverDescription>按更新时间与圆角大小缩小组件范围。</PopoverDescription>
        </PopoverHeader>

        <div class="mt-1 grid gap-3">
          <div class="flex items-center gap-2.5">
            <Checkbox id="popover-demo-new" v-model="onlyNew" />
            <Label for="popover-demo-new" class="font-normal">只看最近新增的组件</Label>
          </div>
          <div class="flex items-center gap-2.5">
            <Checkbox id="popover-demo-stable" v-model="stableOnly" />
            <Label for="popover-demo-stable" class="font-normal">隐藏实验性 API</Label>
          </div>
        </div>

        <div class="mt-1 space-y-2.5">
          <div class="flex items-center justify-between text-xs">
            <span class="font-medium">最小圆角</span>
            <span class="text-muted-foreground font-mono tabular-nums">{{ radius[0] }}px</span>
          </div>
          <Slider v-model="radius" :min="0" :max="20" :step="2" aria-label="最小圆角" />
        </div>

        <div class="mt-2 flex items-center justify-between gap-2">
          <Button variant="ghost" size="sm" @click="reset">重置</Button>
          <Button size="sm" @click="open = false">应用筛选</Button>
        </div>
      </PopoverContent>
    </Popover>

    <p class="text-muted-foreground text-center text-xs leading-relaxed">
      点击按钮打开浮层，可放置表单、滑块等任意内容；点击外部或按 Esc 关闭。
      <span class="text-foreground">已打开次数：{{ open ? '打开中' : '已关闭' }}</span>
    </p>
  </div>
</template>
