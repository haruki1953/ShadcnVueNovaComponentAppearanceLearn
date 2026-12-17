<script setup lang="ts">
import { HomeIcon } from '@lucide/vue'
import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'
</script>

<template>
  <div class="flex w-full max-w-md flex-col items-center gap-4">
    <Breadcrumb>
      <BreadcrumbList class="bg-background/75 ring-foreground/10 rounded-lg px-3 py-2 text-sm shadow-xs ring-1">
        <BreadcrumbItem>
          <BreadcrumbLink href="#top" class="inline-flex items-center gap-1.5" @click.prevent>
            <HomeIcon class="size-3.5" />
            首页
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="#category-display" @click.prevent>组件</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbEllipsis />
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="#category-display" @click.prevent>展示反馈</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage class="font-medium">Breadcrumb</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>

    <p class="text-muted-foreground text-center text-xs leading-relaxed">
      最后一项用 <code class="text-foreground font-mono">BreadcrumbPage</code> 表示当前页，
      中间层级过长时用 ... 省略，分隔符默认是箭头图标。
    </p>
  </div>
</template>
