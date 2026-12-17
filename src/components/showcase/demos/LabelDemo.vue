<script setup lang="ts">
import { ref } from 'vue'
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

const news = ref<boolean | 'indeterminate'>(true)
</script>

<template>
  <div class="w-full max-w-sm space-y-5">
    <div class="grid gap-2">
      <Label for="label-demo-workspace">
        工作区名称
        <span class="text-destructive">*</span>
      </Label>
      <Input id="label-demo-workspace" placeholder="例如：Nova 设计系统" />
      <p class="text-muted-foreground text-xs">
        点击标签文字，输入框会自动获得焦点。
      </p>
    </div>

    <div class="bg-border/70 h-px w-full" />

    <div class="flex items-center gap-2.5">
      <Checkbox id="label-demo-news" v-model="news" />
      <Label for="label-demo-news" class="font-normal">接收新组件发布通知</Label>
    </div>

    <div class="flex items-center gap-2.5 opacity-50">
      <Checkbox id="label-demo-disabled" disabled />
      <Label for="label-demo-disabled" class="font-normal">禁用状态（不可选择）</Label>
    </div>
  </div>
</template>
