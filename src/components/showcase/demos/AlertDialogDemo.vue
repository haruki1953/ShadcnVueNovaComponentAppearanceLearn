<script setup lang="ts">
import { Trash2Icon, TriangleAlertIcon } from '@lucide/vue'
import { toast } from 'vue-sonner'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import { Button } from '@/components/ui/button'

function confirmDelete() {
  toast.success('示例工作区已删除', { description: '这只是演示，不会影响当前页面。' })
}
</script>

<template>
  <div class="flex w-full max-w-md flex-col items-center gap-4">
    <AlertDialog>
      <AlertDialogTrigger as-child>
        <Button variant="destructive">
          <Trash2Icon />
          删除工作区
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogMedia class="bg-destructive/10 text-destructive">
            <TriangleAlertIcon />
          </AlertDialogMedia>
          <AlertDialogTitle>确定删除这个工作区？</AlertDialogTitle>
          <AlertDialogDescription>
            删除后，工作区里的 68 个组件配置与源码副本都会被永久移除，此操作不可撤销。
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>取消</AlertDialogCancel>
          <AlertDialogAction variant="destructive" @click="confirmDelete">
            确认删除
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>

    <p class="text-muted-foreground max-w-xs text-center text-xs leading-relaxed">
      点击按钮弹出强确认框。它不能通过点击遮罩或按 Esc 关闭，必须明确选择「取消」或「确认」。
    </p>
  </div>
</template>
