<script setup lang="ts">
import { CircleCheckIcon, TriangleAlertIcon } from '@lucide/vue'
import { Alert, AlertAction, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
</script>

<template>
  <div class="flex w-full max-w-md flex-col gap-3">
    <Alert class="bg-background/80 pr-20">
      <CircleCheckIcon />
      <AlertTitle>新版本已就绪</AlertTitle>
      <AlertDescription>
        shadcn-vue 2.9 新增了 Attachment、Bubble、Trace 等对话类组件。
      </AlertDescription>
      <AlertAction>
        <Button variant="outline" size="xs">查看更新</Button>
      </AlertAction>
    </Alert>

    <Alert variant="destructive" class="bg-background/80">
      <TriangleAlertIcon />
      <AlertTitle>删除后无法恢复</AlertTitle>
      <AlertDescription>
        该操作会永久移除工作区以及其中的全部组件配置，请先确认已经备份。
      </AlertDescription>
    </Alert>

    <p class="text-muted-foreground text-center text-xs">
      <code class="text-foreground font-mono">default</code> 与
      <code class="text-foreground font-mono">destructive</code> 两种语气；图标继承文字颜色并自动缩放为 16px。
    </p>
  </div>
</template>
