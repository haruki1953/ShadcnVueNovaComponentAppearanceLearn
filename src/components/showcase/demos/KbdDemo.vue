<script setup lang="ts">
import { Kbd, KbdGroup } from '@/components/ui/kbd'
</script>

<template>
  <div class="flex w-full max-w-sm flex-col gap-5">
    <div class="flex items-center justify-between gap-4 text-sm">
      <span class="text-muted-foreground">打开命令面板</span>
      <KbdGroup>
        <Kbd>⌘</Kbd>
        <Kbd>K</Kbd>
      </KbdGroup>
    </div>

    <div class="flex items-center justify-between gap-4 text-sm">
      <span class="text-muted-foreground">切换侧边栏</span>
      <KbdGroup>
        <Kbd>Ctrl</Kbd>
        <Kbd>B</Kbd>
      </KbdGroup>
    </div>

    <div class="flex items-center justify-between gap-4 text-sm">
      <span class="text-muted-foreground">保存当前修改</span>
      <KbdGroup>
        <Kbd>Ctrl</Kbd>
        <Kbd>Shift</Kbd>
        <Kbd>S</Kbd>
      </KbdGroup>
    </div>

    <div class="bg-border/70 h-px w-full" />

    <div class="flex flex-wrap items-center justify-center gap-2.5">
      <KbdGroup>
        <Kbd>Esc</Kbd>
      </KbdGroup>
      <KbdGroup>
        <Kbd>Enter</Kbd>
      </KbdGroup>
      <KbdGroup>
        <Kbd>↑</Kbd>
        <Kbd>↓</Kbd>
      </KbdGroup>
      <KbdGroup>
        <Kbd>⌘</Kbd>
        <Kbd>⌥</Kbd>
        <Kbd>Space</Kbd>
      </KbdGroup>
    </div>

    <p class="text-muted-foreground text-center text-xs">
      等宽字体、细描边、底部投影，支持单键或 KbdGroup 组合键。
    </p>
  </div>
</template>
