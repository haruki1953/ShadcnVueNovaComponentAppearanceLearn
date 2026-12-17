<script setup lang="ts">
import { ActivityIcon, ArrowLeftRightIcon, BarChart3Icon, BellIcon, BookOpenIcon, CalendarIcon, ChartColumnIcon, ChartPieIcon, CircleHelpIcon, CreditCardIcon, FileTextIcon, GlobeIcon, LandmarkIcon, MessageSquareIcon, PaletteIcon, ShieldIcon, TargetIcon, TrendingUpIcon, UserIcon, WalletIcon } from '@lucide/vue'


import { cn } from 'cn'
import { Card } from '@/components/ui/card'
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from '@/components/ui/sidebar'

const sections = [
  {
    label: 'Overview',
    className: 'xl:col-start-1 xl:row-start-2',
    items: [
      { icon: BarChart3Icon, label: 'Analytics', isActive: true },
      { icon: ArrowLeftRightIcon, label: 'Transactions' },
      { icon: TrendingUpIcon, label: 'Investments' },
      { icon: LandmarkIcon, label: 'Accounts' },
      { icon: ChartPieIcon, label: 'Spending' },
    ],
  },
  {
    label: 'Planning',
    className: 'xl:col-start-1 xl:row-start-1',
    items: [
      { icon: FileTextIcon, label: 'Documents' },
      { icon: WalletIcon, label: 'Budget' },
      { icon: ChartColumnIcon, label: 'Reports' },
      { icon: TargetIcon, label: 'Goals' },
      { icon: CalendarIcon, label: 'Calendar' },
    ],
  },
  {
    label: 'Support',
    className: 'flex xl:col-start-2 xl:row-start-1',
    items: [
      { icon: CircleHelpIcon, label: 'Help Center' },
      { icon: BookOpenIcon, label: 'Docs' },
      { icon: MessageSquareIcon, label: 'Contact Us' },
      { icon: ActivityIcon, label: 'Status' },
      { icon: GlobeIcon, label: 'Community' },
    ],
  },
  {
    label: 'Account',
    className: 'flex xl:col-start-2 xl:row-start-2',
    items: [
      { icon: UserIcon, label: 'Profile' },
      { icon: CreditCardIcon, label: 'Billing', isActive: true },
      { icon: BellIcon, label: 'Notifications' },
      { icon: ShieldIcon, label: 'Security' },
      { icon: PaletteIcon, label: 'Appearance' },
    ],
  },
]
</script>

<template>
  <div class="grid w-full grid-cols-2 gap-4 xl:gap-6">
    <Card
      v-for="section in sections"
      :key="section.label"
      :class="cn('w-full overflow-hidden rounded-3xl py-0', section.className)"
    >
      <SidebarProvider class="min-h-0">
        <Sidebar collapsible="none" class="w-full bg-transparent">
          <SidebarContent class="gap-0 overflow-hidden">
            <SidebarGroup>
              <SidebarGroupLabel>{{ section.label }}</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu class="gap-1">
                  <SidebarMenuItem v-for="item in section.items" :key="item.label">
                    <SidebarMenuButton :is-active="item.isActive">
                      <component :is="item.icon" />
                      {{ item.label }}
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>
      </SidebarProvider>
    </Card>
  </div>
</template>
