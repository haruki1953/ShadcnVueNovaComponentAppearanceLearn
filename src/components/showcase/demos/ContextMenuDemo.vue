<script setup lang="ts">
import { CopyIcon, EyeIcon, FolderOpenIcon, PencilIcon, ScissorsIcon, Trash2Icon } from '@lucide/vue'
import { ref } from 'vue'
import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from '@/components/ui/context-menu'

const showGrid = ref<boolean | 'indeterminate'>(true)
const lastAction = ref('还没有选择操作')
</script>

<template>
  <div class="flex w-full max-w-sm flex-col items-center gap-3">
    <ContextMenu>
      <ContextMenuTrigger
        class="bg-background/70 ring-foreground/10 flex h-36 w-full cursor-context-menu flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-border text-sm transition-colors select-none hover:bg-muted/40 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
      >
        <span class="bg-muted flex size-9 items-center justify-center rounded-lg">
          <FolderOpenIcon class="size-4.5" />
        </span>
        <span class="font-medium">在此区域内点击右键</span>
        <span class="text-muted-foreground text-xs">弹出上下文菜单</span>
      </ContextMenuTrigger>

      <ContextMenuContent class="w-52">
        <ContextMenuLabel>卡片操作</ContextMenuLabel>
        <ContextMenuSeparator />
        <ContextMenuItem @select="lastAction = '查看源码'">
          <EyeIcon />
          查看源码
        </ContextMenuItem>
        <ContextMenuItem @select="lastAction = '复制源码'">
          <CopyIcon />
          复制源码
          <ContextMenuShortcut>⌘C</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem @select="lastAction = '重命名'">
          <PencilIcon />
          重命名
          <ContextMenuShortcut>F2</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem @select="lastAction = '剪切'">
          <ScissorsIcon />
          剪切
          <ContextMenuShortcut>⌘X</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuCheckboxItem v-model="showGrid">
          显示网格背景
        </ContextMenuCheckboxItem>
        <ContextMenuSub>
          <ContextMenuSubTrigger>移动到分组</ContextMenuSubTrigger>
          <ContextMenuSubContent class="w-40">
            <ContextMenuItem @select="lastAction = '移动到 基础元素'">基础元素</ContextMenuItem>
            <ContextMenuItem @select="lastAction = '移动到 表单选择'">表单选择</ContextMenuItem>
            <ContextMenuItem @select="lastAction = '移动到 浮层导航'">浮层导航</ContextMenuItem>
          </ContextMenuSubContent>
        </ContextMenuSub>
        <ContextMenuSeparator />
        <ContextMenuItem class="text-destructive focus:text-destructive" @select="lastAction = '删除（示例）'">
          <Trash2Icon />
          删除卡片
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>

    <p class="text-muted-foreground text-xs">
      最近操作：<span class="text-foreground font-medium">{{ lastAction }}</span>
    </p>
  </div>
</template>
