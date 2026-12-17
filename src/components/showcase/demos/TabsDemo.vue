<script setup lang="ts">
import { BellIcon, BarChart3Icon, LayoutDashboardIcon, LockIcon, UserIcon } from '@lucide/vue'
import { ref } from 'vue'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

const mainTab = ref('overview')
const lineTab = ref('account')
</script>

<template>
  <div class="flex w-full max-w-sm flex-col gap-6">
    <Tabs v-model="mainTab" class="gap-3">
      <TabsList class="w-full">
        <TabsTrigger value="overview">
          <LayoutDashboardIcon />
          概览
        </TabsTrigger>
        <TabsTrigger value="analytics">
          <BarChart3Icon />
          分析
        </TabsTrigger>
        <TabsTrigger value="reports">
          <BellIcon />
          报告
        </TabsTrigger>
      </TabsList>

      <TabsContent value="overview" class="bg-background/75 ring-foreground/10 rounded-lg p-4 shadow-xs ring-1">
        <div class="flex items-center justify-between">
          <p class="font-medium">组件概览</p>
          <Badge variant="secondary" class="h-5 px-1.5 text-[10px]">default</Badge>
        </div>
        <p class="text-muted-foreground mt-1.5 text-xs leading-relaxed">
          分段样式：TabsList 铺一层 <code class="text-foreground font-mono">bg-muted</code>，
          当前触发器是带轻微阴影的白色小块。
        </p>
      </TabsContent>
      <TabsContent value="analytics" class="bg-background/75 ring-foreground/10 rounded-lg p-4 shadow-xs ring-1">
        <p class="font-medium">使用分析</p>
        <p class="text-muted-foreground mt-1.5 text-xs leading-relaxed">
          内容区通过 <code class="text-foreground font-mono">TabsContent</code> 切换，
          保留各自的状态，也可以用键盘 ← → 在选项间移动。
        </p>
      </TabsContent>
      <TabsContent value="reports" class="bg-background/75 ring-foreground/10 rounded-lg p-4 shadow-xs ring-1">
        <p class="font-medium">本周报告</p>
        <p class="text-muted-foreground mt-1.5 text-xs leading-relaxed">
          每个触发器都是真正的按钮，带正确的 <code class="text-foreground font-mono">role="tab"</code> 与选中状态。
        </p>
      </TabsContent>
    </Tabs>

    <div class="space-y-2.5">
      <p class="text-muted-foreground text-[10px] font-semibold tracking-[0.16em] uppercase">
        Line 变体 · 下划线指示器
      </p>
      <Tabs v-model="lineTab" class="gap-3">
        <TabsList variant="line" class="w-full border-b border-border/70 pb-1">
          <TabsTrigger value="account" class="px-4">
            <UserIcon />
            账户
          </TabsTrigger>
          <TabsTrigger value="security" class="px-4">
            <LockIcon />
            安全
          </TabsTrigger>
          <TabsTrigger value="notifications" class="px-4">
            <BellIcon />
            通知
          </TabsTrigger>
        </TabsList>
        <TabsContent value="account">
          <p class="text-muted-foreground text-xs leading-relaxed">
            <span class="text-foreground font-medium">账户设置</span>：修改头像、名称与默认工作区。
          </p>
        </TabsContent>
        <TabsContent value="security">
          <p class="text-muted-foreground text-xs leading-relaxed">
            <span class="text-foreground font-medium">安全设置</span>：管理登录设备、双重验证与恢复码。
          </p>
        </TabsContent>
        <TabsContent value="notifications">
          <p class="text-muted-foreground text-xs leading-relaxed">
            <span class="text-foreground font-medium">通知偏好</span>：选择接收哪些组件更新与产品邮件。
          </p>
        </TabsContent>
      </Tabs>
    </div>
  </div>
</template>
