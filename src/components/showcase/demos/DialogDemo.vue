<script setup lang="ts">
import { UserPenIcon } from '@lucide/vue'
import { toast } from 'vue-sonner'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'

function save() {
  toast.success('资料已保存', { description: '显示名称与简介已更新。' })
}
</script>

<template>
  <div class="flex w-full max-w-md flex-col items-center gap-4">
    <Dialog>
      <DialogTrigger as-child>
        <Button variant="outline">
          <UserPenIcon />
          编辑个人资料
        </Button>
      </DialogTrigger>
      <DialogContent class="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>编辑个人资料</DialogTitle>
          <DialogDescription>
            修改显示名称和简介，点击保存后立即生效。按 Esc 或点击遮罩可以关闭。
          </DialogDescription>
        </DialogHeader>

        <div class="grid gap-4 py-1">
          <div class="grid gap-1.5">
            <Label for="dialog-demo-name">显示名称</Label>
            <Input id="dialog-demo-name" default-value="Nova 设计师" />
          </div>
          <div class="grid gap-1.5">
            <Label for="dialog-demo-bio">个人简介</Label>
            <Textarea id="dialog-demo-bio" class="min-h-20" placeholder="用一句话介绍你自己…" />
          </div>
        </div>

        <DialogFooter>
          <DialogClose as-child>
            <Button variant="outline">取消</Button>
          </DialogClose>
          <DialogClose as-child>
            <Button @click="save">保存修改</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>

    <p class="text-muted-foreground text-center text-xs leading-relaxed">
      标准模态对话框：由遮罩、标题、描述、表单内容与页脚操作组成，
      带焦点陷阱与关闭后焦点归还。
    </p>
  </div>
</template>
