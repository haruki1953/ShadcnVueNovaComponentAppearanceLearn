<script setup lang="ts">
import {
  BookmarkIcon,
  ChevronDownIcon,
  CreditCardIcon,
  LogOutIcon,
  SettingsIcon,
  Share2Icon,
  UserIcon,
} from '@lucide/vue'
import { ref } from 'vue'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

const bookmarks = ref<boolean | 'indeterminate'>(true)
const theme = ref('system')
const lastAction = ref('还没有选择菜单项')
const themeLabels: Record<string, string> = { light: '浅色', dark: '深色', system: '跟随系统' }
</script>

<template>
  <div class="flex w-full max-w-md flex-col items-center gap-4">
    <DropdownMenu>
      <DropdownMenuTrigger as-child>
        <Button variant="outline" class="gap-1.5">
          打开下拉菜单
          <ChevronDownIcon class="opacity-60" />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent class="w-56" align="start">
        <DropdownMenuLabel>我的工作区</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem @select="lastAction = '个人资料'">
            <UserIcon />
            个人资料
            <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem @select="lastAction = '账单与付款'">
            <CreditCardIcon />
            账单与付款
            <DropdownMenuShortcut>⌘B</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem @select="lastAction = '偏好设置'">
            <SettingsIcon />
            偏好设置
            <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
          </DropdownMenuItem>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />
        <DropdownMenuCheckboxItem v-model="bookmarks">
          <BookmarkIcon />
          显示书签栏
        </DropdownMenuCheckboxItem>

        <DropdownMenuSeparator />
        <DropdownMenuLabel class="text-muted-foreground text-xs font-normal">主题</DropdownMenuLabel>
        <DropdownMenuRadioGroup v-model="theme">
          <DropdownMenuRadioItem value="light">浅色</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="dark">深色</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="system">跟随系统</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>

        <DropdownMenuSeparator />
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>
            <Share2Icon />
            导出与分享
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent class="w-44">
            <DropdownMenuItem @select="lastAction = '导出 PNG'">导出为 PNG</DropdownMenuItem>
            <DropdownMenuItem @select="lastAction = '复制链接'">复制页面链接</DropdownMenuItem>
            <DropdownMenuItem @select="lastAction = '生成嵌入代码'">生成嵌入代码</DropdownMenuItem>
          </DropdownMenuSubContent>
        </DropdownMenuSub>

        <DropdownMenuSeparator />
        <DropdownMenuItem class="text-destructive focus:text-destructive" @select="lastAction = '退出登录（示例）'">
          <LogOutIcon />
          退出登录
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>

    <div class="text-muted-foreground flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs">
      <span>最近操作：<span class="text-foreground font-medium">{{ lastAction }}</span></span>
      <span class="opacity-40">·</span>
      <span>主题：<span class="text-foreground font-mono">{{ themeLabels[theme] }}</span></span>
      <span class="opacity-40">·</span>
      <span>书签栏：<span class="text-foreground font-mono">{{ bookmarks ? '开' : '关' }}</span></span>
    </div>
  </div>
</template>
