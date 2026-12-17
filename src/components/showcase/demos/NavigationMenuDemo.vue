<script setup lang="ts">
import {
  BookOpenIcon,
  LayersIcon,
  LayoutGridIcon,
  MessagesSquareIcon,
  ShapesIcon,
  SlidersHorizontalIcon,
} from '@lucide/vue'
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from '@/components/ui/navigation-menu'

const categoryLinks = [
  { title: '基础元素', href: '#category-basics', icon: ShapesIcon, description: '按钮、输入、徽标、骨架屏等原子组件。' },
  { title: '表单选择', href: '#category-forms', icon: SlidersHorizontalIcon, description: '输入、校验、日历与各类选择器。' },
  { title: '展示反馈', href: '#category-display', icon: LayoutGridIcon, description: '卡片、表格、图表与状态反馈。' },
  { title: '浮层导航', href: '#category-overlays', icon: LayersIcon, description: '弹窗、菜单、侧边栏与可调整布局。' },
  { title: '对话智能', href: '#category-conversation', icon: MessagesSquareIcon, description: '气泡、附件、问卷与智能体轨迹。' },
]

const resourceLinks = [
  { title: '从顶部重新浏览', href: '#top', description: '回到 Nova 主题变量速览与页面开头。' },
  { title: '查看全部组件', href: '#gallery-content', description: '跳到组件网格，从第一个组件开始看。' },
]
</script>

<template>
  <div class="flex w-full max-w-3xl flex-col items-center gap-3">
    <NavigationMenu class="w-full max-w-full justify-center">
      <NavigationMenuList class="bg-background/80 ring-foreground/10 rounded-xl p-1.5 shadow-xs ring-1">
        <NavigationMenuItem>
          <NavigationMenuTrigger>组件分类</NavigationMenuTrigger>
          <NavigationMenuContent>
            <div class="grid w-[290px] gap-1 p-2 sm:w-[460px] sm:grid-cols-2">
              <NavigationMenuLink
                v-for="link in categoryLinks"
                :key="link.href"
                :href="link.href"
                class="flex-col items-start gap-1 p-2.5"
              >
                <div class="flex items-center gap-2 text-sm font-medium">
                  <component :is="link.icon" class="size-4" />
                  {{ link.title }}
                </div>
                <p class="text-muted-foreground text-xs leading-relaxed font-normal">
                  {{ link.description }}
                </p>
              </NavigationMenuLink>
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>

        <NavigationMenuItem>
          <NavigationMenuTrigger>快速入口</NavigationMenuTrigger>
          <NavigationMenuContent>
            <div class="grid w-[280px] gap-1 p-2">
              <NavigationMenuLink
                v-for="link in resourceLinks"
                :key="link.href"
                :href="link.href"
                class="flex-col items-start gap-1 p-2.5"
              >
                <div class="flex items-center gap-2 text-sm font-medium">
                  <BookOpenIcon class="size-4" />
                  {{ link.title }}
                </div>
                <p class="text-muted-foreground text-xs leading-relaxed font-normal">
                  {{ link.description }}
                </p>
              </NavigationMenuLink>
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>

        <NavigationMenuItem>
          <NavigationMenuLink :class="navigationMenuTriggerStyle()" href="#category-display">
            展示反馈
          </NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink :class="navigationMenuTriggerStyle()" href="#category-overlays">
            浮层导航
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>

    <p class="text-muted-foreground text-center text-xs leading-relaxed">
      点击带箭头的菜单项，悬浮面板会在导航条下方展开；不带箭头的项是普通链接。
      面板内容由 <code class="text-foreground font-mono">NavigationMenuContent</code> 自动测量宽度。
    </p>
  </div>
</template>
