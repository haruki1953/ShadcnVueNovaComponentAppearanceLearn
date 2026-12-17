<script setup lang="ts">
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
</script>

<template>
  <div class="w-full max-w-sm space-y-4">
    <div class="grid gap-1.5">
      <Label for="textarea-demo-desc">项目说明</Label>
      <Textarea
        id="textarea-demo-desc"
        placeholder="用一两句话描述这个项目…"
        class="min-h-24"
      />
      <p class="text-muted-foreground text-xs">支持多行输入，可拖动右下角调整高度。</p>
    </div>

    <div class="grid gap-1.5">
      <Label for="textarea-demo-invalid">无效状态</Label>
      <Textarea
        id="textarea-demo-invalid"
        aria-invalid="true"
        default-value="内容包含不支持的字符 #@!"
        class="min-h-20"
      />
    </div>

    <div class="grid gap-1.5">
      <Label for="textarea-demo-disabled" class="opacity-60">禁用状态</Label>
      <Textarea id="textarea-demo-disabled" disabled placeholder="不可编辑" class="min-h-16" />
    </div>
  </div>
</template>
