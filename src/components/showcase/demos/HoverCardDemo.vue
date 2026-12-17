<script setup lang="ts">
import { BadgeCheckIcon, MapPinIcon } from '@lucide/vue'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { HoverCard, HoverCardContent, HoverCardTrigger } from '@/components/ui/hover-card'

const stats = [
  { value: '68', label: '组件' },
  { value: '477', label: '源码文件' },
  { value: '2.9', label: '当前版本' },
]
</script>

<template>
  <div class="flex w-full max-w-md flex-col items-center gap-4">
    <div class="bg-background/70 ring-foreground/10 flex w-full items-center justify-between gap-4 rounded-xl px-4 py-3 ring-1">
      <p class="text-muted-foreground text-sm">
        把鼠标移到
        <HoverCard :open-delay="150" :close-delay="100">
          <HoverCardTrigger as-child>
            <Button variant="link" class="h-auto gap-1 p-0 text-sm font-medium">
              @nova-design
            </Button>
          </HoverCardTrigger>
          <HoverCardContent class="w-80" :side-offset="8">
            <div class="flex gap-3">
              <Avatar size="lg" class="shrink-0">
                <AvatarImage src="/images/avatar-2.svg" alt="Nova Design" />
                <AvatarFallback>N</AvatarFallback>
              </Avatar>
              <div class="min-w-0 flex-1">
                <div class="flex items-center gap-1.5">
                  <p class="truncate text-sm font-semibold">Nova Design</p>
                  <BadgeCheckIcon class="text-foreground size-3.5 shrink-0" />
                  <Badge variant="secondary" class="ml-auto h-5 shrink-0 px-1.5 text-[10px]">官方</Badge>
                </div>
                <p class="text-muted-foreground text-xs">@nova-design</p>
                <p class="mt-2 text-xs leading-relaxed">
                  shadcn-vue 的紧凑型主题：更小的控件尺寸、柔和的中性色，以及统一的圆角推导。
                </p>
                <p class="text-muted-foreground mt-2.5 flex items-center gap-1 text-[11px]">
                  <MapPinIcon class="size-3" />
                  开源 · 本地优先
                </p>
              </div>
            </div>
            <div class="bg-border/70 my-3 h-px" />
            <div class="grid grid-cols-3 gap-2 text-center">
              <div v-for="stat in stats" :key="stat.label">
                <p class="text-sm font-semibold tabular-nums">{{ stat.value }}</p>
                <p class="text-muted-foreground text-[10px]">{{ stat.label }}</p>
              </div>
            </div>
          </HoverCardContent>
        </HoverCard>
        上查看资料
      </p>
    </div>

    <p class="text-muted-foreground text-center text-xs leading-relaxed">
      HoverCard 在悬停或键盘聚焦时出现，适合放富信息预览；它是非模态的，不会阻塞页面操作。
    </p>
  </div>
</template>
