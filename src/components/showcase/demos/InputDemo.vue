<script setup lang="ts">
import { ref } from 'vue'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'

const email = ref('')
</script>

<template>
  <div class="w-full max-w-sm space-y-4">
    <div class="grid gap-1.5">
      <Label for="input-demo-email">邮箱地址</Label>
      <Input
        id="input-demo-email"
        v-model="email"
        type="email"
        placeholder="you@example.com"
        autocomplete="off"
      />
      <p class="text-muted-foreground text-xs">
        可输入 · 当前值：<span class="text-foreground font-mono">{{ email || '（空）' }}</span>
      </p>
    </div>

    <div class="grid gap-1.5">
      <Label for="input-demo-name">显示名称</Label>
      <Input id="input-demo-name" default-value="Nova 设计师" />
    </div>

    <div class="grid grid-cols-2 gap-3">
      <div class="grid gap-1.5">
        <Label for="input-demo-invalid">无效状态</Label>
        <Input id="input-demo-invalid" aria-invalid="true" default-value="not-an-email" />
        <p class="text-destructive text-xs">请输入有效的邮箱地址</p>
      </div>
      <div class="grid gap-1.5">
        <Label for="input-demo-disabled" class="opacity-60">禁用状态</Label>
        <Input id="input-demo-disabled" disabled placeholder="不可编辑" />
        <p class="text-muted-foreground text-xs">disabled</p>
      </div>
    </div>
  </div>
</template>
