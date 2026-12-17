<script setup lang="ts">
import { CheckIcon, SparklesIcon } from '@lucide/vue'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

const features = [
  '全部 68 个 Nova 组件与外观示例',
  '浅色 / 深色主题变量开箱即用',
  '可查阅源码，直接复制到项目',
]
</script>

<template>
  <Card class="w-full max-w-sm shadow-sm">
    <CardHeader>
      <CardTitle class="flex items-center gap-1.5">
        <SparklesIcon class="size-4" />
        Nova 组件库
      </CardTitle>
      <CardDescription>适合个人与小型团队的外观参考方案。</CardDescription>
      <CardAction>
        <Badge variant="secondary">推荐</Badge>
      </CardAction>
    </CardHeader>

    <CardContent class="space-y-3">
      <div class="flex items-baseline gap-1.5">
        <span class="text-3xl font-semibold tracking-tight">¥39</span>
        <span class="text-muted-foreground text-xs">/ 月</span>
      </div>
      <ul class="space-y-2">
        <li v-for="feature in features" :key="feature" class="text-muted-foreground flex items-start gap-2 text-sm">
          <span class="bg-muted mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full">
            <CheckIcon class="size-2.5" />
          </span>
          {{ feature }}
        </li>
      </ul>
    </CardContent>

    <CardFooter class="gap-2">
      <Button class="flex-1">开始使用</Button>
      <Button variant="outline">查看详情</Button>
    </CardFooter>
  </Card>
</template>
