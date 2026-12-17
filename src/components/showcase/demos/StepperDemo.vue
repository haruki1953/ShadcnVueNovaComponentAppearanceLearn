<script setup lang="ts">
import { ref } from 'vue'
import { Button } from '@/components/ui/button'
import {
  Stepper,
  StepperDescription,
  StepperIndicator,
  StepperItem,
  StepperSeparator,
  StepperTitle,
  StepperTrigger,
} from '@/components/ui/stepper'

const steps = [
  { step: 1, title: '浏览组件', description: '逐个查看 Nova 外观', detail: '在单页图鉴里滚动或搜索，点击任意组件的「查看源码」可以读到实现。' },
  { step: 2, title: '调整主题', description: '浅色 / 深色切换', detail: '右上角切换浅色与深色，所有组件都只使用语义色变量，因此会一起变化。' },
  { step: 3, title: '复制源码', description: '粘贴到你的项目', detail: '源码与官方 reka-nova 注册表一致，按目录复制到 src/components/ui，即可与 Button、Card、Dialog 组合成完整界面。' },
]

const step = ref(2)
</script>

<template>
  <div class="flex w-full max-w-xl flex-col gap-5">
    <Stepper v-model="step" class="w-full items-center gap-2">
      <StepperItem
        v-for="(item, index) in steps"
        :key="item.step"
        :step="item.step"
        :class="index < steps.length - 1 ? 'flex-1' : ''"
      >
        <StepperTrigger class="flex-row items-center gap-2.5 p-0 text-left">
          <StepperIndicator class="size-8 shrink-0 text-xs font-medium">
            {{ item.step }}
          </StepperIndicator>
          <span class="hidden flex-col items-start sm:flex">
            <StepperTitle class="text-[13px]">{{ item.title }}</StepperTitle>
            <StepperDescription>{{ item.description }}</StepperDescription>
          </span>
        </StepperTrigger>
        <StepperSeparator
          v-if="index < steps.length - 1"
          class="mx-1.5 h-0.5 min-w-4 flex-1 rounded-full"
        />
      </StepperItem>
    </Stepper>

    <div class="bg-background/80 ring-foreground/10 w-full rounded-xl p-4 shadow-xs ring-1">
      <div class="flex items-center justify-between gap-2">
        <div>
          <p class="text-sm font-medium">第 {{ step }} 步 · {{ steps[step - 1]?.title }}</p>
          <p class="text-muted-foreground mt-1.5 text-xs leading-relaxed">{{ steps[step - 1]?.detail }}</p>
        </div>
        <span class="text-muted-foreground shrink-0 font-mono text-[11px] tabular-nums">
          {{ step }} / {{ steps.length }}
        </span>
      </div>

      <div class="mt-4 flex items-center justify-between gap-2">
        <p class="text-muted-foreground hidden text-[11px] sm:block">点击上方步骤也可以直接切换</p>
        <div class="ml-auto flex gap-2">
          <Button variant="outline" size="sm" :disabled="step <= 1" @click="step -= 1">上一步</Button>
          <Button size="sm" :disabled="step >= steps.length" @click="step += 1">下一步</Button>
        </div>
      </div>
    </div>
  </div>
</template>
