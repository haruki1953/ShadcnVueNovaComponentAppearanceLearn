<script setup lang="ts">
import {
  BellIcon,
  ChevronsUpDownIcon,
  CircleUserRoundIcon,
  FolderIcon,
  HomeIcon,
  InboxIcon,
  LayersIcon,
  LayoutGridIcon,
  SettingsIcon,
  UsersIcon,
} from '@lucide/vue'
import { ref } from 'vue'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from '@/components/ui/sidebar'

const workspaceItems = [
  { title: '概览', icon: HomeIcon, badge: '' },
  { title: '组件', icon: LayoutGridIcon, badge: '68' },
  { title: '收件箱', icon: InboxIcon, badge: '3' },
  { title: '团队成员', icon: UsersIcon, badge: '' },
]

const projectItems = [
  { title: 'Nova 设计系统', icon: FolderIcon },
  { title: '组件文档', icon: FolderIcon },
  { title: '偏好设置', icon: SettingsIcon },
]

const activeItem = ref('组件')

const stats = [
  { label: '组件总数', value: '68', hint: '全部可交互、可查看源码' },
  { label: '源码文件', value: '477', hint: '来自 reka-nova 注册表' },
]

const recent = [
  { title: '新增 Trace 执行轨迹示例', time: '10 分钟前' },
  { title: '为 Questionnaire 加上快捷键说明', time: '1 小时前' },
  { title: '优化深色模式下的图表配色', time: '昨天' },
]
</script>

<template>
  <div class="flex w-full max-w-4xl flex-col items-center gap-3">
    <div class="bg-muted/20 ring-foreground/10 relative h-[432px] w-full overflow-hidden rounded-xl ring-1">
      <SidebarProvider
        :default-open="true"
        class="h-full min-h-0! w-full [transform:translateZ(0)]"
        :style="{ '--sidebar-width': '13.5rem', '--sidebar-width-icon': '3rem' }"
      >
        <Sidebar collapsible="icon">
          <SidebarHeader>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton size="lg" tooltip="Nova Studio">
                  <span class="bg-sidebar-primary text-sidebar-primary-foreground flex size-8 shrink-0 items-center justify-center rounded-lg">
                    <LayersIcon class="size-4" />
                  </span>
                  <span class="grid flex-1 text-left text-sm leading-tight">
                    <span class="truncate font-semibold">Nova Studio</span>
                    <span class="text-muted-foreground truncate text-xs">reka-nova 工作区</span>
                  </span>
                  <ChevronsUpDownIcon class="ml-auto size-4" />
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarHeader>

          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>工作区</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem v-for="item in workspaceItems" :key="item.title">
                    <SidebarMenuButton
                      :is-active="activeItem === item.title"
                      :tooltip="item.title"
                      @click="activeItem = item.title"
                    >
                      <component :is="item.icon" />
                      <span>{{ item.title }}</span>
                    </SidebarMenuButton>
                    <SidebarMenuBadge v-if="item.badge">{{ item.badge }}</SidebarMenuBadge>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            <SidebarGroup>
              <SidebarGroupLabel>项目</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem v-for="item in projectItems" :key="item.title">
                    <SidebarMenuButton
                      :is-active="activeItem === item.title"
                      :tooltip="item.title"
                      @click="activeItem = item.title"
                    >
                      <component :is="item.icon" />
                      <span>{{ item.title }}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>

          <SidebarFooter>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton size="lg" tooltip="林夏 · 已登录">
                  <Avatar class="size-8 shrink-0">
                    <AvatarImage src="/images/avatar-1.svg" alt="林夏" />
                    <AvatarFallback>林</AvatarFallback>
                  </Avatar>
                  <span class="grid flex-1 text-left text-sm leading-tight">
                    <span class="truncate font-medium">林夏</span>
                    <span class="text-muted-foreground truncate text-xs">lin@nova.design</span>
                  </span>
                  <BellIcon class="ml-auto size-4" />
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
          <SidebarRail />
        </Sidebar>

        <SidebarInset class="bg-background min-h-0! overflow-hidden">
          <header class="flex h-12 shrink-0 items-center gap-2 border-b border-border/70 px-3">
            <SidebarTrigger />
            <Separator orientation="vertical" class="mx-1 h-4!" />
            <span class="truncate text-sm font-medium">Nova Studio</span>
            <span class="text-muted-foreground hidden text-sm sm:inline">/ {{ activeItem }}</span>
            <Badge variant="secondary" class="ml-auto hidden font-mono text-[10px] sm:inline-flex">
              Ctrl/⌘ + B 折叠
            </Badge>
          </header>

          <div class="nice-scroll min-h-0 flex-1 overflow-y-auto p-4 sm:p-5">
            <div class="flex items-center justify-between gap-3">
              <div>
                <h4 class="text-base font-semibold tracking-tight">{{ activeItem }}</h4>
                <p class="text-muted-foreground mt-0.5 text-xs">这里是侧边栏里的示例内容区，会随菜单切换标题。</p>
              </div>
              <CircleUserRoundIcon class="text-muted-foreground hidden size-5 sm:block" />
            </div>

            <div class="mt-4 grid gap-3 sm:grid-cols-2">
              <div
                v-for="stat in stats"
                :key="stat.label"
                class="bg-card ring-foreground/10 rounded-xl p-4 ring-1"
              >
                <p class="text-muted-foreground text-xs">{{ stat.label }}</p>
                <p class="mt-1 text-2xl font-semibold tracking-tight tabular-nums">{{ stat.value }}</p>
                <p class="text-muted-foreground mt-1 text-[11px]">{{ stat.hint }}</p>
              </div>
            </div>

            <div class="bg-card ring-foreground/10 mt-3 rounded-xl p-4 ring-1">
              <p class="text-sm font-medium">最近更新</p>
              <div class="mt-3 space-y-2.5">
                <div v-for="entry in recent" :key="entry.title" class="flex items-center gap-2.5 text-xs">
                  <span class="bg-foreground/70 size-1.5 shrink-0 rounded-full" />
                  <span class="min-w-0 flex-1 truncate">{{ entry.title }}</span>
                  <span class="text-muted-foreground shrink-0 font-mono text-[10px]">{{ entry.time }}</span>
                </div>
              </div>
            </div>
          </div>
        </SidebarInset>
      </SidebarProvider>
    </div>

    <p class="text-muted-foreground text-center text-xs leading-relaxed">
      这是真实的 Nova Sidebar：点击左上角按钮（或按 Ctrl/⌘ + B）可在展开与图标栏之间折叠。
      组件内部通过 <code class="text-foreground font-mono">fixed</code> 定位，在卡片里用 transform 把它约束在容器内。
    </p>
  </div>
</template>
