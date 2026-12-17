<script setup lang="ts">
import { ref } from 'vue'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'

const plans = [
  { value: 'starter', title: '入门版', description: '适合个人项目，包含基础组件与主题。', price: '免费' },
  { value: 'pro', title: '专业版', description: '团队协作、源码访问与优先支持。', price: '¥39 / 月' },
  { value: 'team', title: '团队版', description: '无限成员、私有组件库与审计日志。', price: '¥99 / 月' },
]

const plan = ref('pro')
</script>

<template>
  <div class="w-full max-w-sm space-y-3">
    <RadioGroup v-model="plan" class="gap-3">
      <Label
        v-for="item in plans"
        :key="item.value"
        :for="`radio-demo-${item.value}`"
        :class="[
          'flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition-colors',
          plan === item.value
            ? 'border-primary/40 bg-muted/60'
            : 'border-border hover:bg-muted/35',
        ]"
      >
        <RadioGroupItem :id="`radio-demo-${item.value}`" :value="item.value" class="mt-0.5" />
        <span class="flex min-w-0 flex-1 flex-col gap-0.5">
          <span class="flex items-center justify-between gap-2">
            <span class="text-sm font-medium">{{ item.title }}</span>
            <span class="text-muted-foreground font-mono text-xs font-normal">{{ item.price }}</span>
          </span>
          <span class="text-muted-foreground text-xs leading-relaxed font-normal">
            {{ item.description }}
          </span>
        </span>
      </Label>
    </RadioGroup>

    <p class="text-muted-foreground pt-1 text-center text-xs">
      当前方案：<span class="text-foreground font-mono">{{ plan }}</span>
    </p>
  </div>
</template>
