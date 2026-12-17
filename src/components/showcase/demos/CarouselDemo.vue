<script setup lang="ts">
import { Badge } from '@/components/ui/badge'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel'

const slides = [
  { title: '暖色沙丘', tag: '插画', src: '/images/cover-1.svg', desc: 'Still / Form · 暖色系封面' },
  { title: '蓝色山脉', tag: '风景', src: '/images/cover-2.svg', desc: '冷灰蓝调，适合工具类内容' },
  { title: '陶土拱门', tag: '建筑', src: '/images/cover-3.svg', desc: '几何构图，适合专题封面' },
  { title: '植物图鉴', tag: '自然', src: '/images/cover-4.svg', desc: '低饱和绿色，适合生活方式' },
]
</script>

<template>
  <div class="w-full max-w-3xl px-10">
    <Carousel class="w-full">
      <CarouselContent>
        <CarouselItem
          v-for="slide in slides"
          :key="slide.title"
          class="basis-full sm:basis-1/2 lg:basis-1/3"
        >
          <div class="bg-background/80 ring-foreground/10 h-full overflow-hidden rounded-xl shadow-xs ring-1">
            <div class="bg-muted aspect-[16/10] overflow-hidden">
              <img :src="slide.src" :alt="slide.title" class="size-full object-cover">
            </div>
            <div class="p-3.5">
              <div class="flex items-center justify-between gap-2">
                <p class="truncate text-sm font-medium">{{ slide.title }}</p>
                <Badge variant="secondary" class="h-5 shrink-0 px-1.5 text-[10px]">{{ slide.tag }}</Badge>
              </div>
              <p class="text-muted-foreground mt-1 text-xs">{{ slide.desc }}</p>
            </div>
          </div>
        </CarouselItem>
      </CarouselContent>
      <CarouselPrevious aria-label="上一张" />
      <CarouselNext aria-label="下一张" />
    </Carousel>
    <p class="text-muted-foreground mt-5 text-center text-xs">
      点击两侧圆形按钮或使用键盘 ← → 切换 · 共 {{ slides.length }} 张卡片
    </p>
  </div>
</template>
