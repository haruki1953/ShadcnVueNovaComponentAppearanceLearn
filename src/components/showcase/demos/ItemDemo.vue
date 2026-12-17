<script setup lang="ts">
import { BellIcon, ChevronRightIcon, ShieldCheckIcon } from '@lucide/vue'
import { ref } from 'vue'
import { Button } from '@/components/ui/button'
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from '@/components/ui/item'
import { Switch } from '@/components/ui/switch'

const twoFactor = ref(true)
const updates = ref(false)
</script>

<template>
  <ItemGroup class="w-full max-w-md gap-3">
    <Item variant="outline" class="bg-background/70">
      <ItemMedia variant="icon">
        <ShieldCheckIcon />
      </ItemMedia>
      <ItemContent>
        <ItemTitle>双重验证</ItemTitle>
        <ItemDescription>登录时额外输入动态验证码</ItemDescription>
      </ItemContent>
      <ItemActions>
        <Switch v-model="twoFactor" aria-label="切换双重验证" />
      </ItemActions>
    </Item>

    <Item variant="outline" class="bg-background/70">
      <ItemMedia variant="image">
        <img src="/images/cover-4.svg" alt="植物插画">
      </ItemMedia>
      <ItemContent>
        <ItemTitle>Nova 设计系统</ItemTitle>
        <ItemDescription>12 个组件 · 刚刚更新</ItemDescription>
      </ItemContent>
      <ItemActions>
        <Button variant="ghost" size="icon-sm" aria-label="查看 Nova 设计系统">
          <ChevronRightIcon />
        </Button>
      </ItemActions>
    </Item>

    <Item variant="muted">
      <ItemMedia variant="icon">
        <BellIcon />
      </ItemMedia>
      <ItemContent>
        <ItemTitle>发布通知</ItemTitle>
        <ItemDescription>仅在组件更新时提醒，不发送营销邮件</ItemDescription>
      </ItemContent>
      <ItemActions>
        <Switch v-model="updates" size="sm" aria-label="切换发布通知" />
      </ItemActions>
    </Item>
  </ItemGroup>
</template>
