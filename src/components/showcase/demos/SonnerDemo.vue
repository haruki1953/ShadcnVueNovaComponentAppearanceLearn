<script setup lang="ts">
import { BellRingIcon, CircleCheckIcon, InfoIcon, TriangleAlertIcon } from '@lucide/vue'
import { toast } from 'vue-sonner'
import { Button } from '@/components/ui/button'

function showDefault() {
  toast('已复制到剪贴板', {
    description: '组件源码已经准备好，可以粘贴到项目里。',
  })
}

function showSuccess() {
  toast.success('保存成功', {
    description: '你的偏好设置已更新。',
  })
}

function showError() {
  toast.error('上传失败', {
    description: '文件超过 10 MB 限制，请压缩后重试。',
  })
}

function showAction() {
  toast('已归档该组件', {
    description: '归档后可在 30 天内恢复。',
    action: {
      label: '撤销',
      onClick: () => toast.success('已恢复组件'),
    },
  })
}
</script>

<template>
  <div class="flex w-full max-w-md flex-col items-center gap-5">
    <div class="grid w-full grid-cols-2 gap-2.5">
      <Button variant="outline" size="sm" class="justify-start gap-2" @click="showDefault">
        <BellRingIcon />
        默认通知
      </Button>
      <Button variant="outline" size="sm" class="justify-start gap-2" @click="showSuccess">
        <CircleCheckIcon />
        成功通知
      </Button>
      <Button variant="outline" size="sm" class="justify-start gap-2" @click="showError">
        <TriangleAlertIcon />
        错误通知
      </Button>
      <Button variant="outline" size="sm" class="justify-start gap-2" @click="showAction">
        <InfoIcon />
        带操作按钮
      </Button>
    </div>

    <div class="bg-background/70 ring-foreground/10 w-full rounded-xl p-3.5 text-xs shadow-xs ring-1">
      <p class="text-muted-foreground mb-2 text-[10px] font-semibold tracking-[0.16em] uppercase">预览效果</p>
      <div class="bg-popover text-popover-foreground ring-foreground/10 flex items-start gap-2.5 rounded-xl p-3 shadow-md ring-1">
        <CircleCheckIcon class="mt-0.5 size-4 shrink-0" />
        <div class="min-w-0 flex-1">
          <p class="text-sm font-medium">保存成功</p>
          <p class="text-muted-foreground mt-0.5 text-xs">你的偏好设置已更新。</p>
        </div>
        <span class="text-muted-foreground font-mono text-[10px]">现在</span>
      </div>
      <p class="text-muted-foreground mt-3 text-xs leading-relaxed">
        点击上方按钮，真正的 Toast 会出现在页面右下角；最多同时堆叠 3 条，可悬停展开。
      </p>
    </div>
  </div>
</template>
