<script setup lang="ts">
import {
  DownloadIcon,
  FilePlusIcon,
  HelpCircleIcon,
  KeyboardIcon,
  LayoutGridIcon,
  Redo2Icon,
  Undo2Icon,
} from '@lucide/vue'
import { ref } from 'vue'
import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
} from '@/components/ui/menubar'

const showGrid = ref<boolean | 'indeterminate'>(true)
const zoom = ref('100')
const lastAction = ref('还没有选择菜单项')
</script>

<template>
  <div class="flex w-full max-w-lg flex-col items-center gap-4">
    <Menubar class="bg-background/80 shadow-xs">
      <MenubarMenu>
        <MenubarTrigger>文件</MenubarTrigger>
        <MenubarContent class="w-48">
          <MenubarItem @select="lastAction = '新建标签页'">
            <FilePlusIcon />
            新建标签页
            <MenubarShortcut>⌘T</MenubarShortcut>
          </MenubarItem>
          <MenubarItem @select="lastAction = '新建窗口'">
            新建窗口
            <MenubarShortcut>⇧⌘N</MenubarShortcut>
          </MenubarItem>
          <MenubarSeparator />
          <MenubarSub>
            <MenubarSubTrigger>
              <DownloadIcon />
              导出为
            </MenubarSubTrigger>
            <MenubarSubContent class="w-36">
              <MenubarItem @select="lastAction = '导出为 PNG'">PNG 图片</MenubarItem>
              <MenubarItem @select="lastAction = '导出为 SVG'">SVG 矢量图</MenubarItem>
              <MenubarItem @select="lastAction = '导出为 PDF'">PDF 文档</MenubarItem>
            </MenubarSubContent>
          </MenubarSub>
          <MenubarSeparator />
          <MenubarItem @select="lastAction = '关闭标签页'">
            关闭标签页
            <MenubarShortcut>⌘W</MenubarShortcut>
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>

      <MenubarMenu>
        <MenubarTrigger>编辑</MenubarTrigger>
        <MenubarContent class="w-44">
          <MenubarItem @select="lastAction = '撤销'">
            <Undo2Icon />
            撤销
            <MenubarShortcut>⌘Z</MenubarShortcut>
          </MenubarItem>
          <MenubarItem @select="lastAction = '重做'">
            <Redo2Icon />
            重做
            <MenubarShortcut>⇧⌘Z</MenubarShortcut>
          </MenubarItem>
          <MenubarSeparator />
          <MenubarCheckboxItem v-model="showGrid">
            <LayoutGridIcon />
            显示画布网格
          </MenubarCheckboxItem>
          <MenubarSeparator />
          <MenubarSub>
            <MenubarSubTrigger>缩放比例</MenubarSubTrigger>
            <MenubarSubContent class="w-32">
              <MenubarRadioGroup v-model="zoom">
                <MenubarRadioItem value="75">75%</MenubarRadioItem>
                <MenubarRadioItem value="100">100%</MenubarRadioItem>
                <MenubarRadioItem value="125">125%</MenubarRadioItem>
                <MenubarRadioItem value="150">150%</MenubarRadioItem>
              </MenubarRadioGroup>
            </MenubarSubContent>
          </MenubarSub>
        </MenubarContent>
      </MenubarMenu>

      <MenubarMenu>
        <MenubarTrigger>帮助</MenubarTrigger>
        <MenubarContent class="w-44">
          <MenubarItem @select="lastAction = '查看快捷键'">
            <KeyboardIcon />
            快捷键参考
          </MenubarItem>
          <MenubarItem @select="lastAction = '打开文档'">
            <HelpCircleIcon />
            使用文档
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>

    <div class="bg-background/75 ring-foreground/10 flex w-full items-center justify-between gap-4 rounded-xl px-4 py-3 text-xs ring-1">
      <span class="text-muted-foreground truncate">
        最近操作：<span class="text-foreground font-medium">{{ lastAction }}</span>
      </span>
      <span class="text-muted-foreground shrink-0 font-mono">
        网格 {{ showGrid ? '开' : '关' }} · {{ zoom }}%
      </span>
    </div>

    <p class="text-muted-foreground text-center text-xs">
      桌面应用风格的菜单栏 · 点击菜单后可用 ← → 在菜单间切换
    </p>
  </div>
</template>
