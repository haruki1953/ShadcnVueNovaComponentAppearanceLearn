<script setup lang="ts">
import { PanelRightOpenIcon } from '@lucide/vue'
import { ref } from 'vue'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { Switch } from '@/components/ui/switch'

const autoSave = ref(true)
const reduceMotion = ref(false)
</script>

<template>
  <div class="flex w-full max-w-md flex-col items-center gap-4">
    <Sheet>
      <SheetTrigger as-child>
        <Button variant="outline">
          <PanelRightOpenIcon />
          打开侧边面板
        </Button>
      </SheetTrigger>
      <SheetContent side="right" class="flex flex-col">
        <SheetHeader class="border-b px-5 py-4">
          <SheetTitle>快速设置</SheetTitle>
          <SheetDescription>
            从屏幕右侧滑出的面板，适合放筛选、详情或编辑表单。
          </SheetDescription>
        </SheetHeader>

        <div class="nice-scroll flex-1 space-y-5 overflow-y-auto px-5 py-1">
          <div class="grid gap-2">
            <Label for="sheet-demo-workspace">工作区名称</Label>
            <Input id="sheet-demo-workspace" default-value="Nova 组件图鉴" />
            <p class="text-muted-foreground text-xs">显示在侧边栏顶部与页面标题里。</p>
          </div>

          <Separator />

          <div class="flex items-center justify-between gap-4">
            <div class="min-w-0">
              <Label for="sheet-demo-autosave" class="text-sm">自动保存草稿</Label>
              <p class="text-muted-foreground mt-1 text-xs">编辑面板内容时实时写入本地。</p>
            </div>
            <Switch id="sheet-demo-autosave" v-model="autoSave" />
          </div>

          <div class="flex items-center justify-between gap-4">
            <div class="min-w-0">
              <Label for="sheet-demo-motion" class="text-sm">减少动效</Label>
              <p class="text-muted-foreground mt-1 text-xs">关闭面板与弹窗的滑动过渡。</p>
            </div>
            <Switch id="sheet-demo-motion" v-model="reduceMotion" />
          </div>
        </div>

        <SheetFooter class="border-t px-5 py-4">
          <SheetClose as-child>
            <Button variant="outline" class="flex-1">取消</Button>
          </SheetClose>
          <SheetClose as-child>
            <Button class="flex-1">保存设置</Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>

    <p class="text-muted-foreground text-center text-xs leading-relaxed">
      Sheet 与 Dialog 同源，但从屏幕边缘滑入，适合不打断主流程的辅助任务；
      支持四个方向，示例为右侧。
    </p>
  </div>
</template>
