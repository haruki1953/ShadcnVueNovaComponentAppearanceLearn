<script setup lang="ts">
import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from '@/components/ui/avatar'

const people = [
  { name: '林夏', src: '/images/avatar-1.svg' },
  { name: '周远', src: '/images/avatar-2.svg' },
  { name: '苏禾', src: '/images/avatar-3.svg' },
  { name: '陈墨', src: '/images/avatar-4.svg' },
]
</script>

<template>
  <div class="flex w-full flex-col items-center gap-7">
    <div class="flex items-end justify-center gap-5">
      <div class="flex flex-col items-center gap-2">
        <Avatar size="sm">
          <AvatarImage :src="people[0]!.src" :alt="people[0]!.name" />
          <AvatarFallback>林</AvatarFallback>
        </Avatar>
        <span class="text-muted-foreground font-mono text-[10px]">sm · 24</span>
      </div>

      <div class="flex flex-col items-center gap-2">
        <Avatar>
          <AvatarImage :src="people[1]!.src" :alt="people[1]!.name" />
          <AvatarFallback>周</AvatarFallback>
          <AvatarBadge class="bg-emerald-500" />
        </Avatar>
        <span class="text-muted-foreground font-mono text-[10px]">default · 32</span>
      </div>

      <div class="flex flex-col items-center gap-2">
        <Avatar size="lg">
          <AvatarImage :src="people[2]!.src" :alt="people[2]!.name" />
          <AvatarFallback>苏</AvatarFallback>
          <AvatarBadge>
            <span class="size-1.5 rounded-full bg-emerald-400" />
          </AvatarBadge>
        </Avatar>
        <span class="text-muted-foreground font-mono text-[10px]">lg · 40</span>
      </div>

      <div class="flex flex-col items-center gap-2">
        <Avatar size="lg">
          <AvatarFallback class="bg-muted text-foreground text-xs font-medium">NX</AvatarFallback>
        </Avatar>
        <span class="text-muted-foreground font-mono text-[10px]">fallback</span>
      </div>
    </div>

    <div class="flex flex-col items-center gap-2">
      <AvatarGroup>
        <Avatar v-for="person in people" :key="person.name">
          <AvatarImage :src="person.src" :alt="person.name" />
          <AvatarFallback>{{ person.name.slice(0, 1) }}</AvatarFallback>
        </Avatar>
        <AvatarGroupCount class="text-xs">+5</AvatarGroupCount>
      </AvatarGroup>
      <span class="text-muted-foreground text-xs">AvatarGroup 自动重叠并描边，末尾可放计数</span>
    </div>
  </div>
</template>
