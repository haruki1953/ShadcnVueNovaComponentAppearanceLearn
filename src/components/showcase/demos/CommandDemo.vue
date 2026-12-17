<script setup lang="ts">
import {
  CalculatorIcon,
  CalendarIcon,
  CreditCardIcon,
  SettingsIcon,
  SmileIcon,
  UserIcon,
} from '@lucide/vue'
import { ref } from 'vue'
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from '@/components/ui/command'

const lastAction = ref('尚未选择命令')
</script>

<template>
  <div class="flex w-full flex-col items-center gap-3">
    <Command class="bg-background/85 ring-foreground/10 w-full max-w-md rounded-xl shadow-md ring-1">
      <CommandInput placeholder="输入命令或搜索组件…" />
      <CommandList>
        <CommandEmpty>没有找到匹配的命令</CommandEmpty>
        <CommandGroup heading="快捷操作">
          <CommandItem value="calendar 日历" @select="lastAction = '打开日历'">
            <CalendarIcon />
            <span>打开日历</span>
          </CommandItem>
          <CommandItem value="emoji 表情" @select="lastAction = '搜索表情'">
            <SmileIcon />
            <span>搜索表情</span>
          </CommandItem>
          <CommandItem value="calculator 计算器" disabled>
            <CalculatorIcon />
            <span>打开计算器（禁用）</span>
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="设置">
          <CommandItem value="profile 个人资料" @select="lastAction = '个人资料'">
            <UserIcon />
            <span>个人资料</span>
            <CommandShortcut>⌘P</CommandShortcut>
          </CommandItem>
          <CommandItem value="billing 账单" @select="lastAction = '账单与付款'">
            <CreditCardIcon />
            <span>账单与付款</span>
            <CommandShortcut>⌘B</CommandShortcut>
          </CommandItem>
          <CommandItem value="settings 偏好设置" @select="lastAction = '偏好设置'">
            <SettingsIcon />
            <span>偏好设置</span>
            <CommandShortcut>⌘S</CommandShortcut>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>

    <p class="text-muted-foreground text-xs">
      输入关键词可实时过滤 · 最近选择：<span class="text-foreground font-medium">{{ lastAction }}</span>
    </p>
  </div>
</template>
