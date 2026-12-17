<script setup lang="ts">
import { ref } from 'vue'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { Switch } from '@/components/ui/switch'

const notifications = ref(true)
const autoSave = ref(false)
const beta = ref(true)
</script>

<template>
  <div class="w-full max-w-sm">
    <div class="flex items-center justify-between gap-6 py-2.5">
      <div class="min-w-0">
        <Label for="switch-demo-notify" class="text-sm">发布通知</Label>
        <p class="text-muted-foreground mt-1 text-xs">有新组件发布时提醒我</p>
      </div>
      <Switch id="switch-demo-notify" v-model="notifications" />
    </div>

    <Separator />

    <div class="flex items-center justify-between gap-6 py-2.5">
      <div class="min-w-0">
        <Label for="switch-demo-autosave" class="text-sm">自动保存</Label>
        <p class="text-muted-foreground mt-1 text-xs">修改后立即写入本地草稿</p>
      </div>
      <Switch id="switch-demo-autosave" v-model="autoSave" size="sm" />
    </div>

    <Separator />

    <div class="flex items-center justify-between gap-6 py-2.5">
      <div class="min-w-0">
        <Label for="switch-demo-beta" class="text-sm">实验性功能</Label>
        <p class="text-muted-foreground mt-1 text-xs">提前体验还在打磨中的组件</p>
      </div>
      <Switch id="switch-demo-beta" v-model="beta" />
    </div>

    <Separator />

    <div class="flex items-center justify-between gap-6 py-2.5 opacity-55">
      <div class="min-w-0">
        <Label for="switch-demo-disabled" class="text-sm">企业策略</Label>
        <p class="text-muted-foreground mt-1 text-xs">由管理员统一配置，不可修改</p>
      </div>
      <Switch id="switch-demo-disabled" disabled />
    </div>

    <p class="text-muted-foreground mt-3 text-center text-xs">
      默认尺寸 32 × 18.4px，sm 尺寸 24 × 14px · 圆点带平滑位移
    </p>
  </div>
</template>
