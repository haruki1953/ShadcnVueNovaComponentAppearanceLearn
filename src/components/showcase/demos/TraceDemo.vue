<script setup lang="ts">
import {
  CheckIcon,
  CircleIcon,
  SearchIcon,
  TerminalIcon,
  XCircleIcon,
} from '@lucide/vue'
import { Spinner } from '@/components/ui/spinner'
import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceDescription,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from '@/components/ui/trace'
</script>

<template>
  <div class="flex w-full max-w-md flex-col items-center gap-3">
    <div class="bg-background/80 ring-foreground/10 w-full max-w-sm rounded-xl p-4 shadow-xs ring-1">
      <Trace>
        <TraceLine>
          <TraceIcon>
            <CheckIcon />
          </TraceIcon>
          <TraceTitle>读取 registry.json 组件清单</TraceTitle>
          <TraceDescription>12ms</TraceDescription>
        </TraceLine>

        <TraceLine>
          <TraceIcon>
            <SearchIcon />
          </TraceIcon>
          <TraceTitle>搜索 Nova 组件源码</TraceTitle>
          <TraceDescription>68 个文件</TraceDescription>
        </TraceLine>

        <TraceLine status="running">
          <TraceIcon>
            <Spinner class="size-4" />
          </TraceIcon>
          <TraceTitle>运行 vue-tsc 类型检查</TraceTitle>
          <TraceDescription>进行中</TraceDescription>
        </TraceLine>

        <TraceLine status="pending">
          <TraceIcon>
            <CircleIcon />
          </TraceIcon>
          <TraceTitle>生成生产构建产物</TraceTitle>
          <TraceDescription>等待中</TraceDescription>
        </TraceLine>

        <TraceLine status="error">
          <TraceIcon>
            <XCircleIcon />
          </TraceIcon>
          <TraceTitle>运行 pnpm lint 失败</TraceTitle>
          <TraceDescription>2 个错误</TraceDescription>
        </TraceLine>

        <TraceCollapsible default-open>
          <TraceCollapsibleTrigger>
            <TraceLine>
              <TraceIcon>
                <TerminalIcon />
              </TraceIcon>
              <TraceTitle>执行 pnpm build</TraceTitle>
              <TraceDescription>1.8s</TraceDescription>
            </TraceLine>
          </TraceCollapsibleTrigger>
          <TraceCollapsibleContent>
            <div class="bg-muted/55 text-foreground rounded-md p-2.5 font-mono text-[11px] leading-relaxed">
              <p>✓ vue-tsc -b</p>
              <p>✓ vite build</p>
              <p class="text-muted-foreground">dist/index.html 0.46 kB</p>
            </div>
          </TraceCollapsibleContent>
        </TraceCollapsible>
      </Trace>
    </div>

    <p class="text-muted-foreground text-center text-xs leading-relaxed">
      智能体的每一步都长一个样：图标 + 标题 + 可选耗时/数量。
      支持 running / pending / error 状态与可展开详情，点击「执行 pnpm build」试试。
    </p>
  </div>
</template>
